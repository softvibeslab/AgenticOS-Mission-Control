import type { Metadata } from "next";
import { ArrowRight, LockKeyhole, Smartphone, Monitor } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/site/PublicChrome";
import { ButtonLink, Card, Chip } from "@/components/ui";

export const metadata: Metadata = {
  title: "Estado de la conexión con Muse",
  description: "Conoce el estado del vínculo de AgenticOS con Muse desde tu celular.",
};

export default function ProbarMusePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-7 px-4 py-10 sm:px-6 sm:py-16">
        <div>
          <Chip tone="verde">Guía pública · Acceso desde el celular</Chip>
          <h1 className="mt-5 font-display text-[32px] font-extrabold leading-tight sm:text-5xl">Conectar AgenticOS con Muse</h1>
          <p className="mt-4 text-niebla">La conexión individual con Muse aún está en preparación. Esta guía pública explica qué puedes probar hoy y qué falta para enviar mensajes desde la app.</p>
        </div>

        <Card highlight>
          <h2 className="font-display text-xl font-bold">Qué puedes probar hoy</h2>
          <ol className="mt-4 space-y-4 text-sm text-niebla">
            <li className="flex gap-3"><Smartphone aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" />Abre Muse desde el celular y comprueba que puedes entrar con tu cuenta de Meta.</li>
            <li className="flex gap-3"><LockKeyhole aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" />En AgenticOS, después de iniciar sesión, puedes generar un acceso MCP personal de solo lectura para clientes compatibles.</li>
            <li className="flex gap-3"><ArrowRight aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" />El envío directo App → Hermes → Muse se habilitará solo después de probar un navegador y un agente aislados por usuario.</li>
          </ol>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="https://muse.ai/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[12px] border border-acero-fuerte/60 bg-grafito-alto px-4 font-display text-[15px] font-semibold hover:border-niebla">Abrir Muse <ArrowRight aria-hidden className="size-4" /></a>
            <ButtonLink href="/conecta-muse" className="flex-1">Ver acceso MCP personal <ArrowRight aria-hidden className="size-4" /></ButtonLink>
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold"><Monitor aria-hidden className="size-5 text-verde" /> Acerca del login del MCP</h2>
          <p className="mt-2 text-sm text-niebla">Muse-Chat-MCP usa un perfil de Chrome propio en el servidor. Tu login habitual en el celular no inicia sesión en ese perfil. El navegador remoto aislado por usuario aún no está instalado; no compartas contraseñas ni tokens de Muse para intentar vincularlo.</p>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
