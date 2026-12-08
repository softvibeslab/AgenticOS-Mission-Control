import { test } from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { contextStore, migrateContext, ContextConflictError } from "../src/lib/context-store.ts";
import { emptyAnswers, CONTEXT_NOTICE_VERSION, ContextInputError, parseContextInput } from "../src/lib/context-schema.ts";

const input = (overrides = {}) => ({ action: "draft", answers: { ...emptyAnswers(), preferredName: "Ana", projectName: "Proyecto A", goal: "Ayudar a clientes", task: "Preparar propuestas" }, step: 1, revision: 0, consent: true, noticeVersion: CONTEXT_NOTICE_VERSION, ...overrides });
function fixture(file = ":memory:") {
  const db = new Database(file);
  db.pragma("foreign_keys = ON");
  db.exec('CREATE TABLE IF NOT EXISTS "user" (id TEXT PRIMARY KEY); INSERT OR IGNORE INTO "user" VALUES (\'a\'),(\'b\');');
  migrateContext(db);
  return { db, store: contextStore(db) };
}
test("borrador privado, confirmación y edición sin publicar hasta reconfirmar", () => {
  const { db, store } = fixture();
  try {
    const saved = store.save("a", input());
    assert.equal(saved.step, 1); assert.equal(saved.revision, 1); assert.equal(saved.confirmed, null);
    assert.equal(store.read("b").revision, 0);
    assert.equal(store.read("b").draft.projectName, "");
    const confirmed = store.save("a", input({ revision: 1, action: "confirm", step: 4 }));
    assert.equal(confirmed.confirmedVersion, 1); assert.equal(confirmed.confirmed?.projectName, "Proyecto A");
    const revised = { ...saved.draft, projectName: "Proyecto revisado" };
    const draft = store.save("a", input({ revision: 2, answers: revised }));
    assert.equal(draft.confirmed?.projectName, "Proyecto A"); assert.equal(draft.confirmedVersion, 1);
    assert.equal(store.save("a", input({ revision: 3, action: "confirm", answers: revised })).confirmedVersion, 2);
    store.save("b", input({ answers: { ...saved.draft, projectName: "Proyecto B" } }));
    assert.equal(store.read("a").confirmed?.projectName, "Proyecto revisado");
    assert.equal(store.read("b").draft.projectName, "Proyecto B");
    assert.equal(store.read("a' OR 1=1 --").revision, 0);
  } finally { db.close(); }
});
test("reanudación tras cerrar DB y migración idempotente", () => {
  const dir = mkdtempSync(path.join(process.env.PI_SCRATCH_DIR ?? os.tmpdir(), "context-test-"));
  const file = path.join(dir, "test.db");
  try {
    let f = fixture(file); f.store.save("a", input({ step: 3 })); f.db.close();
    f = fixture(file); assert.equal(f.store.read("a").step, 3); assert.equal(f.store.read("a").draft.preferredName, "Ana");
    const row = f.db.prepare("SELECT consent_version, consent_at FROM member_context WHERE user_id = ?").get("a") as { consent_version: string; consent_at: string };
    assert.equal(row.consent_version, CONTEXT_NOTICE_VERSION); assert.ok(row.consent_at);
    f.db.close();
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test("conflicto no sobrescribe; cuentas inexistentes fallan; borrado cascada", () => {
  const { db, store } = fixture();
  try {
    store.save("a", input());
    assert.throws(() => store.save("a", input({ action: "confirm" })), ContextConflictError);
    assert.equal(store.read("a").revision, 1); assert.equal(store.read("a").confirmed, null);
    assert.throws(() => store.save("missing", input()), /FOREIGN KEY/);
    store.save("b", input());
    db.prepare('DELETE FROM "user" WHERE id = ?').run("a");
    assert.equal(store.read("a").revision, 0); assert.equal(store.read("b").revision, 1);
  } finally { db.close(); }
});
test("validación: consentimiento, propietario, longitudes, tipos, paso, versión y zona horaria", () => {
  const cases = [null, [], input({ consent: false }), input({ noticeVersion: "viejo" }), input({ userId: "b" }), input({ action: "delete" }), input({ step: 5 }), input({ step: 1.5 }), input({ revision: -1 }), input({ revision: "0" }), input({ answers: {} }), input({ answers: { ...emptyAnswers(), preferredName: 2 } }), input({ answers: { ...emptyAnswers(), goal: "x".repeat(1501) } }), input({ answers: { ...emptyAnswers(), timezone: "Not/AZone" } }), input({ answers: { ...emptyAnswers(), userId: "b" } }), input({ action: "confirm", answers: emptyAnswers() })];
  for (const value of cases) assert.throws(() => parseContextInput(value), ContextInputError);
  assert.equal(parseContextInput(input({ answers: { ...emptyAnswers(), preferredName: "  Ana  " } })).answers.preferredName, "Ana");
});
