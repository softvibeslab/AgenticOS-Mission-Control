import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

// Internal bridge only. A member's identity must come from the AgenticOS session,
// never from the request body, query string, or a publicly accessible bridge URL.
const allowedActions = new Set(["status", "screenshot", "pointer", "key", "press"]);
const noStore = { "Cache-Control": "private, no-store" };
function json(data: unknown, status: number) {
  return Response.json(data, { status, headers: noStore });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return json({ error: "Inicia sesión en AgenticOS." }, 401);
  if (process.env.NODE_ENV === "production" || process.env.MUSE_REMOTE_LOGIN_ENABLED !== "true") return json({ error: "El login remoto de Muse no está habilitado." }, 503);
  const base = process.env.BETTER_AUTH_URL;
  if (!base || request.headers.get("origin") !== new URL(base).origin) return json({ error: "Origen no autorizado." }, 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return json({ error: "Formato no admitido." }, 415);

  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Solicitud vacía." }, 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) { await reader.cancel(); return json({ error: "Solicitud demasiado grande." }, 413); }
      chunks.push(value);
    }
  } catch {
    return json({ error: "No pudimos leer la solicitud." }, 400);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") throw new Error("invalid body");
    body = parsed;
  } catch { return json({ error: "JSON no válido." }, 400); }

  const action = body.action;
  if (typeof action !== "string" || !allowedActions.has(action)) return json({ error: "Acción no permitida." }, 400);
  // Reject any ownership claim, browser URL, file path, or arbitrary command.
  if (Object.keys(body).some((key) => !["action", "x", "y", "text", "key"].includes(key))) return json({ error: "Campos no permitidos." }, 400);
  if (action === "pointer" && (!Number.isInteger(body.x) || !Number.isInteger(body.y) || Number(body.x) < 0 || Number(body.x) > 1366 || Number(body.y) < 0 || Number(body.y) > 900)) return json({ error: "Coordenadas no válidas." }, 400);
  if (action === "key" && (typeof body.text !== "string" || body.text.length < 1 || body.text.length > 200 || /[\u0000-\u001f]/.test(body.text))) return json({ error: "Entrada no válida." }, 400);
  if (action === "press" && !["Enter", "Tab", "Backspace", "Escape"].includes(body.key as string)) return json({ error: "Tecla no permitida." }, 400);
  if (action !== "pointer" && ("x" in body || "y" in body)) return json({ error: "Coordenadas inesperadas." }, 400);
  if (action !== "key" && "text" in body) return json({ error: "Texto inesperado." }, 400);
  if (action !== "press" && "key" in body) return json({ error: "Tecla inesperada." }, 400);

  const endpoint = process.env.MUSE_BRIDGE_URL;
  const secret = process.env.MUSE_BRIDGE_TOKEN;
  if (!endpoint || !secret) return json({ error: "El navegador privado de Muse todavía no está disponible." }, 503);
  let url: URL;
  try {
    url = new URL(endpoint);
    // No public Internet destination; bridge is reachable only on Docker's internal network.
    if (url.protocol !== "http:" || url.hostname !== "muse-bridge" || url.pathname !== "/v1/session") throw new Error("invalid bridge URL");
  } catch { return json({ error: "Servicio Muse no configurado correctamente." }, 503); }

  try {
    const result = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
      body: JSON.stringify({ ...body, userId: session.user.id }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    // Never return an upstream exception, stack trace, cookies, tokens or arbitrary headers.
    if (!result.ok) return json({ error: result.status === 429 ? "Demasiadas solicitudes. Espera un momento." : "No pudimos abrir tu navegador de Muse." }, result.status === 429 ? 429 : 502);
    const data = await result.json();
    return json(data, 200);
  } catch {
    return json({ error: "El navegador de Muse no está disponible. Intenta más tarde." }, 503);
  }
}
