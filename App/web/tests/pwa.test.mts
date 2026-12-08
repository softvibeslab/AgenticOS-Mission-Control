import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import manifest from "../src/app/manifest.ts";

test("manifest e iconos coherentes para instalación", () => {
  const m = manifest();
  assert.equal(m.id, "/"); assert.equal(m.start_url, "/inicio"); assert.equal(m.scope, "/");
  assert.equal(m.display, "standalone"); assert.equal(m.lang, "es-MX");
  assert.equal(m.theme_color, "#070B0B");
  assert.ok(m.icons?.some(i => i.sizes === "192x192"));
  assert.ok(m.icons?.some(i => i.sizes === "512x512" && i.purpose === "maskable"));
  for (const icon of m.icons ?? []) {
    const png = readFileSync(`public${icon.src}`);
    assert.equal(png.subarray(1, 4).toString(), "PNG");
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes);
  }
  const apple = readFileSync("public/brand/apple-touch-icon.png");
  assert.equal(apple.subarray(1, 4).toString(), "PNG");
});

test("worker solo red: no caché, no API, no escrituras ni dominios externos", async () => {
  const handlers: Record<string, (event: unknown) => void> = {};
  const fetched: string[] = [];
  const context = {
    URL,
    self: { location: { origin: "https://app.example" }, addEventListener: (name: string, fn: (event: unknown) => void) => { handlers[name] = fn; }, skipWaiting: async () => {}, clients: { claim: async () => {} } },
    fetch: async (request: { url: string }) => { fetched.push(request.url); return "network-response"; },
    get caches() { throw new Error("No private offline cache allowed"); },
  };
  vm.runInNewContext(readFileSync("public/sw.js", "utf8"), context);
  assert.ok(handlers.install && handlers.activate && handlers.fetch);
  for (const [method, url] of [["GET", "https://app.example/api/context"], ["GET", "https://app.example/api/auth/callback/google"], ["PUT", "https://app.example/api/context"], ["GET", "https://accounts.google.com/"]]) {
    handlers.fetch({ request: { method, url }, respondWith: () => assert.fail("Must not intercept sensitive requests") });
  }
  assert.equal(fetched.length, 0);
  let response: unknown;
  handlers.fetch({ request: { method: "GET", url: "https://app.example/inicio" }, respondWith: (r: unknown) => { response = r; } });
  assert.equal(await response, "network-response"); assert.equal(fetched.length, 1);
});
