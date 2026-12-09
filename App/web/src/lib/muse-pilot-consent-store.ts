import type Database from "better-sqlite3";

export const MUSE_PILOT_NOTICE_VERSION = "muse-vps-pilot-2026-12-08-v1";
export const MUSE_PILOT_NOTICE = "Autorizo que AgenticOS abra para mi cuenta un navegador Chrome aislado en el servidor de Softvibes, guarde allí mi sesión de Meta/Muse y envíe a Muse los mensajes que yo solicite mediante un Hermes limitado a esa herramienta. Entiendo que mi login y contenido pasan por la infraestructura de Softvibes y que Meta gestiona lo recibido según sus políticas. Puedo desconectar y solicitar el borrado del perfil local cuando quiera; quizá también deba revocar mi sesión desde Meta.";

export function migrateMusePilotConsent(db: Database.Database) {
  db.exec(`CREATE TABLE IF NOT EXISTS muse_pilot_consent (
    user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
    notice_version TEXT NOT NULL,
    consent_at TEXT NOT NULL,
    revoked_at TEXT,
    cleanup_pending INTEGER NOT NULL DEFAULT 0 CHECK(cleanup_pending IN (0,1))
  )`);
}

type Row = { notice_version: string; consent_at: string; revoked_at: string | null; cleanup_pending: number };
export class MusePilotCleanupPendingError extends Error {}

export function musePilotConsentStore(db: Database.Database) {
  function read(userId: string): { granted: boolean; consentAt: string | null; cleanupPending: boolean } {
    const row = db.prepare("SELECT notice_version, consent_at, revoked_at, cleanup_pending FROM muse_pilot_consent WHERE user_id = ?").get(userId) as Row | undefined;
    return {
      granted: Boolean(row && row.notice_version === MUSE_PILOT_NOTICE_VERSION && !row.revoked_at && !row.cleanup_pending),
      consentAt: row?.consent_at ?? null,
      cleanupPending: row?.cleanup_pending === 1,
    };
  }
  function grant(userId: string) {
    return db.transaction(() => {
      if (read(userId).cleanupPending) throw new MusePilotCleanupPendingError("Primero debemos confirmar el borrado de tu sesión anterior.");
      const now = new Date().toISOString();
      db.prepare(`INSERT INTO muse_pilot_consent (user_id, notice_version, consent_at, revoked_at, cleanup_pending)
        VALUES (?, ?, ?, NULL, 0)
        ON CONFLICT(user_id) DO UPDATE SET notice_version=excluded.notice_version,
        consent_at=excluded.consent_at, revoked_at=NULL, cleanup_pending=0`).run(userId, MUSE_PILOT_NOTICE_VERSION, now);
      return read(userId);
    }).immediate();
  }
  function revoke(userId: string) {
    db.prepare("UPDATE muse_pilot_consent SET revoked_at = ?, cleanup_pending = 1 WHERE user_id = ? AND (revoked_at IS NULL OR cleanup_pending = 1)").run(new Date().toISOString(), userId);
    return read(userId);
  }
  function cleanupComplete(userId: string) {
    db.prepare("UPDATE muse_pilot_consent SET cleanup_pending = 0 WHERE user_id = ? AND revoked_at IS NOT NULL").run(userId);
    return read(userId);
  }
  return { read, grant, revoke, cleanupComplete };
}
