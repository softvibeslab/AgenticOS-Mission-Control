import type { Metadata } from "next";
import { ArrowRight, Check, CircleDashed } from "lucide-react";
import { Card, Chip, ButtonLink, SectionTitle } from "@/components/ui";
import { requireSession } from "@/lib/session";
import { firstName } from "@/lib/display-name";
import { memberContext } from "@/lib/member-context";
import { steps } from "@/lib/context-schema";
import { InstallInvite } from "@/components/pwa/InstallInvite";

export const metadata: Metadata = { title: "Inicio" };
export default async function InicioPage() {
  const { user } = await requireSession();
  const state = memberContext.read(user.id);
  const context = state.confirmed;
  const hasDraft = state.revision > 0 && (!context || JSON.stringify(state.draft) !== JSON.stringify(context));
  return <>
    <InstallInvite />
    <header className="space-y-2">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Hola, {context?.preferredName || firstName(user)}</h1>
      <p className="break-words text-lg">{context?.projectName || "Empecemos con tu proyecto"}</p>
      <p className="whitespace-pre-wrap break-words text-niebla">{context ? `Tu objetivo: ${context.goal}` : "Cuéntanos qué haces y qué quieres mejorar. Tú revisas y confirmas lo que guardamos."}</p>
    </header>
    <Card highlight>
      <Chip tone={context && !hasDraft ? "verde" : "aviso"}>{hasDraft ? "Borrador pendiente de confirmar" : context ? "Contexto guardado" : "Tu primer paso"}</Chip>
      <h2 className="mt-4 font-display text-2xl font-bold">{hasDraft ? "Retoma tu entrevista" : context ? "Tu proyecto ya tiene contexto" : "Cuéntame tu proyecto"}</h2>
      <p className="mt-2 text-niebla">{hasDraft ? `Continúa en el paso ${state.step + 1}: ${steps[state.step]}. Tu último guardado está en tu cuenta.` : context ? "Puedes consultar y corregir tu contexto. La ruta personalizada y la conexión con Muse todavía no están disponibles." : "Una entrevista breve sobre tu trabajo, tus objetivos y una tarea concreta. Puedes guardar y continuar después."}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <ButtonLink href="/onboarding">{hasDraft ? "Continuar entrevista" : context ? "Editar mi contexto" : "Empezar entrevista"}<ArrowRight aria-hidden className="size-4" /></ButtonLink>
        {context && <ButtonLink href="/boveda" variant="secondary">Ver Mi bóveda</ButtonLink>}
      </div>
    </Card>
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <SectionTitle>Tu tarea elegida</SectionTitle>
        <p className="mt-3 whitespace-pre-wrap break-words">{context?.task || "Todavía no has confirmado una tarea."}</p>
        <p className="mt-3 text-sm text-niebla">{context ? "Fuente: tus respuestas confirmadas. No es una recomendación generada por IA." : "La elegiremos contigo durante la entrevista."}</p>
      </Card>
      <Card>
        <SectionTitle>Empieza aquí</SectionTitle>
        <ul className="mt-4 space-y-3 text-sm">
          <li className="flex gap-2"><Check aria-hidden className="size-4 text-verde" />Cuenta creada</li>
          <li className="flex gap-2">{context ? <Check aria-hidden className="size-4 text-verde" /> : <CircleDashed aria-hidden className="size-4 text-aviso" />}{context ? "Contexto confirmado por ti" : "Entrevista y confirmación pendientes"}</li>
          <li className="flex gap-2"><CircleDashed aria-hidden className="size-4 text-aviso" />Conexión con Muse: pendiente</li>
          <li className="flex gap-2"><CircleDashed aria-hidden className="size-4 text-aviso" />Primera consulta de Muse: sin realizar</li>
        </ul>
      </Card>
    </div>
    <Card>
      <SectionTitle>Lo que sigue</SectionTitle>
      <p className="mt-3 text-niebla">Diagnóstico, casos de uso personalizados y podcast: todavía no generados. Guardar contexto no equivale a completar una misión ni a verificar un nivel.</p>
    </Card>
  </>;
}
