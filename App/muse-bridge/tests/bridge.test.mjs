import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createBridge } from '../server.mjs';

const secret = 'test-only-secret-'.repeat(3);
async function fixture(maxSessions = 4, memberId = null, { hermesSecret = null, authenticated = false } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'muse-bridge-test-'));
  fs.chmodSync(root, 0o700);
  const launched = [];
  const bridge = createBridge({ secret, profileRoot: root, maxSessions, memberId, hermesSecret, browserFactory: async profile => {
    const state = { profile, typed: [], clicks: [], closed: false };
    launched.push(state);
    return { url: () => 'https://muse.ai/', checkAuth: () => authenticated, screenshot: () => Buffer.from('png'), click: (x, y) => state.clicks.push([x, y]), type: text => state.typed.push(text), press: key => state.typed.push(`[${key}]`), chat: async prompt => { state.typed.push(`CHAT:${prompt}`); return { reply: `response:${prompt}`, needsApproval: false }; }, close: () => { state.closed = true; } };
  } });
  await new Promise(resolve => bridge.server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${bridge.server.address().port}/v1/session`;
  const call = (body, token = secret) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  return { root, launched, bridge, call, async close() { await bridge.close(); fs.rmSync(root, { recursive: true, force: true }); } };
}

test('two users never share a profile or browser; inputs and screenshots stay scoped', async () => {
  const f = await fixture();
  try {
    const a = { action: 'status', userId: 'member-A' };
    const b = { action: 'status', userId: 'member-B' };
    assert.equal((await f.call(a)).status, 200);
    assert.equal((await f.call(b)).status, 200);
    assert.equal(f.launched.length, 2);
    assert.notEqual(f.launched[0].profile, f.launched[1].profile);
    assert.ok(!f.launched[0].profile.includes('member-A'));
    assert.equal((await f.call({ ...a, action: 'key', text: 'private A' })).status, 200);
    assert.deepEqual(f.launched[0].typed, ['private A']);
    assert.deepEqual(f.launched[1].typed, []);
    assert.equal((await f.call({ ...b, action: 'screenshot' })).status, 200);
    assert.equal(f.launched.length, 2);
  } finally { await f.close(); }
  assert.ok(f.launched.every(s => s.closed));
});

test('reject unauthenticated, unauthorized, malformed and unsafe actions without launching Chrome', async () => {
  const f = await fixture();
  try {
    assert.equal((await f.call({ action: 'status', userId: 'a' }, 'wrong')).status, 401);
    assert.equal((await fetch(`http://127.0.0.1:${f.bridge.server.address().port}/v1/session`, { method: 'POST', body: '{}' })).status, 401);
    for (const body of [
      { action: 'status', userId: '../a' /* hashed, but valid opaque ID */ , url: 'https://evil.test' },
      { action: 'status', userId: '' },
      { action: 'send', userId: 'a', prompt: 'hello' },
      { action: 'key', userId: 'a', text: '\u0000' },
      { action: 'pointer', userId: 'a', x: -1, y: 5 },
      { action: 'status', userId: 'a', profile: '/root/.hermes' },
    ]) assert.equal((await f.call(body)).status, 400);
    assert.equal(f.launched.length, 0);
  } finally { await f.close(); }
});

test('enforces active session cap without substituting another user profile', async () => {
  const f = await fixture(1);
  try {
    assert.equal((await f.call({ action: 'status', userId: 'a' })).status, 200);
    assert.equal((await f.call({ action: 'status', userId: 'b' })).status, 429);
    assert.equal(f.launched.length, 1);
  } finally { await f.close(); }
});

test('simultaneous requests for one member start only one browser', async () => {
  const f = await fixture(1);
  try {
    const body = { action: 'status', userId: 'same-member' };
    const responses = await Promise.all([f.call(body), f.call(body)]);
    assert.deepEqual(responses.map(r => r.status), [200, 200]);
    assert.equal(f.launched.length, 1);
  } finally { await f.close(); }
});

test('permits only the four login navigation keys and routes them to the right user', async () => {
  const f = await fixture();
  try {
    assert.equal((await f.call({ action: 'press', userId: 'a', key: 'Enter' })).status, 200);
    assert.equal((await f.call({ action: 'press', userId: 'b', key: 'Control+L' })).status, 400);
    assert.deepEqual(f.launched[0].typed, ['[Enter]']);
    assert.equal(f.launched.length, 1);
  } finally { await f.close(); }
});

test('one member per instance: another member is rejected before a browser starts', async () => {
  const f = await fixture(1, 'member-A');
  try {
    assert.equal((await f.call({ action: 'status', userId: 'member-B' })).status, 403);
    assert.equal(f.launched.length, 0);
    assert.equal((await f.call({ action: 'status', userId: 'member-A' })).status, 200);
    assert.equal(f.launched.length, 1);
    assert.equal((await f.call({ action: 'key', userId: 'member-B', text: 'secret' })).status, 403);
    assert.deepEqual(f.launched[0].typed, []);
  } finally { await f.close(); }
});

test('Hermes-only route needs separate secret, open authenticated member browser and never accepts login bearer', async () => {
  const hermesSecret = 'hermes-member-only-secret-'.repeat(2);
  const f = await fixture(1, 'member-A', { hermesSecret, authenticated: true });
  try {
    const endpoint = `http://127.0.0.1:${f.bridge.server.address().port}/v1/hermes`;
    const ask = (token, body) => fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
    assert.equal((await ask(hermesSecret, { prompt: 'hola' })).status, 409);
    assert.equal((await ask(secret, { prompt: 'hola' })).status, 401);
    assert.equal((await f.call({ userId: 'member-A', action: 'status' })).status, 200);
    assert.equal((await ask(hermesSecret, { prompt: 'hola', userId: 'member-B' })).status, 400);
    const response = await ask(hermesSecret, { prompt: 'hola' });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { reply: 'response:hola', needsApproval: false });
    assert.deepEqual(f.launched[0].typed, ['CHAT:hola']);
  } finally { await f.close(); }
});

test('Hermes route refuses to send without verified Muse login', async () => {
  const hermesSecret = 'hermes-member-only-secret-'.repeat(2);
  const f = await fixture(1, 'member-A', { hermesSecret });
  try {
    await f.call({ userId: 'member-A', action: 'status' });
    const response = await fetch(`http://127.0.0.1:${f.bridge.server.address().port}/v1/hermes`, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${hermesSecret}` }, body: JSON.stringify({ prompt: 'hola' }) });
    assert.equal(response.status, 403);
    assert.deepEqual(f.launched[0].typed, []);
  } finally { await f.close(); }
});

test('disconnect closes and deletes only the requesting member Chrome profile', async () => {
  const f = await fixture();
  try {
    await f.call({ userId: 'member-A', action: 'status' });
    await f.call({ userId: 'member-B', action: 'status' });
    const [a, b] = f.launched;
    fs.writeFileSync(path.join(a.profile, 'test-cookie'), 'fake');
    fs.writeFileSync(path.join(b.profile, 'test-cookie'), 'fake');
    const response = await f.call({ userId: 'member-A', action: 'disconnect' });
    assert.equal(response.status, 200);
    assert.equal(a.closed, true);
    assert.equal(b.closed, false);
    assert.equal(fs.existsSync(a.profile), false);
    assert.equal(fs.existsSync(b.profile), true);
    assert.equal((await f.call({ userId: 'member-B', action: 'status' })).status, 200);
  } finally { await f.close(); }
});

test('one-member container refuses to disconnect a different member', async () => {
  const f = await fixture(1, 'member-A');
  try {
    await f.call({ userId: 'member-A', action: 'status' });
    assert.equal((await f.call({ userId: 'member-B', action: 'disconnect' })).status, 403);
    assert.equal(f.launched[0].closed, false);
  } finally { await f.close(); }
});
