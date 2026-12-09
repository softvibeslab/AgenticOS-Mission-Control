import { execFile as nodeExecFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { promisify } from 'node:util';

const execFile = promisify(nodeExecFile);
const HEX = /^[a-f0-9]{64}$/;
const NETWORK = 'muse-bridge-private';

// IMAGE MUST be a locally built immutable image ID (docker inspect .Id), never a mutable tag.
export function createDockerRunner({ image, execute = execFile }) {
  if (typeof image !== 'string' || !/^sha256:[a-f0-9]{64}$/.test(image) || typeof execute !== 'function') throw new Error('pinned image ID required');
  async function docker(args, env = process.env) {
    return execute('docker', args, { shell: false, timeout: 30000, maxBuffer: 4096, env });
  }
  function names(digest) {
    if (typeof digest !== 'string' || !HEX.test(digest)) throw new Error('invalid digest');
    return { name: `muse-${digest.slice(0, 56)}`, volume: `muse-profile-${digest}` };
  }
  return {
    async provision({ digest, name, volume, secret, hermesSecret, userId }) {
      const safe = names(digest);
      if (name !== safe.name || volume !== safe.volume || typeof secret !== 'string' || !HEX.test(secret) || typeof hermesSecret !== 'string' || !HEX.test(hermesSecret) || secret === hermesSecret || typeof userId !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_.:@-]{0,159}$/.test(userId) || ['.', '..'].includes(userId) || createHash('sha256').update(userId).digest('hex') !== digest) throw new Error('invalid tenant');
      // Startup reconciliation removes only labelled prior pilot containers.
      // A remaining name collision must fail closed, never delete an unrelated container.
      const existing = await docker(['ps', '-aq', '--filter', `name=^/${safe.name}$`]);
      if (existing?.stdout?.trim()) throw new Error('container name occupied');
      await docker(['volume', 'create', safe.volume]);
      await docker(['run', '-d', '--init', '--name', safe.name, '--network', NETWORK, '--network-alias', safe.name,
        '--label', 'agenticos.muse.pilot=browser', '--label', `agenticos.muse.digest=${digest}`,
        '--user', '1000:1000', '--read-only', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
        '--pids-limit', '256', '--memory', '1g', '--cpus', '1', '--shm-size', '256m', '--tmpfs', '/tmp:rw,nosuid,size=256m',
        '--mount', `type=volume,src=${safe.volume},dst=/data`,
        '-e', 'MUSE_BRIDGE_TOKEN', '-e', 'MUSE_HERMES_TOKEN', '-e', 'MUSE_MEMBER_ID', '-e', 'MUSE_PROFILE_ROOT=/data',
        '-e', 'MUSE_BRIDGE_LISTEN_HOST=0.0.0.0', image],
      { ...process.env, MUSE_BRIDGE_TOKEN: secret, MUSE_HERMES_TOKEN: hermesSecret, MUSE_MEMBER_ID: userId });
      return { host: safe.name };
    },
    async stop({ name }) {
      if (typeof name !== 'string' || !/^muse-[a-f0-9]{56}$/.test(name)) throw new Error('invalid container');
      const owned = await docker(['ps', '-aq', '--filter', `name=^/${name}$`, '--filter', 'label=agenticos.muse.pilot=browser']);
      if (!owned?.stdout?.trim()) {
        const occupied = await docker(['ps', '-aq', '--filter', `name=^/${name}$`]);
        if (occupied?.stdout?.trim()) throw new Error('container not owned by Muse broker');
        return; // already absent
      }
      await docker(['rm', '-f', name]); // leave profile volume intact
    },
  };
}
