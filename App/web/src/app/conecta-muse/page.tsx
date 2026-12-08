import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SampleBadge } from "@/components/ui";
import { requireSession } from "@/lib/session";
import { MUSE_LINK_NOTICE, MUSE_LINK_NOTICE_VERSION } from "@/lib/muse-link-store";
import { museLinks } from "@/lib/muse-link";
import { ConectaMuse } from "./ConectaMuse";
import { MuseRemoteLogin } from "./MuseRemoteLogin";

export const metadata: Metadata = { title: "Conecta tu Muse" };

// Members connect to the app's own MCP surface with their personal token (see /api/mcp).
const MCP_URL = process.env.NEXT_PUBLIC_MCP_URL
  ?? (process.env.BETTER_AUTH_URL ? `${new URL(process.env.BETTER_AUTH_URL).origin}/api/mcp` : "http://localhost:3000/api/mcp");

export default async function ConectaMusePage() {
  const session = await requireSession();
  const initialStatus = museLinks.status(session.user.id);
  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-6 px-4 py-6 md:py-10">
      <header className="flex items-center justify-between">
        <Link href="/inicio" aria-label="Ir a Inicio"><Logo size="sm" /></Link>
        <SampleBadge />
      </header>
      <div className="flex items-center justify-between text-sm text-niebla">
        <span>Paso 4 de 5</span>
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-2 rounded-full ${i === 3 ? "w-8 bg-verde" : "w-2 bg-acero"}`} />)}
        </span>
      </div>
      <div>
        <h1 className="font-display text-[28px] font-extrabold leading-tight sm:text-4xl">Acceso MCP personal</h1>
        <p className="mt-2 text-niebla">El vínculo con una sesión propia de Muse y el envío de mensajes mediante Hermes todavía no están disponibles. Por ahora puedes crear acceso MCP de solo lectura a tu contexto confirmado y tus workflows.</p>
      </div>
      <ConectaMuse mcpUrl={MCP_URL} notice={MUSE_LINK_NOTICE} noticeVersion={MUSE_LINK_NOTICE_VERSION} initialStatus={initialStatus} />
      {process.env.NODE_ENV !== "production" && process.env.MUSE_REMOTE_LOGIN_ENABLED === "true" && process.env.MUSE_BRIDGE_URL && process.env.MUSE_BRIDGE_TOKEN ? <MuseRemoteLogin /> : null}
      <Link href="/inicio" className="self-center py-3 text-sm font-semibold text-niebla hover:text-blanco">Lo hago después</Link>
    </div>
  );
}
