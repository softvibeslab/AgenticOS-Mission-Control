import { randomUUID } from "node:crypto";
import type Database from "better-sqlite3";
import { parseWorkflowDraft, WorkflowInputError, type Workflow, type WorkflowDraft } from "./workflow-schema.ts";

export class WorkflowConflictError extends Error {}
export class WorkflowNotFoundError extends Error {}

export function migrateWorkflows(db: Database.Database) {
  db.exec(`CREATE TABLE IF NOT EXISTS member_workflows (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    draft_json TEXT NOT NULL,
    version INTEGER NOT NULL CHECK(version > 0),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS member_workflows_owner_updated ON member_workflows(user_id, updated_at DESC);`);
}
type Row = { id: string; draft_json: string; version: number; created_at: string; updated_at: string };
function hydrate(row: Row): Workflow {
  return { ...parseWorkflowDraft(JSON.parse(row.draft_json)), id: row.id, estado: "borrador", version: row.version, created_at: row.created_at, updated_at: row.updated_at };
}

/** userId must come from the server session, never from a submitted draft. */
export function workflowStore(db: Database.Database) {
  function read(userId: string, id: string): Workflow | null {
    const row = db.prepare("SELECT id, draft_json, version, created_at, updated_at FROM member_workflows WHERE user_id = ? AND id = ?").get(userId, id) as Row | undefined;
    return row ? hydrate(row) : null;
  }
  function list(userId: string): Workflow[] {
    return (db.prepare("SELECT id, draft_json, version, created_at, updated_at FROM member_workflows WHERE user_id = ? ORDER BY updated_at DESC, id ASC").all(userId) as Row[]).map(hydrate);
  }
  function create(userId: string, input: WorkflowDraft): Workflow {
    const draft = parseWorkflowDraft(input);
    const id = randomUUID();
    const now = new Date().toISOString();
    db.prepare("INSERT INTO member_workflows (id, user_id, draft_json, version, created_at, updated_at) VALUES (?, ?, ?, 1, ?, ?)").run(id, userId, JSON.stringify(draft), now, now);
    return { ...draft, id, estado: "borrador", version: 1, created_at: now, updated_at: now };
  }
  function update(userId: string, id: string, version: number, input: WorkflowDraft): Workflow {
    return db.transaction(() => {
      const current = read(userId, id);
      if (!current) throw new WorkflowNotFoundError("No encontramos este flujo en tu cuenta.");
      if (!Number.isSafeInteger(version) || version < 1 || version >= Number.MAX_SAFE_INTEGER) throw new WorkflowInputError("Versión no válida.");
      if (current.version !== version) throw new WorkflowConflictError("Este flujo cambió en otra pestaña. Conserva tus cambios y recarga para revisar la versión guardada.");
      const draft = parseWorkflowDraft(input);
      const now = new Date().toISOString();
      const result = db.prepare("UPDATE member_workflows SET draft_json = ?, version = version + 1, updated_at = ? WHERE user_id = ? AND id = ? AND version = ?").run(JSON.stringify(draft), now, userId, id, version);
      if (result.changes !== 1) throw new WorkflowConflictError("El flujo cambió mientras guardabas. Revisa la versión guardada antes de volver a intentar.");
      return { ...draft, id, estado: "borrador" as const, version: version + 1, created_at: current.created_at, updated_at: now };
    }).immediate();
  }
  return { list, read, create, update };
}
