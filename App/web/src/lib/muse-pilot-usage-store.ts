import type Database from "better-sqlite3";

export const MUSE_PILOT_DAILY_LIMIT = 5;
export class MusePilotDailyLimitError extends Error {}

export function migrateMusePilotUsage(db: Database.Database) {
  db.exec(`CREATE TABLE IF NOT EXISTS muse_pilot_usage (
    user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    day TEXT NOT NULL,
    attempts INTEGER NOT NULL CHECK(attempts BETWEEN 0 AND 5),
    PRIMARY KEY (user_id, day)
  )`);
}

/** Reserve before dispatch. Do not refund an uncertain send: Muse may have received it. */
export function musePilotUsageStore(db: Database.Database) {
  function reserve(userId: string, date = new Date()): { used: number; limit: number } {
    const day = date.toISOString().slice(0, 10);
    return db.transaction(() => {
      db.prepare("INSERT INTO muse_pilot_usage (user_id, day, attempts) VALUES (?, ?, 0) ON CONFLICT(user_id, day) DO NOTHING").run(userId, day);
      const result = db.prepare("UPDATE muse_pilot_usage SET attempts = attempts + 1 WHERE user_id = ? AND day = ? AND attempts < ?").run(userId, day, MUSE_PILOT_DAILY_LIMIT);
      if (result.changes !== 1) throw new MusePilotDailyLimitError("Alcanzaste el límite de 5 intentos de Muse de hoy. Vuelve mañana.");
      const row = db.prepare("SELECT attempts FROM muse_pilot_usage WHERE user_id = ? AND day = ?").get(userId, day) as { attempts: number };
      return { used: row.attempts, limit: MUSE_PILOT_DAILY_LIMIT };
    }).immediate();
  }
  return { reserve };
}
