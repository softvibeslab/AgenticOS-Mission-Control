import { isIP } from 'node:net';

/** Block browser traffic to local/private destinations and Docker service aliases. */
export function blockedBrowserUrl(raw) {
  let url;
  try { url = new URL(raw); } catch { return true; }
  if (!['https:', 'wss:'].includes(url.protocol)) return true;
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (!host.includes('.') || host.endsWith('.local') || host.endsWith('.internal') || host.endsWith('.localhost')) return true;
  const kind = isIP(host);
  if (kind === 6) {
    if (host === '::1' || host === '::' || host.startsWith('::ffff:') || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe8') || host.startsWith('fe9') || host.startsWith('fea') || host.startsWith('feb')) return true;
    return false;
  }
  if (kind === 4) {
    const [a, b] = host.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 100 && b >= 64 && b <= 127 || a >= 224;
  }
  return false;
}
