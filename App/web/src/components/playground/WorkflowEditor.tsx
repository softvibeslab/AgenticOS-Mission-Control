"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Background, BackgroundVariant, Controls, Handle, MarkerType, Position, ReactFlow, type Connection, type Node, type NodeChange, type NodeProps } from "@xyflow/react";
import { ArrowLeft, ArrowRight, Bot, Braces, Check, CircleAlert, Download, GitBranch, Hand, Layers, Link2, LoaderCircle, LockKeyhole, Play, Plus, Redo2, Save, ShieldCheck, Sparkles, Trash2, Undo2, WandSparkles, Wrench, Zap, type LucideIcon } from "lucide-react";
import { Button, Chip } from "@/components/ui";
import { NODE_TYPES, parseWorkflowDraft, type Workflow, type WorkflowDraft, type WorkflowNode } from "@/lib/workflow-schema";
import "@xyflow/react/dist/style.css";
import "./playground.css";

type Kind = WorkflowNode["tipo"];
const icons: Record<Kind | "trigger", LucideIcon> = { trigger: Zap, agente: Bot, accion_app: Link2, herramienta: Wrench, http: ArrowRight, codigo: Braces, subflujo: Layers, memoria: LockKeyhole, condicion: GitBranch, transformar: WandSparkles, aprobacion: ShieldCheck };
const triggerNames: Record<WorkflowDraft["trigger"]["tipo"], string> = { manual: "Bajo demanda", cron: "Programado", evento: "Evento de una app", webhook: "Webhook" };
type Field = { key: string; label: string; hint?: string; multiline?: boolean };
const configFields: Record<Kind, Field[]> = {
  agente: [{ key: "prompt", label: "Instrucciones del agente", multiline: true, hint: "¿Qué debe hacer y qué resultado esperas?" }],
  accion_app: [{ key: "app", label: "App", hint: "Por ejemplo: gmail" }, { key: "tool", label: "Acción", hint: "Identificador de la acción en Composio" }, { key: "params", label: "Parámetros (JSON)", multiline: true }],
  herramienta: [{ key: "tool", label: "Herramienta" }, { key: "instrucciones", label: "Instrucciones", multiline: true }],
  http: [{ key: "url", label: "URL", hint: "https://…" }, { key: "method", label: "Método", hint: "GET, POST…" }, { key: "body", label: "Contenido de la solicitud", multiline: true }],
  codigo: [{ key: "language", label: "Lenguaje" }, { key: "code", label: "Código", multiline: true }],
  subflujo: [{ key: "workflow_id", label: "ID del flujo" }],
  memoria: [{ key: "consulta", label: "Qué contexto recuperar", multiline: true }],
  condicion: [{ key: "expresion", label: "Condición", multiline: true, hint: "Describe cuándo debe seguir cada camino" }],
  transformar: [{ key: "instrucciones", label: "Cómo transformar el resultado", multiline: true }],
  aprobacion: [{ key: "mensaje", label: "Qué debe revisar la persona", multiline: true }],
};
const triggerFields: Record<WorkflowDraft["trigger"]["tipo"], Field[]> = {
  manual: [], cron: [{ key: "cron", label: "Horario (cron)", hint: "0 7 * * *" }, { key: "timezone", label: "Zona horaria", hint: "America/Cancun" }],
  evento: [{ key: "app", label: "App" }, { key: "evento", label: "Evento que inicia el flujo" }],
  webhook: [{ key: "ruta", label: "Nombre del webhook", hint: "Se asignará una URL al conectar la ejecución" }],
};
type CanvasNode = Node<{ nombre: string; tipo: Kind | "trigger"; detail: string }, "workflow">;
function WorkflowCard({ data, selected }: NodeProps<CanvasNode>) {
  const Icon = icons[data.tipo];
  return <div className={`w-[236px] rounded-2xl border bg-grafito shadow-lg ${selected ? "border-verde" : "border-acero-fuerte/60"}`}>
    {data.tipo !== "trigger" && <Handle type="target" position={Position.Top} />}
    <div className="flex items-center gap-3 border-b border-acero px-4 py-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-cristal/15 bg-grafito-alto text-cristal"><Icon className="size-4" strokeWidth={1.75} /></span>
      <div className="min-w-0"><p className="text-[10px] uppercase tracking-wider text-niebla">{data.tipo === "trigger" ? "Disparador" : NODE_TYPES[data.tipo]}</p><p className="truncate text-sm font-semibold" title={data.nombre}>{data.nombre || "Sin nombre"}</p></div>
    </div>
    <p className="truncate px-4 py-3 text-xs text-niebla">{data.detail}</p>
    <Handle type="source" position={Position.Bottom} />
  </div>;
}
const nodeTypes = { workflow: WorkflowCard };
type History = { draft: WorkflowDraft; past: WorkflowDraft[]; future: WorkflowDraft[] };
const fingerprint = (draft: WorkflowDraft) => JSON.stringify(draft);

export function WorkflowEditor({ accountId, initialDraft, initialWorkflow }: { accountId: string; initialDraft: WorkflowDraft; initialWorkflow?: Workflow }) {
  const router = useRouter();
  const [history, setHistory] = useState<History>({ draft: initialDraft, past: [], future: [] });
  const draft = history.draft;
  const [saved, setSaved] = useState<Workflow | undefined>(initialWorkflow);
  const [savedFingerprint, setSavedFingerprint] = useState(initialWorkflow ? fingerprint(initialDraft) : "");
  const [selectedId, setSelectedId] = useState("__trigger__");
  const [mode, setMode] = useState<"manual" | "copiloto">("manual");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState(false);
  const [from, setFrom] = useState("__trigger__");
  const [to, setTo] = useState("");
  const [condition, setCondition] = useState("");
  const dragStart = useRef<WorkflowDraft | null>(null);
  const inFlight = useRef(false);
  const mounted = useRef(true);
  const dirty = fingerprint(draft) !== savedFingerprint;
  const selected = draft.nodes.find(n => n.id === selectedId);
  const activeId = selected?.id ?? "__trigger__";
  const validFrom = from === "__trigger__" || draft.nodes.some(n => n.id === from) ? from : "__trigger__";
  const validTo = draft.nodes.some(n => n.id === to) ? to : "";

  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  useEffect(() => {
    if (!dirty) return;
    const unload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const anchor = (event.target as Element)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const target = new URL(anchor.href, location.href);
      if (target.origin === location.origin && target.pathname === location.pathname && target.search === location.search) return;
      if (!window.confirm("Tienes cambios sin guardar. ¿Quieres salir y descartarlos?")) { event.preventDefault(); event.stopPropagation(); }
    };
    // Same-document browser Back/Forward does not fire beforeunload. Modern
    // Navigation API lets us cancel it before the editor is unmounted.
    const navigation = (window as Window & { navigation?: EventTarget }).navigation;
    const traverse = (event: Event) => {
      const navigationEvent = event as Event & { navigationType: string; hashChange: boolean; destination: { sameDocument: boolean } };
      if (navigationEvent.navigationType !== "traverse" || navigationEvent.hashChange || !navigationEvent.destination.sameDocument || !event.cancelable) return;
      if (!window.confirm("Tienes cambios sin guardar. ¿Quieres salir y descartarlos?")) event.preventDefault();
    };
    window.addEventListener("beforeunload", unload);
    document.addEventListener("click", navigate, true);
    navigation?.addEventListener("navigate", traverse);
    return () => { window.removeEventListener("beforeunload", unload); document.removeEventListener("click", navigate, true); navigation?.removeEventListener("navigate", traverse); };
  }, [dirty]);

  function change(update: (current: WorkflowDraft) => WorkflowDraft, checkpoint = true) {
    setMessage("");
    setHistory(current => {
      const next = update(current.draft);
      if (fingerprint(next) === fingerprint(current.draft)) return current;
      return { draft: next, past: checkpoint ? [...current.past, current.draft].slice(-60) : current.past, future: [] };
    });
  }
  function undo() {
    setMessage("");
    setHistory(s => s.past.length ? { draft: s.past[s.past.length - 1], past: s.past.slice(0, -1), future: [s.draft, ...s.future] } : s);
  }
  function redo() {
    setMessage("");
    setHistory(s => s.future.length ? { draft: s.future[0], past: [...s.past, s.draft], future: s.future.slice(1) } : s);
  }
  function connect(connection: Pick<Connection, "source" | "target">, cond?: string) {
    if (!connection.source || !connection.target) return;
    const edge = { id: crypto.randomUUID(), from: connection.source, to: connection.target, ...(cond?.trim() ? { cond: cond.trim() } : {}) };
    if (draft.edges.some(e => e.from === edge.from && e.to === edge.to)) { setError("Estos pasos ya están conectados."); return; }
    try {
      parseWorkflowDraft({ ...draft, edges: [...draft.edges, edge] });
      change(d => ({ ...d, edges: [...d.edges, edge] }));
      setError(""); setCondition("");
    } catch (e) { setError(e instanceof Error ? e.message : "No se pudo conectar estos pasos."); }
  }
  function addNode(tipo: Kind) {
    if (draft.nodes.length >= 80) return;
    const id = crypto.randomUUID();
    const source = activeId;
    const node: WorkflowNode = { id, tipo, nombre: NODE_TYPES[tipo], position: { x: 0, y: Math.max(0, ...draft.nodes.map(n => n.position.y)) + 180 }, config: {} };
    change(d => ({ ...d, nodes: [...d.nodes, node], edges: d.edges.length < 160 ? [...d.edges, { id: crypto.randomUUID(), from: source, to: id }] : d.edges }));
    setSelectedId(id); setError("");
  }
  function removeNode(id: string) {
    change(d => ({ ...d, nodes: d.nodes.filter(n => n.id !== id), edges: d.edges.filter(e => e.from !== id && e.to !== id) }));
    setSelectedId("__trigger__");
  }
  function updateConfig(key: string, value: string) {
    if (activeId === "__trigger__") change(d => ({ ...d, trigger: { ...d.trigger, config: { ...d.trigger.config, [key]: value } } }));
    else change(d => ({ ...d, nodes: d.nodes.map(n => n.id === activeId ? { ...n, config: { ...n.config, [key]: value } } : n) }));
  }
  function onNodesChange(changes: NodeChange<CanvasNode>[]) {
    const moves = changes.filter(c => c.type === "position");
    if (!moves.length) return;
    change(d => ({ ...d, nodes: d.nodes.map(n => { const move = moves.find(c => c.id === n.id); return move?.position ? { ...n, position: move.position } : n; }) }), !dragStart.current);
  }
  async function save() {
    if (inFlight.current) return;
    let validated: WorkflowDraft;
    try { validated = parseWorkflowDraft(draft); }
    catch (e) { setError(e instanceof Error ? e.message : "Revisa el flujo."); return; }
    inFlight.current = true; setSaving(true); setError(""); setMessage("");
    try {
      const response = await fetch(saved ? `/api/workflows/${saved.id}` : "/api/workflows", {
        method: saved ? "PUT" : "POST", headers: { "Content-Type": "application/json", "X-Workflow-Account": accountId },
        body: JSON.stringify({ draft: validated, ...(saved ? { version: saved.version } : {}) }),
      });
      const result = await response.json();
      if (!response.ok) { setConflict(response.status === 409); throw new Error(result.error ?? "No se pudo guardar el flujo."); }
      const workflow: Workflow = result.workflow;
      setSaved(workflow); setSavedFingerprint(fingerprint(draft)); setConflict(false);
      setMessage(`Borrador guardado · versión ${workflow.version}`);
      if (!saved && mounted.current) router.replace(`/playground/${workflow.id}`);
    } catch (e) { setError(e instanceof Error ? e.message : "No pudimos guardar. Tus cambios siguen aquí; intenta de nuevo."); }
    finally { inFlight.current = false; setSaving(false); }
  }
  function download() {
    const blob = new Blob([JSON.stringify({ ...draft, estado: "borrador", version: saved?.version ?? 1 }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = `flujo-${saved?.id ?? "borrador"}.json`; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const nodes = useMemo<CanvasNode[]>(() => {
    const focused = draft.nodes.some(n => n.id === selectedId) ? selectedId : "__trigger__";
    return [
      { id: "__trigger__", type: "workflow", position: { x: 0, y: 0 }, data: { nombre: triggerNames[draft.trigger.tipo], tipo: "trigger", detail: "Aquí empieza tu flujo" }, draggable: false, deletable: false, selected: focused === "__trigger__" },
      ...draft.nodes.map(n => ({ id: n.id, type: "workflow" as const, position: n.position, data: { nombre: n.nombre, tipo: n.tipo, detail: n.config.prompt || n.config.mensaje || n.config.app || "Selecciona para configurar" }, selected: n.id === focused })),
    ];
  }, [draft.nodes, draft.trigger.tipo, selectedId]);
  const edges = useMemo(() => draft.edges.map(e => ({ id: e.id, source: e.from, target: e.to, label: e.cond, type: "smoothstep", markerEnd: { type: MarkerType.ArrowClosed }, labelStyle: { fill: "var(--color-blanco)", fontSize: 11 }, labelBgStyle: { fill: "var(--color-grafito)" } })), [draft.edges]);
  const currentConfig = activeId === "__trigger__" ? draft.trigger.config : selected?.config ?? {};
  const fields = activeId === "__trigger__" ? triggerFields[draft.trigger.tipo] : selected ? configFields[selected.tipo] : [];
  const stepName = (id: string) => id === "__trigger__" ? "Disparador" : draft.nodes.find(n => n.id === id)?.nombre || "Paso";

  return <div className="flex min-w-0 flex-col gap-5">
    <Link href="/playground" className="flex w-fit items-center gap-2 text-sm text-niebla hover:text-blanco"><ArrowLeft className="size-4" /> Todos mis flujos</Link>
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div><div className="mb-2 flex items-center gap-2"><span className="text-xs font-semibold uppercase tracking-[.18em] text-niebla">Playground</span><Chip tone="neutro">Borrador</Chip></div><h1 className="font-display text-2xl font-bold sm:text-3xl">{saved ? "Edita tu flujo" : "Un nuevo flujo, paso a paso"}</h1><p className="mt-2 text-sm text-niebla">Conecta los pasos y define qué debe hacer cada uno.</p></div>
      <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={download} aria-label="Descargar borrador JSON"><Download className="size-4" /> Exportar</Button><Button onClick={save} disabled={saving || (!dirty && !!saved)}>{saving ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}{saving ? "Guardando…" : "Guardar"}</Button></div>
    </div>
    <div className="min-h-5 text-sm" role="status" aria-live="polite">{message ? <span className="flex items-center gap-2 text-cristal"><Check className="size-4" />{message}</span> : <span className="text-niebla">{dirty ? "Cambios sin guardar" : `Guardado · versión ${saved?.version ?? 1}`}</span>}</div>
    {error && <div role="alert" className="rounded-xl border border-error/40 bg-error/10 p-4 text-sm text-error"><p className="flex gap-2"><CircleAlert className="mt-0.5 size-4 shrink-0" />{error}</p>{conflict && <div className="mt-3 flex flex-wrap gap-2"><Button variant="secondary" onClick={download}>Exportar mis cambios</Button><Button variant="secondary" onClick={() => { if (window.confirm("¿Recargar y descartar los cambios locales? Puedes exportarlos primero.")) window.location.reload(); }}>Recargar versión del servidor</Button></div>}</div>}
    {draft.origen_ficha && <p className="rounded-xl border border-acero bg-grafito px-4 py-3 text-sm text-niebla">Plantilla {draft.origen_ficha} · Este es un punto de partida. Revisa los pasos y configura tus apps antes de ejecutarlo.</p>}
    <fieldset disabled={saving} className="grid min-w-0 gap-4 rounded-2xl border border-acero bg-grafito p-4 sm:grid-cols-2">
      <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="workflow-name">Nombre del flujo<input id="workflow-name" className="workflow-field" value={draft.nombre} maxLength={120} onChange={e => change(d => ({ ...d, nombre: e.target.value }))} placeholder="Por ejemplo: Preparar mi resumen del día" /></label>
      <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="workflow-description">Qué quieres conseguir<input id="workflow-description" className="workflow-field" value={draft.descripcion} maxLength={2000} onChange={e => change(d => ({ ...d, descripcion: e.target.value }))} placeholder="Describe el resultado que necesitas" /></label>
    </fieldset>
    <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
      <section aria-label="Editor visual del flujo" className="min-w-0 overflow-hidden rounded-2xl border border-acero">
        <div className="flex items-center justify-between gap-2 border-b border-acero bg-grafito px-3 py-2"><div className="flex gap-1"><Button variant="ghost" className="px-3" aria-label="Deshacer" disabled={saving || !history.past.length} onClick={undo}><Undo2 className="size-4" /></Button><Button variant="ghost" className="px-3" aria-label="Rehacer" disabled={saving || !history.future.length} onClick={redo}><Redo2 className="size-4" /></Button></div><span className="text-xs text-niebla">{draft.nodes.length} pasos · {draft.edges.length} conexiones</span></div>
        <div className="workflow-canvas h-[430px] sm:h-[580px]">
          <ReactFlow<CanvasNode> nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodesChange={onNodesChange} onNodeClick={(_, node) => { setSelectedId(node.id); setMode("manual"); }} onConnect={connect} nodesDraggable={!saving} nodesConnectable={!saving} deleteKeyCode={null} fitView fitViewOptions={{ padding: 0.4, maxZoom: 1 }} minZoom={0.15} maxZoom={1.5} colorMode="dark"
            onNodeDragStart={() => { dragStart.current = draft; }}
            onNodeDragStop={() => { const start = dragStart.current; dragStart.current = null; if (start) setHistory(s => fingerprint(start) === fingerprint(s.draft) ? s : { ...s, past: [...s.past, start].slice(-60), future: [] }); }}
            ariaLabelConfig={{ "controls.zoomIn.ariaLabel": "Acercar", "controls.zoomOut.ariaLabel": "Alejar", "controls.fitView.ariaLabel": "Ver todo el flujo", "controls.interactive.ariaLabel": "Alternar interacción" }}>
            <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="var(--color-acero-fuerte)" /><Controls showInteractive={false} />
          </ReactFlow>
        </div>
        <p className="border-t border-acero bg-grafito px-4 py-3 text-xs leading-relaxed text-niebla">Arrastra entre los puntos para conectar pasos. También puedes usar los selectores de «Conexiones entre pasos».</p>
      </section>
      <aside className="flex min-w-0 flex-col gap-4 rounded-2xl border border-acero bg-grafito p-4" aria-label="Configuración del flujo">
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-acero p-1" aria-label="Modo del editor">{(["manual", "copiloto"] as const).map(tab => <button key={tab} onClick={() => setMode(tab)} aria-pressed={mode === tab} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold ${mode === tab ? "bg-grafito-alto text-blanco" : "text-niebla"}`}>{tab === "manual" ? <Hand className="size-4" /> : <Sparkles className="size-4" />}{tab === "manual" ? "Manual" : "Copiloto"}</button>)}</div>
        {mode === "copiloto" ? <div className="flex flex-col items-start gap-4 py-6"><Sparkles className="size-8 text-cristal" /><h2 className="font-display text-xl font-bold">Diseña con tus palabras</h2><p className="text-sm leading-relaxed text-niebla">El Copiloto estará disponible cuando Hermes esté conectado. Por ahora puedes armar y guardar tu flujo en modo Manual.</p><Chip tone="neutro">Pendiente de conexión</Chip><Button variant="secondary" onClick={() => setMode("manual")}>Volver a Manual</Button></div> : <fieldset disabled={saving} className="flex min-w-0 flex-col gap-5">
          <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="workflow-selected-step">Configurar paso<select id="workflow-selected-step" className="workflow-field" value={selected ? selectedId : "__trigger__"} onChange={e => setSelectedId(e.target.value)}><option value="__trigger__">Disparador</option>{draft.nodes.map(n => <option key={n.id} value={n.id}>{n.nombre || "Sin nombre"}</option>)}</select></label>
          {(selectedId === "__trigger__" || !selected) ? <label className="flex flex-col gap-2 text-sm" htmlFor="workflow-trigger">Cuándo empieza<select id="workflow-trigger" className="workflow-field" value={draft.trigger.tipo} onChange={e => change(d => ({ ...d, trigger: { tipo: e.target.value as WorkflowDraft["trigger"]["tipo"], config: {} } }))}>{Object.entries(triggerNames).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label> : <label className="flex flex-col gap-2 text-sm" htmlFor="workflow-step-name">Nombre del paso<input id="workflow-step-name" className="workflow-field" maxLength={120} value={selected.nombre} onChange={e => change(d => ({ ...d, nodes: d.nodes.map(n => n.id === selectedId ? { ...n, nombre: e.target.value } : n) }))} /></label>}
          {fields.map(field => <label key={`${selectedId}-${field.key}`} className="flex flex-col gap-2 text-sm" htmlFor={`step-${field.key}`}>{field.label}{field.multiline ? <textarea id={`step-${field.key}`} className="workflow-field min-h-28 resize-y" maxLength={8000} value={currentConfig[field.key] ?? ""} placeholder={field.hint} onChange={e => updateConfig(field.key, e.target.value)} /> : <input id={`step-${field.key}`} className="workflow-field" maxLength={8000} value={currentConfig[field.key] ?? ""} placeholder={field.hint} onChange={e => updateConfig(field.key, e.target.value)} />}</label>)}
          {selected && <Button variant="danger" onClick={() => removeNode(selected.id)}><Trash2 className="size-4" /> Quitar este paso</Button>}
          <div className="border-t border-acero pt-4"><h2 className="mb-3 text-sm font-semibold">Añadir un paso</h2><div className="grid grid-cols-2 gap-2">{Object.entries(NODE_TYPES).map(([kind, label]) => { const Icon = icons[kind as Kind]; return <button key={kind} disabled={draft.nodes.length >= 80} onClick={() => addNode(kind as Kind)} className="flex min-h-12 items-center gap-2 rounded-xl border border-acero px-2 py-2 text-left text-xs hover:border-acero-fuerte disabled:opacity-50"><Icon className="size-4 shrink-0 text-cristal" strokeWidth={1.75} />{label}</button>; })}</div></div>
        </fieldset>}
      </aside>
    </div>
    <details className="rounded-2xl border border-acero bg-grafito p-4"><summary className="cursor-pointer text-sm font-semibold">Conexiones entre pasos ({draft.edges.length})</summary><fieldset disabled={saving} className="mt-4 flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2"><label className="flex flex-col gap-2 text-sm">Desde<select aria-label="Conectar desde" className="workflow-field" value={validFrom} onChange={e => setFrom(e.target.value)}><option value="__trigger__">Disparador</option>{draft.nodes.map(n => <option key={n.id} value={n.id}>{n.nombre}</option>)}</select></label><label className="flex flex-col gap-2 text-sm">Hacia<select aria-label="Conectar hacia" className="workflow-field" value={validTo} onChange={e => setTo(e.target.value)}><option value="">Elige un paso</option>{draft.nodes.map(n => <option key={n.id} value={n.id}>{n.nombre}</option>)}</select></label></div>
      <div className="flex flex-wrap items-end gap-3"><label className="flex min-w-0 flex-1 flex-col gap-2 text-sm">Condición del camino (opcional)<input className="workflow-field" value={condition} maxLength={500} onChange={e => setCondition(e.target.value)} placeholder="Por ejemplo: necesita respuesta" /></label><Button variant="secondary" disabled={!validTo || draft.edges.length >= 160} onClick={() => connect({ source: validFrom, target: validTo }, condition)}><Plus className="size-4" />Conectar</Button></div>
      {draft.edges.length ? <ul className="flex flex-col divide-y divide-acero">{draft.edges.map(e => <li key={e.id} className="flex items-center justify-between gap-3 py-2"><span className="min-w-0 break-words text-sm">{stepName(e.from)} → {stepName(e.to)}{e.cond && <span className="text-niebla"> · {e.cond}</span>}</span><Button variant="ghost" className="shrink-0 px-3" aria-label={`Quitar conexión de ${stepName(e.from)} a ${stepName(e.to)}`} onClick={() => change(d => ({ ...d, edges: d.edges.filter(edge => edge.id !== e.id) }))}><Trash2 className="size-4" /></Button></li>)}</ul> : <p className="text-sm text-niebla">Todavía no hay conexiones.</p>}
    </fieldset></details>
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-acero bg-grafito p-5" aria-labelledby="workflow-runs"><div className="flex max-w-xl items-start gap-3"><Play className="mt-1 size-5 shrink-0 text-niebla" /><div><h2 id="workflow-runs" className="font-display text-lg font-bold">Ejecuciones</h2><p id="workflow-run-status" className="mt-1 text-sm leading-relaxed text-niebla">La ejecución con Hermes está pendiente de conexión. Puedes guardar y editar este borrador; los horarios, las apps y los pasos de aprobación aún no se ejecutan.</p></div></div><Button disabled aria-describedby="workflow-run-status"><Play className="size-4" />Ejecutar</Button></section>
  </div>;
}
