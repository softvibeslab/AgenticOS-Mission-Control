/* AgenticOS · Torre de Control — SPA del catálogo (brandbook v1) */
const $ = s => document.querySelector(s);
const API = 'api';
const NIVELES = { 1: 'Curioso', 2: 'Con contexto', 3: 'Autónomo', 4: 'Ecosistema' };
const MUNDOS = ['contexto', 'comunicacion', 'contenido', 'ventas', 'operacion', 'aprendizaje'];
let catalogo = { fichas: [] };
let ICONS = {};           // slug -> nombre bonito (icons/icons.json)
let editingId = null;     // null = nueva
let codeBlocks = [];      // bloques ``` del detalle, para copiar

// ---------- sesión ----------
async function boot() {
  try { ICONS = await (await fetch('icons/icons.json')).json(); } catch { ICONS = {}; }
  const r = await fetch(`${API}/fichas`);
  if (r.status === 401) { show('login'); return; }
  catalogo = await r.json();
  show('app');
  route();
}
function show(which) {
  $('#login').classList.toggle('hidden', which !== 'login');
  $('#app').classList.toggle('hidden', which !== 'app');
}
$('#login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const r = await fetch(`${API}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: $('#login-code').value }) });
  if (r.ok) { boot(); } else {
    $('#login-error').textContent = 'Código incorrecto'; $('#login-error').classList.remove('hidden');
  }
});

// ---------- helpers ----------
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function coverUrl(f) { return `covers/${MUNDOS.includes(f.mundo) ? f.mundo : 'contexto'}.svg`; }
function appPlate(slug, extraClass = '') {
  const known = Object.prototype.hasOwnProperty.call(ICONS, slug);
  const title = esc(ICONS[slug] || slug);
  if (known) return `<span class="plate ${extraClass}" title="${title}"><span class="appicon" style="--icon:url('icons/${esc(slug)}.svg')"></span></span>`;
  return `<span class="plate ${extraClass}" title="${title}"><span class="appletter">${esc((slug || '?')[0].toUpperCase())}</span></span>`;
}
function coverApps(f, max = 3) {
  const apps = f.apps || [];
  if (!apps.length) return '';
  const shown = apps.slice(0, max).map(a => appPlate(a)).join('');
  const extra = apps.length > max ? `<span class="plate more">+${apps.length - max}</span>` : '';
  return `<div class="cover-apps">${shown}${extra}</div>`;
}

// ---------- router ----------
function route() {
  const m = location.hash.match(/^#\/ficha\/([^/]+)/);
  if (m) {
    const f = catalogo.fichas.find(x => x.id === decodeURIComponent(m[1]));
    if (f) { renderDetail(f); return; }
  }
  $('#view-detail').classList.add('hidden');
  $('#view-grid').classList.remove('hidden');
  render();
}
window.addEventListener('hashchange', route);

// ---------- vista catálogo ----------
function filtered() {
  const q = $('#f-search').value.toLowerCase();
  const nivel = $('#f-nivel').value, tipo = $('#f-tipo').value, mundo = $('#f-mundo').value, plan = $('#f-plan').value, estado = $('#f-estado').value;
  return catalogo.fichas.filter(f =>
    (!q || JSON.stringify(f).toLowerCase().includes(q)) &&
    (!nivel || String(f.nivel) === nivel) &&
    (!tipo || f.tipo === tipo) &&
    (!mundo || f.mundo === mundo) &&
    (!plan || f.plan === plan) &&
    (!estado || f.estado === estado)
  );
}

function render() {
  const fs = filtered();
  const by = (key) => fs.reduce((a, f) => (a[f[key]] = (a[f[key]] || 0) + 1, a), {});
  const nv = by('nivel'), st = by('estado');
  const live = fs.filter(f => f.validado_en_vivo).length;
  $('#stats').innerHTML = `
    <div class="stat"><b>${fs.length}</b><span>fichas</span></div>
    <div class="stat"><b>${nv[1] || 0} · ${nv[2] || 0} · ${nv[3] || 0} · <span class="accent">${nv[4] || 0}</span></b><span>por nivel 1·2·3·4</span></div>
    <div class="stat"><b>${st.publicado || 0}</b><span>publicadas</span></div>
    <div class="stat"><b>${st.borrador || 0}</b><span>borradores</span></div>
    <div class="stat"><b class="accent" style="color:var(--verde)">${live}</b><span>validadas en vivo</span></div>`;
  $('#grid').innerHTML = fs.map(f => `
    <article class="card lvl-${f.nivel}" data-id="${esc(f.id)}">
      <div class="cover" style="background-image:url('${coverUrl(f)}')">
        <span class="cover-logo">Agentic<em>OS</em></span>
        ${f.validado_en_vivo ? '<span class="live-badge">⚡ en vivo</span>' : ''}
        <span class="lvl-pill lvl-${f.nivel}">N${f.nivel} · ${NIVELES[f.nivel] || ''}</span>
        ${coverApps(f)}
      </div>
      <div class="card-body">
        <h3>${esc(f.nombre)}</h3>
        <p>${esc(f.problema || '')}</p>
        <div class="card-meta">
          <span class="chip">${esc(f.tipo)}</span>
          <span class="chip">${esc(f.mundo || '')}</span>
        </div>
        <div class="card-foot">
          <span class="chip ${f.plan === 'premium' ? 'premium' : 'free'}">${f.plan === 'premium' ? 'Premium' : 'Free · Comunidad'}</span>
          <span class="chip estado-${esc(f.estado)}">${esc(f.estado)}</span>
          <span class="chip mono">${esc(f.id)}</span>
        </div>
      </div>
    </article>`).join('') || '<p class="muted" style="padding:20px">Sin fichas con esos filtros.</p>';
  document.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => { location.hash = `#/ficha/${encodeURIComponent(c.dataset.id)}`; }));
}
['#f-search', '#f-nivel', '#f-tipo', '#f-mundo', '#f-plan', '#f-estado'].forEach(s => $(s).addEventListener('input', render));

// ---------- markdown lite ----------
function mdlite(src) {
  codeBlocks = [];
  const lines = String(src || '').split('\n');
  let html = '', i = 0, para = [];
  const flush = () => { if (para.length) { html += `<p>${inline(para.join(' '))}</p>`; para = []; } };
  const inline = t => esc(t)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="muted">$1</span>');
  while (i < lines.length) {
    const L = lines[i];
    if (/^```/.test(L)) {
      flush();
      let buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      const idx = codeBlocks.push(buf.join('\n')) - 1;
      html += `<div class="codeblock"><button class="btn btn-ghost copy" data-copy="${idx}">⧉ Copiar prompt</button><pre>${esc(buf.join('\n'))}</pre></div>`;
      continue;
    }
    if (/^\|/.test(L)) {
      flush();
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      let t = '<table>';
      rows.forEach((r, ri) => {
        if (/^\|[\s:-]+\|?[\s:|-]*$/.test(r)) return;
        const tag = ri === 0 ? 'th' : 'td';
        t += `<tr>${cells(r).map(c => `<${tag}>${inline(c)}</${tag}>`).join('')}</tr>`;
      });
      html += t + '</table>';
      continue;
    }
    const h = L.match(/^(#{1,4})\s+(.*)/);
    if (h) { flush(); const n = Math.min(h[1].length + 1, 4); html += `<h${n}>${inline(h[2])}</h${n}>`; i++; continue; }
    if (/^\s*[-*]\s+/.test(L)) {
      flush();
      let items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      html += `<ul>${items.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`;
      continue;
    }
    if (/^\s*\d+\.\s+/.test(L)) {
      flush();
      let items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      html += `<ol>${items.map(x => `<li>${inline(x)}</li>`).join('')}</ol>`;
      continue;
    }
    if (!L.trim()) { flush(); i++; continue; }
    para.push(L.trim()); i++;
  }
  flush();
  return html;
}

// ---------- vista detalle ----------
function renderDetail(f) {
  $('#view-grid').classList.add('hidden');
  const apps = f.apps || [];
  const gapsQueCierra = catalogo.fichas.filter(g => g.tipo === 'gap' && (g.cierra_con || []).includes(f.id));
  const sig = f.siguiente ? catalogo.fichas.find(x => x.id === f.siguiente) : null;
  const cuerpo = mdlite(f.cuerpo_md);

  const relHtml = (x, tagTxt) => `
    <div class="rel-card" data-id="${esc(x.id)}">
      <span class="chip n${x.nivel}">N${x.nivel} · ${NIVELES[x.nivel] || ''}</span> <span class="chip">${tagTxt}</span>
      <b>${esc(x.nombre)}</b>
      <span>${esc(x.problema || x.resultado || '')}</span>
    </div>`;

  $('#view-detail').innerHTML = `
  <div class="detail">
    <div class="crumbs"><a href="#/">Catálogo</a> › <span>N${f.nivel} · ${NIVELES[f.nivel] || ''}</span> › <span class="mono">${esc(f.id)}</span></div>
    <div class="detail-head">
      <h1>${esc(f.nombre)}</h1>
      <p class="sub">${esc(f.resultado || '')}</p>
    </div>
    <div class="detail-actions">
      <button class="btn btn-ghost" id="btn-back">← Volver</button>
      <button class="btn btn-ghost" id="btn-edit">✎ Editar ficha</button>
    </div>
    <div class="detail-cols">
      <div>
        <div class="d-cover lvl-${f.nivel}" style="background-image:url('${coverUrl(f)}')">
          <span class="cover-logo">Agentic<em>OS</em></span>
          <span class="lvl-pill lvl-${f.nivel}">N${f.nivel} · ${NIVELES[f.nivel] || ''}</span>
          ${coverApps(f, 4)}
        </div>

        <div class="d-section">
          <h2>El <span class="accent">problema</span></h2>
          <p>${esc(f.problema || '')}</p>
        </div>

        ${(f.requisitos || []).length || apps.length ? `
        <div class="d-section">
          <h2>Lo que <span class="accent">necesitarás</span></h2>
          <div class="req-chips">${apps.map(a => `<span class="req-chip">${appPlate(a)} ${esc(ICONS[a] || a)}</span>`).join('')}</div>
          ${(f.requisitos || []).length ? `<ul>${(f.requisitos || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
        </div>` : ''}

        <div class="d-section d-body">${cuerpo}</div>

        ${f.alternativa_sin_conexion ? `
        <div class="d-section">
          <h2>Sin <span class="accent">conexión</span></h2>
          <p class="muted">${esc(f.alternativa_sin_conexion)}</p>
        </div>` : ''}

        ${(f.metricas_exito || []).length ? `
        <div class="d-section">
          <h2>Sabrás que <span class="accent">funciona</span> cuando</h2>
          <ul>${f.metricas_exito.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
        </div>` : ''}

        <div class="d-section">
          <h2>La escalera de <span class="accent">verificación</span></h2>
          <div class="verifica">
            <div class="v-step"><b><span class="vdot"></span> Declarado</b>Dijiste que lo hiciste. Cuenta, pero poco.</div>
            <div class="v-step"><b><span class="vdot"></span> Con artefacto</b>Hay evidencia en tu bóveda: el resultado existe.</div>
            <div class="v-step"><b><span class="vdot"></span> Verificado</b>Hermes comprobó el resultado. Sube tu nivel real.</div>
          </div>
        </div>

        ${sig || gapsQueCierra.length ? `
        <div class="d-section">
          <h2>Siguiente <span class="accent">paso</span></h2>
          <div class="related">
            ${sig ? relHtml(sig, 'siguiente') : ''}
            ${gapsQueCierra.map(g => relHtml(g, 'cierra este gap')).join('')}
          </div>
        </div>` : ''}
      </div>

      <aside class="sidebar">
        <div class="side-card">
          <div class="side-row"><span class="k">Plan</span><span class="v">${f.plan === 'premium' ? 'Premium' : 'Free · Comunidad'}</span></div>
          <div class="side-row"><span class="k">Nivel</span><span class="v">N${f.nivel} · ${NIVELES[f.nivel] || ''}</span></div>
          <div class="side-row"><span class="k">Mundo</span><span class="v">${esc(f.mundo || '—')}</span></div>
          <div class="side-row"><span class="k">Tipo</span><span class="v">${esc(f.tipo)}</span></div>
          <div class="side-row"><span class="k">Tiempo / valor</span><span class="v">${esc(f.tiempo_valor || '—')}</span></div>
          <div class="side-row"><span class="k">Apps</span><span class="v">${apps.length || 'ninguna'}</span></div>
          <div class="side-row"><span class="k">Estado</span><span class="v">${esc(f.estado)} · v${esc(f.version || '1.0.0')}</span></div>
          ${f.validado_en_vivo ? `<div class="side-row"><span class="k">Validado en vivo</span><span class="v" style="color:var(--verde)">⚡ ${esc(f.validado_en_vivo)}</span></div>` : ''}
          ${apps.length ? `<div class="side-apps">${apps.map(a => `<span class="side-app">${appPlate(a)} ${esc(ICONS[a] || a)}</span>`).join('')}</div>` : ''}
          <button class="btn btn-primary side-cta" id="btn-use">⧉ Copiar prompt para Muse</button>
          <div class="side-official"><span class="ring">✓</span> Oficial · construido por Softvibes</div>
        </div>
      </aside>
    </div>
  </div>`;
  $('#view-detail').classList.remove('hidden');
  window.scrollTo(0, 0);

  $('#btn-back').addEventListener('click', () => { location.hash = '#/'; });
  $('#btn-edit').addEventListener('click', () => openEditor(f.id));
  $('#btn-use').addEventListener('click', () => copyText(codeBlocks[0] || f.resultado || '', codeBlocks[0] ? 'Prompt copiado — pégalo en tu Muse' : 'Esta ficha no tiene prompt; copié el resultado'));
  document.querySelectorAll('#view-detail .copy').forEach(b => b.addEventListener('click', () => copyText(codeBlocks[Number(b.dataset.copy)] || '', 'Prompt copiado')));
  document.querySelectorAll('#view-detail .rel-card').forEach(c => c.addEventListener('click', () => { location.hash = `#/ficha/${encodeURIComponent(c.dataset.id)}`; }));
}
function copyText(txt, msg) {
  navigator.clipboard?.writeText(txt).then(() => toast(msg)).catch(() => toast('No se pudo copiar'));
}

// ---------- editor ----------
const LIST_COMMA = ['apps', 'herramientas', 'canal'];
const LIST_LINES = ['requisitos', 'metricas_exito'];

function openEditor(id) {
  editingId = id;
  const f = id ? catalogo.fichas.find(x => x.id === id) : {};
  $('#drawer-title').textContent = id ? `Editar · ${id}` : 'Nueva ficha';
  $('#btn-delete').classList.toggle('hidden', !id);
  const form = $('#ficha-form');
  form.reset();
  for (const el of form.elements) {
    if (!el.name) continue;
    const v = f[el.name];
    if (v === undefined || v === null) continue;
    if (LIST_COMMA.includes(el.name)) el.value = (v || []).join(', ');
    else if (LIST_LINES.includes(el.name)) el.value = (v || []).join('\n');
    else el.value = v;
  }
  $('#form-errors').classList.add('hidden');
  $('#drawer').classList.remove('hidden');
  $('#drawer-backdrop').classList.remove('hidden');
}
function closeEditor() {
  $('#drawer').classList.add('hidden');
  $('#drawer-backdrop').classList.add('hidden');
}
$('#drawer-close').addEventListener('click', closeEditor);
$('#btn-cancel').addEventListener('click', closeEditor);
$('#drawer-backdrop').addEventListener('click', closeEditor);
$('#btn-new').addEventListener('click', () => openEditor(null));

$('#ficha-form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, f = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    let v = el.value.trim();
    if (LIST_COMMA.includes(el.name)) f[el.name] = v ? v.split(',').map(x => x.trim()).filter(Boolean) : [];
    else if (LIST_LINES.includes(el.name)) f[el.name] = v ? v.split('\n').map(x => x.trim()).filter(Boolean) : [];
    else if (el.name === 'nivel') f[el.name] = Number(v);
    else if (v !== '') f[el.name] = v;
  }
  if (editingId) {
    const orig = catalogo.fichas.find(x => x.id === editingId);
    for (const k of Object.keys(orig)) if (f[k] === undefined && !['validado_en_vivo', 'mision', 'siguiente', 'alternativa_sin_conexion'].includes(k)) f[k] = orig[k];
  }
  const url = editingId ? `${API}/fichas/${encodeURIComponent(editingId)}` : `${API}/fichas`;
  const r = await fetch(url, { method: editingId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
  const out = await r.json();
  if (!r.ok) {
    const el = $('#form-errors');
    el.textContent = (out.errores || [out.error || 'Error']).join(' · ');
    el.classList.remove('hidden');
    return;
  }
  await reload();
  closeEditor();
  toast(editingId ? 'Ficha actualizada' : 'Ficha creada');
});

$('#btn-delete').addEventListener('click', async () => {
  if (!editingId) return;
  if (!confirm(`¿Eliminar la ficha ${editingId}? Se guarda respaldo en history/.`)) return;
  const r = await fetch(`${API}/fichas/${encodeURIComponent(editingId)}`, { method: 'DELETE' });
  if (r.ok) { await reload(); closeEditor(); location.hash = '#/'; toast('Ficha eliminada'); }
});

$('#btn-export').addEventListener('click', () => { location.href = `${API}/export`; });

async function reload() {
  catalogo = await (await fetch(`${API}/fichas`)).json();
  route();
}
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
}

boot();
