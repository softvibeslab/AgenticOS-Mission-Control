import http from 'node:http';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const actions = new Set(['status', 'screenshot', 'pointer', 'key', 'press', 'disconnect']);
const fields = { status: ['userId', 'action'], screenshot: ['userId', 'action'], disconnect: ['userId', 'action'], pointer: ['userId', 'action', 'x', 'y'], key: ['userId', 'action', 'text'], press: ['userId', 'action', 'key'] };
const LIMIT = 4096;
const ID = /^[A-Za-z0-9][A-Za-z0-9_.:@-]{0,159}$/;
const HOST = /^muse-[a-f0-9]{56}$/;

function equal(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const x = Buffer.from(a); const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function validId(id) { return typeof id === 'string' && ID.test(id) && !['.', '..'].includes(id); }
function validBody(body) {
  if (!body || Array.isArray(body) || typeof body !== 'object' || !actions.has(body.action) || !validId(body.userId)) return false;
  const keys = Object.keys(body);
  if (keys.length !== fields[body.action].length || keys.some(k => !fields[body.action].includes(k))) return false;
  if (body.action === 'pointer') return Number.isInteger(body.x) && body.x >= 0 && body.x <= 1366 && Number.isInteger(body.y) && body.y >= 0 && body.y <= 900;
  if (body.action === 'key') return typeof body.text === 'string' && body.text.length > 0 && body.text.length <= 200 && !/[\u0000-\u001f\u007f]/.test(body.text);
  if (body.action === 'press') return ['Enter', 'Tab', 'Backspace', 'Escape'].includes(body.key);
  return true;
}
function send(res, status, data) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
  res.end(JSON.stringify(data));
}

// Caller identity must come from the trusted web server's session, never a client-selected body field.
// The web server signs its session-derived ID; it must not expose either secret to browsers.
export function signCaller(secret, userId) {
  if (typeof secret !== 'string' || secret.length < 32 || !validId(userId)) throw new Error('invalid caller');
  return createHmac('sha256', secret).update(userId).digest('hex');
}
export function signedCaller(secret) {
  return req => {
    const id = req.headers['x-muse-user-id'];
    const sig = req.headers['x-muse-user-signature'];
    return validId(id) && typeof sig === 'string' && equal(sig, signCaller(secret, id)) ? id : null;
  };
}

/** runner.provision({digest, name, volume, secret, userId}) -> {host}; runner.stop({name}). */
export function createBroker({ secret, runner, taskRunner = null, fetchImpl = globalThis.fetch, identifyCaller = signedCaller(secret), maxTenants = 4, idleMs = 300000, now = Date.now, pilotMemberId = null }) {
  if (typeof secret !== 'string' || secret.length < 32 || !runner || typeof runner.provision !== 'function' || typeof runner.stop !== 'function' || typeof fetchImpl !== 'function' || typeof identifyCaller !== 'function' || !Number.isSafeInteger(maxTenants) || maxTenants < 1 || !Number.isSafeInteger(idleMs) || idleMs < 1) throw new Error('invalid broker configuration');
  if (pilotMemberId !== null && !validId(pilotMemberId)) throw new Error('invalid pilot account');
  const tenants = new Map();
  let closed = false;
  function queue(tenant, operation) {
    tenant.pending++;
    const next = tenant.tail.then(operation);
    tenant.tail = next.then(() => {}, () => {}).finally(() => { tenant.pending--; });
    return next;
  }
  async function stop(tenant) {
    await runner.stop({ name: tenant.name });
    tenant.ready = false;
    if (tenants.get(tenant.digest) === tenant) tenants.delete(tenant.digest);
  }
  async function sweep() {
    await Promise.allSettled([...tenants.values()].filter(t => now() - t.lastUsed >= idleMs).map(t => queue(t, () => now() - t.lastUsed >= idleMs ? stop(t) : undefined)));
  }
  const timer = setInterval(() => { void sweep(); }, Math.max(1000, Math.min(idleMs, 30000)));
  timer.unref();
  const server = http.createServer(async (req, res) => {
    const task = req.url === '/v1/task';
    if (req.method !== 'POST' || (!task && req.url !== '/v1/session')) return send(res, 404, { error: 'not found' });
    if (!equal(req.headers.authorization, `Bearer ${secret}`)) return send(res, 401, { error: 'unauthorized' });
    let caller;
    try { caller = identifyCaller(req); } catch { /* deny */ }
    if (!validId(caller)) return send(res, 403, { error: 'invalid caller' });
    if (pilotMemberId !== null && caller !== pilotMemberId) return send(res, 403, { error: 'pilot member only' });
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(res, 415, { error: 'invalid type' });
    const chunks = []; let size = 0;
    try {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > LIMIT) return send(res, 413, { error: 'too large' });
        chunks.push(chunk);
      }
    } catch { return send(res, 400, { error: 'invalid request' }); }
    let body;
    try { body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))); }
    catch { return send(res, 400, { error: 'invalid json' }); }
    if (!body || Array.isArray(body) || typeof body !== 'object' || body.userId !== caller) return send(res, 400, { error: 'invalid member' });
    if (task ? (Object.keys(body).length !== 2 || typeof body.prompt !== 'string' || !body.prompt.trim() || body.prompt.length > 2000) : !validBody(body)) return send(res, 400, { error: 'invalid action' });
    const digest = createHash('sha256').update(caller).digest('hex');
    let tenant = tenants.get(digest);
    if (task) {
      if (!taskRunner || typeof taskRunner.runTask !== 'function') return send(res, 503, { error: 'member Hermes not configured' });
      if (!tenant?.ready || tenant.cleanupPending) return send(res, 409, { error: 'Muse browser not ready' });
      if (tenant.pending >= 8) return send(res, 429, { error: 'member queue full' });
      try {
        const result = await queue(tenant, async () => {
          if (closed || tenant.cleanupPending || tenants.get(digest) !== tenant || !tenant.ready) throw new Error('unavailable');
          const check = await fetchImpl(`http://${tenant.name}:8789/v1/session`, {
            method: 'POST', headers: { authorization: `Bearer ${tenant.secret}`, 'content-type': 'application/json' },
            body: JSON.stringify({ userId: caller, action: 'status' }), redirect: 'error', signal: AbortSignal.timeout(15000),
          });
          if (!check.ok || !check.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('status unavailable');
          const statusReader = check.body?.getReader();
          if (!statusReader) throw new Error('status empty');
          const statusParts = []; let statusLength = 0;
          while (true) {
            const { done, value } = await statusReader.read();
            if (done) break;
            statusLength += value.byteLength;
            if (statusLength > 4096) { await statusReader.cancel(); throw new Error('status too large'); }
            statusParts.push(value);
          }
          const status = JSON.parse(Buffer.concat(statusParts).toString('utf8'));
          if (status.loggedIn !== true) return { status: 403, data: { error: 'Muse login required' } };
          if (tenant.cleanupPending) throw new Error('disconnect requested');
          const answer = await taskRunner.runTask({ digest, userId: caller, hermesSecret: tenant.hermesSecret, prompt: body.prompt });
          if (answer?.museCalled !== true || typeof answer.reply !== 'string' || !answer.reply.trim() || answer.reply.length > 20000) throw new Error('Muse call unverified');
          tenant.lastUsed = now();
          return { status: 200, data: { reply: answer.reply } };
        });
        return send(res, result.status, result.data);
      } catch { return send(res, 503, { error: 'Muse result unconfirmed; do not retry automatically' }); }
    }
    if (body.action === 'disconnect' && tenant) tenant.cleanupPending = true;
    if (!tenant) {
      if (closed) return send(res, 503, { error: 'unavailable' });
      if (tenants.size >= maxTenants) return send(res, 429, { error: 'capacity reached' });
      tenant = { digest, name: `muse-${digest.slice(0, 56)}`, volume: `muse-profile-${digest}`, secret: randomBytes(32).toString('hex'), hermesSecret: randomBytes(32).toString('hex'), tail: Promise.resolve(), pending: 0, ready: false, cleanupPending: false, lastUsed: now() };
      tenants.set(digest, tenant); // reserve capacity before the first await
    }
    if (tenant.pending >= 8 && body.action !== 'disconnect') return send(res, 429, { error: 'member queue full' });
    try {
      const result = await queue(tenant, async () => {
        if (tenants.get(digest) !== tenant) throw new Error('stale tenant');
        if (tenant.cleanupPending && body.action !== 'disconnect') throw new Error('cleanup pending');
        if (closed) throw new Error('closed');
        let spawned = false;
        if (!tenant.ready) {
          const target = await runner.provision({ digest, name: tenant.name, volume: tenant.volume, secret: tenant.secret, hermesSecret: tenant.hermesSecret, userId: caller });
          if (!target || target.host !== tenant.name || !HOST.test(target.host)) throw new Error('unsafe target');
          tenant.ready = true;
          spawned = true;
        }
        tenant.lastUsed = now();
        let upstream;
        for (let attempt = 0; attempt < 30; attempt++) {
          try {
            upstream = await fetchImpl(`http://${tenant.name}:8789/v1/session`, {
              method: 'POST', headers: { authorization: `Bearer ${tenant.secret}`, 'content-type': 'application/json' },
              body: JSON.stringify(body), redirect: 'error', signal: AbortSignal.timeout(15000),
            });
            break;
          } catch (error) {
            const code = error?.cause?.code;
            if (!spawned || !['status', 'screenshot'].includes(body.action) || !['ECONNREFUSED', 'ENOTFOUND'].includes(code) || attempt === 29) throw error;
            await new Promise(resolve => setTimeout(resolve, 250));
          }
        }
        if (!upstream.ok || !upstream.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('upstream');
        const reader = upstream.body?.getReader();
        if (!reader) throw new Error('upstream empty');
        const parts = []; let length = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          length += value.byteLength;
          if (length > 1500000) { await reader.cancel(); throw new Error('upstream too large'); }
          parts.push(value);
        }
        const parsed = JSON.parse(Buffer.concat(parts).toString('utf8'));
        if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') throw new Error('upstream payload');
        let safe;
        if (body.action === 'status') {
          if (typeof parsed.loggedIn !== 'boolean' || typeof parsed.url !== 'string' || parsed.url.length > 2048 || /[?#]/.test(parsed.url)) throw new Error('invalid status');
          const location = new URL(parsed.url);
          if (location.protocol !== 'https:' || !['muse.ai', 'www.muse.ai', 'facebook.com', 'www.facebook.com', 'm.facebook.com', 'accountscenter.facebook.com'].includes(location.hostname)) throw new Error('invalid status origin');
          safe = { loggedIn: parsed.loggedIn, url: parsed.url };
        } else if (body.action === 'screenshot') {
          if (typeof parsed.image !== 'string' || parsed.image.length > 1400000 || !/^[A-Za-z0-9+/=]+$/.test(parsed.image) || parsed.width !== 1366 || parsed.height !== 900) throw new Error('invalid image');
          safe = { image: parsed.image, width: 1366, height: 900 };
        } else {
          if (parsed.ok !== true) throw new Error('invalid operation');
          safe = { ok: true };
        }
        tenant.lastUsed = now();
        if (body.action === 'disconnect') await stop(tenant);
        return safe;
      });
      return send(res, 200, result);
    } catch {
      // Keep a failed cleanup tracked: it still occupies capacity and must be retried.
      if (!tenant.ready && tenants.get(digest) === tenant) {
        tenant.cleanupPending = true;
        try { await stop(tenant); } catch { tenant.lastUsed = 0; }
      }
      return send(res, 503, { error: 'browser unavailable' });
    }
  });
  return { server, sweep, activeCount: () => tenants.size, async close() {
    closed = true;
    clearInterval(timer);
    await Promise.allSettled([...tenants.values()].map(t => queue(t, () => stop(t))));
    if (server.listening) await new Promise(resolve => server.close(resolve));
  } };
}
