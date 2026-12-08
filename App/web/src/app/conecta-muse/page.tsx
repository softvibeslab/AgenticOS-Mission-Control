import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SampleBadge } from "@/components/ui";
import { requireSession } from "@/lib/session";
import { ConectaMuse } from "./ConectaMuse";

export const metadata: Metadata = { title: "Conecta tu Muse" };

// Members connect to the OAuth MCP surface, never to the operator bridge (see SPEC §0.2).
const MCP_URL = process.env.NEXT_PUBLIC_MCP_URL ?? "https://mcp.agenticvibes.cloud/oauth/mcp";

export default async function ConectaMusePage() {
  await requireSession();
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
        <h1 className="font-display text-[28px] font-extrabold leading-tight sm:text-4xl">Conecta tu Muse</h1>
        <p className="mt-2 text-niebla">Vincula tu asistente de IA con tu bóveda de contexto. Muse leerá solo tu contexto y tu ruta, y puedes revocar el acceso cuando quieras.</p>
      </div>
      <ConectaMuse mcpUrl={MCP_URL} />
      <Link href="/inicio" className="self-center py-3 text-sm font-semibold text-niebla hover:text-blanco">Lo hago después</Link>
    </div>
  );
}
