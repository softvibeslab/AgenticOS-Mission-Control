import { parseWorkflowDraft, WorkflowInputError, type WorkflowDraft } from "./workflow-schema.ts";
import { WorkflowConflictError, WorkflowNotFoundError } from "./workflow-store.ts";

export const MAX_WORKFLOW_BODY_BYTES = 256 * 1024;
export class WorkflowHttpError extends Error {
  status: number;
  constructor(status: number, message: string) { super(message); this.status = status; }
}
export function workflowJson(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}
export function workflowError(error: unknown): Response {
  if (error instanceof WorkflowHttpError) return workflowJson({ error: error.message }, error.status);
  if (error instanceof WorkflowInputError) return workflowJson({ error: error.message }, 422);
  if (error instanceof WorkflowConflictError) return workflowJson({ error: error.message }, 409);
  if (error instanceof WorkflowNotFoundError) return workflowJson({ error: error.message }, 404);
  return workflowJson({ error: "No pudimos guardar o consultar tu flujo. Conserva tus cambios e intenta de nuevo." }, 500);
}

export function checkWorkflowWrite(request: Request, userId: string, base: string | undefined) {
  let origin: string | undefined;
  try { if (base) origin = new URL(base).origin; } catch { /* Fail closed for invalid configuration. */ }
  if (!origin || request.headers.get("origin") !== origin) throw new WorkflowHttpError(403, "Origen no autorizado.");
  // Stale-tab guard only. Ownership always comes from the server session.
  if (request.headers.get("x-workflow-account") !== userId) throw new WorkflowHttpError(409, "La cuenta activa cambió. Conserva tus cambios y recarga antes de continuar; no se guardó nada.");
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") throw new WorkflowHttpError(415, "Formato no admitido.");
}

export async function readWorkflowBody(request: Request, mode: "create"): Promise<{ draft: WorkflowDraft }>;
export async function readWorkflowBody(request: Request, mode: "update"): Promise<{ draft: WorkflowDraft; version: number }>;
export async function readWorkflowBody(request: Request, mode: "create" | "update"): Promise<{ draft: WorkflowDraft; version?: number }> {
  const reader = request.body?.getReader();
  if (!reader) throw new WorkflowHttpError(400, "Falta el borrador del flujo.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  let raw: unknown;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_WORKFLOW_BODY_BYTES) {
        await reader.cancel();
        throw new WorkflowHttpError(413, "El borrador supera el tamaño permitido de 256 KB.");
      }
      chunks.push(value);
    }
    raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) throw new WorkflowHttpError(400, "El contenido no es JSON válido.");
    throw error;
  } finally { reader.releaseLock(); }
  const allowed = mode === "create" ? ["draft"] : ["draft", "version"];
  if (!raw || typeof raw !== "object" || Array.isArray(raw) || Object.keys(raw).some(key => !allowed.includes(key))) throw new WorkflowInputError("Solicitud no válida.");
  const envelope = raw as Record<string, unknown>;
  const draft = parseWorkflowDraft(envelope.draft);
  if (mode === "create") return { draft };
  if (!Number.isSafeInteger(envelope.version) || (envelope.version as number) < 1 || (envelope.version as number) >= Number.MAX_SAFE_INTEGER) throw new WorkflowInputError("Versión no válida.");
  return { draft, version: envelope.version as number };
}
