"use client";
import { Button, ButtonLink } from "@/components/ui";

export default function WorkflowError({ reset }: { reset: () => void }) {
  return <section className="flex flex-col items-start gap-4 py-10" role="alert">
    <h1 className="font-display text-3xl font-bold">No pudimos abrir el Playground</h1>
    <p className="text-niebla">Intenta de nuevo para recuperar tus flujos guardados.</p>
    <div className="flex flex-wrap gap-3"><Button onClick={reset}>Intentar de nuevo</Button><ButtonLink href="/inicio" variant="secondary">Volver a Inicio</ButtonLink></div>
  </section>;
}
