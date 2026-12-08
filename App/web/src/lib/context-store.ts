import type Database from "better-sqlite3";
import { emptyContext, parseContextInput, type Answers, type ContextState } from "./context-schema.ts";

export function migrateContext(db: Database.Database) {
  db.exec(`CREATE TABLE IF NOT EXISTS member_context (
    user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
    draft_json TEXT NOT NULL,
    confirmed_json TEXT,
    step INTEGER NOT NULL CHECK(step BETWEEN 0 AND 4),
    revision INTEGER NOT NULL CHECK(revision > 0),
    confirmed_version INTEGER NOT NULL DEFAULT 0,
    consent_version TEXT NOT NULL,
    consent_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    confirmed_at TEXT
  )`);
}
type Row = { draft_json: string; confirmed_json: string | null; step: number; revision: number; confirmed_version: number; consent_version: string; updated_at: string; confirmed_at: string | null };
export class ContextConflictError extends Error {}

/** Server callers MUST supply a session-derived user ID, never an ID from request data. */
export function contextStore(db: Database.Database) {
  function read(userId: string): ContextState {
    const row = db.prepare("SELECT * FROM member_context WHERE user_id = ?").get(userId) as Row | undefined;
    if (!row) return emptyContext();
    return {
      draft: JSON.parse(row.draft_json) as Answers,
      confirmed: row.confirmed_json ? JSON.parse(row.confirmed_json) as Answers : null,
      step: row.step, revision: row.revision, confirmedVersion: row.confirmed_version,
      consentVersion: row.consent_version, updatedAt: row.updated_at, confirmedAt: row.confirmed_at,
    };
  }
  function save(userId: string, raw: unknown): ContextState {
    const input = parseContextInput(raw);
    return db.transaction(() => {
      const current = read(userId);
      if (current.revision !== input.revision) throw new ContextConflictError("Tu contexto cambió en otra pestaña. Recarga para revisar la versión más reciente antes de guardar.");
      const now = new Date().toISOString();
      const json = JSON.stringify(input.answers);
      const confirm = input.action === "confirm";
      const confirmed = confirm ? json : current.confirmed ? JSON.stringify(current.confirmed) : null;
      const params = {
        userId, json, confirmed, step: input.step, revision: current.revision + 1,
        version: current.confirmedVersion + (confirm ? 1 : 0), notice: input.noticeVersion, now,
        confirmedAt: confirm ? now : current.confirmedAt,
      };
      db.prepare(`INSERT INTO member_context
        (user_id, draft_json, confirmed_json, step, revision, confirmed_version, consent_version, consent_at, updated_at, confirmed_at)
        VALUES (@userId, @json, @confirmed, @step, @revision, @version, @notice, @now, @now, @confirmedAt)
        ON CONFLICT(user_id) DO UPDATE SET
          draft_json=excluded.draft_json, confirmed_json=excluded.confirmed_json,
          step=excluded.step, revision=excluded.revision, confirmed_version=excluded.confirmed_version,
          consent_at=CASE WHEN member_context.consent_version != excluded.consent_version THEN excluded.consent_at ELSE member_context.consent_at END,
          consent_version=excluded.consent_version, updated_at=excluded.updated_at, confirmed_at=excluded.confirmed_at`).run(params);
      return read(userId);
    }).immediate();
  }
  return { read, save };
}
