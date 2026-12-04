// Prueba E2E del Media Hub. Uso: node e2e.cjs <base> <archivo_acceso> [--remoto]
const { chromium, webkit, devices } = require('playwright');
const fs = require('fs');
const BASE = process.argv[2], REMOTO = process.argv.includes('--remoto');
const acc = fs.readFileSync(process.argv[3], 'utf8');
const USER = acc.match(/Usuario:\s+(\S+)/)[1], PASS = acc.match(/Contraseña:\s+(\S+)/)[1];
const F = require('path').join(__dirname, 'archivos') + '/';
const res = []; const ok = (n, c, extra = '') => { res.push(`${c ? 'OK ' : 'FALLA'}  ${n}${extra ? ' — ' + extra : ''}`); };

(async () => {
  const b = await chromium.launch();
  const anon = await b.newContext();
  let r = await anon.request.get(BASE + '/branding/hub/panel.php', { maxRedirects: 0 });
  ok('panel sin sesión redirige al login', r.status() === 302);
  r = await anon.request.post(BASE + '/branding/hub/api.php', { form: { accion: 'listar' } });
  ok('API sin sesión = 401', r.status() === 401);

  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/branding/hub/');
  await p.fill('#usuario', USER); await p.fill('#clave', 'incorrecta'); await p.click('button[type=submit]');
  ok('contraseña incorrecta muestra error', await p.locator('.error').isVisible());
  await p.fill('#usuario', USER); await p.fill('#clave', PASS);
  await Promise.all([p.waitForURL('**/panel.php'), p.click('button[type=submit]')]);
  ok('login correcto entra al panel', p.url().endsWith('/panel.php'));
  ok('almacenamiento persistente (fuera del sitio)', !(await p.locator('.aviso').isVisible()));
  await p.waitForFunction(() => document.getElementById('lim').textContent !== '…');
  const csrf0 = await p.evaluate(() => CSRF);
  const listar = async () => (await (await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf0 }, form: { accion: 'listar' } })).json()).items;
  const previos = new Set((await listar()).map((i) => i.id)); // media del equipo: la prueba no la toca
  const pubPrevios = (await (await anon.request.get(BASE + '/branding/hub/public.php')).json()).items.length;
  const limite = await p.locator('#lim').textContent();

  const subir = REMOTO ? ['banner.png', 'clip.mp4', 'xss.svg', 'shell.jpg'] : ['banner.png', 'Fondo Zoom ñ.jpg', 'clip.mp4', 'logo.pdf', 'xss.svg', 'shell.jpg', 'shell.php'];
  await p.setInputFiles('#entrada', subir.map((f) => F + f));
  const esperados = subir.filter((f) => !f.startsWith('shell')).length;
  await p.waitForFunction((n) => document.querySelectorAll('.it').length >= n, esperados + previos.size, { timeout: 120000 }).catch(() => {});
  await p.waitForTimeout(800);
  const tarjetas = (await p.locator('.it').count()) - previos.size;
  ok(`suben ${esperados} archivos válidos`, tarjetas === esperados, `${tarjetas} tarjetas`);
  const errores = await p.locator('#cola .f.err').allTextContents();
  ok('rechaza PHP disfrazado de .jpg', errores.some((t) => t.includes('shell.jpg')), errores.find((t) => t.includes('shell.jpg')));
  if (!REMOTO) ok('rechaza .php', errores.some((t) => t.includes('shell.php')));

  // API directa: .php y token CSRF inválido
  const csrf = await p.evaluate(() => CSRF);
  r = await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf }, multipart: { accion: 'subir', archivo: { name: 'x.php', mimeType: 'image/jpeg', buffer: Buffer.from('<?php echo 1;') } } });
  ok('servidor rechaza .php aunque se salte la página', r.status() === 415);
  r = await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': 'falso' }, form: { accion: 'listar' } });
  ok('token CSRF falso = 403', r.status() === 403);

  // editar título + volver privado el video
  const lista = (await listar()).filter((i) => !previos.has(i.id));
  const banner = lista.find((i) => i.original === 'banner.png'), clip = lista.find((i) => i.ext === 'mp4'), svg = lista.find((i) => i.ext === 'svg');
  ok('miniatura generada para imagen', !!banner.mini && banner.ancho === 2560, `${banner.ancho}×${banner.alto}`);
  const card = p.locator(`.it[data-id="${banner.id}"]`);
  await card.locator('input[data-k=titulo]').fill('Banner YouTube');
  await Promise.all([p.waitForResponse((x) => x.url().includes('api.php') && x.request().postData()?.includes('editar')), card.locator('input[data-k=titulo]').press('Tab')]);
  await Promise.all([p.waitForResponse((x) => x.url().includes('api.php') && x.request().postData()?.includes('editar')), p.locator(`.it[data-id="${clip.id}"] input[data-k=visible]`).uncheck()]);
  const pub = await (await anon.request.get(BASE + '/branding/hub/public.php')).json();
  ok('lista pública excluye privados', !pub.items.some((i) => i.id === clip.id) && pub.items.length === pubPrevios + esperados - 1, `${pub.items.length} públicos`);
  ok('título editado se guardó', pub.items.find((i) => i.id === banner.id)?.titulo === 'Banner YouTube');
  r = await anon.request.get(BASE + clip.url);
  ok('video privado sin sesión = 404', r.status() === 404);
  r = await p.request.get(BASE + clip.url, { headers: { Range: 'bytes=0-99' } });
  ok('video privado con sesión + Range = 206 (100 bytes)', r.status() === 206 && (await r.body()).length === 100);
  r = await anon.request.get(BASE + banner.url, { headers: { Range: 'bytes=100-' } });
  ok('Range en imagen pública', r.status() === 206);
  r = await anon.request.get(BASE + svg.url);
  ok('SVG servido aislado (CSP sandbox)', (r.headers()['content-security-policy'] || '').includes('sandbox'));
  r = await anon.request.get(BASE + banner.descargar);
  ok('descarga con nombre', (r.headers()['content-disposition'] || '').includes('Banner YouTube.png'), r.headers()['content-disposition']);
  r = await anon.request.get(BASE + '/branding/hub/m.php?id=../../etc');
  ok('id inválido bloqueado (404, o 403 del firewall del hosting)', [403, 404].includes(r.status()), String(r.status()));

  // galería pública
  const g = await (await b.newContext()).newPage();
  await g.goto(BASE + '/branding/'); await g.waitForTimeout(1200);
  ok('galería muestra «Media del equipo»', await g.locator('#media-hub').isVisible(), `${await g.locator('#mh-grid .c').count()} piezas`);
  await g.screenshot({ path: require('path').join(require('os').tmpdir(), 'hub-galeria.png') });

  await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'hub-panel-desktop.png') });
  const m = await (await webkit.launch()).newContext(devices['iPhone 15']);
  await m.addCookies(await ctx.cookies());
  const pm = await m.newPage(); await pm.goto(BASE + '/branding/hub/panel.php'); await pm.waitForTimeout(1200);
  ok('panel en iPhone sin desborde', !(await pm.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
  await pm.screenshot({ path: require('path').join(require('os').tmpdir(), 'hub-panel-iphone.png') });

  // limpieza: borrar todo lo subido por la prueba
  for (const i of (await listar()).filter((x) => !previos.has(x.id)))
    await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf }, form: { accion: 'eliminar', id: i.id } });
  const fin = (await (await anon.request.get(BASE + '/branding/hub/public.php')).json()).items.length;
  ok('limpieza: se eliminó todo lo de prueba (la media del equipo sigue)', fin === pubPrevios && (await listar()).filter((x) => previos.has(x.id)).length === previos.size, `${fin} públicos`);
  r = await anon.request.get(BASE + banner.url + '&v=' + Date.now());
  ok('archivo eliminado ya no se sirve', r.status() === 404);
  r = await anon.request.get(BASE + clip.url);
  ok('caché: el CDN no guarda media', !/HIT/i.test(r.headers()['x-hcdn-cache-status'] || ''), r.headers()['x-hcdn-cache-status'] || 'sin CDN');

  // salir
  await p.goto(BASE + '/branding/hub/panel.php'); await p.click('form[action="salir.php"] button');
  await p.waitForURL('**/hub/index.php');
  r = await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf }, form: { accion: 'listar' } });
  ok('después de salir, API = 401', r.status() === 401);

  if (!REMOTO) { // bloqueo por fuerza bruta (al final: bloquea la IP local)
    const z = await (await b.newContext()).newPage();
    for (let i = 0; i < 7; i++) { await z.goto(BASE + '/branding/hub/'); await z.fill('#usuario', USER); await z.fill('#clave', 'mala' + i); await z.click('button[type=submit]'); }
    ok('bloqueo tras intentos fallidos', (await z.locator('.error').textContent()).includes('Demasiados intentos'));
  }
  console.log(`límite de subida: ${limite}\n` + res.join('\n'));
  await b.close(); process.exit(0);
})().catch((e) => { console.error(e); console.log(res.join('\n')); process.exit(1); });
