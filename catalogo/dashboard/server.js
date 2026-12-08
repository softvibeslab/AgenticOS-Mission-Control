#!/usr/bin/env node
/**
 * AgenticOS · Torre de Control del Catálogo — servidor CRUD
 * Node 20, sin dependencias. Sirve la SPA y una API REST sobre data/catalogo.json.
 * Pensado para vivir detrás de nginx en /templates (proxy_pass a 127.0.0.1:18330).
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 18330;
const BASE = '/templates';
const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, 'data', 'catalogo.json');
const HISTORY_DIR = path.join(ROOT, 'data', 'history');
const CONFIG_FILE = path.join(ROOT, 'config.json');

// --- config (passcode + secreto de sesión) ---
let config = { admin_code: 'agenticos2026', session_secret: crypto.randomBytes(32).toString('hex') };
try {
  config = { ...config, ...JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) };
} catch {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

// --- helpers ---
function sign(payload) {
  const mac = crypto.createHmac('sha256', config.session_secret).update(payload).digest('hex');
  return `${payload}.${mac}`;
}
function verify(token) {
  if (!token) return false;
  const i = token.lastIndexOf('.');
  if (i < 0) return false;
  const payload = token.slice(0, i), mac = token.slice(i + 1);
  const good = crypto.createHmac('sha256', config.session_secret).update(payload).digest('hex');
  if (mac.length !== good.length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(good))) return false;
  return Number(payload) > Date.now();
}
function getCookie(req, name) {
  const h = req.headers.cookie || '';
  for (const part of h.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}
function readCatalog() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}
function writeCatalog(cat) {
  fs.mkdirSync(HISTORY_DIR, { recursive: true });
  // respaldo del estado anterior antes de escribir
  try {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    fs.copyFileSync(DATA_FILE, path.join(HISTORY_DIR, `catalogo-${stamp}.json`));
    const backups = fs.readdirSync(HISTORY_DIR).sort();
    while (backups.length > 50) fs.unlinkSync(path.join(HISTORY_DIR, backups.shift()));
  } catch { /* primer write sin archivo previo */ }
  cat.generado = new Date().toISOString().slice(0, 10);
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(cat, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}
function json(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 2e6) { reject(new Error('body too large')); req.destroy(); } });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

const REQUIRED = ['id', 'tipo', 'nombre', 'nivel', 'mundo', 'problema', 'resultado', 'tiempo_valor', 'plan', 'estado'];
const TIPOS = ['plantilla', 'workflow', 'integracion', 'gap', 'caso_exito', 'activo'];
function validateFicha(f) {
  const errs = [];
  for (const k of REQUIRED) if (f[k] === undefined || f[k] === '' || f[k] === null) errs.push(`falta ${k}`);
  if (f.tipo && !TIPOS.includes(f.tipo)) errs.push(`tipo inválido: ${f.tipo}`);
  if (f.nivel && (f.nivel < 1 || f.nivel > 4)) errs.push('nivel debe ser 1-4');
  if (Array.isArray(f.apps) && f.apps.length > 0 && !f.alternativa_sin_conexion) {
    errs.push('tiene apps pero falta alternativa_sin_conexion (regla SPEC-09)');
  }
  return errs;
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    let p = url.pathname;
    if (p === BASE) { res.writeHead(301, { Location: BASE + '/' }); return res.end(); }
    if (!p.startsWith(BASE + '/')) { res.writeHead(404); return res.end('not here'); }
    p = p.slice(BASE.length); // ruta interna

    // ---- API ----
    if (p.startsWith('/api/')) {
      if (p === '/api/login' && req.method === 'POST') {
        const body = JSON.parse(await readBody(req) || '{}');
        if ((body.code || '') === config.admin_code) {
          const token = sign(String(Date.now() + 1000 * 60 * 60 * 24 * 14)); // 14 días
          res.writeHead(200, {
            'Content-Type': 'application/json',
            'Set-Cookie': `agos_session=${encodeURIComponent(token)}; Path=${BASE}; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 14}`
          });
          return res.end('{"ok":true}');
        }
        return json(res, 401, { ok: false, error: 'Código incorrecto' });
      }
      if (!verify(getCookie(req, 'agos_session'))) return json(res, 401, { error: 'no autorizado' });

      if (p === '/api/fichas' && req.method === 'GET') return json(res, 200, readCatalog());

      if (p === '/api/fichas' && req.method === 'POST') {
        const f = JSON.parse(await readBody(req));
        const errs = validateFicha(f);
        if (errs.length) return json(res, 422, { errores: errs });
        const cat = readCatalog();
        if (cat.fichas.some(x => x.id === f.id)) return json(res, 409, { errores: [`id duplicado: ${f.id}`] });
        f.version = f.version || '1.0.0';
        cat.fichas.push(f);
        writeCatalog(cat);
        return json(res, 201, { ok: true, ficha: f });
      }

      const m = p.match(/^\/api\/fichas\/([\w.-]+)$/);
      if (m && (req.method === 'PUT' || req.method === 'DELETE')) {
        const cat = readCatalog();
        const idx = cat.fichas.findIndex(x => x.id === m[1]);
        if (idx < 0) return json(res, 404, { error: 'ficha no encontrada' });
        if (req.method === 'DELETE') {
          const [gone] = cat.fichas.splice(idx, 1);
          writeCatalog(cat);
          return json(res, 200, { ok: true, eliminada: gone.id });
        }
        const f = JSON.parse(await readBody(req));
        const errs = validateFicha(f);
        if (errs.length) return json(res, 422, { errores: errs });
        if (f.id !== m[1] && cat.fichas.some(x => x.id === f.id)) return json(res, 409, { errores: [`id duplicado: ${f.id}`] });
        cat.fichas[idx] = f;
        writeCatalog(cat);
        return json(res, 200, { ok: true, ficha: f });
      }

      if (p === '/api/export' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json', 'Content-Disposition': 'attachment; filename="catalogo.json"' });
        return res.end(fs.readFileSync(DATA_FILE));
      }
      return json(res, 404, { error: 'ruta api desconocida' });
    }

    // ---- estáticos ----
    if (p === '/' || p === '') p = '/index.html';
    const file = path.normalize(path.join(ROOT, 'public', p));
    if (!file.startsWith(path.join(ROOT, 'public'))) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end('404'); }
      const ext = path.extname(file);
      // html/js/css/json siempre se revalidan; iconos y portadas pueden cachearse un día
      const cache = ['.svg', '.png', '.woff2'].includes(ext) ? 'public, max-age=86400' : 'no-cache';
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache });
      res.end(buf);
    });
  } catch (e) {
    json(res, 500, { error: String(e.message || e) });
  }
});

server.listen(PORT, '127.0.0.1', () => console.log(`Torre de control en http://127.0.0.1:${PORT}${BASE}/`));
