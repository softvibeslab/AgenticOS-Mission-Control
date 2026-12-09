import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createHash, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { chatWithMuse } from './muse-chat.mjs';
import { blockedBrowserUrl } from './network-policy.mjs';

const LIMIT = 4096;
const MAX_SESSIONS = 4;
const VIEWPORT = { width: 1366, height: 900 };
const ALLOWED_HOSTS = new Set(['muse.ai', 'www.muse.ai', 'facebook.com', 'www.facebook.com', 'm.facebook.com', 'accountscenter.facebook.com']);
const expected = new Set(['status', 'screenshot', 'pointer', 'key', 'press', 'disconnect']);

function equal(a, b) {
  const x = Buffer.from(a); const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function respond(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(data));
}
function profilePath(root, userId) {
  if (typeof userId !== 'string' || userId.length < 1 || userId.length > 160 || /[\u0000-\u001f]/.test(userId)) throw new Error('invalid user');
  return path.join(root, createHash('sha256').update(userId, 'utf8').digest('hex'));
}
function validate(body) {
  if (!body || Array.isArray(body) || typeof body !== 'object' || !expected.has(body.action)) return false;
  const keys = Object.keys(body);
  const allowed = body.action === 'pointer' ? ['action', 'userId', 'x', 'y'] : body.action === 'key' ? ['action', 'userId', 'text'] : body.action === 'press' ? ['action', 'userId', 'key'] : ['action', 'userId'];
  if (keys.some(k => !allowed.includes(k))) return false;
  if (body.action === 'pointer' && (!Number.isInteger(body.x) || body.x < 0 || body.x > VIEWPORT.width || !Number.isInteger(body.y) || body.y < 0 || body.y > VIEWPORT.height)) return false;
  if (body.action === 'key' && (typeof body.text !== 'string' || body.text.length < 1 || body.text.length > 200 || /[\u0000-\u001f]/.test(body.text))) return false;
  if (body.action === 'press' && !['Enter', 'Tab', 'Backspace', 'Escape'].includes(body.key)) return false;
  try { profilePath('/tmp', body.userId); } catch { return false; }
  return true;
}

/** Injectable browserFactory permits isolation tests without opening a real Meta account. */
export function createBridge({ secret, profileRoot, browserFactory, maxSessions = MAX_SESSIONS, memberId = null, hermesSecret = null }) {
  if (typeof secret !== 'string' || secret.length < 32) throw new Error('internal secret required');
  if (hermesSecret !== null && (typeof hermesSecret !== 'string' || hermesSecret.length < 32 || equal(hermesSecret, secret) || memberId === null)) throw new Error('separate member Hermes secret required');
  if (!path.isAbsolute(profileRoot)) throw new Error('absolute profileRoot required');
  if (memberId !== null) profilePath(profileRoot, memberId);
  if (fs.existsSync(profileRoot) && (fs.lstatSync(profileRoot).isSymbolicLink() || (fs.statSync(profileRoot).mode & 0o077))) throw new Error('unsafe profileRoot');
  fs.mkdirSync(profileRoot, { recursive: true, mode: 0o700 });
  const sessions = new Map();
  const opening = new Map();
  const chatting = new Set();
  const server = http.createServer(async (req, res) => {
    const hermes = req.url === '/v1/hermes';
    if (req.method !== 'POST' || (!hermes && req.url !== '/v1/session')) return respond(res, 404, { error: 'not found' });
    if (hermes && !hermesSecret) return respond(res, 404, { error: 'not found' });
    const bearer = req.headers.authorization;
    if (!bearer?.startsWith('Bearer ') || !equal(bearer.slice(7), hermes ? hermesSecret : secret)) return respond(res, 401, { error: 'unauthorized' });
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return respond(res, 415, { error: 'invalid type' });
    let size = 0; const chunks = [];
    try {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > LIMIT) return respond(res, 413, { error: 'too large' });
        chunks.push(chunk);
      }
    } catch { return respond(res, 400, { error: 'invalid request' }); }
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return respond(res, 400, { error: 'invalid json' }); }
    if (hermes) {
      if (!body || Array.isArray(body) || typeof body !== 'object' || Object.keys(body).length !== 1 || typeof body.prompt !== 'string' || body.prompt.trim().length < 1 || body.prompt.length > 2000) return respond(res, 400, { error: 'invalid prompt' });
      const key = profilePath(profileRoot, memberId);
      const browser = sessions.get(key);
      if (!browser) return respond(res, 409, { error: 'Muse session not open' });
      if (chatting.has(key)) return respond(res, 429, { error: 'Muse is busy' });
      chatting.add(key);
      try {
        const url = new URL(await browser.url());
        if (url.protocol !== 'https:' || !['muse.ai', 'www.muse.ai'].includes(url.hostname) || await browser.checkAuth() !== true) return respond(res, 403, { error: 'Muse login required' });
        const answer = await browser.chat(body.prompt);
        if (typeof answer.reply !== 'string' || answer.reply.length > 20000) throw new Error('invalid reply');
        return respond(res, 200, { reply: answer.reply, needsApproval: answer.needsApproval === true });
      } catch { return respond(res, 503, { error: 'Muse reply unavailable; do not retry automatically' }); }
      finally { chatting.delete(key); }
    }
    if (!validate(body)) return respond(res, 400, { error: 'invalid action' });
    if (memberId !== null && body.userId !== memberId) return respond(res, 403, { error: 'wrong member' });
    const key = profilePath(profileRoot, body.userId);
    if (chatting.has(key) || opening.has(key) && body.action === 'disconnect') return respond(res, 429, { error: 'Muse is busy' });
    if (body.action === 'disconnect') {
      try {
        const browser = sessions.get(key);
        if (browser) await browser.close();
        sessions.delete(key);
        fs.rmSync(key, { recursive: true, force: true });
        return respond(res, 200, { ok: true });
      } catch { return respond(res, 503, { error: 'session removal unconfirmed' }); }
    }
    try {
      let browser = sessions.get(key);
      if (!browser) {
        let pending = opening.get(key);
        if (!pending) {
          if (sessions.size + opening.size >= maxSessions) return respond(res, 429, { error: 'capacity reached' });
          if (fs.existsSync(key) && fs.lstatSync(key).isSymbolicLink()) return respond(res, 400, { error: 'invalid profile' });
          fs.mkdirSync(key, { recursive: true, mode: 0o700 });
          pending = Promise.resolve().then(() => browserFactory(key));
          opening.set(key, pending);
        }
        try {
          browser = await pending;
          sessions.set(key, browser);
        } finally { opening.delete(key); }
      }
      const url = new URL(await browser.url());
      if (url.protocol !== 'https:' || !ALLOWED_HOSTS.has(url.hostname)) return respond(res, 403, { error: 'browser left approved login origins' });
      if (body.action === 'status') {
        const loggedIn = await browser.checkAuth();
        return respond(res, 200, { loggedIn: loggedIn === true, url: `${url.origin}${url.pathname}` });
      }
      if (body.action === 'screenshot') {
        const png = await browser.screenshot();
        if (!Buffer.isBuffer(png) || png.length > 1024 * 1024) return respond(res, 502, { error: 'image unavailable' });
        return respond(res, 200, { image: png.toString('base64'), width: VIEWPORT.width, height: VIEWPORT.height });
      }
      if (body.action === 'pointer') await browser.click(body.x, body.y);
      if (body.action === 'key') await browser.type(body.text);
      if (body.action === 'press') await browser.press(body.key);
      return respond(res, 200, { ok: true });
    } catch {
      return respond(res, 503, { error: 'browser unavailable' });
    }
  });
  return { server, async close() { await Promise.allSettled([...opening.values()]); await Promise.allSettled([...sessions.values()].map(s => s.close())); sessions.clear(); await new Promise(resolve => server.close(resolve)); }, sessionCount: () => sessions.size };
}

export async function realBrowser(profile) {
  const { chromium } = await import('playwright-core');
  const context = await chromium.launchPersistentContext(profile, {
    ...(process.env.CHROME_EXECUTABLE ? { executablePath: process.env.CHROME_EXECUTABLE } : { channel: 'chrome' }),
    headless: true, viewport: VIEWPORT, acceptDownloads: false,
    args: ['--no-first-run', '--no-default-browser-check'],
  });
  let page;
  try {
    await context.route('**/*', route => blockedBrowserUrl(route.request().url()) ? route.abort() : route.continue());
    page = context.pages()[0] || await context.newPage();
    await page.goto('https://muse.ai/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  } catch (error) { await context.close(); throw error; }
  return {
    url: () => page.url(),
    async checkAuth() {
      if (!new URL(page.url()).hostname.endsWith('muse.ai')) return false;
      return page.evaluate(async () => {
        try { const r = await fetch('/api/auth/check', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: '{}' }); const j = await r.json(); return j?.ok === true; } catch { return false; }
      });
    },
    screenshot: () => page.screenshot({ type: 'png', timeout: 10000 }),
    click: (x, y) => page.mouse.click(x, y),
    type: text => page.keyboard.insertText(text),
    press: key => page.keyboard.press(key),
    chat: prompt => chatWithMuse(page, prompt),
    close: () => context.close(),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { MUSE_BRIDGE_TOKEN: secret, MUSE_PROFILE_ROOT: profileRoot, MUSE_MEMBER_ID: memberId, MUSE_HERMES_TOKEN: hermesSecret } = process.env;
  if (!secret || !profileRoot || !memberId) throw new Error('MUSE_BRIDGE_TOKEN, MUSE_PROFILE_ROOT and MUSE_MEMBER_ID required');
  const bridge = createBridge({ secret, profileRoot, browserFactory: realBrowser, memberId, hermesSecret: hermesSecret || null, maxSessions: 1 });
  const listenHost = process.env.MUSE_BRIDGE_LISTEN_HOST === '0.0.0.0' ? '0.0.0.0' : '127.0.0.1';
  bridge.server.listen(8789, listenHost);
  for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => { void bridge.close().then(() => process.exit(0)); });
}
