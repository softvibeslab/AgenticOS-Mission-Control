import { execFile as nodeExecFile } from 'node:child_process';
import { promisify } from 'node:util';

const defaultExecute = promisify(nodeExecFile);
const DIGEST = /^[a-f0-9]{64}$/;
const WORKER_NAME = /^hermes-[a-f0-9]{56}-[0-9a-f-]{36}$/;
const FORMAT = '{{.Names}}|{{.Label "agenticos.muse.pilot"}}|{{.Label "agenticos.muse.digest"}}';

/** Stop only labelled pilot containers left by a previous broker process. Never delete volumes. */
export async function reconcilePilotContainers(execute = defaultExecute) {
  const options = { shell: false, timeout: 30000, maxBuffer: 4096 };
  const { stdout } = await execute('docker', ['ps', '-a', '--format', FORMAT, '--filter', 'label=agenticos.muse.pilot'], options);
  const names = [];
  for (const row of stdout.trim().split('\n').filter(Boolean)) {
    const parts = row.split('|');
    if (parts.length !== 3) throw new Error('invalid pilot container label');
    const [name, kind, digest] = parts;
    if (!DIGEST.test(digest) || (kind === 'browser' ? name !== `muse-${digest.slice(0, 56)}` : kind === 'worker' ? !WORKER_NAME.test(name) || !name.startsWith(`hermes-${digest.slice(0, 56)}-`) : true)) throw new Error('unexpected pilot container');
    names.push(name);
  }
  for (const name of names) await execute('docker', ['rm', '-f', name], options);
  return names.length;
}
