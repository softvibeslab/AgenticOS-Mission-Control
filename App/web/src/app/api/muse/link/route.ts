import { getSession } from "@/lib/session";
import { museLinks } from "@/lib/muse-link";
import { MUSE_LINK_NOTICE_VERSION } from "@/lib/muse-link-store";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
function json(data: unknown, status = 200) { return Response.json(data, { status, headers }); }

function sameOrigin(request: Request) {
  const base = process.env.BETTER_AUTH_URL;
  return Boolean(base && request.headers.get("origin") === new URL(base).origin);
}

export async function GET() {
  const session = await getSession();
  if (!session) return json({ error: "Inicia sesión para ver tu vínculo con Muse." }, 401);
  return json(museLinks.status(session.user.id));
}

/** Creates or regenerates the member token. The plaintext token is returned exactly once. */
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return json({ error: "Tu sesión terminó. Inicia sesión de nuevo." }, 401);
  if (!sameOrigin(request)) return json({ error: "Origen no autorizado." }, 403);
  let consent = false;
  try {
    const body = await request.json();
    consent = body?.consent === true && body?.noticeVersion === MUSE_LINK_NOTICE_VERSION;
  } catch { /* body required below */ }
  if (!consent) return json({ error: "Debes autorizar el acceso de Muse a tu contexto para crear el vínculo." }, 400);
  const { token, status } = museLinks.create(session.user.id);
  return json({ token, status });
}

export async function DELETE(request: Request) {
  const session = await getSession();
  if (!session) return json({ error: "Tu sesión terminó. Inicia sesión de nuevo." }, 401);
  if (!sameOrigin(request)) return json({ error: "Origen no autorizado." }, 403);
  return json(museLinks.revoke(session.user.id));
}
