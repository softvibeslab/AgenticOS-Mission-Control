#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const memberId = process.env.MUSE_MEMBER_ID;
const token = process.env.MUSE_HERMES_TOKEN;
const endpoint = process.env.MUSE_MEMBER_BRIDGE_URL;
if (!memberId || !/^[A-Za-z0-9][A-Za-z0-9_.:@-]{0,159}$/.test(memberId) || !token || token.length < 32 || !endpoint) throw new Error('isolated Muse MCP configuration required');
const digest = createHash('sha256').update(memberId).digest('hex').slice(0, 56);
const url = new URL(endpoint);
if (url.protocol !== 'http:' || url.hostname !== `muse-${digest}` || url.port !== '8789' || url.pathname !== '/v1/hermes' || url.search || url.hash || url.username || url.password) throw new Error('Muse target does not match member');

const server = new McpServer({ name: 'muse-member', version: '0.1.0' });
server.registerTool('muse_chat', {
  title: 'Chat con tu Muse',
  description: 'Envía un mensaje a la sesión Muse autenticada de este miembro y devuelve su respuesta. No reintentar automáticamente si hay error; el mensaje podría haberse enviado.',
  inputSchema: { prompt: z.string().min(1).max(2000) },
}, async ({ prompt }) => {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ prompt }),
      redirect: 'error',
      signal: AbortSignal.timeout(100000),
    });
    if (!response.ok) return { isError: true, content: [{ type: 'text', text: response.status === 403 ? 'Debes iniciar sesión en Muse dentro de tu navegador privado de AgenticOS.' : 'Muse no confirmó la respuesta. No reintentar automáticamente: revisa el chat antes de enviar de nuevo.' }] };
    const data = await response.json();
    if (typeof data.reply !== 'string' || data.reply.length > 20000 || typeof data.needsApproval !== 'boolean') throw new Error('invalid reply');
    return { content: [{ type: 'text', text: data.reply + (data.needsApproval ? '\n[Acción en Muse pendiente de aprobación humana]' : '') }] };
  } catch {
    return { isError: true, content: [{ type: 'text', text: 'No pudimos confirmar la respuesta de Muse. Revisa tu chat antes de intentar otra vez.' }] };
  }
});
await server.connect(new StdioServerTransport());
