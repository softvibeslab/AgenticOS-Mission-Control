import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const root = path.dirname(fileURLToPath(import.meta.url));

test('isolated Hermes MCP exposes only muse_chat and uses this member browser', async () => {
  const id = 'synthetic-member';
  const digest = createHash('sha256').update(id).digest('hex').slice(0, 56);
  const token = 'synthetic-test-only-member-secret'.repeat(2);
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['--import', path.join(root, 'mock-muse-bridge.mjs'), path.join(root, '..', 'muse-hermes-tool.mjs')],
    env: { ...process.env, MUSE_MEMBER_ID: id, MUSE_HERMES_TOKEN: token, MUSE_MEMBER_BRIDGE_URL: `http://muse-${digest}:8789/v1/hermes` },
    stderr: 'pipe',
  });
  const client = new Client({ name: 'isolated-test', version: '1.0.0' });
  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(tool => tool.name), ['muse_chat']);
    const result = await client.callTool({ name: 'muse_chat', arguments: { prompt: 'hola' } });
    assert.equal(result.isError, undefined);
    assert.equal(result.content[0].text, 'Respuesta comprobada');
  } finally { await client.close(); }
});
