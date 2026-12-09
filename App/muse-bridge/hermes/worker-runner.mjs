import { execFile as nodeExecFile, spawn as nodeSpawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { promisify } from 'node:util';

const defaultExecute = promisify(nodeExecFile);
const IMAGE = /^sha256:[a-f0-9]{64}$/;
const HEX = /^[a-f0-9]{64}$/;
const USER = /^[A-Za-z0-9][A-Za-z0-9_.:@-]{0,159}$/;
const TOOL = 'mcp__muse__muse_chat';
const LIMIT = 128 * 1024;
const REPLY_LIMIT = 20000;
const TIMEOUT = 150000;
const CLI = ['hermes', 'chat', '--oneshot', '--query-file', '-', '--format', 'stream-json', '--provider', 'custom', '--base-url', 'https://api.openai.com/v1', '-m', 'gpt-4.1-mini', '-t', 'muse'];

function parseResult(output) {
  const used = new Set();
  const completed = new Set();
  let result;
  for (const line of output.split('\n')) {
    if (!line.trim()) continue;
    const event = JSON.parse(line);
    if (result) throw new Error('events after terminal result');
    if (event.type === 'tool_use' && event.name === TOOL && typeof event.tool_call_id === 'string' && event.tool_call_id) used.add(event.tool_call_id);
    if (event.type === 'tool_result' && event.name === TOOL && used.has(event.tool_call_id) && event.is_error === false) completed.add(event.tool_call_id);
    if (event.type === 'result') result = event;
  }
  if (!result || result.exit_code !== 0 || typeof result.text !== 'string' || !result.text.trim() || result.text.length > REPLY_LIMIT || used.size === 0 || completed.size !== used.size) throw new Error('unconfirmed Muse result');
  return { reply: result.text, museCalled: true };
}

// The caller authenticates the member; this runner also verifies its browser digest binding.
export function createHermesRunner({ image, inferenceKey, execute = defaultExecute, spawnImpl = nodeSpawn } = {}) {
  if (typeof image !== 'string' || !IMAGE.test(image) || typeof inferenceKey !== 'string' || !inferenceKey.trim() || typeof execute !== 'function' || typeof spawnImpl !== 'function') throw new Error('isolated Hermes configuration required');
  const active = new Set();
  const clientEnv = { PATH: process.env.PATH || '/usr/bin:/bin' };
  async function docker(args, env = clientEnv) {
    try { return await execute('docker', args, { shell: false, timeout: 30000, maxBuffer: 4096, env }); }
    catch { throw new Error('Docker worker command failed'); }
  }
  function chat(name, prompt) {
    return new Promise((resolve, reject) => {
      let child;
      try { child = spawnImpl('docker', ['exec', '-i', name, ...CLI], { shell: false, env: clientEnv, stdio: ['pipe', 'pipe', 'pipe'] }); }
      catch { reject(new Error('Hermes invocation failed')); return; }
      let stdout = '';
      let stderrBytes = 0;
      let finished = false;
      const fail = () => { if (!finished) { finished = true; clearTimeout(timer); child.kill(); reject(new Error('Hermes invocation failed')); } };
      const timer = setTimeout(fail, TIMEOUT);
      child.stdout.on('data', chunk => {
        if (finished) return;
        stdout += chunk.toString('utf8');
        if (Buffer.byteLength(stdout) > LIMIT) fail();
      });
      child.stderr.on('data', chunk => { stderrBytes += Buffer.byteLength(chunk); if (stderrBytes > LIMIT) fail(); });
      child.stdin.on('error', fail);
      child.on('error', fail);
      child.on('close', code => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        if (code !== 0) { reject(new Error('Hermes invocation failed')); return; }
        try { resolve(parseResult(stdout)); } catch { reject(new Error('Hermes invocation failed')); }
      });
      child.stdin.end(prompt);
    });
  }
  return {
    async runTask({ digest, userId, hermesSecret, prompt } = {}) {
      if (typeof userId !== 'string' || !USER.test(userId) || userId === '.' || userId === '..' || typeof digest !== 'string' || !HEX.test(digest) || createHash('sha256').update(userId).digest('hex') !== digest || typeof hermesSecret !== 'string' || hermesSecret.length < 32 || typeof prompt !== 'string' || !prompt.trim() || prompt.length > 2000) throw new Error('invalid member task');
      if (active.has(digest)) throw new Error('member task already active');
      active.add(digest);
      const name = `hermes-${digest.slice(0, 56)}-${randomUUID()}`;
      const volume = `hermes-data-${digest}`;
      try {
        await docker(['volume', 'create', volume]);
        const env = { ...clientEnv, OPENAI_API_KEY: inferenceKey, MUSE_HERMES_TOKEN: hermesSecret, MUSE_MEMBER_ID: userId, MUSE_MEMBER_BRIDGE_URL: `http://muse-${digest.slice(0, 56)}:8789/v1/hermes` };
        // Docker copies the image's /opt/data/config.yaml into a new empty named volume.
        await docker(['run', '-d', '--init', '--name', name, '--network', 'muse-bridge-private', '--label', 'agenticos.muse.pilot=worker', '--label', `agenticos.muse.digest=${digest}`, '--user', '10000:10000', '--read-only', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--pids-limit', '128', '--memory', '1g', '--cpus', '1', '--tmpfs', '/tmp:rw,nosuid,nodev,size=64m', '--mount', `type=volume,src=${volume},dst=/opt/data`, '-e', 'HERMES_HOME=/opt/data', '-e', 'HOME=/opt/data', '-e', 'OPENAI_API_KEY', '-e', 'MUSE_HERMES_TOKEN', '-e', 'MUSE_MEMBER_ID', '-e', 'MUSE_MEMBER_BRIDGE_URL', image], env);
        return await chat(name, prompt);
      } finally {
        // Run may have created a container even when Docker reports an error.
        try { await docker(['rm', '-f', name]); } catch { throw new Error('Hermes worker cleanup failed'); }
        active.delete(digest);
      }
    },
  };
}
