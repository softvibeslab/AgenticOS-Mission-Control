import type Database from "better-sqlite3";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export const MUSE_LINK_NOTICE_VERSION = "muse-link-readonly-2026-12-08-v2";
export const MUSE_LINK_NOTICE =
  "Autorizo que un cliente MCP al que yo entregue mi token lea mi contexto confirmado y mis workflows de AgenticOS. Este acceso no vincula mi sesión de Muse ni permite enviar tareas a Hermes; puedo revocarlo cuando quiera.";

export function migrateMuseLinks(db: Database.Database) {
  db.exec(`CREATE TABLE IF NOT EXISTS muse_link (
    user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL,
    consent_version TEXT NOT NULL,
    consent_at TEXT NOT NULL,
    created_at TEXT NOT NULL,
    last_call_at TEXT,
    last_tool TEXT,
    revoked_at TEXT
  )`);
}

export type MuseLinkStatus = {
  linked: boolean;
  connected: boolean;
  createdAt: string | null;
  lastCallAt: string | null;
  lastTool: string | null;
};

type Row = {
  user_id: string;
  token_hash: string;
  created_at: string;
  last_call_at: string | null;
  last_tool: string | null;
  revoked_at: string | null;
};

function hashToken(token: string) {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

/** Server callers MUST supply a session-derived user ID, never an ID from request data. */
export function museLinkStore(db: Database.Database) {
  function status(userId: string): MuseLinkStatus {
    const row = db.prepare("SELECT * FROM muse_link WHERE user_id = ? AND revoked_at IS NULL").get(userId) as Row | undefined;
    if (!row) return { linked: false, connected: false, createdAt: null, lastCallAt: null, lastTool: null };
    return {
      linked: true,
      connected: row.last_call_at !== null,
      createdAt: row.created_at,
      lastCallAt: row.last_call_at,
      lastTool: row.last_tool,
    };
  }

  /** Creates (or regenerates) the member link. Returns the plaintext token exactly once. */
  function create(userId: string): { token: string; status: MuseLinkStatus } {
    const token = `agos_mcp_${randomBytes(32).toString("hex")}`;
    const now = new Date().toISOString();
    db.prepare(`INSERT INTO muse_link (user_id, token_hash, consent_version, consent_at, created_at)
      VALUES (@userId, @hash, @notice, @now, @now)
      ON CONFLICT(user_id) DO UPDATE SET
        token_hash=excluded.token_hash, consent_version=excluded.consent_version, consent_at=excluded.consent_at,
        created_at=excluded.created_at, last_call_at=NULL, last_tool=NULL, revoked_at=NULL`)
      .run({ userId, hash: hashToken(token), notice: MUSE_LINK_NOTICE_VERSION, now });
    return { token, status: status(userId) };
  }

  function revoke(userId: string): MuseLinkStatus {
    db.prepare("UPDATE muse_link SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL").run(new Date().toISOString(), userId);
    return status(userId);
  }

  /** Returns the owner user ID for a presented bearer token, or null. Constant-time hash compare. */
  function verifyToken(token: string): string | null {
    if (!token.startsWith("agos_mcp_")) return null;
    const presented = Buffer.from(hashToken(token), "hex");
    const rows = db.prepare("SELECT user_id, token_hash FROM muse_link WHERE revoked_at IS NULL").all() as Pick<Row, "user_id" | "token_hash">[];
    for (const row of rows) {
      const stored = Buffer.from(row.token_hash, "hex");
      if (stored.length === presented.length && timingSafeEqual(stored, presented)) return row.user_id;
    }
    return null;
  }

  /** Records a real authenticated call; flips the status to connected. */
  function recordCall(userId: string, tool: string) {
    db.prepare("UPDATE muse_link SET last_call_at = ?, last_tool = ? WHERE user_id = ? AND revoked_at IS NULL")
      .run(new Date().toISOString(), tool.slice(0, 80), userId);
  }

  return { status, create, revoke, verifyToken, recordCall };
}
