import { createHash } from 'node:crypto';

globalThis.fetch = async (url, options) => {
  const id = process.env.MUSE_MEMBER_ID;
  const digest = createHash('sha256').update(id).digest('hex').slice(0, 56);
  const body = JSON.parse(options?.body || '{}');
  if (String(url) !== `http://muse-${digest}:8789/v1/hermes` || options?.headers?.authorization !== `Bearer ${process.env.MUSE_HERMES_TOKEN}` || body.prompt !== 'hola') {
    return Response.json({ error: 'denied' }, { status: 403 });
  }
  return Response.json({ reply: 'Respuesta comprobada', needsApproval: false });
};
