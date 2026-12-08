import type { Metadata } from "next";
import { Card, Chip, ButtonLink, SectionTitle } from "@/components/ui";
import { ContextSummary } from "@/components/context/ContextSummary";
import { requireSession } from "@/lib/session";
import { memberContext } from "@/lib/member-context";
import { pillars } from "@/lib/context-schema";

export const metadata: Metadata = { title: "Mi bóveda" };
export default async function BovedaPage() {
  const { user } = await requireSession();
  const state = memberContext.read(user.id);
  const context = state.confirmed;
  const count = context ? pillars.filter(p => p.keys.some(k => context[k])).length : 0;
  const pending = state.revision > 0 && (!context || JSON.stringify(state.draft) !== JSON.stringify(context));
  return <>
    <header className="space-y-2">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Mi bóveda</h1>
      <p className="text-niebla">Tu contexto confirmado, guardado en tu cuenta de AgenticOS.</p>
    </header>
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h2 className="font-display text-xl font-bold">{context ? context.projectName : "Tu bóveda está vacía"}</h2>
          <p className="mt-2 text-sm text-niebla">{context ? `1 fuente · ${count} de 8 pilares con información` : "0 fuentes · Sin contexto confirmado"}</p></div>
        <ButtonLink href="/onboarding">{pending ? "Revisar borrador" : context ? "Editar contexto" : "Cuéntame tu proyecto"}</ButtonLink>
      </div>
      {pending && <p className="mt-4 text-sm text-aviso">Tienes un borrador pendiente. {context ? "Aquí seguimos mostrando tu última versión confirmada." : "Completa la revisión para incorporarlo a la bóveda."}</p>}
      <p className="mt-4 text-xs text-aviso">Sincronización con Hermes/Muse pendiente. Este guardado no comparte datos con asistentes externos.</p>
    </Card>
    {context ? <>
      <SectionTitle>8 pilares de contexto</SectionTitle>
      <ContextSummary answers={context} />
      <Card>
        <SectionTitle>Fuente del contexto</SectionTitle>
        <div className="mt-4 flex flex-wrap items-center gap-3"><h3 className="font-semibold">Entrevista: Cuéntame tu proyecto</h3><Chip>Confirmada por ti · versión {state.confirmedVersion}</Chip></div>
        <p className="mt-2 text-sm text-niebla">{state.confirmedAt && <>Confirmación: <time dateTime={state.confirmedAt}>{new Date(state.confirmedAt).toLocaleString("es-MX", { timeZone: context.timezone })}</time> ({context.timezone}). </>}Tus respuestas son la fuente; no se han verificado externamente.</p>
      </Card>
    </> : <Card><p className="text-niebla">Aquí aparecerán tus respuestas organizadas en ocho pilares cuando revises y confirmes la entrevista. No hay documentos de ejemplo ni métricas inventadas.</p></Card>}
    <p className="text-sm text-niebla">Carga de archivos y otras fuentes: próximamente.</p>
  </>;
}
