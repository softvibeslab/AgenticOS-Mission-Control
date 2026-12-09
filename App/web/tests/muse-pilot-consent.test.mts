import { test } from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { migrateMusePilotConsent, musePilotConsentStore, MUSE_PILOT_NOTICE_VERSION, MusePilotCleanupPendingError } from "../src/lib/muse-pilot-consent-store.ts";

test("consentimiento Muse VPS es por cuenta, explícito, versionado y revocable", () => {
  const db = new Database(":memory:");
  try {
    db.pragma("foreign_keys = ON");
    db.exec('CREATE TABLE "user" (id TEXT PRIMARY KEY); INSERT INTO "user" VALUES (\'a\'),(\'b\');');
    migrateMusePilotConsent(db); migrateMusePilotConsent(db);
    const store = musePilotConsentStore(db);
    assert.equal(store.read("a").granted, false);
    assert.equal(store.read("b").granted, false);
    assert.equal(store.grant("a").granted, true);
    assert.equal(store.read("b").granted, false);
    assert.equal((db.prepare("SELECT notice_version FROM muse_pilot_consent WHERE user_id = ?").get("a") as { notice_version: string }).notice_version, MUSE_PILOT_NOTICE_VERSION);
    assert.equal(store.revoke("a").granted, false);
    assert.equal(store.read("a").cleanupPending, true);
    assert.equal(store.read("b").granted, false);
    assert.throws(() => store.grant("a"), MusePilotCleanupPendingError);
    assert.equal(store.cleanupComplete("a").cleanupPending, false);
    assert.equal(store.grant("a").granted, true);
    db.prepare('DELETE FROM "user" WHERE id = ?').run("a");
    assert.equal((db.prepare("SELECT COUNT(*) AS n FROM muse_pilot_consent").get() as { n: number }).n, 0);
  } finally { db.close(); }
});
