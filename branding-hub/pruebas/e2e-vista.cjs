// Prueba E2E de la vista previa del Media Hub (portadas de PDF/video, visor y «Abrir»).
// Uso: node e2e-vista.cjs <base> <archivo_acceso> [pdf_grande] [--remoto]
// Sube sus archivos de prueba y al final los borra (solo los suyos: no toca la media del equipo).
const { chromium, webkit, devices } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const [BASE, ACCESO, PDF_GRANDE] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const acc = fs.readFileSync(ACCESO, 'utf8');
const USER = acc.match(/Usuario:\s+(\S+)/)[1], PASS = acc.match(/Contraseña:\s+(\S+)/)[1];
const F = path.join(__dirname, 'archivos');
const TMP = os.tmpdir();
const res = []; const ok = (n, c, extra = '') => res.push(`${c ? 'OK ' : 'FALLA'}  ${n}${extra ? ' — ' + extra : ''}`);

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  const p = await ctx.newPage();
  // «Worker was terminated» lo lanza el worker de pdf.js al cerrar un PDF a media descarga: es interno e inofensivo.
  const errores = []; p.on('pageerror', (e) => { if (!/Worker was terminated/.test(e.message)) errores.push(e.message); });
  await p.goto(BASE + '/branding/hub/');
  await p.fill('#usuario', USER); await p.fill('#clave', PASS);
  await Promise.all([p.waitForURL('**/panel.php'), p.click('button[type=submit]')]);
  const csrf = await p.evaluate(() => CSRF);
  const api = async (form) => (await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf }, form })).json();
  const antes = new Set((await api({ accion: 'listar' })).items.map((i) => i.id));

  // un zip pequeño (tipo sin vista previa)
  const zip = path.join(TMP, 'prueba-vista.zip');
  fs.writeFileSync(zip, Buffer.from('UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==', 'base64')); // zip vacío válido
  const subir = [path.join(F, 'logo.pdf'), path.join(F, 'clip.mp4'), path.join(F, 'banner.png'), zip];
  if (PDF_GRANDE) subir.push(PDF_GRANDE);
  await p.setInputFiles('#entrada', subir);
  await p.waitForFunction((n) => document.querySelectorAll('.it').length >= n, antes.size + subir.length, { timeout: 180000 });

  // portadas generadas en el navegador y guardadas en el servidor
  let mios = [];
  for (let t = 0; t < 90; t++) {
    mios = (await api({ accion: 'listar' })).items.filter((i) => !antes.has(i.id));
    if (mios.filter((i) => ['pdf', 'mp4'].includes(i.ext)).every((i) => i.mini)) break;
    await p.waitForTimeout(1000);
  }
  const pdf = mios.find((i) => i.original === 'logo.pdf'), vid = mios.find((i) => i.ext === 'mp4');
  const grande = PDF_GRANDE && mios.find((i) => i.original === path.basename(PDF_GRANDE));
  const zipIt = mios.find((i) => i.ext === 'zip'), png = mios.find((i) => i.ext === 'png');
  ok('portada del PDF generada', !!pdf?.mini, `${pdf?.paginas} pág.`);
  ok('portada del video generada (con tamaño)', !!vid?.mini && vid.ancho > 0, `${vid?.ancho}×${vid?.alto}`);
  if (grande) ok('portada del PDF grande', !!grande.mini && grande.paginas > 1, `${grande.paginas} pág.`);
  let r = await p.request.get(BASE + pdf.mini);
  const cab = (await r.body()).subarray(0, 12).toString('latin1');
  ok('la portada se sirve como imagen', r.status() === 200 && /^image\//.test(r.headers()['content-type']) && (cab.startsWith('RIFF') || cab.charCodeAt(0) === 0xff), r.headers()['content-type']);

  // seguridad de la acción «miniatura»
  r = await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf }, multipart: { accion: 'miniatura', id: pdf.id, mini: { name: 'x.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('<?php echo 1;') } } });
  ok('miniatura falsa (PHP) rechazada', r.status() === 415, String(r.status()));
  r = await p.request.post(BASE + '/branding/hub/api.php', { headers: { 'X-CSRF': csrf }, multipart: { accion: 'miniatura', id: png.id, mini: { name: 'x.jpg', mimeType: 'image/jpeg', buffer: fs.readFileSync(path.join(F, 'Fondo Zoom ñ.jpg')) } } });
  ok('no se puede pisar la miniatura de una imagen', r.status() === 400, String(r.status()));
  const anon = await b.newContext();
  r = await anon.request.post(BASE + '/branding/hub/api.php', { form: { accion: 'miniatura', id: pdf.id } });
  ok('miniatura sin sesión = 401', r.status() === 401);

  // tarjeta: botones y vista
  await p.reload(); await p.waitForSelector(`.it[data-id="${pdf.id}"]`);
  const card = p.locator(`.it[data-id="${pdf.id}"]`);
  ok('tarjeta del PDF muestra la portada', await card.locator('.pv img').count() === 1);
  ok('botón «Abrir» apunta al archivo', (await card.locator('a[target=_blank]').getAttribute('href')) === pdf.url);
  ok('el zip no ofrece vista previa', await p.locator(`.it[data-id="${zipIt.id}"] [data-a=ver]`).count() === 0);
  await p.locator(`.it[data-id="${zipIt.id}"]`).scrollIntoViewIfNeeded();
  await p.screenshot({ path: path.join(TMP, 'vista-panel.png') });

  // visor: PDF
  const objetivo = grande || pdf;
  await p.locator(`.it[data-id="${objetivo.id}"] .pv`).click();
  await p.waitForSelector('#visor[open] .hoja canvas', { timeout: 30000 });
  ok('visor abre el PDF y dibuja páginas', await p.locator('#vEscena .hoja').count() === (objetivo.paginas || 1), `${await p.locator('#vEscena .hoja').count()} hojas`);
  ok('contador de páginas', /Página 1\//.test(await p.locator('#vPos').textContent()), await p.locator('#vPos').textContent());
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(TMP, 'vista-visor-pdf.png') });
  if (objetivo.paginas > 3) {
    await p.locator('#vEscena').evaluate((e) => e.scrollTo(0, e.scrollHeight));
    await p.waitForFunction(() => document.querySelector('#vEscena .hoja:last-child canvas'), null, { timeout: 20000 }).catch(() => {});
    ok('al bajar se dibuja la última página', await p.locator('#vEscena .hoja:last-child canvas').count() === 1, await p.locator('#vPos').textContent());
  }
  ok('«Abrir ↗» del visor', (await p.locator('#vAbrir').getAttribute('href')) === objetivo.url);

  // navegación con teclado hasta el video y la imagen
  const vistos = new Set(); let video = false, imagen = false;
  for (let k = 0; k < 8; k++) {
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400);
    vistos.add(await p.locator('#vTit').textContent());
    if (!video && await p.locator('#vEscena video').count()) {
      video = (await p.locator('#vEscena video').getAttribute('src')) === vid.url;
      await p.screenshot({ path: path.join(TMP, 'vista-visor-video.png') });
    }
    if (!imagen && await p.locator('#vEscena > img').count()) imagen = (await p.locator('#vEscena > img').getAttribute('src')) === png.url;
  }
  ok('visor reproduce el video', video);
  ok('visor muestra la imagen en tamaño completo (no la miniatura)', imagen);
  ok('flechas recorren los archivos', vistos.size >= 3, `${vistos.size} distintos`);
  await p.keyboard.press('Escape');
  ok('Esc cierra el visor', !(await p.locator('#visor').evaluate((d) => d.open)));
  ok('sin errores de JavaScript', errores.length === 0, errores.join(' | '));

  // zip: mensaje de «sin vista previa» desde el visor (abre con el teclado sobre otra tarjeta y navega)
  await p.locator(`.it[data-id="${png.id}"] .pv`).click();
  for (let k = 0; k < 8 && (await p.locator('#vTit').textContent()) !== zipIt.titulo; k++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250); }
  ok('el zip en el visor ofrece descargar', await p.locator('#vEscena .v-nada a').count() === 1);
  await p.keyboard.press('Escape');

  // iPhone
  const m = await (await webkit.launch()).newContext(devices['iPhone 15']);
  await m.addCookies(await ctx.cookies());
  const pm = await m.newPage(); await pm.goto(BASE + '/branding/hub/panel.php');
  await pm.waitForSelector(`.it[data-id="${pdf.id}"] .pv img`);
  ok('panel en iPhone sin desborde', !(await pm.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
  await pm.locator(`.it[data-id="${objetivo.id}"] .pv`).tap();
  await pm.waitForSelector('#visor[open] .hoja canvas', { timeout: 30000 });
  await pm.waitForTimeout(800);
  ok('visor de PDF en iPhone sin desborde', !(await pm.evaluate(() => document.querySelector('#visor').scrollWidth > innerWidth)));
  await pm.screenshot({ path: path.join(TMP, 'vista-iphone-pdf.png') });
  await pm.locator('#vCerrar').tap();

  // limpieza: solo lo que subió esta prueba
  for (const i of mios) await api({ accion: 'eliminar', id: i.id });
  const quedan = (await api({ accion: 'listar' })).items.filter((i) => !antes.has(i.id)).length;
  ok('limpieza: se borró lo de prueba', quedan === 0);
  console.log(res.join('\n') + `\ncapturas en ${TMP}/vista-*.png`);
  process.exit(res.some((x) => x.startsWith('FALLA')) ? 1 : 0);
})().catch((e) => { console.error(e); console.log(res.join('\n')); process.exit(1); });
