import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { createHmac, randomBytes } from "node:crypto";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import Database from "better-sqlite3";
import { blankWorkflow } from "../src/lib/workflow-schema.ts";

// Requires pnpm build. Uses synthetic users and a disposable database; no production data.
test("HTTP workflows: authentication, ownership, stale accounts, version conflicts, payload limits and persistence", { timeout: process.env.WORKFLOWS_UI_FIXTURE ? 600000 : 90000 }, async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "workflows-http-"));
  const port = process.env.WORKFLOWS_TEST_PORT ?? "3092";
  const base = `http://127.0.0.1:${port}`;
  const uiFixture = process.env.WORKFLOWS_UI_FIXTURE;
  const secret = randomBytes(48).toString("hex");
  const file = path.join(dir, "test.db");
  const env: NodeJS.ProcessEnv = { ...process.env, NODE_ENV: "production", DATABASE_FILE: file, BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: base, GOOGLE_CLIENT_ID: "", GOOGLE_CLIENT_SECRET: "", RESEND_API_KEY: "", EMAIL_FROM: "", NEXT_TELEMETRY_DISABLED: "1" };
  execFileSync(process.execPath, ["scripts/migrate.mts"], { env, stdio: "ignore" });
  const db = new Database(file);
  const cookies: string[] = [];
  const users = ["workflows-test-a", "workflows-test-b"];
  const now = Date.now();
  for (const id of users) {
    db.prepare('INSERT INTO "user" (id,name,email,emailVerified,createdAt,updatedAt) VALUES (?,?,?,?,?,?)').run(id, id, `${id}@example.invalid`, 1, now, now);
    const token = randomBytes(32).toString("hex");
    db.prepare('INSERT INTO "session" (id,token,userId,expiresAt,createdAt,updatedAt) VALUES (?,?,?,?,?,?)').run(id, token, id, now + 3600000, now, now);
    const signature = createHmac("sha256", secret).update(token).digest("base64");
    cookies.push(`better-auth.session_token=${encodeURIComponent(`${token}.${signature}`)}`);
  }
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port, "--hostname", "127.0.0.1"], { env, stdio: "ignore" });
  function request(route = "", account = 0, method = "GET", data?: unknown, overrideHeaders = {}) {
    return fetch(`${base}/api/workflows${route}`, { method, headers: { cookie: cookies[account] ?? "", origin: base, "content-type": "application/json", "x-workflow-account": users[account] ?? "", ...overrideHeaders }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
  }
  try {
    let ready = false;
    for (let i = 0; i < 100; i++) {
      if (server.exitCode !== null) throw new Error("Test server failed to start (check port).");
      try { ready = (await fetch(base + "/api/health")).ok; } catch { ready = false; }
      if (ready) break;
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    assert.ok(ready, "server ready");
    assert.equal((await request("", -1)).status, 401);
    assert.equal((await request("", -1, "POST", {})).status, 401);
    assert.equal((await request("/missing", -1, "PUT", {})).status, 401);
    const initial = await request(); assert.equal(initial.status, 200);
    assert.match(initial.headers.get("cache-control")!, /private, no-store/);
    assert.deepEqual(await initial.json(), { workflows: [] });
    const draft = { ...blankWorkflow(), nombre: "Privado cuenta A", descripcion: "Este borrador no se ejecuta." };
    assert.equal((await request("", 0, "POST", { draft }, { origin: "https://evil.invalid" })).status, 403);
    assert.equal((await request("", 1, "POST", { draft }, { "x-workflow-account": users[0] })).status, 409);
    assert.equal((await request("", 0, "POST", { draft }, { "content-type": "text/plain" })).status, 415);
    assert.equal((await request("", 0, "POST", { draft, owner: users[1] })).status, 422);
    assert.equal((await request("", 0, "POST", { draft: { ...draft, estado: "activo" } })).status, 422);
    const created = await request("", 0, "POST", { draft }); assert.equal(created.status, 201);
    const { workflow } = await created.json();
    assert.equal(workflow.estado, "borrador"); assert.equal(workflow.version, 1); assert.ok(workflow.id);
    const route = `/${workflow.id}`;
    assert.deepEqual((await (await request(route)).json()).workflow, workflow);
    assert.equal((await request(route, 1)).status, 404);
    assert.equal((await request(route, 1, "PUT", { draft, version: 1 })).status, 404);
    assert.equal((await request("/nonexistent", 0, "PUT", { draft, version: 1 })).status, 404);
    assert.deepEqual(await (await request("", 1)).json(), { workflows: [] });
    const next = { ...draft, nombre: "Versión revisada" };
    const updated = await request(route, 0, "PUT", { draft: next, version: 1 }); assert.equal(updated.status, 200);
    assert.equal((await updated.json()).workflow.version, 2);
    assert.equal((await request(route, 0, "PUT", { draft, version: 1 })).status, 409);
    assert.equal((await (await request(route)).json()).workflow.nombre, next.nombre);
    assert.equal((await request(route, 0, "PUT", { draft: { ...next, owner: users[1] }, version: 2 })).status, 422);
    assert.equal((await request("", 0, "POST", { draft: { ...draft, descripcion: "x".repeat(262144) } })).status, 413);
    const malformed = await fetch(base + "/api/workflows", { method: "POST", headers: { cookie: cookies[0], origin: base, "content-type": "application/json", "x-workflow-account": users[0] }, body: "{" });
    assert.equal(malformed.status, 400);
    assert.equal((await (await request()).json()).workflows.length, 1);
    const persisted = db.prepare("SELECT version FROM member_workflows WHERE id = ? AND user_id = ?").get(workflow.id, users[0]) as { version: number };
    assert.equal(persisted.version, 2);
    const anonymousPage = await fetch(base + "/playground", { redirect: "manual" });
    assert.equal(anonymousPage.status, 307, "Playground requires authentication");
    assert.equal(new URL(anonymousPage.headers.get("location")!, base).pathname, "/login");
    const privateEditor = await fetch(base + "/playground" + route, { headers: { cookie: cookies[1] } });
    assert.equal(privateEditor.status, 404, "another account cannot open a private editor");
    assert.ok(!(await privateEditor.text()).includes(next.nombre), "private editor response does not expose the title");
    const ownHome = await fetch(base + "/playground", { headers: { cookie: cookies[0] } });
    assert.equal(ownHome.status, 200);
    assert.ok((await ownHome.text()).includes(next.nombre), "owner sees their saved draft");
    const otherHome = await fetch(base + "/playground", { headers: { cookie: cookies[1] } });
    assert.equal(otherHome.status, 200);
    const otherHtml = await otherHome.text();
    assert.ok(!otherHtml.includes(next.nombre) && !otherHtml.includes(draft.nombre), "home never includes another account's draft");
    if (uiFixture) {
      // Synthetic session only. The browser smoke test signals completion with <path>.done.
      rmSync(uiFixture + ".done", { force: true });
      writeFileSync(uiFixture, JSON.stringify({ base, cookie: cookies[1] }), { mode: 0o600 });
      console.log("HTTP assertions passed; local browser fixture ready for up to 8 minutes.");
      for (let i = 0; i < 4800; i++) {
        if (existsSync(uiFixture + ".done")) break;
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
  } finally {
    if (uiFixture) {
      rmSync(uiFixture, { force: true });
      rmSync(uiFixture + ".done", { force: true });
    }
    server.kill("SIGTERM");
    await new Promise<void>(resolve => { if (server.exitCode !== null) resolve(); else server.once("exit", () => resolve()); });
    db.close(); rmSync(dir, { recursive: true, force: true });
  }
});
