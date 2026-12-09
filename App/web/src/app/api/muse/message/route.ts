import { createHmac } from "node:crypto";
import { getSession } from "@/lib/session";
import { musePilotEnabled, musePilotMember } from "@/lib/muse-pilot";
import { musePilotConsent } from "@/lib/muse-pilot-consent";
import { musePilotUsage } from "@/lib/muse-pilot-usage";
import { MusePilotDailyLimitError } from "@/lib/muse-pilot-usage-store";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
function json(data: unknown, status: number) { return Response.json(data, { status, headers }); }

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return json({ error: "Inicia sesión en AgenticOS." }, 401);
  // Only the allowlisted member with explicit current consent may send a task.
  if (!musePilotEnabled()) return json({ error: "El envío a Muse aún no está habilitado." }, 503);
  if (!musePilotMember(session.user.id)) return json({ error: "Este piloto no está habilitado para tu cuenta." }, 403);
  if (!musePilotConsent.read(session.user.id).granted) return json({ error: "Autoriza el piloto de Muse antes de enviar mensajes." }, 403);
  const base = process.env.BETTER_AUTH_URL;
  if (!base || request.headers.get("origin") !== new URL(base).origin) return json({ error: "Origen no autorizado." }, 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return json({ error: "Formato no admitido." }, 415);

  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Solicitud vacía." }, 400);
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) { await reader.cancel(); return json({ error: "Mensaje demasiado grande." }, 413); }
      chunks.push(value);
    }
  } catch { return json({ error: "No pudimos leer el mensaje." }, 400); }
  let prompt: string;
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!data || Array.isArray(data) || typeof data !== "object" || Object.keys(data).length !== 1 || typeof data.prompt !== "string" || !data.prompt.trim() || data.prompt.length > 2000) throw new Error("invalid prompt");
    prompt = data.prompt;
  } catch { return json({ error: "Escribe un mensaje de hasta 2000 caracteres." }, 400); }

  const endpoint = process.env.MUSE_BROKER_URL;
  const secret = process.env.MUSE_BROKER_TOKEN;
  if (!endpoint || !secret || secret.length < 32) return json({ error: "Hermes por usuario no está configurado." }, 503);
  let url: URL;
  try {
    url = new URL(endpoint);
    if (url.protocol !== "http:" || url.hostname !== "muse-broker" || url.port !== "8788" || url.pathname !== "/v1/session" || url.search || url.hash || url.username || url.password) throw new Error("invalid broker");
    url.pathname = "/v1/task";
  } catch { return json({ error: "Servicio Muse no configurado correctamente." }, 503); }

  try {
    musePilotUsage.reserve(session.user.id);
  } catch (error) {
    if (error instanceof MusePilotDailyLimitError) return json({ error: error.message }, 429);
    return json({ error: "No pudimos reservar el intento de Muse. No se envió el mensaje." }, 503);
  }
  try {
    const result = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
        "X-Muse-User-Id": session.user.id,
        "X-Muse-User-Signature": createHmac("sha256", secret).update(session.user.id).digest("hex"),
      },
      body: JSON.stringify({ userId: session.user.id, prompt }),
      cache: "no-store",
      signal: AbortSignal.timeout(150000),
    });
    if (!result.ok) return json({ error: result.status === 403 ? "Inicia sesión en Muse desde tu navegador privado." : result.status === 409 ? "Abre primero tu navegador privado de Muse." : "No pudimos confirmar la respuesta de Muse. Revisa el chat antes de volver a enviar." }, result.status === 403 ? 403 : result.status === 409 ? 409 : 503);
    const answer = await result.json();
    if (typeof answer.reply !== "string" || !answer.reply.trim() || answer.reply.length > 20000) throw new Error("invalid response");
    return json({ reply: answer.reply }, 200);
  } catch {
    return json({ error: "No pudimos confirmar si Muse recibió el mensaje. Revisa tu chat antes de intentar otra vez." }, 503);
  }
}
