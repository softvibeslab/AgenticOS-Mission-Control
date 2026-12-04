<?php
// Panel del Media Hub: subir, organizar y publicar media de la marca.
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
if (!sesion_activa()) { header('Location: index.php'); exit; }
$d = dir_datos();
?>
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#070B0B">
<title>Media Hub · AgenticOS</title>
<link rel="icon" href="../web/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="hub.css?v=<?= filemtime(__DIR__ . '/hub.css') ?>">
</head>
<body>
<header class="top"><div class="in">
  <a href="../" style="border:0;padding:0" aria-label="Kit de marca"><img src="../logos/svg/agenticos-horizontal-color-sobre-oscuro.svg" alt="AgenticOS" width="108" height="30"></a>
  <span class="t">Media Hub</span><span class="sp"></span>
  <a href="../" target="_blank" rel="noopener">Ver galería pública ↗</a>
  <form method="post" action="salir.php" style="margin:0"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><button type="submit">Salir</button></form>
</div></header>
<main>
  <?php if (!$d['persistente']): ?>
  <div class="aviso"><b>Almacenamiento temporal.</b> El servidor no permitió guardar fuera del sitio, así que la media se guarda dentro de <code>/branding/hub/_datos/</code> y <b>se borrará en el próximo despliegue</b>. Descarga un respaldo antes de publicar cambios.</div>
  <?php endif; ?>

  <section class="drop" id="drop">
    <h2>Sube media de la marca</h2>
    <p>Arrastra aquí fotos, videos, audios, logos o documentos, o elígelos desde tu equipo. Límite por archivo: <b id="lim">…</b>.</p>
    <label class="btn" for="entrada">Elegir archivos</label>
    <input id="entrada" type="file" multiple hidden>
    <div class="opts">
      <label for="catNueva">Categoría</label>
      <select id="catNueva"><option value="">Automática</option></select>
      <label class="sw"><input type="checkbox" id="visNueva" checked> Visible en la galería pública</label>
    </div>
    <div class="cola" id="cola" aria-live="polite"></div>
  </section>

  <div class="filtros">
    <div id="chips" style="display:flex;gap:8px;flex-wrap:wrap"></div>
    <input class="campo buscar" id="buscar" type="search" placeholder="Buscar por título, archivo o etiqueta…" aria-label="Buscar">
    <span class="total" id="total"></span>
  </div>
  <div class="grid" id="grid"></div>
</main>
<div class="toast" id="toast"></div>

<dialog class="visor" id="visor" aria-labelledby="vTit">
  <div class="v-top">
    <div class="v-info"><b id="vTit"></b><span id="vMeta"></span></div>
    <span class="v-pos" id="vPos"></span>
    <a class="btn g" id="vAbrir" target="_blank" rel="noopener">Abrir ↗</a>
    <a class="btn g" id="vBajar">Descargar</a>
    <button class="v-x" id="vCerrar" aria-label="Cerrar vista previa">✕</button>
  </div>
  <div class="v-escena" id="vEscena"></div>
  <button class="v-nav ant" id="vAnt" aria-label="Archivo anterior">‹</button>
  <button class="v-nav sig" id="vSig" aria-label="Archivo siguiente">›</button>
</dialog>

<script>
const CSRF = <?= json_encode(csrf_token()) ?>;
const VISTA = './vista.js?v=<?= filemtime(__DIR__ . '/vista.js') ?>'; // versionado: el navegador no usa una copia vieja
const $ = (id) => document.getElementById(id);
let items = [], cats = [], filtro = '', limite = 0, aceptados = [];
const fallidas = new Set(); // portadas que el navegador no pudo generar (no se reintentan en esta sesión)
let cargado; const listo = new Promise((r) => (cargado = r)); // las subidas esperan a que cargue la lista

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mb = (b) => (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB';
const toast = (t) => { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200); };

async function api(datos) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) fd.append(k, v);
  const r = await fetch('api.php', { method: 'POST', body: fd, headers: { 'X-CSRF': CSRF }, credentials: 'same-origin' });
  if (r.status === 401) { location.href = 'index.php'; throw new Error('sesión'); }
  return r.json();
}

function subir(archivo) {
  return new Promise((ok) => {
    const fila = document.createElement('div');
    fila.className = 'f';
    fila.innerHTML = `<div>${esc(archivo.name)} · ${mb(archivo.size)}</div><div class="bar"><i></i></div>`;
    $('cola').prepend(fila);
    const ext = archivo.name.split('.').pop().toLowerCase();
    if (!aceptados.includes(ext)) { fila.classList.add('err'); fila.firstChild.textContent += ` — tipo .${ext} no permitido`; return ok(); }
    if (limite && archivo.size > limite) { fila.classList.add('err'); fila.firstChild.textContent += ` — supera ${mb(limite)}`; return ok(); }
    const fd = new FormData();
    fd.append('accion', 'subir'); fd.append('archivo', archivo);
    fd.append('categoria', $('catNueva').value); fd.append('visible', $('visNueva').checked ? '1' : '0');
    const x = new XMLHttpRequest();
    x.open('POST', 'api.php'); x.setRequestHeader('X-CSRF', CSRF);
    x.upload.onprogress = (e) => { if (e.lengthComputable) fila.querySelector('i').style.width = (e.loaded / e.total * 100) + '%'; };
    x.onload = () => {
      let j = {}; try { j = JSON.parse(x.responseText); } catch (e) { j = { ok: false, error: 'Respuesta inesperada del servidor (' + x.status + ')' }; }
      if (j.ok) { fila.querySelector('i').style.width = '100%'; fila.firstChild.textContent += ' — listo'; items.unshift(j.item); pintar(); setTimeout(() => fila.remove(), 2500); }
      else { fila.classList.add('err'); fila.firstChild.textContent += ' — ' + (j.error || 'error'); }
      ok();
    };
    x.onerror = () => { fila.classList.add('err'); fila.firstChild.textContent += ' — sin conexión'; ok(); };
    x.send(fd);
  });
}
async function subirTodos(lista) { const l = Array.from(lista); await listo; for (const f of l) await subir(f); }

// Tipos que el navegador puede mostrar (los demás solo se descargan).
const conVista = (it) => ['imagen', 'video', 'audio'].includes(it.tipo) || ['pdf', 'ai'].includes(it.ext);
const portadaNavegador = (it) => it.tipo === 'video' || ['pdf', 'ai'].includes(it.ext);

function vista(it) {
  const b = `<span class="b">${esc(it.ext)}${it.paginas ? ` · ${it.paginas} pág.` : ''}</span>${it.visible ? '' : '<span class="b p">Privado</span>'}`;
  const ver = conVista(it) ? `<span class="ver">⤢ Vista previa</span>` : '';
  const attrs = conVista(it) ? ` data-a="ver" role="button" tabindex="0" aria-label="Vista previa de ${esc(it.titulo)}"` : '';
  let dentro;
  if (it.mini) dentro = `<img src="${esc(it.mini)}" alt="" loading="lazy">${it.tipo === 'video' ? '<span class="play" aria-hidden="true">▶</span>' : ''}`;
  else if (it.tipo === 'imagen') dentro = `<img src="${esc(it.url)}" alt="" loading="lazy">`;
  else if (it.tipo === 'video') dentro = `<span class="ph">${esc(it.ext)}</span><span class="play" aria-hidden="true">▶</span>`;
  else if (it.tipo === 'audio') dentro = `<span class="ph">♪</span><audio src="${esc(it.url)}" preload="none" controls></audio>`;
  else dentro = `<span class="ph">${esc(it.ext)}</span>${portadaNavegador(it) && !fallidas.has(it.id) ? '<span class="gen">Generando vista previa…</span>' : ''}`;
  return `<div class="pv ${it.mini && it.ext !== 'svg' && it.tipo !== 'imagen' ? 'doc' : ''}"${attrs}>${b}${dentro}${ver}</div>`;
}
const metaTxt = (it) => `${esc(it.original)} · ${it.kb >= 1024 ? (it.kb / 1024).toFixed(1) + ' MB' : it.kb + ' KB'}${it.ancho ? ` · ${it.ancho}×${it.alto}` : ''}${it.paginas ? ` · ${it.paginas} pág.` : ''}`;

function pintar() {
  const conteo = {}; items.forEach((i) => (conteo[i.categoria] = (conteo[i.categoria] || 0) + 1));
  const priv = items.filter((i) => !i.visible).length;
  $('chips').innerHTML = [['', `Todo (${items.length})`], ...cats.filter((c) => conteo[c]).map((c) => [c, `${c} (${conteo[c]})`]), ...(priv ? [['__priv', `Privados (${priv})`]] : [])]
    .map(([v, t]) => `<button class="chip" data-v="${esc(v)}" aria-pressed="${filtro === v}">${esc(t)}</button>`).join('');
  const visibles = lista();
  $('total').textContent = `${visibles.length} de ${items.length}`;
  $('grid').innerHTML = visibles.length ? visibles.map((it) => `
    <article class="it ${it.visible ? '' : 'priv'}" data-id="${esc(it.id)}">
      ${vista(it)}
      <div class="cu">
        <input class="campo tit" value="${esc(it.titulo)}" aria-label="Título" data-k="titulo">
        <div class="meta">${metaTxt(it)}</div>
        <input class="campo" value="${esc(it.etiquetas)}" placeholder="Etiquetas (opcional)" aria-label="Etiquetas" data-k="etiquetas">
        <div class="row">
          <select data-k="categoria" aria-label="Categoría">${cats.map((c) => `<option ${c === it.categoria ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
          <label class="sw"><input type="checkbox" data-k="visible" ${it.visible ? 'checked' : ''}> Pública</label>
        </div>
        <div class="acc">
          ${conVista(it) ? '<button class="btn v" data-a="ver">Vista previa</button>' : ''}
          <a class="btn g" href="${esc(it.url)}" target="_blank" rel="noopener">Abrir ↗</a>
          <button class="btn g" data-a="copiar">Copiar enlace</button>
          <a class="btn g" href="${esc(it.descargar)}">Descargar</a>
          <button class="btn peligro" data-a="eliminar">Eliminar</button>
        </div>
      </div>
    </article>`).join('') : `<div class="vacio">${items.length ? 'Nada coincide con el filtro.' : 'Todavía no hay media. Sube el primer archivo arriba.'}</div>`;
  generarPortadas();
}

// Actualiza solo la tarjeta de un ítem (sin repintar todo: no se pierde lo que se esté escribiendo).
function refrescarTarjeta(it) {
  const card = document.querySelector(`.it[data-id="${CSS.escape(it.id)}"]`);
  if (!card) return;
  card.querySelector('.pv').outerHTML = vista(it);
  card.querySelector('.meta').innerHTML = metaTxt(it);
}

// ---------- Portadas generadas en el navegador (1.ª página del PDF, fotograma del video) ----------
let generando = false;
async function generarPortadas() {
  if (generando) return;
  generando = true;
  try {
    let it;
    while ((it = items.find((i) => portadaNavegador(i) && !i.mini && !fallidas.has(i.id)))) {
      try {
        const v = await import(VISTA);
        const r = it.tipo === 'video' ? await v.fotogramaVideo(it.url) : await v.portadaPDF(it.url);
        const j = await api({ accion: 'miniatura', id: it.id, mini: new File([r.blob], 'portada.jpg', { type: 'image/jpeg' }), paginas: r.paginas || '', ancho: r.ancho || '', alto: r.alto || '' });
        if (!j.ok) throw new Error(j.error);
        const i = items.findIndex((x) => x.id === j.item.id);
        if (i >= 0) { items[i] = j.item; refrescarTarjeta(j.item); }
      } catch (e) {
        fallidas.add(it.id);
        refrescarTarjeta(it);
      }
    }
  } finally { generando = false; }
}

// ---------- Visor ----------
const visor = $('visor'), escena = $('vEscena');
let enVisor = [], pos = 0, pdfActivo = null;

function lista() {
  const q = $('buscar').value.trim().toLowerCase();
  return items.filter((i) => (filtro === '' || (filtro === '__priv' ? !i.visible : i.categoria === filtro)) &&
    (!q || [i.titulo, i.original, i.etiquetas, i.categoria].join(' ').toLowerCase().includes(q)));
}

function cerrarContenido() {
  pdfActivo?.destruir(); pdfActivo = null;
  escena.querySelectorAll('video,audio').forEach((m) => { m.pause(); m.removeAttribute('src'); m.load(); });
  escena.innerHTML = '';
  escena.className = 'v-escena';
}

async function mostrar(i) {
  cerrarContenido();
  pos = (i + enVisor.length) % enVisor.length;
  const it = enVisor[pos];
  $('vTit').textContent = it.titulo;
  $('vMeta').innerHTML = metaTxt(it) + (it.visible ? '' : ' · <span class="p">Privado</span>');
  const deN = enVisor.length > 1 ? `Archivo ${pos + 1}/${enVisor.length}` : '';
  $('vPos').textContent = deN;
  $('vAbrir').href = it.url;
  $('vBajar').href = it.descargar;
  $('vAnt').hidden = $('vSig').hidden = enVisor.length < 2;
  if (it.tipo === 'imagen') {
    escena.innerHTML = `<img src="${esc(it.url)}" alt="${esc(it.titulo)}">`;
  } else if (it.tipo === 'video') {
    escena.innerHTML = `<video src="${esc(it.url)}" ${it.mini ? `poster="${esc(it.mini)}"` : ''} controls autoplay playsinline></video>`;
  } else if (it.tipo === 'audio') {
    escena.innerHTML = `<div class="v-audio"><span>♪</span><b>${esc(it.titulo)}</b><audio src="${esc(it.url)}" controls autoplay></audio></div>`;
  } else if (['pdf', 'ai'].includes(it.ext)) {
    escena.classList.add('pdf');
    escena.innerHTML = `<div class="v-cargando">Cargando ${esc(it.ext.toUpperCase())}…</div>`;
    const v = await import(VISTA);
    if (enVisor[pos] !== it || !visor.open) return;
    const ctl = v.visorPDF(escena, it.url, (n, t) => { $('vPos').textContent = `Página ${n}/${t}` + (deN ? ` · ${deN}` : ''); });
    pdfActivo = ctl;
    ctl.listo.catch(() => { if (pdfActivo === ctl) sinVista(it, 'No se pudo abrir este archivo en el navegador.'); });
  } else {
    sinVista(it, `Los archivos .${esc(it.ext)} no tienen vista previa en el navegador.`);
  }
}

function sinVista(it, txt) {
  escena.className = 'v-escena';
  escena.innerHTML = `<div class="v-nada"><b>${esc(it.ext)}</b><p>${txt}</p><a class="btn" href="${esc(it.descargar)}">Descargar archivo</a></div>`;
}

function abrirVisor(id) {
  enVisor = lista();
  let i = enVisor.findIndex((x) => x.id === id);
  if (i < 0) { enVisor = items.slice(); i = enVisor.findIndex((x) => x.id === id); }
  visor.showModal();
  document.documentElement.classList.add('sin-scroll');
  mostrar(i);
}

$('vCerrar').addEventListener('click', () => visor.close());
$('vAnt').addEventListener('click', () => mostrar(pos - 1));
$('vSig').addEventListener('click', () => mostrar(pos + 1));
visor.addEventListener('close', () => { cerrarContenido(); document.documentElement.classList.remove('sin-scroll'); });
visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); }); // clic en el fondo
visor.addEventListener('keydown', (e) => {
  if (e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowLeft' && enVisor.length > 1) { e.preventDefault(); mostrar(pos - 1); }
  if (e.key === 'ArrowRight' && enVisor.length > 1) { e.preventDefault(); mostrar(pos + 1); }
});
let toque = null; // deslizar a los lados en el celular (no en PDF, que se desplaza)
escena.addEventListener('touchstart', (e) => { toque = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
escena.addEventListener('touchend', (e) => {
  if (!toque || escena.classList.contains('pdf') || enVisor.length < 2) return;
  const dx = e.changedTouches[0].clientX - toque[0], dy = e.changedTouches[0].clientY - toque[1];
  if (Math.abs(dx) > 70 && Math.abs(dy) < 50) mostrar(pos + (dx < 0 ? 1 : -1));
  toque = null;
}, { passive: true });

$('grid').addEventListener('keydown', (e) => {
  const pv = e.target.closest('.pv[data-a="ver"]');
  if (pv && e.target === pv && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirVisor(pv.closest('.it').dataset.id); }
});
$('chips').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { filtro = b.dataset.v; pintar(); } });
$('buscar').addEventListener('input', pintar);
$('grid').addEventListener('change', async (e) => {
  const el = e.target, card = el.closest('.it'), k = el.dataset.k; if (!card || !k) return;
  const v = el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value;
  const j = await api({ accion: 'editar', id: card.dataset.id, [k]: v });
  if (j.ok) { const i = items.findIndex((x) => x.id === j.item.id); items[i] = j.item; toast('Guardado'); if (k !== 'titulo' && k !== 'etiquetas') pintar(); }
  else toast(j.error || 'No se pudo guardar');
});
$('grid').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const card = b.closest('.it'), it = items.find((x) => x.id === card.dataset.id);
  if (b.dataset.a === 'ver') { if (!e.target.closest('audio')) abrirVisor(it.id); return; }
  if (b.dataset.a === 'copiar') {
    const url = location.origin + it.url;
    try { await navigator.clipboard.writeText(url); toast(it.visible ? 'Enlace copiado' : 'Enlace copiado · es privado, solo lo abre el equipo'); }
    catch { prompt('Copia el enlace:', url); }
  }
  if (b.dataset.a === 'eliminar') {
    if (!confirm(`¿Eliminar «${it.titulo}»? No se puede deshacer.`)) return;
    const j = await api({ accion: 'eliminar', id: it.id });
    if (j.ok) { items = items.filter((x) => x.id !== it.id); pintar(); toast('Eliminado'); } else toast(j.error || 'No se pudo eliminar');
  }
});

const drop = $('drop');
['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('on'); }));
['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('on'); }));
drop.addEventListener('drop', (e) => { if (e.dataTransfer.files.length) subirTodos(e.dataTransfer.files); });
$('entrada').addEventListener('change', (e) => { subirTodos(e.target.files).then(() => (e.target.value = '')); });

(async () => {
  const s = await api({ accion: 'estado' });
  limite = s.limite; cats = s.categorias; aceptados = s.tipos;
  $('lim').textContent = mb(limite);
  $('entrada').accept = aceptados.map((x) => '.' + x).join(',');
  $('catNueva').insertAdjacentHTML('beforeend', cats.map((c) => `<option>${esc(c)}</option>`).join(''));
  const j = await api({ accion: 'listar' });
  items = j.items || []; pintar(); cargado();
})();
</script>
</body>
</html>
