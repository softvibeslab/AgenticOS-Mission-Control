import type { Metadata } from "next";
import { ArrowRight, Check, CheckCircle2, Circle, Compass, Lock, Network, Sparkles, Zap, BadgeCheck } from "lucide-react";
import { Card, Chip, Button, PageHeader, SectionTitle, IconPlate } from "@/components/ui";
import { activeMission, levels, member, type LevelStatus } from "@/lib/sample-data";

export const metadata: Metadata = { title: "Mi ruta" };

const levelIcon = { curioso: Compass, "con-contexto": Sparkles, autonomo: Zap, ecosistema: Network } as const;

const statusChip: Record<LevelStatus, { label: string; tone: "verde" | "neutro" | "aviso"; icon?: typeof Check }> = {
  completado: { label: "Completado", tone: "verde", icon: Check },
  en_curso: { label: "En curso", tone: "verde" },
  proximo: { label: "Próximo paso", tone: "neutro", icon: Lock },
  bloqueado: { label: "Bloqueado", tone: "neutro", icon: Lock },
};

export default function RutaPage() {
  const current = member.level.index;
  return (
    <>
      <PageHeader title="Mi ruta" subtitle="Tu progreso hacia la delegación con IA" />

      <Card>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-niebla">Nivel actual</p>
            <h2 className="font-display text-2xl font-extrabold">{member.level.name}</h2>
          </div>
          <Chip tone="neutro">Provisional</Chip>
        </div>
        <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Avance por nivel">
          {levels.map((l, i) => {
            const pct = Math.round((l.done / l.total) * 100);
            return (
              <li key={l.id} className="flex flex-col gap-2">
                <span className="relative h-2 overflow-hidden rounded-full bg-acero" role="img" aria-label={`${l.name}: ${l.done} de ${l.total} misiones`}>
                  <span className="absolute inset-y-0 left-0 rounded-full bg-verde" style={{ width: `${pct}%` }} />
                </span>
                <span className={`truncate text-xs ${i === current ? "font-semibold text-blanco" : i < current ? "text-verde" : "text-niebla"}`}>{l.name}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 flex items-start gap-2 text-sm text-niebla"><BadgeCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-verde" strokeWidth={1.75} />{member.level.basis}. El avance viene de misiones registradas; un reporte de tu asistente no lo verifica por sí solo.</p>
      </Card>

      <Card highlight as="article">
        <div className="flex items-center justify-between gap-3">
          <Chip dot>Misión activa</Chip>
          <span className="text-sm text-niebla">Nivel {member.level.name}</span>
        </div>
        <h2 className="mt-4 font-display text-xl font-extrabold leading-snug sm:text-2xl">{activeMission.title}</h2>
        <ul className="mt-4 divide-y divide-acero rounded-[16px] border border-acero">
          {activeMission.steps.map((s) => (
            <li key={s.label} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span className="flex items-center gap-3">
                {s.state === "listo" ? <CheckCircle2 aria-hidden className="size-5 text-verde" strokeWidth={1.75} /> : <Circle aria-hidden className="size-5 text-niebla" strokeWidth={1.75} />}
                {s.label}
              </span>
              <span className={s.state === "listo" ? "text-verde" : "text-aviso"}>{s.state === "listo" ? "Listo" : s.state}</span>
            </li>
          ))}
        </ul>
        <Button className="mt-5 w-full">Continuar mi misión <ArrowRight aria-hidden className="size-4" strokeWidth={2} /></Button>
      </Card>

      <section className="flex flex-col gap-4" aria-labelledby="mundos">
        <SectionTitle aside={`${levels.length} niveles`}><span id="mundos">Mundos de aprendizaje</span></SectionTitle>
        <ul className="grid gap-4 md:grid-cols-2">
          {levels.map((l) => {
            const Icon = levelIcon[l.id as keyof typeof levelIcon];
            const chip = statusChip[l.status];
            const locked = l.status === "bloqueado" || l.status === "proximo";
            return (
              <li key={l.id}>
                <Card as="article" highlight={l.status === "en_curso"} className={locked ? "opacity-80" : ""}>
                  <div className="flex items-start gap-4">
                    <IconPlate muted={locked}><Icon aria-hidden className="size-5" strokeWidth={1.75} /></IconPlate>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold">{l.name}</h3>
                          <p className="text-sm text-niebla">{l.done}/{l.total} misiones</p>
                        </div>
                        <Chip tone={chip.tone} dot={l.status === "en_curso"}>
                          {chip.icon && <chip.icon aria-hidden className="size-3.5" strokeWidth={1.75} />}{chip.label}
                        </Chip>
                      </div>
                      <p className={`mt-3 text-sm ${locked ? "text-niebla" : "text-blanco"}`}>{l.description}</p>
                    </div>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
