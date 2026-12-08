import "server-only";
import catalogo from "../generated/workflow-catalog.json";
import type { WorkflowDraft } from "./workflow-schema";

export interface WorkflowTemplate {
  id: string;
  nombre: string;
  descripcion: string;
  nivel: number;
  apps: string[];
  trigger: WorkflowDraft["trigger"]["tipo"];
}

// The catalog is the source of names, outcomes and instructions. These entries only
// describe the suggested starting trigger; no integration is connected or enabled.
const scheduled: Record<string, string> = {
  "wf-n3-001": "0 7 * * *",
  "wf-n3-002": "0 19 * * *",
  "wf-n3-003": "0 6 * * 1",
  "wf-n3-004": "0 17 * * 0",
  "wf-n3-005": "0 10 * * *",
  "wf-n3-006": "0 8 * * 5",
  "wf-n3-008": "0 20 * * *",
  "wf-n3-009": "0 17 * * 5",
  "ec-n4-001": "",
  "ec-n4-006": "0 20 * * 0",
};
const eventBased = new Set(["wf-n3-007", "ec-n4-002", "ec-n4-003", "ec-n4-004"]);
const fichas = catalogo.fichas.filter((ficha) => ficha.estado === "publicado" && /^(wf|ec)-/.test(ficha.id));

export function getWorkflowTemplates(): WorkflowTemplate[] {
  return fichas.map((ficha) => ({
    id: ficha.id,
    nombre: ficha.nombre,
    descripcion: ficha.resultado,
    nivel: ficha.nivel,
    apps: [...ficha.apps],
    trigger: Object.hasOwn(scheduled, ficha.id) ? "cron" : eventBased.has(ficha.id) ? "evento" : "manual",
  }));
}

export function getWorkflowTemplate(id: string): WorkflowTemplate | undefined {
  return getWorkflowTemplates().find((template) => template.id === id);
}

/** A configurable draft, not an executable version of the complete catalog recipe. */
export function templateToDraft(template: WorkflowTemplate): WorkflowDraft {
  const ficha = fichas.find((entry) => entry.id === template.id);
  const canonical = getWorkflowTemplate(template.id);
  if (!ficha || !canonical) throw new Error("La plantilla ya no está disponible.");
  return {
    nombre: canonical.nombre,
    descripcion: canonical.descripcion,
    origen_ficha: canonical.id,
    trigger: {
      tipo: canonical.trigger,
      config: canonical.trigger === "cron" ? { cron: scheduled[canonical.id] ?? "", timezone: "" }
        : canonical.trigger === "evento" ? { app: canonical.apps[0] ?? "", evento: "" } : {},
    },
    nodes: [
      {
        id: "preparar",
        tipo: "agente",
        nombre: "Preparar propuesta",
        position: { x: 200, y: 200 },
        config: {
          prompt: `Prepara una propuesta para este objetivo: ${canonical.descripcion}\n\nTrabaja solo con la información que proporcione el usuario. Si faltan datos, solicítalos. No ejecutes acciones en apps, no envíes mensajes ni publiques contenido. Devuelve un borrador para revisión humana.\n\nFicha de referencia (${canonical.id}):\n${ficha.cuerpo_md}`,
        },
      },
      {
        id: "revisar",
        tipo: "aprobacion",
        nombre: "Revisar resultado",
        position: { x: 200, y: 400 },
        config: { mensaje: "Revisa los datos y el resultado propuesto. Los cambios en apps y los envíos requieren tu aprobación antes de añadirlos al flujo." },
      },
    ],
    edges: [
      { id: "inicio-preparar", from: "__trigger__", to: "preparar" },
      { id: "preparar-revisar", from: "preparar", to: "revisar" },
    ],
  };
}
