import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Lock, Route as RouteIcon, Waypoints } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { getSession } from "@/lib/session";
import { emailDeliveryEnabled, googleEnabled } from "@/lib/auth-config";
import { LoginForm } from "./LoginForm";
import { InstallInvite } from "@/components/pwa/InstallInvite";

export const metadata: Metadata = { title: "Iniciar sesión" };

const benefits = [
  { icon: Lock, text: "Tu bóveda privada" },
  { icon: RouteIcon, text: "Tu ruta por niveles" },
  { icon: Waypoints, text: "Conecta tu Muse por MCP" },
];

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  if (await getSession()) redirect(safeNext(next));

  return (
    <div className="flex min-h-dvh flex-col"><InstallInvite /><div className="grid flex-1 md:grid-cols-[1.2fr_1fr]">
      <section className="brand-grid relative hidden overflow-hidden p-12 md:flex md:flex-col md:justify-between">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_110%,rgba(46,245,155,.18),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-negro/70" />
        <div className="relative"><Logo size="lg" /></div>
        <div className="relative max-w-xl">
          <h1 className="font-display text-6xl font-extrabold leading-[1.02]" style={{ letterSpacing: "-0.04em" }}>
            Personas + IA,<br /><span className="text-verde">creando juntas</span>
          </h1>
          <p className="mt-6 text-lg text-niebla">Tu centro de mando para convertir trabajo real en flujos con IA, con tu propio asistente.</p>
          <ul className="mt-8 flex flex-col gap-3">
            {benefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-blanco">
                <span className="grid size-9 place-items-center rounded-[12px] border border-cristal/15 bg-grafito text-verde"><Icon aria-hidden className="size-[18px]" strokeWidth={1.75} /></span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-niebla">© Softvibes · AgenticOS</p>
      </section>

      <section className="flex flex-col items-center justify-center gap-6 px-4 py-10 md:px-12">
        <div className="flex flex-col items-center gap-4 text-center md:hidden">
          <Logo size="md" stacked />
          <h1 className="font-display text-[28px] font-extrabold leading-tight">
            Personas + IA, <span className="text-verde">creando juntas</span>
          </h1>
        </div>
        <LoginForm
          next={safeNext(next)}
          googleEnabled={googleEnabled}
          emailDelivery={emailDeliveryEnabled}
          initialError={error ? "No pudimos completar el acceso. Intenta de nuevo." : undefined}
        />
      </section>
    </div></div>
  );
}

/** Only allow internal redirect targets. */
function safeNext(next?: string) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/inicio";
}
