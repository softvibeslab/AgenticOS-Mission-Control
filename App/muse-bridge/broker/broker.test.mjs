import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createBroker, signCaller } from './index.mjs';
import { createDockerRunner } from './docker-runner.mjs';

const secret = 'broker-secret-with-at-least-thirty-two-characters';
function fixture(options = {}) {
  let clock = 0;
  const provisioned = []; const stopped = []; const requests = [];
  const runner = {
    async provision(entry) { provisioned.push(entry); await new Promise(r => setTimeout(r, 10)); return { host: entry.name }; },
    async stop(entry) { stopped.push(entry); },
  };
  const broker = createBroker({ secret, runner, now: () => clock, idleMs: 100, fetchImpl: async (url, init) => {
    requests.push({ url, init });
    return new Response(JSON.stringify(JSON.parse(init.body).action === 'disconnect' ? { ok: true } : { loggedIn: false, url: 'https://muse.ai/' }), { headers: { 'content-type': 'application/json' } });
  }, ...options });
  return { broker, provisioned, stopped, requests, tick: ms => { clock += ms; } };
}
async function serve(f) {
  f.broker.server.listen(0, '127.0.0.1');
  await new Promise(resolve => f.broker.server.once('listening', resolve));
  return `http://127.0.0.1:${f.broker.server.address().port}/v1/session`;
}
function request(url, userId, body = { userId, action: 'status' }, bearer = secret, signature = signCaller(secret, userId)) {
  return fetch(url, { method: 'POST', headers: { authorization: `Bearer ${bearer}`, 'content-type': 'application/json', 'x-muse-user-id': userId, 'x-muse-user-signature': signature }, body: JSON.stringify(body) });
}

test('two distinct members cannot cross; signed caller and bearer are mandatory', async t => {
  const f = fixture(); t.after(() => f.broker.close()); const url = await serve(f);
  assert.equal((await request(url, 'alice', { userId: 'bob', action: 'status' })).status, 400);
  assert.equal((await request(url, 'alice', undefined, 'wrong')).status, 401);
  assert.equal((await request(url, 'alice', undefined, secret, 'forged')).status, 403);
  assert.equal(f.provisioned.length, 0);
  const [a, b] = await Promise.all([request(url, 'alice'), request(url, 'bob')]);
  assert.equal((await a.json()).loggedIn, false); assert.equal((await b.json()).loggedIn, false);
  assert.equal(f.provisioned.length, 2);
  assert.notEqual(f.provisioned[0].secret, f.provisioned[1].secret);
  assert.notEqual(f.provisioned[0].hermesSecret, f.provisioned[0].secret);
  assert.notEqual(f.provisioned[0].hermesSecret, f.provisioned[1].hermesSecret);
  for (const p of f.provisioned) {
    assert.equal(p.digest, createHash('sha256').update(p.userId).digest('hex'));
    const r = f.requests.find(x => JSON.parse(x.init.body).userId === p.userId);
    assert.equal(r.url, `http://${p.name}:8789/v1/session`);
    assert.equal(r.init.headers.authorization, `Bearer ${p.secret}`);
    assert.equal(r.init.redirect, 'error');
  }
});

test('serializes concurrent requests and provisions only once', async t => {
  const f = fixture(); t.after(() => f.broker.close()); const url = await serve(f);
  const replies = await Promise.all(Array.from({ length: 8 }, () => request(url, 'alice')));
  assert.deepEqual(replies.map(r => r.status), Array(8).fill(200));
  assert.equal(f.provisioned.length, 1); assert.equal(f.requests.length, 8);
});

test('capacity, validation and idle close keep profile volume', async t => {
  const f = fixture({ maxTenants: 1 }); t.after(() => f.broker.close()); const url = await serve(f);
  assert.equal((await request(url, 'alice', { userId: 'alice', action: 'pointer', x: 7, y: 5, url: 'http://evil/' })).status, 400);
  assert.equal((await request(url, 'alice', { userId: 'alice', action: 'key', text: 'x', command: 'rm' })).status, 400);
  assert.equal((await request(url, 'alice', { userId: 'alice', action: 'pointer', x: -1, y: 0 })).status, 400);
  assert.equal((await request(url, 'alice', { userId: '../alice', action: 'status' })).status, 400);
  assert.equal((await request(url, 'alice')).status, 200);
  assert.equal((await request(url, 'bob')).status, 429);
  f.tick(101); await f.broker.sweep();
  assert.equal(f.broker.activeCount(), 0);
  assert.deepEqual(f.stopped, [{ name: f.provisioned[0].name }]);
  assert.equal((await request(url, 'bob')).status, 200);
});

test('untrusted runner host and upstream errors are never proxied', async t => {
  let called = 0;
  const f = fixture({ runner: { async provision() { return { host: 'evil.example' }; }, async stop() {} }, fetchImpl: async () => { called++; throw Error('private upstream details'); } });
  t.after(() => f.broker.close()); const url = await serve(f);
  const res = await request(url, 'alice');
  assert.equal(res.status, 503); assert.deepEqual(await res.json(), { error: 'browser unavailable' });
  assert.equal(called, 0); assert.equal(f.broker.activeCount(), 0);
});

test('Docker runner accepts only pinned image and safe identifiers; never a shell or published port', async () => {
  const calls = []; let created = false;
  const runner = createDockerRunner({ image: `sha256:${'a'.repeat(64)}`, execute: async (...args) => {
    calls.push(args);
    if (args[1][0] === 'run') created = true;
    return { stdout: args[1][0] === 'ps' && created && args[1].includes('label=agenticos.muse.pilot=browser') ? 'fake-id\n' : '' };
  } });
  const digest = createHash('sha256').update('alice').digest('hex'); const name = `muse-${digest.slice(0, 56)}`; const volume = `muse-profile-${digest}`;
  await assert.rejects(runner.provision({ digest: '../bad', name, volume, secret: 'c'.repeat(64), hermesSecret: 'd'.repeat(64), userId: 'alice' }));
  assert.equal(calls.length, 0);
  await runner.provision({ digest, name, volume, secret: 'c'.repeat(64), hermesSecret: 'd'.repeat(64), userId: 'alice' });
  const [, , run] = calls;
  assert.equal(run[0], 'docker'); assert.equal(run[2].shell, false);
  assert.ok(run[1].includes('--read-only')); assert.ok(run[1].includes('--cap-drop'));
  assert.ok(!run[1].includes('-p')); assert.ok(!run[1].includes('c'.repeat(64)));
  assert.equal(run[2].env.MUSE_BRIDGE_TOKEN, 'c'.repeat(64));
  assert.equal(run[2].env.MUSE_HERMES_TOKEN, 'd'.repeat(64));
  await runner.stop({ name });
  assert.deepEqual(calls.at(-1)[1], ['rm', '-f', name]);
  assert.ok(calls.every(c => !c[1].includes('volume') || c[1][1] === 'create'));
});

test('Docker runner refuses a name collision and never removes an unlabelled container', async () => {
  const calls = [];
  const runner = createDockerRunner({ image: `sha256:${'a'.repeat(64)}`, execute: async (_cmd, args) => {
    calls.push(args);
    return { stdout: args[0] === 'ps' ? 'unrelated-container\n' : '' };
  } });
  const digest = createHash('sha256').update('alice').digest('hex');
  await assert.rejects(runner.provision({ digest, name: `muse-${digest.slice(0, 56)}`, volume: `muse-profile-${digest}`, secret: 'c'.repeat(64), hermesSecret: 'd'.repeat(64), userId: 'alice' }), /occupied/);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'ps');
});

test('failed container removal retains tenant and retries cleanup on next sweep', async t => {
  let stops = 0;
  const f = fixture({ runner: {
    async provision(entry) { return { host: entry.name }; },
    async stop() { if (++stops === 1) throw new Error('docker unavailable'); },
  } });
  t.after(() => f.broker.close()); const url = await serve(f);
  assert.equal((await request(url, 'alice')).status, 200);
  f.tick(101); await f.broker.sweep();
  assert.equal(f.broker.activeCount(), 1);
  await f.broker.sweep();
  assert.equal(f.broker.activeCount(), 0);
  assert.equal(stops, 2);
});

test('one member cannot queue unlimited requests while browser is busy', async t => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const f = fixture({ fetchImpl: async () => {
    await gate;
    return new Response(JSON.stringify({ loggedIn: false, url: 'https://muse.ai/' }), { headers: { 'content-type': 'application/json' } });
  } });
  t.after(() => f.broker.close()); const url = await serve(f);
  const pending = Array.from({ length: 8 }, () => request(url, 'alice'));
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.equal((await request(url, 'alice')).status, 429);
  release();
  assert.deepEqual((await Promise.all(pending)).map(r => r.status), Array(8).fill(200));
});

test('member task requires verified Muse login and a confirmed muse_chat call', async t => {
  const tasks = [];
  const f = fixture({
    fetchImpl: async () => Response.json({ loggedIn: true, url: 'https://muse.ai/' }),
    taskRunner: { async runTask(args) { tasks.push(args); return { reply: 'Muse respondió', museCalled: true }; } },
  });
  t.after(() => f.broker.close());
  const loginUrl = await serve(f); const taskUrl = loginUrl.replace('/v1/session', '/v1/task');
  assert.equal((await request(taskUrl, 'alice', { userId: 'alice', prompt: 'Hola' })).status, 409);
  assert.equal((await request(loginUrl, 'alice')).status, 200);
  assert.equal((await request(taskUrl, 'alice', { userId: 'bob', prompt: 'Hola' })).status, 400);
  const response = await request(taskUrl, 'alice', { userId: 'alice', prompt: 'Hola' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reply: 'Muse respondió' });
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].userId, 'alice');
  assert.equal(tasks[0].hermesSecret, f.provisioned[0].hermesSecret);
});

test('does not claim Muse answered when login or worker confirmation is absent', async t => {
  let calls = 0;
  const f = fixture({ taskRunner: { async runTask() { calls++; return { reply: 'Hermes said so', museCalled: false }; } } });
  t.after(() => f.broker.close());
  const loginUrl = await serve(f); const taskUrl = loginUrl.replace('/v1/session', '/v1/task');
  await request(loginUrl, 'alice');
  assert.equal((await request(taskUrl, 'alice', { userId: 'alice', prompt: 'Hola' })).status, 403);
  assert.equal(calls, 0);
  const g = fixture({ fetchImpl: async () => Response.json({ loggedIn: true, url: 'https://muse.ai/' }), taskRunner: { async runTask() { return { reply: 'Hermes said so', museCalled: false }; } } });
  t.after(() => g.broker.close());
  const otherLogin = await serve(g); await request(otherLogin, 'alice');
  assert.equal((await request(otherLogin.replace('/v1/session', '/v1/task'), 'alice', { userId: 'alice', prompt: 'Hola' })).status, 503);
});

test('broker passes disconnect only for the signed member, never for another account', async t => {
  const f = fixture(); t.after(() => f.broker.close()); const url = await serve(f);
  await request(url, 'alice');
  await request(url, 'bob');
  assert.equal((await request(url, 'alice', { userId: 'bob', action: 'disconnect' })).status, 400);
  assert.equal((await request(url, 'alice', { userId: 'alice', action: 'disconnect' })).status, 200);
  assert.equal(f.requests.filter(x => JSON.parse(x.init.body).action === 'disconnect').length, 1);
  assert.equal(f.broker.activeCount(), 1);
  assert.equal(f.stopped.length, 1);
  assert.equal((await request(url, 'alice')).status, 200);
  assert.equal(f.provisioned.length, 3);
});

test('pilot broker refuses even a correctly signed second account', async t => {
  const f = fixture({ pilotMemberId: 'alice', maxTenants: 1 });
  t.after(() => f.broker.close()); const url = await serve(f);
  assert.equal((await request(url, 'bob')).status, 403);
  assert.equal(f.provisioned.length, 0);
  assert.equal((await request(url, 'alice')).status, 200);
  assert.equal(f.provisioned.length, 1);
});

test('disconnect preempts a queued task before Hermes can send', async t => {
  let releaseStatus;
  let statusStarted;
  const started = new Promise(resolve => { statusStarted = resolve; });
  const gate = new Promise(resolve => { releaseStatus = resolve; });
  let delayTaskStatus = false;
  let tasks = 0;
  const f = fixture({
    fetchImpl: async (_url, init) => {
      const action = JSON.parse(init.body).action;
      if (delayTaskStatus && action === 'status') { statusStarted(); await gate; }
      return Response.json(action === 'disconnect' ? { ok: true } : { loggedIn: true, url: 'https://muse.ai/' });
    },
    taskRunner: { async runTask() { tasks++; return { museCalled: true, reply: 'unexpected' }; } },
  });
  t.after(() => f.broker.close());
  const url = await serve(f);
  assert.equal((await request(url, 'alice')).status, 200);
  delayTaskStatus = true;
  const pendingTask = request(url.replace('/v1/session', '/v1/task'), 'alice', { userId: 'alice', prompt: 'Hola' });
  await started;
  const disconnect = request(url, 'alice', { userId: 'alice', action: 'disconnect' });
  // Let the broker process the disconnect request before the status check completes.
  await new Promise(resolve => setTimeout(resolve, 20));
  releaseStatus();
  assert.equal((await pendingTask).status, 503);
  assert.equal((await disconnect).status, 200);
  assert.equal(tasks, 0);
});
