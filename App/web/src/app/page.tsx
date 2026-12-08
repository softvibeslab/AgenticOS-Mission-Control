import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, ClipboardCheck, Lock, MessageSquareText, Route as RouteIcon, ShieldCheck, Target, Waypoints } from "lucide-react";
import { ButtonLink, Card, Chip, IconPlate } from "@/components/ui";
import { PublicFooter, PublicHeader } from "@/components/site/PublicChrome";
import { getSession } from "@/lib/session";
import { InstallInvite } from "@/components/pwa/InstallInvite";

export const metadata: Metadata = {
  title: { absolute: "AgenticOS by Softvibes — Personas + IA, creando juntas" },
  description:
    "AgenticOS es tu centro de mando para convertir trabajo real en flujos con IA: bóveda privada con el contexto de tu proyecto, ruta por niveles y conexión con tu propio asistente.",
};

const pillars = [
  {
    icon: Lock,
    title: "Tu bóveda privada",
    text: "Guarda el contexto de tu proyecto —propósito, oferta, personas, tareas— en un solo lugar privado que solo tú controlas.",
  },
  {
    icon: RouteIcon,
    title: "Tu ruta por niveles",
    text: "Avanza de Curioso a Ecosistema con misiones prácticas basadas en tu propio trabajo, no en ejemplos genéricos.",
  },
  {
    icon: Waypoints,
    title: "Tu asistente, conectado",
    text: "Conecta tu propio asistente de IA (como Muse) por MCP para que trabaje con tu contexto, con tu autorización.",
  },
];

const steps = [
  { icon: MessageSquareText, title: "Cuéntame tu proyecto", text: "Una entrevista guiada para entender tu trabajo y tus prioridades." },
  { icon: Target, title: "Elige una tarea útil", text: "Tu ruta te propone el siguiente paso y por qué importa." },
  { icon: Bot, title: "Configura tu asistente", text: "Tu asistente usa tu contexto para ayudarte con esa tarea." },
  { icon: ClipboardCheck, title: "Prueba y registra", text: "Revisas el resultado, guardas la evidencia y decides el siguiente paso." },
];

export default async function HomePage() {
  const session = await getSession();
  const signedIn = Boolean(session);
  const cta = signedIn ? { href: "/inicio", label: "Ir a mi centro de mando" } : { href: "/login", label: "Entrar a AgenticOS" };

  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader signedIn={signedIn} />
      <InstallInvite />

      <main className="flex-1">
        <section className="brand-grid relative overflow-hidden border-b border-acero">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_115%,rgba(46,245,155,.16),transparent_70%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-negro/70" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 sm:py-28">
            <Chip tone="aviso" dot>Piloto en México · En desarrollo</Chip>
            <p className="max-w-2xl text-sm text-aviso">Acceso con Google, entrevista retomable y contexto confirmado en tu bóveda. Las rutas personalizadas y la conexión con Muse siguen pendientes; las pantallas de demostración están identificadas.</p>
            <h1 className="max-w-3xl font-display text-[44px] font-extrabold leading-[1.02] sm:text-7xl" style={{ letterSpacing: "-0.04em" }}>
              Personas + IA,<br /><span className="text-verde">creando juntas</span>
            </h1>
            <p className="max-w-2xl text-lg text-niebla">
              AgenticOS by Softvibes es tu centro de mando para convertir trabajo real en flujos con IA, sin programar y con
              tu propio asistente.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={cta.href}>
                {cta.label} <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="#como-funciona" variant="secondary">Cómo funciona</ButtonLink>
            </div>
          </div>
        </section>

        <section aria-labelledby="que-es" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="que-es" className="font-display text-3xl font-extrabold" style={{ letterSpacing: "-0.03em" }}>
            Qué es AgenticOS
          </h2>
          <p className="mt-3 max-w-2xl text-niebla">
            Para personas que ya usan IA y quieren que les ahorre trabajo de verdad: aprendes con tu propio proyecto y terminas
            con flujos que puedes repetir y supervisar.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <Card key={title} as="article">
                <IconPlate><Icon aria-hidden className="size-5" strokeWidth={1.75} /></IconPlate>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-niebla">{text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="como-funciona" aria-labelledby="como-funciona-t" className="scroll-mt-20 border-y border-acero bg-grafito/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 id="como-funciona-t" className="font-display text-3xl font-extrabold" style={{ letterSpacing: "-0.03em" }}>
              Cómo funciona
            </h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex flex-col gap-3 rounded-[24px] border border-acero bg-grafito p-5">
                  <div className="flex items-center gap-3">
                    <IconPlate><Icon aria-hidden className="size-5" strokeWidth={1.75} /></IconPlate>
                    <span className="font-mono text-xs text-niebla">Paso {i + 1}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="text-sm text-niebla">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="tus-datos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Card className="flex flex-col gap-5 md:flex-row md:items-start">
            <IconPlate><ShieldCheck aria-hidden className="size-5" strokeWidth={1.75} /></IconPlate>
            <div className="flex flex-col gap-3">
              <h2 id="tus-datos" className="font-display text-2xl font-bold">Tus datos, bajo tu control</h2>
              <ul className="flex flex-col gap-2 text-sm text-niebla">
                <li>• Si entras con Google, solo recibimos tu nombre, correo y foto de perfil. No accedemos a tu Gmail, Drive ni Calendar.</li>
                <li>• Usamos esos datos únicamente para crear tu cuenta e identificarte. No los vendemos ni los usamos para publicidad.</li>
                <li>• Tu bóveda es privada. Tu asistente solo recibe tu contexto cuando tú lo conectas, y puedes desconectarlo cuando quieras.</li>
                <li>• Puedes pedir la eliminación de tu cuenta y tus datos en cualquier momento.</li>
              </ul>
              <p className="text-sm">
                <Link href="/privacidad" className="text-blanco underline underline-offset-2">Aviso de privacidad</Link>
                <span className="text-niebla"> · </span>
                <Link href="/terminos" className="text-blanco underline underline-offset-2">Términos y condiciones</Link>
                <span className="text-niebla"> · </span>
                <Link href="/eliminar-datos" className="text-blanco underline underline-offset-2">Eliminar mis datos</Link>
              </p>
            </div>
          </Card>
        </section>

        <section className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 pb-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-extrabold" style={{ letterSpacing: "-0.03em" }}>
            Empieza con tu propio proyecto
          </h2>
          <ButtonLink href={cta.href}>
            {cta.label} <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
