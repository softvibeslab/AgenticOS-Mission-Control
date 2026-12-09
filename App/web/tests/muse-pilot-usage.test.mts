import { test } from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { migrateMusePilotUsage, musePilotUsageStore, MusePilotDailyLimitError } from "../src/lib/muse-pilot-usage-store.ts";

test("límite diario de Muse: 5 reservas atómicas por cuenta y día, persistentes", () => {
  const db = new Database(":memory:");
  try {
    db.pragma("foreign_keys = ON");
    db.exec('CREATE TABLE "user" (id TEXT PRIMARY KEY); INSERT INTO "user" VALUES (\'a\'),(\'b\');');
    migrateMusePilotUsage(db); migrateMusePilotUsage(db);
    const usage = musePilotUsageStore(db);
    const today = new Date("2026-12-08T13:00:00Z");
    for (let i = 1; i <= 5; i++) assert.deepEqual(usage.reserve("a", today), { used: i, limit: 5 });
    assert.throws(() => usage.reserve("a", today), MusePilotDailyLimitError);
    assert.deepEqual(usage.reserve("b", today), { used: 1, limit: 5 });
    assert.deepEqual(usage.reserve("a", new Date("2026-12-09T01:00:00Z")), { used: 1, limit: 5 });
    db.prepare('DELETE FROM "user" WHERE id = ?').run("a");
    assert.equal((db.prepare("SELECT COUNT(*) AS n FROM muse_pilot_usage WHERE user_id = ?").get("a") as { n: number }).n, 0);
  } finally { db.close(); }
});
