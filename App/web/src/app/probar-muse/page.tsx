import type { Metadata } from "next";
import { ArrowRight, LockKeyhole, Smartphone, Monitor } from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/site/PublicChrome";
import { ButtonLink, Card, Chip } from "@/components/ui";

export const metadata: Metadata = {
  title: "Prueba la conexión con Muse",
  description: "Abre la guía pública para conectar tu cuenta de AgenticOS con Muse desde tu celular.",
};

export default function ProbarMusePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-7 px-4 py-10 sm:px-6 sm:py-16">
        <div>
          <Chip tone="verde">Guía pública · Acceso desde el celular</Chip>
          <h1 className="mt-5 font-display text-[32px] font-extrabold leading-tight sm:text-5xl">Prueba la conexión con Muse</h1>
          <p className="mt-4 text-niebla">Puedes abrir esta página sin iniciar sesión. Para vincular tu cuenta y proteger tus datos, AgenticOS te pedirá entrar antes de generar el vínculo.</p>
        </div>

        <Card highlight>
          <h2 className="font-display text-xl font-bold">Desde tu celular</h2>
          <ol className="mt-4 space-y-4 text-sm text-niebla">
            <li className="flex gap-3"><Smartphone aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" />Abre Muse en tu celular e inicia sesión con tu cuenta de Meta para comprobar tu acceso.</li>
            <li className="flex gap-3"><LockKeyhole aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" />Entra a AgenticOS, acepta el permiso y genera tu vínculo personal. El token aparece una sola vez.</li>
            <li className="flex gap-3"><ArrowRight aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" />Sigue las instrucciones de conexión que verás en AgenticOS. No compartas el token con otras personas.</li>
          </ol>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="https://muse.ai/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[12px] border border-acero-fuerte/60 bg-grafito-alto px-4 font-display text-[15px] font-semibold hover:border-niebla">Abrir Muse <ArrowRight aria-hidden className="size-4" /></a>
            <ButtonLink href="/conecta-muse" className="flex-1">Vincular en AgenticOS <ArrowRight aria-hidden className="size-4" /></ButtonLink>
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold"><Monitor aria-hidden className="size-5 text-verde" /> Acerca del login del MCP</h2>
          <p className="mt-2 text-sm text-niebla">Muse-Chat-MCP usa un perfil de Chrome en la computadora donde se ejecuta Hermes. Iniciar sesión en Muse desde el celular no inicia sesión en ese perfil. Esa comprobación debe hacerse por separado en la computadora; tampoco podemos confirmar que Muse acepte configurar conectores MCP desde un mensaje de chat.</p>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
