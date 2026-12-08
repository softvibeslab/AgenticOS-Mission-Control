import { test } from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { museLinkStore, migrateMuseLinks } from "../src/lib/muse-link-store.ts";

function fixture() {
  const db = new Database(":memory:");
  db.pragma("foreign_keys = ON");
  db.exec('CREATE TABLE IF NOT EXISTS "user" (id TEXT PRIMARY KEY); INSERT OR IGNORE INTO "user" VALUES (\'a\'),(\'b\');');
  migrateMuseLinks(db);
  return { db, store: museLinkStore(db) };
}

test("crear vínculo: token una sola vez, hash en reposo y estado autorizado sin primera llamada", () => {
  const { db, store } = fixture();
  try {
    assert.deepEqual(store.status("a"), { linked: false, connected: false, createdAt: null, lastCallAt: null, lastTool: null });
    const { token, status } = store.create("a");
    assert.match(token, /^agos_mcp_[0-9a-f]{64}$/);
    assert.equal(status.linked, true);
    assert.equal(status.connected, false);
    const row = db.prepare("SELECT token_hash FROM muse_link WHERE user_id = 'a'").get() as { token_hash: string };
    assert.notEqual(row.token_hash, token);
    assert.ok(!row.token_hash.includes(token.slice(9)));
  } finally { db.close(); }
});

test("verifyToken resuelve al dueño correcto y la primera llamada marca Conectado", () => {
  const { db, store } = fixture();
  try {
    const a = store.create("a").token;
    const b = store.create("b").token;
    assert.equal(store.verifyToken(a), "a");
    assert.equal(store.verifyToken(b), "b");
    assert.equal(store.verifyToken("agos_mcp_" + "0".repeat(64)), null);
    assert.equal(store.verifyToken("otro-token"), null);
    store.recordCall("a", "mi_contexto");
    const status = store.status("a");
    assert.equal(status.connected, true);
    assert.equal(status.lastTool, "mi_contexto");
    assert.equal(store.status("b").connected, false);
  } finally { db.close(); }
});

test("revocar invalida el token y regenerar invalida el anterior", () => {
  const { db, store } = fixture();
  try {
    const first = store.create("a").token;
    store.revoke("a");
    assert.equal(store.verifyToken(first), null);
    assert.equal(store.status("a").linked, false);
    const second = store.create("a").token;
    assert.notEqual(second, first);
    assert.equal(store.verifyToken(first), null);
    assert.equal(store.verifyToken(second), "a");
    assert.equal(store.status("a").connected, false, "regenerar reinicia la señal de conexión");
    const third = store.create("a").token;
    assert.equal(store.verifyToken(second), null, "regenerar invalida el token anterior");
    assert.equal(store.verifyToken(third), "a");
  } finally { db.close(); }
});
