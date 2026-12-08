import { getSession } from "@/lib/session";
import { memberContext } from "@/lib/member-context";
import { ContextInputError } from "@/lib/context-schema";
import { ContextConflictError } from "@/lib/context-store";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
function json(data: unknown, status = 200) { return Response.json(data, { status, headers }); }

export async function GET() {
  const session = await getSession();
  if (!session) return json({ error: "Inicia sesión para ver tu contexto." }, 401);
  return json(memberContext.read(session.user.id));
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) return json({ error: "Tu sesión terminó. Inicia sesión de nuevo; tus cambios siguen en esta pantalla." }, 401);
  const base = process.env.BETTER_AUTH_URL;
  if (!base || request.headers.get("origin") !== new URL(base).origin) return json({ error: "Origen no autorizado." }, 403);
  // This is a stale-tab guard, NOT an authorization identity: writes still use session.user.id.
  if (request.headers.get("x-context-account") !== session.user.id) return json({ error: "La cuenta activa cambió. Copia tus cambios y recarga antes de continuar; no se guardó nada." }, 409);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return json({ error: "Formato no admitido." }, 415);
  // Bound the actual stream, not just the caller-supplied Content-Length.
  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Faltan las respuestas." }, 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 65536) {
        await reader.cancel();
        return json({ error: "El contexto supera el tamaño permitido." }, 413);
      }
      chunks.push(value);
    }
    const raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return json(memberContext.save(session.user.id, raw));
  } catch (error) {
    if (error instanceof ContextConflictError) return json({ error: error.message }, 409);
    if (error instanceof ContextInputError) return json({ error: error.message }, 422);
    if (error instanceof SyntaxError) return json({ error: "El contenido no es JSON válido." }, 400);
    return json({ error: "No pudimos guardar. Conservamos tus cambios en esta pantalla; intenta de nuevo." }, 500);
  } finally { reader.releaseLock(); }
}
