import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { createHmac, randomBytes } from "node:crypto";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import Database from "better-sqlite3";
import { emptyAnswers, CONTEXT_NOTICE_VERSION } from "../src/lib/context-schema.ts";

// Requires pnpm build. All test users and sessions live in a disposable database.
test("HTTP: auth, CSRF, isolation, resume, confirm, conflicts and validation", { timeout: process.env.CONTEXT_UI_FIXTURE ? 360000 : 90000 }, async () => {
  const dir = mkdtempSync(path.join(process.env.PI_SCRATCH_DIR ?? os.tmpdir(), "context-http-"));
  const port = process.env.CONTEXT_TEST_PORT ?? "3091";
  const base = `http://127.0.0.1:${port}`;
  const secret = randomBytes(48).toString("hex");
  const file = path.join(dir, "test.db");
  const env: NodeJS.ProcessEnv = { ...process.env, NODE_ENV: "production", DATABASE_FILE: file, BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: base, GOOGLE_CLIENT_ID: "", GOOGLE_CLIENT_SECRET: "", RESEND_API_KEY: "", EMAIL_FROM: "", NEXT_TELEMETRY_DISABLED: "1" };
  execFileSync(process.execPath, ["scripts/migrate.mts"], { env, stdio: "ignore" });
  const db = new Database(file);
  const cookies: string[] = [];
  const now = Date.now();
  for (const id of ["context-test-a", "context-test-b"]) {
    db.prepare('INSERT INTO "user" (id,name,email,emailVerified,createdAt,updatedAt) VALUES (?,?,?,?,?,?)').run(id, id, `${id}@example.invalid`, 1, now, now);
    const token = randomBytes(32).toString("hex");
    db.prepare('INSERT INTO "session" (id,token,userId,expiresAt,createdAt,updatedAt) VALUES (?,?,?,?,?,?)').run(id, token, id, now + 3600000, now, now);
    const signature = createHmac("sha256", secret).update(token).digest("base64");
    cookies.push(`better-auth.session_token=${encodeURIComponent(`${token}.${signature}`)}`);
  }
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port, "--hostname", "127.0.0.1"], { env, stdio: "ignore" });
  const request = (cookie = "", method = "GET", data?: unknown, origin = base) => fetch(`${base}/api/context`, { method, headers: { cookie, origin, "content-type": "application/json", "x-context-account": cookie === cookies[1] ? "context-test-b" : "context-test-a" }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
  try {
    let ready = false;
    for (let i = 0; i < 100; i++) {
      if (server.exitCode !== null) throw new Error("Test server failed to start (check port).");
      try { ready = (await fetch(base + "/api/health")).ok; } catch { ready = false; }
      if (ready) break;
      await new Promise(r => setTimeout(r, 200));
    }
    assert.ok(ready, "server ready");
    assert.equal((await request()).status, 401);
    assert.equal((await request("", "PUT", {})).status, 401);
    const res = await request(cookies[0]); assert.equal(res.status, 200, "signed fixture accepted");
    assert.match(res.headers.get("cache-control")!, /no-store/);
    assert.equal((await res.json()).revision, 0);
    const answers = { ...emptyAnswers(), preferredName: "Ana", projectName: "Proyecto privado A", goal: "Mi objetivo", task: "Mi tarea" };
    const data = { action: "draft", answers, consent: true, noticeVersion: CONTEXT_NOTICE_VERSION, revision: 0, step: 2 };
    const swappedAccount = await fetch(base + "/api/context", { method: "PUT", headers: { cookie: cookies[1], origin: base, "content-type": "application/json", "x-context-account": "context-test-a" }, body: JSON.stringify(data) });
    assert.equal(swappedAccount.status, 409, "stale form cannot write to a different signed-in account");
    assert.equal((await (await request(cookies[1])).json()).revision, 0);
    assert.equal((await request(cookies[0], "PUT", data, "https://evil.invalid")).status, 403);
    assert.equal((await request(cookies[0], "PUT", { ...data, userId: "context-test-b" })).status, 422);
    assert.equal((await request(cookies[0], "PUT", { ...data, consent: false })).status, 422);
    assert.equal((await request(cookies[0], "PUT", data)).status, 200);
    const resumed = await (await request(cookies[0])).json();
    assert.equal(resumed.step, 2); assert.equal(resumed.draft.projectName, answers.projectName); assert.equal(resumed.confirmed, null);
    assert.equal((await (await request(cookies[1])).json()).revision, 0);
    assert.equal((await request(cookies[0], "PUT", data)).status, 409);
    assert.equal((await request(cookies[0], "PUT", { ...data, action: "confirm", revision: 1, step: 4 })).status, 200);
    assert.equal((await (await request(cookies[0])).json()).confirmedVersion, 1);
    for (const page of ["/inicio", "/boveda", "/perfil"]) {
      const html = await (await fetch(base + page, { headers: { cookie: cookies[0] } })).text();
      assert.ok(html.includes(answers.projectName), `${page} shows real project`);
      const other = await (await fetch(base + page, { headers: { cookie: cookies[1] } })).text();
      assert.ok(!other.includes(answers.projectName), `${page} isolates account`);
    }
    assert.equal((await fetch(base + "/onboarding", { redirect: "manual" })).status, 307);
    assert.equal((await request(cookies[0], "PUT", { ...data, answers: { ...answers, goal: "x".repeat(70000) }, revision: 2 })).status, 413);
    assert.equal((await fetch(base + "/api/context", { method: "PUT", headers: { cookie: cookies[0], origin: base, "content-type": "application/json", "x-context-account": "context-test-a" }, body: "{" })).status, 400);
    assert.equal((await request(cookies[0], "PUT", { ...data, revision: 2, answers: { ...answers, goal: "Nuevo borrador" } })).status, 200);
    assert.equal((await (await request(cookies[0])).json()).confirmed.goal, "Mi objetivo");
    if (process.env.CONTEXT_UI_FIXTURE) {
      // Optional local browser inspection, with synthetic sessions only. Never production secrets.
      writeFileSync(process.env.CONTEXT_UI_FIXTURE, JSON.stringify({ base, cookie: cookies[1] }), { mode: 0o600 });
      console.log("API tests passed; waiting up to 5 minutes for local UI inspection.");
      for (let i = 0; i < 3000; i++) {
        if (existsSync(process.env.CONTEXT_UI_FIXTURE + ".done")) break;
        await new Promise(r => setTimeout(r, 100));
      }
      rmSync(process.env.CONTEXT_UI_FIXTURE, { force: true });
      rmSync(process.env.CONTEXT_UI_FIXTURE + ".done", { force: true });
    }
  } finally {
    server.kill("SIGTERM");
    await new Promise<void>(resolve => { if (server.exitCode !== null) resolve(); else server.once("exit", () => resolve()); });
    db.close(); rmSync(dir, { recursive: true, force: true });
  }
});
