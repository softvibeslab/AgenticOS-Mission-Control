import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { createHermesRunner } from './worker-runner.mjs';

const image = `sha256:${'a'.repeat(64)}`;
const key = 'dedicated-fake-key';
const secret = 'f'.repeat(64);
const digest = userId => createHash('sha256').update(userId).digest('hex');
const task = (userId = 'alice') => ({ userId, digest: digest(userId), hermesSecret: secret, prompt: 'A private question?' });
const events = (...items) => items.map(item => JSON.stringify(item)).join('\n') + '\n';
const successful = events(
  { type: 'tool_use', name: 'mcp__muse__muse_chat', tool_call_id: 'call-1' },
  { type: 'tool_result', name: 'mcp__muse__muse_chat', tool_call_id: 'call-1', is_error: false, output: 'ok' },
  { type: 'result', exit_code: 0, text: 'Muse replied.' },
);
function fixture({ output = successful, code = 0, failAt, onRun } = {}) {
  const calls = [];
  const inputs = [];
  let killed = false;
  const execute = async (command, args, options) => {
    calls.push({ command, args, options });
    if (args[0] === failAt) throw Error(`sensitive ${key} ${secret}`);
  };
  const spawnImpl = (command, args, options) => {
    const child = new EventEmitter();
    child.stdout = new EventEmitter();
    child.stderr = new EventEmitter();
    child.stdin = new EventEmitter();
    child.stdin.end = value => {
      inputs.push(value);
      queueMicrotask(() => { child.stdout.emit('data', output); child.emit('close', code); });
    };
    child.kill = () => { killed = true; };
    onRun?.({ command, args, options });
    return child;
  };
  return { runner: createHermesRunner({ image, inferenceKey: key, execute, spawnImpl }), calls, inputs, get killed() { return killed; } };
}

test('requires pinned image and dedicated inference credential', () => {
  assert.throws(() => createHermesRunner({ image: 'hermes:latest', inferenceKey: key }));
  assert.throws(() => createHermesRunner({ image }));
});

test('validates identity, digest, token and prompt before Docker access', async () => {
  const f = fixture();
  for (const input of [
    { ...task(), digest: digest('bob') }, { ...task(), userId: '../alice' },
    { ...task(), prompt: 'x'.repeat(2001) }, { ...task(), prompt: '' },
    { ...task(), hermesSecret: 'short' },
  ]) await assert.rejects(f.runner.runTask(input));
  assert.equal(f.calls.length, 0);
});

test('isolates two members; secrets only in environment, prompt only on stdin; bounded verified reply', async () => {
  const spawned = [];
  const f = fixture({ onRun: call => spawned.push(call) });
  assert.deepEqual(await f.runner.runTask(task()), { reply: 'Muse replied.', museCalled: true });
  assert.deepEqual(await f.runner.runTask(task('bob')), { reply: 'Muse replied.', museCalled: true });
  assert.deepEqual(f.inputs, [task().prompt, task('bob').prompt]);
  for (const [index, userId] of ['alice', 'bob'].entries()) {
    const segment = f.calls.slice(index * 3, index * 3 + 3);
    const [volume, run, remove] = segment;
    assert.deepEqual(volume.args, ['volume', 'create', `hermes-data-${digest(userId)}`]);
    const name = run.args[run.args.indexOf('--name') + 1];
    assert.ok(name.startsWith(`hermes-${digest(userId).slice(0, 56)}-`));
    assert.deepEqual(remove.args, ['rm', '-f', name]);
    assert.equal(run.options.env.MUSE_MEMBER_ID, userId);
    assert.equal(run.options.env.MUSE_MEMBER_BRIDGE_URL, `http://muse-${digest(userId).slice(0, 56)}:8789/v1/hermes`);
    assert.equal(run.options.env.MUSE_HERMES_TOKEN, secret);
    assert.equal(run.options.env.OPENAI_API_KEY, key);
    assert.equal(run.args.at(-1), image);
    assert.ok(run.args.includes('--read-only') && run.args.includes('--cap-drop'));
    assert.ok(run.args.includes('10000:10000') && run.args.includes('muse-bridge-private'));
    assert.ok(!run.args.includes('-p') && !run.args.includes('--publish'));
    assert.ok(run.args.includes(`type=volume,src=hermes-data-${digest(userId)},dst=/opt/data`));
    assert.equal(spawned[index].command, 'docker');
    assert.deepEqual(spawned[index].args.slice(0, 4), ['exec', '-i', name, 'hermes']);
    assert.deepEqual(spawned[index].args.slice(4), ['chat', '--oneshot', '--query-file', '-', '--format', 'stream-json', '--provider', 'custom', '--base-url', 'https://api.openai.com/v1', '-m', 'gpt-4.1-mini', '-t', 'muse']);
    for (const call of [...segment, spawned[index]]) {
      assert.equal(call.options.shell, false);
      assert.ok(!JSON.stringify(call.args).includes(secret));
      assert.ok(!JSON.stringify(call.args).includes(key));
      assert.ok(!JSON.stringify(call.args).includes(task().prompt));
    }
    assert.equal(spawned[index].options.env.OPENAI_API_KEY, undefined);
  }
});

test('fails closed on missing, mismatched, erroneous or unbounded Muse confirmation', async () => {
  const use = { type: 'tool_use', name: 'mcp__muse__muse_chat', tool_call_id: 'a' };
  const result = { type: 'tool_result', name: use.name, tool_call_id: 'a', is_error: false };
  const end = { type: 'result', exit_code: 0, text: 'hello' };
  const cases = [events(end), events(use, { ...result, tool_call_id: 'b' }, end), events(use, { ...result, is_error: true }, end), events(use, result, { ...end, exit_code: 1 }), events(use, result, { ...end, text: 'x'.repeat(20001) }), events(use, result, end, end), 'invalid json\n', 'x'.repeat(128 * 1024 + 1)];
  for (const output of cases) {
    const f = fixture({ output });
    await assert.rejects(f.runner.runTask(task()));
    assert.equal(f.calls.at(-1).args[0], 'rm');
  }
});

test('cleans up after spawn failure, Docker failure and nonzero exit; removal failure never returns success', async () => {
  for (const options of [{ code: 2 }, { failAt: 'run' }, { failAt: 'rm' }]) {
    const f = fixture(options);
    await assert.rejects(f.runner.runTask(task()), error => !error.message.includes(key));
    assert.equal(f.calls.at(-1).args[0], 'rm');
  }
  const f = fixture({ onRun: () => { throw Error('spawn failed'); } });
  await assert.rejects(f.runner.runTask(task()));
  assert.equal(f.calls.at(-1).args[0], 'rm');
});
