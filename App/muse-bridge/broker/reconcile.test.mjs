import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { reconcilePilotContainers } from './reconcile.mjs';

const digest = createHash('sha256').update('alice').digest('hex');
const browser = `muse-${digest.slice(0, 56)}`;
const worker = `hermes-${digest.slice(0, 56)}-00000000-0000-4000-8000-000000000000`;

test('removes only validated, labelled orphan containers without touching volumes', async () => {
  const calls = [];
  const exec = async (cmd, args, opts) => {
    calls.push({ cmd, args, opts });
    if (args[0] === 'ps') return { stdout: `${browser}|browser|${digest}\n${worker}|worker|${digest}\n` };
    return { stdout: '' };
  };
  assert.equal(await reconcilePilotContainers(exec), 2);
  assert.deepEqual(calls.slice(1).map(c => c.args), [['rm', '-f', browser], ['rm', '-f', worker]]);
  assert.ok(calls.every(c => c.cmd === 'docker' && c.opts.shell === false));
  assert.ok(calls.every(c => !c.args.includes('volume')));
});

test('refuses any unexpected label/name before deleting anything', async () => {
  const calls = [];
  const exec = async (_cmd, args) => {
    calls.push(args);
    return { stdout: `${browser}|browser|${digest}\nagenticos-main-web-1|browser|${digest}\n` };
  };
  await assert.rejects(reconcilePilotContainers(exec), /unexpected/);
  assert.equal(calls.length, 1);
});
