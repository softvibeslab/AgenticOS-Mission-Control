import { createHmac } from "node:crypto";
import { getSession } from "@/lib/session";
import { musePilotEnabled, musePilotMember } from "@/lib/muse-pilot";
import { musePilotConsent } from "@/lib/muse-pilot-consent";
import { MUSE_PILOT_NOTICE_VERSION, MusePilotCleanupPendingError } from "@/lib/muse-pilot-consent-store";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };
function json(data: unknown, status = 200) { return Response.json(data, { status, headers: noStore }); }

async function authorize() {
  const session = await getSession();
  if (!session) return { response: json({ error: "Inicia sesión en AgenticOS." }, 401) };
  if (!musePilotEnabled()) return { response: json({ error: "El piloto no está habilitado." }, 503) };
  if (!musePilotMember(session.user.id)) return { response: json({ error: "Este piloto no está habilitado para tu cuenta." }, 403) };
  return { userId: session.user.id };
}
function sameOrigin(request: Request) {
  const base = process.env.BETTER_AUTH_URL;
  return Boolean(base && request.headers.get("origin") === new URL(base).origin);
}

export async function GET() {
  const auth = await authorize();
  if (auth.response) return auth.response;
  return json(musePilotConsent.read(auth.userId!));
}

export async function POST(request: Request) {
  const auth = await authorize();
  if (auth.response) return auth.response;
  if (!sameOrigin(request)) return json({ error: "Origen no autorizado." }, 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return json({ error: "Formato no admitido." }, 415);
  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Falta el consentimiento." }, 400);
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 2048) { await reader.cancel(); return json({ error: "Solicitud demasiado grande." }, 413); }
      chunks.push(value);
    }
  } catch { return json({ error: "No pudimos leer la solicitud." }, 400); }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || Array.isArray(body) || typeof body !== "object" || Object.keys(body).length !== 2 || body.consent !== true || body.noticeVersion !== MUSE_PILOT_NOTICE_VERSION) throw new Error("invalid consent");
    return json(musePilotConsent.grant(auth.userId!));
  } catch (error) {
    if (error instanceof MusePilotCleanupPendingError) return json({ error: error.message }, 409);
    return json({ error: "Confirma el aviso vigente antes de continuar." }, 400);
  }
}

export async function DELETE(request: Request) {
  const auth = await authorize();
  if (auth.response) return auth.response;
  if (!sameOrigin(request)) return json({ error: "Origen no autorizado." }, 403);
  // Revoke first: even if the broker is down, no more browser input or tasks are authorized.
  musePilotConsent.revoke(auth.userId!);
  const endpoint = process.env.MUSE_BROKER_URL;
  const secret = process.env.MUSE_BROKER_TOKEN;
  if (!endpoint || !secret || secret.length < 32) return json({ ...musePilotConsent.read(auth.userId!), error: "Acceso revocado; borrado del perfil pendiente." }, 503);
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "http:" || url.hostname !== "muse-broker" || url.port !== "8788" || url.pathname !== "/v1/session" || url.search || url.hash || url.username || url.password) throw new Error("invalid broker URL");
    const result = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
        "X-Muse-User-Id": auth.userId!,
        "X-Muse-User-Signature": createHmac("sha256", secret).update(auth.userId!).digest("hex"),
      },
      body: JSON.stringify({ userId: auth.userId, action: "disconnect" }),
      cache: "no-store",
      signal: AbortSignal.timeout(45000),
    });
    if (!result.ok || (await result.json()).ok !== true) throw new Error("profile cleanup unconfirmed");
    return json(musePilotConsent.cleanupComplete(auth.userId!));
  } catch {
    return json({ ...musePilotConsent.read(auth.userId!), error: "Acceso revocado; borrado del perfil pendiente. Reintenta la limpieza más tarde." }, 503);
  }
}
