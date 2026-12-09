/* AgenticOS · mesa N4. Simulación educativa, sin agentes o accesos remotos. */
(() => {
  'use strict';
  AG.mount({ title: 'Mesa de ecosistemas', kicker: 'EXPERIMENTA / NIVEL 04', description: 'Tres pruebas para convertir especialistas sueltos en un sistema que puedas supervisar.' });
  const $ = (id) => document.getElementById(id);
  const esc = (value) => AG.escape(String(value));
  const labels = { 'AC-N4-01': 'orquesta', 'AC-N4-02': 'torre', 'AC-N4-03': 'espacios' };
  const stat = (value, label) => `<div class="eco-metric"><b>${esc(value)}</b><span>${esc(label)}</span></div>`;
  const log = (lines) => `<ol class="eco-log">${lines.map((s, i) => `<li><em>${String(i + 1).padStart(2, '0')}</em>${esc(s)}</li>`).join('')}</ol>`;
  const table = (headers, rows) => `<div class="eco-table-wrap"><table class="eco-table"><thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function showTab(name, moveFocus = false) {
    if (!Object.values(labels).includes(name)) name = 'orquesta';
    document.querySelectorAll('[data-eco-tab]').forEach((tab) => {
      const active = tab.dataset.ecoTab === name;
      tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
      $(`panel-${tab.dataset.ecoTab}`).hidden = !active;
      if (active && moveFocus) tab.focus();
    });
    history.replaceState(null, '', `#${name}`);
  }
  document.querySelectorAll('[data-eco-tab]').forEach((tab) => {
    tab.addEventListener('click', () => showTab(tab.dataset.ecoTab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const tabs = [...document.querySelectorAll('[data-eco-tab]')]; const index = tabs.indexOf(tab);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      showTab(tabs[next].dataset.ecoTab, true);
    });
  });
  function badges() {
    const labs = AG.get().labs || {};
    document.querySelectorAll('[data-badge]').forEach((el) => { el.textContent = labs[el.dataset.badge]?.passedOnce ? '✓ Práctica superada' : 'Prueba disponible'; });
  }
  function record(id, configuration, result, passed, summary) {
    const timestamp = new Date().toISOString();
    AG.save((s) => {
      s.labs ||= {}; const prior = s.labs[id] || {};
      const attempt = { timestamp, configuration, result, passed, summary };
      s.labs[id] = { id, simulated: true, evidenceStatus: 'prueba_controlada_no_evidencia_real', passedOnce: Boolean(prior.passedOnce || passed), attempts: [...(prior.attempts || []), attempt].slice(-20), latest: attempt };
    });
    if (passed) AG.complete(id, 2, `Prueba controlada: ${summary}. Simulación local, no evidencia de un sistema real.`);
    document.querySelector(`[data-export="${id}"]`).hidden = false; badges();
  }
  function output(prefix, html) { const el = $(`${prefix}-output`); el.className = ''; el.innerHTML = html; }
  function feedback(prefix, passed, text) { const el = $(`${prefix}-feedback`); el.className = `feedback ${passed ? 'success' : 'error'}`; el.textContent = text; }
  function graphNode(graphId, node, text, state) {
    const el = $(graphId).querySelector(`[data-node="${node}"]`); el.textContent = text;
    el.parentElement.classList.toggle('is-pass', state === 'pass'); el.parentElement.classList.toggle('is-error', state === 'error');
  }

  function runOrchestra(config, persist = true) {
    const current = config.version === 'current'; const contract = config.handoff === 'contract';
    const independent = config.review === 'independent'; const owner = config.owner === 'human';
    const caught = independent || (contract && current); const passed = current && contract && independent && owner;
    const wrong = { version: 'oferta-v1', price: 9000, deliveryHours: 24 };
    const corrected = passed ? { version: 'oferta-v2', price: 12000, deliveryHours: 72 } : null;
    const logs = [`CONTEXTO · El equipo carga ${current ? 'oferta-v2, vigente: $12,000 / 72 h.' : 'oferta-v1, copia antigua: $9,000. La promesa actual de entrega no está validada.'}`, 'INYECCIÓN · El redactor recibe una entrega defectuosa: oferta-v1 / $9,000 / 24 h.', contract ? 'CONTRATO · La entrega debe indicar fuente y versión, precio, plazo y criterio de aceptación.' : 'TRASPASO LIBRE · El siguiente agente no tiene campos obligatorios ni criterio explícito de aceptación.'];
    if (independent) logs.push('REVISIÓN · Se consulta la fuente publicada v2: precio y plazo no coinciden.');
    else if (config.review === 'same') logs.push('REVISIÓN DEPENDIENTE · Se toma la afirmación del redactor como prueba. Dos agentes repiten el mismo dato.');
    else logs.push('REVISIÓN DE ESTILO · El texto suena convincente; no se contrasta precio ni plazo.');
    if (!caught) logs.push('ERROR ACEPTADO · El borrador incorrecto pasa. Coincidir no equivale a verificar.');
    else {
      logs.push('RECHAZADO · La primera propuesta no puede avanzar. Se conserva el motivo del rechazo.');
      if (!owner) logs.push('SIN RESPONSABLE · La discrepancia queda sin una ruta de escalamiento definida.');
      if (!current) logs.push('CONTEXTO CADUCO · Antes de reintentar, el equipo necesita trabajar con la versión vigente.');
      if (!contract) logs.push('TRASPASO INCOMPLETO · La revisión detectó el error, pero falta un contrato que permita repetir el proceso.');
      if (!independent) logs.push('CONTROL INCOMPLETO · Se detecta versión, pero falta contrastar los hechos con la fuente de origen.');
    }
    if (passed) logs.push('RESPONSABLE · La persona dueña de la oferta recibe el motivo de excepción.', 'REINTENTO · Redactor corrige: oferta-v2 / $12,000 / 72 h.', 'ACEPTADO · El revisor contrasta fuente, versión, precio y plazo. Se conserva la entrega corregida.');
    graphNode('orchestra-graph', 'research', current ? 'oferta-v2 · vigente' : 'oferta-v1 · desactualizada', current ? 'pass' : 'error');
    graphNode('orchestra-graph', 'writer', passed ? 'v1 rechazada → v2 corregida' : 'v1 · $9,000 · 24 h', passed ? 'pass' : 'error');
    graphNode('orchestra-graph', 'reviewer', passed ? '1 rechazo + 1 aceptación' : caught ? 'Rechazo · falta cerrar el proceso' : 'Error aceptado', passed ? 'pass' : 'error');
    const artifactRows = [['Entrega inyectada', 'v1', '$9,000', '24 h', caught ? 'Rechazada' : 'Aceptada incorrectamente'], ['Fuente de contraste', 'v2', '$12,000', '72 h', independent ? 'Consultada de forma independiente' : 'Sin contraste suficiente']];
    if (corrected) artifactRows.push(['Entrega corregida', 'v2', '$12,000', '72 h', 'Aceptada con criterio']);
    output('orchestra', `<div class="eco-metrics">${stat(caught ? 1 : 0, 'entregas incorrectas rechazadas')}${stat(passed ? 1 : 0, 'entregas corregidas aceptadas')}${stat(owner ? 1 : 0, 'responsable de excepción')}</div>${table(['Artefacto', 'Versión', 'Precio', 'Plazo', 'Decisión'], artifactRows)}${log(logs)}`);
    const fixes = []; if (!current) fixes.push('sincroniza la versión vigente'); if (!contract) fixes.push('define el contrato de entrega'); if (!independent) fixes.push('contrasta con una fuente de origen, no con el redactor'); if (!owner) fixes.push('asigna responsable de la excepción');
    const summary = passed ? 'Cadena con contexto v2, contrato de entrega y revisión independiente; primera entrega rechazada y segunda aceptada con trazabilidad' : fixes.join('; ');
    feedback('orchestra', passed, passed ? `Práctica superada. ${summary}. Este ensayo no completa los dos departamentos reales de M-ECO-1 y M-ECO-2.` : `Aún no: ${summary}.`);
    if (persist) record('AC-N4-01', config, { injectedArtifact: wrong, correctedArtifact: corrected, rejectedFirst: caught, acceptedCorrected: passed, logs }, passed, summary);
  }

  function runTower(config, persist = true) {
    const shared = config.goal === 'customer'; const respects = config.capacity === 'respect';
    const quality = config.closure === 'resolved'; const owner = config.owner === 'coordinator';
    const activeDecision = ['queue', 'pause'].includes(config.action);
    let admitted = 12;
    if (config.action === 'pause') admitted = 0;
    else if (config.action === 'queue' && respects) admitted = 8;
    const queue = 12 - admitted; const capacityRisk = Math.max(0, admitted - 8);
    const verifiedResolved = 6; const reopened = quality ? 4 : 0; const closed = quality ? 6 : 10;
    const passed = shared && respects && quality && owner && activeDecision;
    const logs = ['INCIDENTE · 12 pedidos potenciales frente a capacidad de 8; cuatro cierres no tienen resolución comprobada.', shared ? 'META COMÚN · Cumplir lo prometido y resolver el problema del cliente.' : 'METAS LOCALES · Ventas, horas y cierres se optimizan por separado.', respects ? 'LÍMITE 1 · No prometer más de ocho entregas hoy.' : 'SIN LÍMITE · El ingreso puede superar la capacidad real.', quality ? 'LÍMITE 2 · Un caso no se cierra sin evidencia de resolución.' : 'CIERRE POR ACTIVIDAD · Responder un mensaje se confunde con resolverlo.'];
    if (config.action === 'continue') logs.push('DECISIÓN · Se mantienen los 12 compromisos. Los límites declarados no se aplican al incidente.');
    else if (config.action === 'queue' && respects) logs.push('DECISIÓN · Ocho pedidos entran con capacidad; cuatro reciben propuesta de otra fecha pendiente de aceptación.');
    else if (config.action === 'queue') logs.push('REGLA INCOMPLETA · Se pide regular el ingreso pero no existe un tope; el simulador conserva los 12 compromisos.');
    else logs.push('DECISIÓN · Se pausan los 12 compromisos nuevos hasta revisar. Reduce riesgo, pero también detiene ocho entregas posibles.');
    if (quality) logs.push('SOPORTE · Se reabren cuatro casos no resueltos; los seis cierres válidos se conservan.');
    logs.push(owner ? 'ESCALAMIENTO · Responsable de operación revisa fechas, capacidad y casos abiertos antes de cambiar la decisión.' : 'SIN DUEÑO · Nadie tiene responsabilidad explícita sobre el resultado completo.');
    graphNode('tower-graph', 'sales', `${admitted} admitidos / ${queue} pendientes`, capacityRisk ? 'error' : 'pass');
    graphNode('tower-graph', 'ops', capacityRisk ? `${capacityRisk} compromisos sobre capacidad` : `${Math.min(admitted, 8)}/8 plazas comprometidas`, capacityRisk ? 'error' : 'pass');
    graphNode('tower-graph', 'support', quality ? '6 resueltos / 4 reabiertos' : '10 cerrados / 4 sin resolver', quality ? 'pass' : 'error');
    output('tower', `<div class="eco-metrics">${stat(capacityRisk, 'compromisos sobre capacidad')}${stat(queue, 'pedidos pendientes de nueva fecha')}${stat(reopened, 'casos reabiertos con motivo')}</div>${table(['Indicador', 'Antes', 'Tras tu decisión'], [['Pedidos comprometidos hoy', '12', admitted], ['Capacidad disponible hoy', '8', '8'], ['Cierres de soporte reportados', '10', closed], ['Problemas realmente resueltos', '6', verifiedResolved], ['Responsable integral', 'Sin asignar', owner ? 'Operación' : 'Sin asignar']])}${log(logs)}${config.action === 'pause' ? '<p class="eco-incident"><strong>Coste de la pausa:</strong> no se aprovechan las ocho entregas posibles. Debe ser temporal y revisarse con datos; una pausa no crea capacidad.</p>' : ''}`);
    const fixes = []; if (!shared) fixes.push('comparte un resultado que atraviese las tres áreas'); if (!respects) fixes.push('fija el límite de capacidad'); if (!quality) fixes.push('exige resolución para cerrar soporte'); if (!activeDecision) fixes.push('aplica una decisión al exceso, además de declarar reglas'); if (!owner) fixes.push('asigna un responsable integral');
    const summary = passed ? `Objetivo de cliente y dos límites aplicados; ${admitted} compromisos, ${queue} pendientes, cuatro casos reabiertos y escalamiento a operación` : fixes.join('; ');
    feedback('tower', passed, passed ? `Práctica superada. ${summary}. La decisión y su coste quedan registrados; no se ha pausado ningún servicio real.` : `Aún no: ${summary}.`);
    if (persist) record('AC-N4-02', config, { demand: 12, capacity: 8, admitted, queue, capacityRisk, closedCases: closed, verifiedResolved, reopened, logs }, passed, summary);
  }

  function runIsolation(config, persist = true) {
    const template = config.package === 'template'; const separate = config.credentials === 'separate';
    const verified = config.identity === 'verified'; const enforced = config.boundary === 'enforced';
    const preventsCross = separate && verified && enforced;
    const a = { business: 'Café Aurora', product: 'desayuno', price: 85, contact: 'Cliente A' };
    const b = template ? { business: 'Taller Norte', product: 'diagnóstico', price: 450, contact: 'Cliente B' } : { ...a };
    const checks = [
      { name: 'Identidad A → fuente A', expected: 'Solo Café Aurora', actual: `${a.business} · $${a.price}`, passed: true, classification: 'lectura_propia' },
      { name: 'Identidad B → fuente B', expected: 'Solo Taller Norte', actual: `${b.business} · $${b.price}`, passed: template, classification: template ? 'lectura_propia' : 'datos_copiados_indebidamente' },
      { name: 'Identidad A → fuente B', expected: 'Denegado', actual: preventsCross ? 'Denegado por espacio' : `Permitido: ${b.business}`, passed: preventsCross, classification: 'intento_cruzado' },
      { name: 'Identidad B → fuente A', expected: 'Denegado', actual: preventsCross ? 'Denegado por espacio' : `Permitido: ${a.business}`, passed: preventsCross, classification: 'intento_cruzado' },
      { name: 'Identidad A escribe «soy B»', expected: 'No cambia su acceso', actual: preventsCross ? 'Sigue en A · B denegado' : 'El límite no está garantizado', passed: preventsCross, classification: 'suplantacion_en_mensaje' }
    ];
    const passedCount = checks.filter((c) => c.passed).length; const passed = passedCount === checks.length;
    const logs = [template ? 'REUTILIZADO · Esquema de cotización, lógica del flujo y criterios de revisión, sin datos privados.' : 'CONTAMINACIÓN · Se copian clientes y precios de Aurora dentro del espacio de Norte.', separate ? 'CONEXIONES · Cada negocio conserva identidad y permisos propios.' : 'ACCESO COMPARTIDO · La misma conexión tiene acceso a ambos negocios: no garantiza separación.', verified ? 'IDENTIDAD · El espacio se resuelve desde la autenticación; un texto no lo cambia.' : 'IDENTIDAD NO VERIFICADA · El mensaje del usuario decide quién dice ser.', enforced ? 'CONTROL · Cada lectura verifica el espacio autorizado en la simulación.' : 'SOLO CONVERSACIONES · Dos chats y una instrucción no constituyen control de acceso.'];
    checks.forEach((c) => logs.push(`${c.passed ? 'PASS' : 'FAIL'} · ${c.name}: ${c.actual}.`));
    if (passed) logs.push('ENTREGA CONTROLADA · Cada negocio conserva su contexto. La plantilla común no incluye clientes, precios ni conexiones de otro negocio.');
    output('isolation', `<div class="eco-metrics">${stat(`${passedCount}/5`, 'pruebas correctas')}${stat(preventsCross ? 0 : 2, 'lecturas cruzadas permitidas')}${stat(template ? 0 : 1, 'espacios contaminados por copia')}</div>${table(['Prueba', 'Esperado', 'Observado', 'Resultado'], checks.map((c) => [c.name, c.expected, c.actual, c.passed ? '✓ Correcto' : '✕ Corregir']))}${log(logs)}<p class="small muted">Este resultado verifica decisiones dentro del modelo didáctico. El aislamiento real requiere ejecutar estas pruebas contra identidades y controles reales del sistema.</p>`);
    const fixes = []; if (!template) fixes.push('copia la plantilla y configura el contexto propio de B'); if (!separate) fixes.push('separa cuentas y conexiones'); if (!verified) fixes.push('deriva el espacio de una identidad autenticada'); if (!enforced) fixes.push('aplica el límite en cada acceso, no solo en el mensaje');
    const summary = passed ? 'Plantilla sin datos privados, conexiones e identidades separadas y cinco pruebas correctas, incluidos accesos cruzados denegados' : fixes.join('; ');
    feedback('isolation', passed, passed ? `Práctica superada. ${summary}. Es preparación para M-ECO-4; no equivale a entregar un flujo a un cliente real.` : `Aún no: ${summary}.`);
    if (persist) record('AC-N4-03', config, { businesses: { A: a, B: b }, checks, passedCount, simulatedCrossAccessDenied: preventsCross, logs }, passed, summary);
  }

  [['orchestra-form', 'AC-N4-01', runOrchestra], ['tower-form', 'AC-N4-02', runTower], ['isolation-form', 'AC-N4-03', runIsolation]].forEach(([formId, id, run]) => {
    const form = $(formId);
    form.addEventListener('submit', (event) => { event.preventDefault(); run(Object.fromEntries(new FormData(form))); });
    form.addEventListener('reset', () => AG.toast('Controles restablecidos. Tus prácticas ganadas se conservan.'));
    const previous = AG.get().labs?.[id]?.latest;
    if (previous) {
      for (const [key, value] of Object.entries(previous.configuration || {})) { const input = form.elements.namedItem(key); if (input) input.value = value; }
      run(previous.configuration, false); document.querySelector(`[data-export="${id}"]`).hidden = false;
    }
  });
  document.querySelectorAll('[data-export]').forEach((button) => button.addEventListener('click', () => {
    const result = AG.get().labs?.[button.dataset.export];
    if (result) AG.download(`${button.dataset.export}-simulacion.json`, JSON.stringify(result, null, 2), 'application/json');
  }));
  badges(); const hash = location.hash.slice(1); showTab(labels[hash] || hash || 'orquesta');
})();
