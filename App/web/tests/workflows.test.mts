import { test } from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { mkdtempSync, rmSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { blankWorkflow, parseWorkflowDraft, WorkflowInputError, type WorkflowDraft, type WorkflowNode } from "../src/lib/workflow-schema.ts";
import { migrateWorkflows, workflowStore, WorkflowConflictError, WorkflowNotFoundError } from "../src/lib/workflow-store.ts";
import { checkWorkflowWrite, readWorkflowBody, workflowError, WorkflowHttpError, MAX_WORKFLOW_BODY_BYTES } from "../src/lib/workflow-http.ts";

function node(id: string): WorkflowNode { return { id, tipo: "agente", nombre: "", position: { x: 0, y: 0 }, config: {} }; }
function draft(): WorkflowDraft {
  return { ...blankWorkflow(), nombre: "Flujo privado", nodes: [node("a"), node("b")], edges: [{ id: "start", from: "__trigger__", to: "a" }, { id: "next", from: "a", to: "b" }] };
}
function fixture(file = ":memory:") {
  const db = new Database(file);
  db.pragma("foreign_keys = ON");
  db.exec('CREATE TABLE IF NOT EXISTS "user" (id TEXT PRIMARY KEY); INSERT OR IGNORE INTO "user" VALUES (\'a\'),(\'b\');');
  migrateWorkflows(db);
  return { db, store: workflowStore(db) };
}

test("drafts persist by owner, remain drafts, and private IDs cannot be read or updated by another account", () => {
  const { db, store } = fixture();
  try {
    const saved = store.create("a", draft());
    assert.equal(saved.version, 1); assert.equal(saved.estado, "borrador");
    assert.equal(store.read("a", saved.id)?.nombre, "Flujo privado");
    assert.equal(store.read("b", saved.id), null);
    assert.deepEqual(store.list("b"), []);
    assert.equal(store.list("a").length, 1);
    assert.throws(() => store.update("b", saved.id, 1, blankWorkflow()), WorkflowNotFoundError);
    assert.throws(() => store.update("a", "missing", 1, blankWorkflow()), WorkflowNotFoundError);
    assert.deepEqual(store.list("a' OR 1=1 --"), []);
    assert.equal(store.read("a", "' OR 1=1 --"), null);
    assert.throws(() => store.create("missing", draft()), /FOREIGN KEY/);
    store.create("b", { ...blankWorkflow(), nombre: "Otro flujo" });
    db.prepare('DELETE FROM "user" WHERE id = ?').run("a");
    assert.deepEqual(store.list("a"), []);
    assert.equal(store.list("b").length, 1);
  } finally { db.close(); }
});

test("optimistic updates reject stale saves without changing the persisted graph", () => {
  const { db, store } = fixture();
  try {
    const saved = store.create("a", draft());
    const updated = store.update("a", saved.id, saved.version, { ...draft(), nombre: "Revisado" });
    assert.equal(updated.version, 2);
    assert.equal(updated.created_at, saved.created_at);
    assert.equal(updated.estado, "borrador");
    assert.throws(() => store.update("a", saved.id, 1, blankWorkflow()), WorkflowConflictError);
    assert.equal(store.read("a", saved.id)?.nombre, "Revisado");
    for (const version of [-1, 0, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
      assert.throws(() => store.update("a", saved.id, version, blankWorkflow()), WorkflowInputError);
    }
    const invalid = { ...draft(), edges: [{ id: "bad", from: "a", to: "missing" }] };
    assert.throws(() => store.update("a", saved.id, 2, invalid), WorkflowInputError);
    assert.equal(store.read("a", saved.id)?.version, 2);
  } finally { db.close(); }
});

test("database reopen and repeated migrations preserve drafts", () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "workflows-store-"));
  const file = path.join(dir, "workflows.db");
  try {
    let f = fixture(file);
    const saved = f.store.create("a", draft());
    f.db.close();
    f = fixture(file);
    try { assert.deepEqual(f.store.read("a", saved.id), saved); migrateWorkflows(f.db); assert.equal(f.store.list("a").length, 1); }
    finally { f.db.close(); }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("incomplete drafts and acyclic branches are allowed without claiming execution readiness", () => {
  assert.deepEqual(parseWorkflowDraft(blankWorkflow()), blankWorkflow());
  const graph = { ...draft(), nombre: "", nodes: [node("a"), node("b"), node("c"), node("unattached")], edges: [
    { id: "start", from: "__trigger__", to: "a" },
    { id: "yes", from: "a", to: "b", cond: "true" },
    { id: "no", from: "a", to: "c", cond: "false" },
    { id: "merge", from: "b", to: "c" },
  ] };
  assert.equal(parseWorkflowDraft(graph).nodes.length, 4);
  const code = { ...node("code"), tipo: "codigo" as const, config: { source: "  return value;\n" } };
  assert.equal(parseWorkflowDraft({ ...blankWorkflow(), nodes: [code] }).nodes[0].config.source, "  return value;\n");
});

test("rejects cycles including components disconnected from the trigger", () => {
  const cases = [
    { ...draft(), edges: [{ id: "self", from: "a", to: "a" }] },
    { ...draft(), edges: [{ id: "ab", from: "a", to: "b" }, { id: "ba", from: "b", to: "a" }] },
    { ...draft(), nodes: [node("a"), node("b"), node("c")], edges: [{ id: "start", from: "__trigger__", to: "a" }, { id: "bc", from: "b", to: "c" }, { id: "cb", from: "c", to: "b" }] },
  ];
  for (const value of cases) assert.throws(() => parseWorkflowDraft(value), /ciclo/);
});

test("rejects ownership/status injection, malformed configuration, dangling references and nonunique IDs", () => {
  const base = draft();
  const cases = [
    null, [], {}, { ...base, owner: "b" }, { ...base, estado: "activo" }, { ...base, id: "override" },
    { ...base, nombre: 42 }, { ...base, nombre: "x".repeat(161) }, { ...base, descripcion: "x".repeat(4001) },
    { ...base, origen_ficha: {} }, { ...base, trigger: { tipo: "invalid", config: {} } },
    { ...base, trigger: { tipo: "manual", config: {}, owner: "b" } },
    { ...base, trigger: { tipo: "manual", config: { token: 4 } } },
    { ...base, trigger: { tipo: "manual", config: JSON.parse('{"__proto__":{"polluted":true}}') } },
    { ...base, trigger: { tipo: "manual", config: { constructor: "bad" } } },
    { ...base, nodes: [node("a"), node("a")] }, { ...base, nodes: [node("__trigger__")] },
    { ...base, nodes: [{ ...node("a"), tipo: "constructor" }] },
    { ...base, nodes: [{ ...node("a"), owner: "b" }] },
    { ...base, nodes: [{ ...node("a"), position: { x: Infinity, y: 0 } }] },
    { ...base, nodes: [{ ...node("a"), position: { x: 100001, y: 0 } }] },
    { ...base, nodes: [{ ...node("a"), position: { x: "0", y: 0 } }] },
    { ...base, nodes: [{ ...node("a"), config: { prompt: "x".repeat(8001) } }] },
    { ...base, nodes: [{ ...node("a"), config: Object.fromEntries(Array.from({ length: 25 }, (_, i) => [`key${i}`, ""])) }] },
    { ...base, nodes: [{ ...node("a"), config: { a: "x".repeat(8000), b: "x".repeat(8000), c: "x".repeat(8000) } }] },
    { ...base, edges: [{ id: "e", from: "missing", to: "a" }] },
    { ...base, edges: [{ id: "e", from: "a", to: "missing" }] },
    { ...base, edges: [{ id: "e", from: "a", to: "__trigger__" }] },
    { ...base, edges: [{ id: "e", from: "a", to: "b" }, { id: "e", from: "__trigger__", to: "a" }] },
    { ...base, edges: [{ id: "e", from: "a", to: "b", cond: false }] },
    { ...base, nodes: Array.from({ length: 81 }, (_, i) => node(`n${i}`)) },
    { ...base, edges: Array.from({ length: 161 }, (_, i) => ({ id: `e${i}`, from: "a", to: "b" })) },
  ];
  for (const value of cases) assert.throws(() => parseWorkflowDraft(value), WorkflowInputError);
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
});

test("HTTP write guard rejects foreign origins, account switches and wrong media types", () => {
  const base = "https://app.example.invalid";
  const request = (headers = {}) => new Request(base + "/api/workflows", { method: "POST", headers: { origin: base, "content-type": "application/json", "x-workflow-account": "a", ...headers }, body: "{}" });
  checkWorkflowWrite(request(), "a", base);
  for (const [headers, status] of [[{ origin: "https://evil.invalid" }, 403], [{ "x-workflow-account": "b" }, 409], [{ "content-type": "text/plain" }, 415]] as const) {
    assert.throws(() => checkWorkflowWrite(request(headers), "a", base), (error: unknown) => error instanceof WorkflowHttpError && error.status === status);
  }
  assert.throws(() => checkWorkflowWrite(request(), "a", undefined), (error: unknown) => error instanceof WorkflowHttpError && error.status === 403);
});

test("HTTP parser bounds the actual byte stream and rejects invalid JSON and extra envelope fields", async () => {
  const make = (body: string) => new Request("https://app.example.invalid/api/workflows", { method: "POST", body });
  const saved = await readWorkflowBody(make(JSON.stringify({ draft: draft(), version: 2 })), "update");
  assert.equal(saved.version, 2);
  await assert.rejects(() => readWorkflowBody(make("{"), "create"), (error: unknown) => error instanceof WorkflowHttpError && error.status === 400);
  for (const raw of [{ draft: draft(), owner: "b" }, { draft: draft(), version: 1 }, { draft: { ...draft(), estado: "activo" } }]) {
    await assert.rejects(() => readWorkflowBody(make(JSON.stringify(raw)), "create"), WorkflowInputError);
  }
  await assert.rejects(() => readWorkflowBody(make(JSON.stringify({ draft: draft(), version: 0 })), "update"), WorkflowInputError);
  let canceled = false;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) { controller.enqueue(new Uint8Array(MAX_WORKFLOW_BODY_BYTES)); controller.enqueue(new Uint8Array(1)); },
    cancel() { canceled = true; },
  });
  const streamed = new Request("https://app.example.invalid", { method: "POST", body: stream, duplex: "half", headers: { "content-length": "1" } } as RequestInit & { duplex: "half" });
  await assert.rejects(() => readWorkflowBody(streamed, "create"), (error: unknown) => error instanceof WorkflowHttpError && error.status === 413);
  assert.equal(canceled, true);
  const response = workflowError(new WorkflowNotFoundError("No encontrado"));
  assert.equal(response.status, 404); assert.match(response.headers.get("cache-control")!, /private, no-store/);
});
