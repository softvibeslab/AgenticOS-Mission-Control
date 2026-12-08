import { ButtonLink } from "@/components/ui";

export default function WorkflowNotFound() {
  return <section className="flex flex-col items-start gap-4 py-10">
    <h1 className="font-display text-3xl font-bold">No encontramos este flujo</h1>
    <p className="text-niebla">El enlace no está disponible en tu cuenta. Puedes volver a tus flujos o crear uno nuevo.</p>
    <ButtonLink href="/playground">Volver a mis flujos</ButtonLink>
  </section>;
}
