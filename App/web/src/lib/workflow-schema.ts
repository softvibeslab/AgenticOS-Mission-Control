/** Shared draft contract. Saving a draft never schedules or executes it. */
export const NODE_TYPES = {
  agente: "Agente", accion_app: "Acción de app", herramienta: "Herramienta",
  http: "Solicitud HTTP", codigo: "Código", subflujo: "Subflujo", memoria: "Memoria",
  condicion: "Condición", transformar: "Transformar", aprobacion: "Aprobación humana",
} as const;
export const TRIGGER_TYPES = { manual: "Bajo demanda", cron: "Programado", evento: "Evento de app", webhook: "Webhook" } as const;
export const TRIGGER_ID = "__trigger__";
export type WorkflowNode = {
  id: string; tipo: keyof typeof NODE_TYPES; nombre: string;
  position: { x: number; y: number }; config: Record<string, string>;
};
export type WorkflowEdge = { id: string; from: string; to: string; cond?: string };
export type WorkflowDraft = {
  nombre: string; descripcion: string; origen_ficha: string | null;
  trigger: { tipo: keyof typeof TRIGGER_TYPES; config: Record<string, string> };
  nodes: WorkflowNode[]; edges: WorkflowEdge[];
};
export type Workflow = WorkflowDraft & {
  id: string; estado: "borrador"; version: number; created_at: string; updated_at: string;
};
export class WorkflowInputError extends Error {}

export function blankWorkflow(): WorkflowDraft {
  return { nombre: "Nuevo flujo", descripcion: "", origen_ficha: null, trigger: { tipo: "manual", config: {} }, nodes: [], edges: [] };
}

function object(value: unknown, allowed: readonly string[], label: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(value)) ||
    Object.keys(value).some(key => !allowed.includes(key))) {
    throw new WorkflowInputError(`${label}: formato no válido.`);
  }
  return value as Record<string, unknown>;
}
function text(value: unknown, max: number, label: string): string {
  if (typeof value !== "string" || value.length > max || value.includes("\u0000")) {
    throw new WorkflowInputError(`${label}: usa texto de hasta ${max} caracteres.`);
  }
  return value;
}
function identifier(value: unknown, label: string): string {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(value)) {
    throw new WorkflowInputError(`${label}: identificador no válido.`);
  }
  return value;
}
function config(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    throw new WorkflowInputError("Configuración no válida.");
  }
  const entries = Object.entries(value);
  if (entries.length > 24) throw new WorkflowInputError("Cada configuración admite hasta 24 campos.");
  let size = 0;
  const result: Record<string, string> = {};
  for (const [key, value] of entries) {
    if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(key) || ["constructor", "prototype"].includes(key)) {
      throw new WorkflowInputError("La configuración contiene un nombre de campo no válido.");
    }
    const entry = text(value, 8000, "Configuración");
    size += key.length + entry.length;
    if (size > 24000) throw new WorkflowInputError("La configuración supera los 24 000 caracteres.");
    result[key] = entry;
  }
  return result;
}
function position(value: unknown): { x: number; y: number } {
  const point = object(value, ["x", "y"], "Posición");
  for (const axis of ["x", "y"]) {
    if (typeof point[axis] !== "number" || !Number.isFinite(point[axis]) || Math.abs(point[axis]) > 100000) {
      throw new WorkflowInputError("Las posiciones deben ser números finitos entre -100 000 y 100 000.");
    }
  }
  return { x: point.x as number, y: point.y as number };
}

export function parseWorkflowDraft(value: unknown): WorkflowDraft {
  const raw = object(value, ["nombre", "descripcion", "origen_ficha", "trigger", "nodes", "edges"], "Flujo");
  const nombre = text(raw.nombre, 160, "Nombre").trim();
  const descripcion = text(raw.descripcion, 4000, "Descripción");
  const origen_ficha = raw.origen_ficha === null ? null : text(raw.origen_ficha, 160, "Plantilla de origen").trim() || null;
  const trigger = object(raw.trigger, ["tipo", "config"], "Disparador");
  if (typeof trigger.tipo !== "string" || !Object.hasOwn(TRIGGER_TYPES, trigger.tipo)) throw new WorkflowInputError("Tipo de disparador no válido.");
  if (!Array.isArray(raw.nodes) || raw.nodes.length > 80) throw new WorkflowInputError("El borrador admite hasta 80 pasos.");
  if (!Array.isArray(raw.edges) || raw.edges.length > 160) throw new WorkflowInputError("El borrador admite hasta 160 conexiones.");
  const ids = new Set<string>([TRIGGER_ID]);
  const nodes: WorkflowNode[] = raw.nodes.map(value => {
    const node = object(value, ["id", "tipo", "nombre", "position", "config"], "Paso");
    const id = identifier(node.id, "Paso");
    if (ids.has(id)) throw new WorkflowInputError("Los pasos deben tener identificadores únicos; __trigger__ está reservado.");
    ids.add(id);
    if (typeof node.tipo !== "string" || !Object.hasOwn(NODE_TYPES, node.tipo)) throw new WorkflowInputError("Tipo de paso no válido.");
    return { id, tipo: node.tipo as WorkflowNode["tipo"], nombre: text(node.nombre, 160, "Nombre del paso").trim(), position: position(node.position), config: config(node.config) };
  });
  const edgeIds = new Set<string>();
  const edges: WorkflowEdge[] = raw.edges.map(value => {
    const edge = object(value, ["id", "from", "to", "cond"], "Conexión");
    const id = identifier(edge.id, "Conexión");
    if (edgeIds.has(id)) throw new WorkflowInputError("Las conexiones deben tener identificadores únicos.");
    edgeIds.add(id);
    const from = identifier(edge.from, "Origen");
    const to = identifier(edge.to, "Destino");
    if (!ids.has(from) || !ids.has(to) || to === TRIGGER_ID) throw new WorkflowInputError("Una conexión apunta a un paso que no existe o intenta volver al disparador.");
    return { id, from, to, ...(Object.hasOwn(edge, "cond") ? { cond: text(edge.cond, 2000, "Condición") } : {}) };
  });
  // Visit every component: an unattached cycle is still invalid even in a draft.
  const adjacency = new Map([...ids].map(id => [id, [] as string[]]));
  for (const edge of edges) adjacency.get(edge.from)!.push(edge.to);
  const visiting = new Set<string>();
  const visited = new Set<string>();
  function visit(id: string) {
    if (visiting.has(id)) throw new WorkflowInputError("El flujo contiene un ciclo. Elimina la conexión que vuelve a un paso anterior.");
    if (visited.has(id)) return;
    visiting.add(id);
    for (const next of adjacency.get(id)!) visit(next);
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of ids) visit(id);
  return { nombre, descripcion, origen_ficha, trigger: { tipo: trigger.tipo as WorkflowDraft["trigger"]["tipo"], config: config(trigger.config) }, nodes, edges };
}
