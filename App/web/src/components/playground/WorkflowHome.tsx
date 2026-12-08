"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarClock, ChevronDown, CircleAlert, GitBranch, LayoutTemplate, MousePointer2, Plus, Search, SearchX, ShieldCheck, Workflow as WorkflowIcon, Zap } from "lucide-react";
import { Button, ButtonLink, Card, Chip, IconPlate, SectionTitle } from "@/components/ui";
import type { Workflow } from "@/lib/workflow-schema";
import type { WorkflowTemplate } from "@/lib/workflow-templates";

const triggerLabels = { manual: "Bajo demanda", cron: "Programado", evento: "Por evento", webhook: "Webhook" };
const triggerIcons = { manual: MousePointer2, cron: CalendarClock, evento: Zap, webhook: Zap };
const levelNames = { 2: "Con contexto", 3: "Autónomo", 4: "Ecosistema" };

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function dateLabel(value: string) {
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: "America/Cancun" }).format(new Date(value));
}

export function WorkflowHome({ workflows, templates, loadError }: { workflows: Workflow[]; templates: WorkflowTemplate[]; loadError: boolean }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const term = normalize(query.trim());
  const visibleWorkflows = useMemo(() => workflows.filter((flow) => !term || normalize(`${flow.nombre} ${flow.descripcion}`).includes(term)), [workflows, term]);
  const filteredTemplates = useMemo(() => templates.filter((template) => (!level || template.nivel === level) && (!term || normalize(`${template.nombre} ${template.descripcion} ${template.apps.join(" ")}`).includes(term))), [templates, level, term]);
  const visibleTemplates = showAll ? filteredTemplates : filteredTemplates.slice(0, 6);

  return (
    <>
      <section aria-labelledby="playground-title" className="relative overflow-hidden rounded-[24px] border border-cristal/15 bg-grafito p-6 sm:p-8">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(var(--color-niebla) 1px, transparent 1px)", backgroundSize: "24px 24px", maskImage: "linear-gradient(to left, black, transparent)" }} />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_210px] lg:items-center">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <IconPlate><WorkflowIcon className="size-5" aria-hidden strokeWidth={1.75} /></IconPlate>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-menta">Playground · Flujos de trabajo</p>
            </div>
            <h1 id="playground-title" className="max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">Pon el trabajo rutinario en piloto automático</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-niebla">Empieza por diseñar tu flujo: elige una plantilla, conecta los pasos y guarda tu borrador. Tú decides qué sucede en cada momento.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/playground/nuevo"><Plus className="size-4" aria-hidden strokeWidth={1.75} />Nuevo flujo</ButtonLink>
              <ButtonLink href="#plantillas" variant="secondary">Explorar plantillas<ArrowRight className="size-4" aria-hidden strokeWidth={1.75} /></ButtonLink>
            </div>
          </div>
          <div aria-hidden className="hidden flex-col items-center lg:flex">
            {[{ icon: MousePointer2, label: "Elige cuándo empezar" }, { icon: GitBranch, label: "Conecta tus pasos" }, { icon: ShieldCheck, label: "Revisa el resultado" }].map(({ icon: Icon, label }, index) => (
              <div key={label} className="flex w-full flex-col items-center">
                {index > 0 && <span className="h-5 w-px bg-acero-fuerte" />}
                <div className="flex w-full items-center gap-3 rounded-xl border border-acero bg-negro/80 p-4 text-xs text-cristal">
                  <Icon className="size-4 shrink-0 text-menta" strokeWidth={1.75} />{label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-sm text-niebla">
        <span><strong className="font-semibold text-blanco">{loadError ? "—" : workflows.length}</strong> {workflows.length === 1 ? "flujo guardado" : "flujos guardados"}</span>
        <span><strong className="font-semibold text-blanco">{templates.length}</strong> plantillas del catálogo</span>
        <span className="flex items-center gap-2"><ShieldCheck className="size-4" aria-hidden strokeWidth={1.75} />Solo visibles en tu cuenta</span>
      </div>

      <label className="relative block">
        <span className="sr-only">Buscar flujos y plantillas</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-niebla" aria-hidden strokeWidth={1.75} />
        <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setShowAll(false); }} placeholder="Busca una tarea, un flujo o una app…" className="min-h-12 w-full rounded-xl border border-acero bg-grafito pl-12 pr-4 text-blanco placeholder:text-niebla focus:border-verde focus:outline-none" />
      </label>

      <section className="flex flex-col gap-4" aria-labelledby="mis-flujos-title">
        <SectionTitle aside={<Link href="/playground/nuevo" className="inline-flex min-h-11 items-center gap-1 text-cristal hover:text-verde"><Plus className="size-4" aria-hidden />Crear flujo</Link>}><span id="mis-flujos-title">Mis flujos</span></SectionTitle>
        {loadError ? (
          <Card className="flex flex-col gap-3">
            <p role="alert" className="flex items-center gap-2 text-aviso"><CircleAlert className="size-5 shrink-0" aria-hidden />No pudimos cargar tus flujos.</p>
            <p className="text-sm text-niebla">Tus borradores guardados siguen en tu cuenta. Recarga la página para intentarlo de nuevo.</p>
            <Button variant="secondary" className="self-start" onClick={() => window.location.reload()}>Volver a intentar</Button>
          </Card>
        ) : workflows.length === 0 ? (
          <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <IconPlate muted><GitBranch className="size-5" aria-hidden strokeWidth={1.75} /></IconPlate>
            <div className="flex-1">
              <h3 className="font-display text-lg font-bold">Tu primer flujo empieza aquí</h3>
              <p className="mt-1 text-sm leading-relaxed text-niebla">Crea un flujo en blanco o toma una idea del catálogo. Podrás guardarlo y retomarlo cuando quieras.</p>
            </div>
            <ButtonLink href="/playground/nuevo" variant="secondary" className="shrink-0">Crear mi primer flujo<ArrowUpRight className="size-4" aria-hidden /></ButtonLink>
          </Card>
        ) : visibleWorkflows.length === 0 ? (
          <p className="rounded-xl border border-acero p-5 text-sm text-niebla">Ninguno de tus flujos coincide con “{query}”. Prueba con otra palabra.</p>
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {visibleWorkflows.map((flow) => {
              const TriggerIcon = triggerIcons[flow.trigger.tipo];
              return (
                <Link key={flow.id} href={`/playground/${encodeURIComponent(flow.id)}`} className="group flex flex-col gap-4 rounded-[20px] border border-acero bg-grafito p-5 transition-colors hover:border-cristal/40">
                  <div className="flex items-center justify-between gap-3"><IconPlate muted><GitBranch className="size-5" aria-hidden strokeWidth={1.75} /></IconPlate><Chip tone="neutro">Borrador</Chip></div>
                  <div><h3 className="break-words font-display text-lg font-bold group-hover:text-cristal">{flow.nombre}</h3><p className="mt-1 line-clamp-2 break-words text-sm leading-relaxed text-niebla">{flow.descripcion || "Abre tu flujo para configurar los pasos y describir el resultado que buscas."}</p></div>
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-niebla"><span className="flex items-center gap-1.5"><TriggerIcon className="size-3.5" aria-hidden />{triggerLabels[flow.trigger.tipo]}</span><span>{flow.nodes.length} {flow.nodes.length === 1 ? "paso" : "pasos"}</span><span>Guardado el {dateLabel(flow.updated_at)}</span><ArrowUpRight className="ml-auto size-4 text-cristal" aria-hidden /></div>
                </Link>
              );
            })}
          </div>
        )}
        <p className="px-1 text-xs leading-relaxed text-niebla">Los flujos se guardan como borradores. La ejecución automática y el Copiloto estarán disponibles al conectar Hermes.</p>
      </section>

      <section id="plantillas" aria-labelledby="plantillas-title" className="flex scroll-mt-24 flex-col gap-4 pt-2">
        <SectionTitle aside={`${filteredTemplates.length} ${filteredTemplates.length === 1 ? "plantilla" : "plantillas"}`}><span id="plantillas-title">Empezar desde una plantilla</span></SectionTitle>
        <p className="-mt-2 max-w-2xl text-sm leading-relaxed text-niebla">Ideas del catálogo para adaptarlas a tu negocio. Cada plantilla abre una propuesta inicial que puedes editar; sus apps y acciones todavía necesitan configuración.</p>
        <div className="flex flex-wrap gap-2" aria-label="Filtrar plantillas por nivel">
          {[0, 2, 3, 4].map((value) => <button key={value} type="button" aria-pressed={level === value} onClick={() => { setLevel(value); setShowAll(false); }} className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${level === value ? "border-cristal/40 bg-bosque text-cristal" : "border-acero bg-grafito text-niebla hover:text-blanco"}`}>{value === 0 ? "Todos los niveles" : `N${value} · ${levelNames[value as keyof typeof levelNames]}`}</button>)}
        </div>
        <p className="sr-only" role="status">{filteredTemplates.length} plantillas encontradas.</p>
        {visibleTemplates.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 py-10 text-center"><SearchX className="size-7 text-niebla" aria-hidden /><h3 className="font-display text-lg font-bold">No encontramos esa plantilla</h3><p className="max-w-md text-sm text-niebla">Prueba con otra tarea o muestra todos los niveles.</p><Button variant="secondary" onClick={() => { setQuery(""); setLevel(0); }}>Limpiar filtros</Button></Card>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {visibleTemplates.map((template) => {
              const TriggerIcon = triggerIcons[template.trigger];
              return (
                <Card key={template.id} as="article" className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2"><span className="inline-flex items-center gap-2 text-xs font-medium text-menta"><TriggerIcon className="size-4" aria-hidden strokeWidth={1.75} />{triggerLabels[template.trigger]}</span><Chip tone="neutro">Nivel {template.nivel}</Chip></div>
                  <div><h3 className="font-display text-lg font-bold leading-snug">{template.nombre}</h3><p className="mt-2 text-sm leading-relaxed text-niebla">{template.descripcion}</p></div>
                  {template.apps.length > 0 && <p className="text-xs text-niebla"><span className="font-medium text-cristal">Apps sugeridas:</span> {template.apps.join(" · ")}</p>}
                  <Link href={`/playground/nuevo?plantilla=${encodeURIComponent(template.id)}`} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-cristal hover:text-verde"><LayoutTemplate className="size-4" aria-hidden strokeWidth={1.75} />Configurar plantilla<ArrowRight className="size-4" aria-hidden strokeWidth={1.75} /></Link>
                </Card>
              );
            })}
          </div>
        )}
        {filteredTemplates.length > 6 && <Button variant="secondary" className="self-center" onClick={() => setShowAll(!showAll)}>{showAll ? "Ver menos plantillas" : `Ver las ${filteredTemplates.length} plantillas`}<ChevronDown className={`size-4 transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden /></Button>}
      </section>
    </>
  );
}
