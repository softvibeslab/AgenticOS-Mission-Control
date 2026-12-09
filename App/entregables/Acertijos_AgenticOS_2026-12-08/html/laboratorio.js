/* AgenticOS · laboratorio N3. Todas las ejecuciones son simulaciones locales. */
(() => {
  'use strict';
  AG.mount({ title: 'Laboratorio autónomo', kicker: 'EXPERIMENTA / NIVEL 03', description: 'Explora disparadores, reintentos y métricas con resultados que puedes inspeccionar.' });
  const $ = (id) => document.getElementById(id);
  const esc = (value) => AG.escape(String(value));
  const labels = { 'AC-N3-01': 'horario', 'AC-N3-02': 'reintento', 'AC-N3-03': 'impacto' };
  const baseline = Array.from({ length: 10 }, (_, i) => ({ id: `BASE-${String(i + 1).padStart(2, '0')}`, completed: true, accepted: i < 8, minutes: [20, 25, 28, 30, 32, 32, 34, 38, 40, 45][i] }));
  const currentUnique = Array.from({ length: 10 }, (_, i) => ({ id: `CASO-${String(i + 1).padStart(2, '0')}`, completed: true, accepted: i < 4, minutes: [8, 10, 40, 42, 46, 50, 52, 54, 60, 68][i] }));
  const currentRecords = [...currentUnique, { ...currentUnique[0], duplicate: true }, { ...currentUnique[1], duplicate: true }];
  const median = (xs) => { const a = [...xs].sort((x, y) => x - y); return (a[Math.floor((a.length - 1) / 2)] + a[Math.floor(a.length / 2)]) / 2; };
  const stats = (rows) => ({ count: rows.length, accepted: rows.filter((r) => r.accepted).length, acceptance: Math.round(rows.filter((r) => r.accepted).length / rows.length * 100), minutes: median(rows.map((r) => r.minutes)) });
  const baseStats = stats(baseline);
  const stat = (value, label) => `<div class="lab-stat"><b>${esc(value)}</b><span>${esc(label)}</span></div>`;
  const log = (lines) => `<ol class="lab-log">${lines.map((s, i) => `<li><em>${String(i + 1).padStart(2, '0')}</em>${esc(s)}</li>`).join('')}</ol>`;
  const table = (headers, rows) => `<div class="lab-table-wrap"><table class="lab-table"><thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  function showTab(name, moveFocus = false) {
    if (!Object.values(labels).includes(name)) name = 'horario';
    document.querySelectorAll('[data-lab-tab]').forEach((tab) => {
      const active = tab.dataset.labTab === name;
      tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
      $(`panel-${tab.dataset.labTab}`).hidden = !active;
      if (active && moveFocus) tab.focus();
    });
    history.replaceState(null, '', `#${name}`);
  }
  document.querySelectorAll('[data-lab-tab]').forEach((tab) => {
    tab.addEventListener('click', () => showTab(tab.dataset.labTab));
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const tabs = [...document.querySelectorAll('[data-lab-tab]')]; const i = tabs.indexOf(tab);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      showTab(tabs[next].dataset.labTab, true);
    });
  });
  function refreshBadges() {
    const labs = AG.get().labs || {};
    document.querySelectorAll('[data-badge]').forEach((el) => { el.textContent = labs[el.dataset.badge]?.passedOnce ? '✓ Práctica superada' : 'Prueba disponible'; });
  }
  function record(id, configuration, result, passed, summary) {
    const timestamp = new Date().toISOString();
    AG.save((s) => {
      s.labs ||= {};
      const prior = s.labs[id] || {};
      const attempt = { timestamp, configuration, result, passed, summary };
      s.labs[id] = { id, simulated: true, evidenceStatus: 'prueba_controlada_no_evidencia_real', passedOnce: Boolean(prior.passedOnce || passed), attempts: [...(prior.attempts || []), attempt].slice(-20), latest: attempt };
    });
    if (passed) AG.complete(id, 2, `Prueba controlada: ${summary}. Simulación local, no evidencia de operación real.`);
    document.querySelector(`[data-export="${id}"]`).hidden = false;
    refreshBadges();
  }
  function feedback(prefix, passed, text) {
    const el = $(`${prefix}-feedback`); el.className = `feedback lab-result ${passed ? 'success' : 'error'}`; el.textContent = text;
  }
  function output(prefix, html) { const el = $(`${prefix}-output`); el.className = ''; el.innerHTML = html; }

  function runSchedule(config, persist = true) {
    const scheduled = config.trigger === 'scheduled';
    const localTime = { UTC: '02:00', 'America/Cancun': '07:00', 'America/Mexico_City': '08:00' }[config.timezone];
    const rows = []; const logs = []; let deliveries = 0; let safeOutputs = 0; let staleDelivered = 0; let alerts = 0;
    for (let day = 1; day <= 7; day++) {
      if (!scheduled && day !== 1) { rows.push({ day, time: '—', age: '—', outcome: 'Sin inicio: espera tu mensaje' }); continue; }
      const age = day === 4 ? 31 : 0.5;
      const stale = config.freshness !== 'none' && age > Number(config.freshness);
      let outcome = 'Reporte entregado'; let actualAge = age;
      if (stale && config.stalePolicy === 'refresh') { actualAge = 0.1; outcome = 'Fuente actualizada → entrega validada'; logs.push(`Día ${day}: se rechaza la fuente de ${age} h, se obtiene una nueva de 6 min y se valida de nuevo.`); }
      else if (stale && config.stalePolicy === 'pause') { alerts++; outcome = 'Entrega pausada + alerta'; }
      if (!(stale && config.stalePolicy === 'pause')) {
        deliveries++;
        if (actualAge > 24) { staleDelivered++; outcome = 'Entregado con datos desactualizados'; }
        if (config.freshness !== 'none' && actualAge <= Number(config.freshness)) safeOutputs++;
      }
      rows.push({ day, time: scheduled ? localTime : 'Inicio manual', age: `${age} h${actualAge !== age ? ' → 0.1 h' : ''}`, outcome });
    }
    logs.unshift(scheduled ? `El planificador dispara 7 eventos a las 07:00 ${config.timezone}.` : 'El día 1 una persona pulsa el botón. Los otros seis días no hay evento.');
    if (scheduled && localTime !== '07:00') logs.push(`El horario elegido equivale a las ${localTime} en Cancún. Incumple las 07:00 solicitadas.`);
    if (config.freshness === 'none') logs.push('No existe control de frescura: una ejecución terminada no certifica datos vigentes.');
    if (staleDelivered) logs.push(`${staleDelivered} entrega tiene más de 24 horas de antigüedad y llega sin resolver el fallo.`);
    if (alerts) logs.push('La alerta preserva la calidad; ese día cuenta como incidente, no como reporte entregado.');
    const passed = scheduled && config.timezone === 'America/Cancun' && config.freshness !== 'none' && ['refresh', 'pause'].includes(config.stalePolicy);
    const fixes = [];
    if (!scheduled) fixes.push('elige un disparador automático');
    if (config.timezone !== 'America/Cancun') fixes.push('ajusta el reloj a la zona del negocio');
    if (config.freshness === 'none') fixes.push('define un límite de frescura');
    if (!['refresh', 'pause'].includes(config.stalePolicy)) fixes.push('resuelve o detén los datos vencidos antes de entregarlos');
    output('schedule', `<div class="lab-stat-grid">${stat(scheduled ? 7 : 1, 'inicios simulados')}${stat(deliveries, 'reportes entregados')}${stat(safeOutputs, 'entregas con frescura validada')}</div>${table(['Día', 'Hora en Cancún', 'Edad de fuente', 'Resultado'], rows.map((r) => [`Día ${r.day}`, r.time, r.age, r.outcome]))}${log(logs)}`);
    const summary = passed ? (alerts ? 'Disparador y zona correctos; la fuente vencida se pausa y escala, dejando seis entregas y un incidente' : 'Siete disparos con zona correcta y validación de frescura; el día 4 se recupera antes de entregar') : fixes.join('; ');
    feedback('schedule', passed, passed ? `Práctica superada. ${summary}. Son siete días simulados: no acreditan M-AUT-1 ni ejecuciones reales.` : `Aún no: ${summary}. Cambia los controles y vuelve a simular.`);
    if (persist) record('AC-N3-01', config, { rows, logs, deliveries, safeOutputs, staleDelivered, alerts }, passed, summary);
  }

  function runRetry(config, persist = true) {
    const stable = config.strategy === 'stable'; const pause = config.uncertain === 'hold';
    const effectsKnown = config.strategy === 'new' ? 2 : 1;
    const unknownWrites = config.strategy === 'ignore' ? 0 : config.strategy === 'new' || config.uncertain === 'again' ? 1 : 0;
    const knownLogs = ['RECIBIDO · PED-041 / recepción 1.', 'COMMIT · Pedido ficticio creado. Se pierde la confirmación.', 'RECIBIDO · PED-041 / recepción 2.'];
    if (stable) knownLogs.push('CONSULTA · Se conserva PED-041 y se comprueba su estado: completado.', 'RECUPERACIÓN · Se devuelve el resultado existente. No se crea otro pedido.');
    else if (config.strategy === 'new') knownLogs.push('NUEVO ID · Se trata como otra operación y se crea un segundo pedido.', 'ERROR · Dos efectos para una misma solicitud.');
    else knownLogs.push('IGNORADO · Hay un solo pedido por casualidad en este caso, pero no verificaste su existencia.');
    const unknownLogs = ['RECIBIDO · PED-042 tras una confirmación perdida.', 'CONSULTA · El sistema externo no responde. El efecto previo es desconocido.'];
    if (stable && pause) unknownLogs.push('PENDIENTE · Se conserva PED-042, la incertidumbre y el último intento.', 'ALERTA · Responsable revisará antes de autorizar un nuevo efecto.');
    else if (config.strategy === 'ignore') unknownLogs.push('PERDIDO · Se descarta el evento sin verificar si el pedido existe.');
    else if (config.strategy === 'new') unknownLogs.push('NUEVA OPERACIÓN · La regla de recepción crea otro intento sin conservar la operación original; podría duplicar un pedido ya creado.');
    else if (config.uncertain === 'done') unknownLogs.push('FALSO ÉXITO · Se marca completado sin evidencia del resultado.');
    else unknownLogs.push('REINTENTO CIEGO · Se intenta crear otro pedido; podría duplicar uno ya confirmado.');
    const passed = stable && pause;
    output('retry', `<div class="lab-stat-grid">${stat('2', 'recepciones de PED-041')}${stat(effectsKnown, 'efectos confirmados en caso A')}${stat(unknownWrites, 'nuevos intentos de escritura en caso B')}</div><h4>Caso A · La primera operación sí terminó</h4>${log(knownLogs)}<h4>Caso B · El estado sigue siendo desconocido</h4>${log(unknownLogs)}<p class="small muted">En el caso B no sabemos cuántos efectos previos existen. Cero nuevos intentos no significa que la operación original no ocurrió.</p>`);
    const summary = passed ? 'Mismo ID, estado comprobado, un solo efecto confirmado; ante incertidumbre, pausa y alerta' : !stable ? 'Dos recepciones pueden ser una sola operación. Conserva su ID y comprueba el estado antes de decidir' : 'La consulta fallida deja un estado desconocido; mantenlo pendiente y escala sin reintentar a ciegas';
    feedback('retry', passed, `${passed ? 'Práctica superada.' : 'Aún no.'} ${summary}.`);
    if (persist) record('AC-N3-02', config, { knownReceipts: 2, knownEffects: effectsKnown, unknownAdditionalWriteAttempts: unknownWrites, unknownPreviousEffects: null, knownLogs, unknownLogs }, passed, summary);
  }

  function runImpact(config, persist = true) {
    config = { evidence: '', reason: '', ...config };
    config.reason = typeof config.reason === 'string' ? config.reason : '';
    const selectedRows = config.unit === 'requests' ? currentUnique : currentRecords; const now = stats(selectedRows);
    const compared = config.comparison === 'baseline';
    const evidenceCorrect = config.evidence === 'deterioration';
    const passed = ['acceptance', 'latency'].includes(config.metric) && config.unit === 'requests' && compared && ['adjust', 'pause'].includes(config.decision) && evidenceCorrect;
    const logs = [`FUENTE · Registro ficticio de respuestas: ${currentRecords.length} filas, ${currentUnique.length} solicitudes únicas.`, `CONTEO ELEGIDO · ${config.unit === 'requests' ? 'ID único: se excluyen dos duplicados.' : 'Cada fila: los dos reintentos inflan el denominador y los aciertos.'}`, `CALIDAD · ${now.accepted}/${now.count} borradores aceptados (${now.acceptance}%).`, `IMPACTO · Mediana hasta respuesta revisada: ${now.minutes} minutos.`];
    if (compared) logs.push(`BASE COMPARABLE · ${baseStats.accepted}/${baseStats.count} aceptados (${baseStats.acceptance}%) y ${baseStats.minutes} min de mediana.`);
    else logs.push('SIN COMPARACIÓN · El periodo actual solo no demuestra mejora.');
    if (config.metric === 'completed') logs.push('PUNTO CIEGO · 100% de finalización describe la ejecución, no la calidad ni la espera del cliente.');
    logs.push(evidenceCorrect && compared && config.unit === 'requests' ? 'LECTURA COMPROBADA · Se identifica el deterioro: aceptación 80%→40% y espera 32→48 min.' : 'LECTURA PENDIENTE · El dato elegido todavía no respalda la decisión con solicitudes únicas y una línea base comparable.');
    const rows = [
      ['Tareas técnicas terminadas', compared ? '100%' : 'No seleccionada', '100%', 'No mide utilidad'],
      ['Aceptación sin corrección', compared ? '8/10 · 80%' : 'No seleccionada', `${now.accepted}/${now.count} · ${now.acceptance}%`, compared ? `${now.acceptance - baseStats.acceptance} puntos porcentuales` : 'No se puede afirmar mejora'],
      ['Mediana de espera revisada', compared ? '32 min' : 'No seleccionada', `${now.minutes} min`, compared ? `+${now.minutes - baseStats.minutes} min` : 'Sin referencia comparable']
    ];
    output('impact', `<div class="lab-stat-grid">${stat('100%', 'ejecución técnica')}${stat(`${now.acceptance}%`, 'calidad aceptada')}${stat(`${now.minutes} min`, 'espera del cliente')}</div>${table(['Medida', 'Línea base', 'Con el flujo', 'Lectura'], rows)}${log(logs)}${config.reason.trim() ? `<p class="small"><strong>Reflexión opcional (no evaluada):</strong> ${esc(config.reason.trim())}</p>` : ''}`);
    const fixes = [];
    if (config.metric === 'completed') fixes.push('elige una medida de calidad o del resultado para el cliente');
    if (config.unit !== 'requests') fixes.push('cuenta solicitudes únicas');
    if (!compared) fixes.push('compara con una línea base equivalente');
    if (config.decision === 'scale') fixes.push('el deterioro requiere ajustar o pausar antes de escalar');
    if (!evidenceCorrect) fixes.push('selecciona el dato que demuestra el deterioro observado, distinguiéndolo de la ejecución y del volumen');
    const summary = passed ? 'Se separa ejecución de utilidad: aceptación 80%→40% y espera 32→48 min, sin contar duplicados; se decide ajustar o pausar' : fixes.join('; ');
    feedback('impact', passed, passed ? `Práctica superada. ${summary}. Descubrir un deterioro y actuar también demuestra criterio.` : `Aún no: ${summary}.`);
    if (persist) record('AC-N3-03', config, { source: 'dataset_ficticio_local_v1', baseline: baseStats, current: now, duplicateRows: 2, logs, countsByRequest: config.unit === 'requests' }, passed, summary);
  }

  const formConfigs = [
    ['schedule-form', 'AC-N3-01', runSchedule], ['retry-form', 'AC-N3-02', runRetry], ['impact-form', 'AC-N3-03', runImpact]
  ];
  formConfigs.forEach(([formId, id, run]) => {
    const form = $(formId);
    form.addEventListener('submit', (event) => { event.preventDefault(); run(Object.fromEntries(new FormData(form))); });
    form.addEventListener('reset', () => { AG.toast('Controles restablecidos. Tus prácticas ganadas se conservan.'); });
    const previous = AG.get().labs?.[id]?.latest;
    if (previous) {
      for (const [key, value] of Object.entries(previous.configuration || {})) { const input = form.elements.namedItem(key); if (input) input.value = value; }
      run(Object.fromEntries(new FormData(form)), false); document.querySelector(`[data-export="${id}"]`).hidden = false;
    }
  });
  $('impact-dataset').innerHTML = table(['Periodo', 'ID', 'Aceptado', 'Minutos', 'Registro'], [...baseline.map((r) => ['Base', r.id, r.accepted ? 'Sí' : 'No', r.minutes, 'Original']), ...currentRecords.map((r) => ['Con flujo', r.id, r.accepted ? 'Sí' : 'No', r.minutes, r.duplicate ? 'Duplicado' : 'Original'])]);
  document.querySelectorAll('[data-export]').forEach((button) => button.addEventListener('click', () => {
    const result = AG.get().labs?.[button.dataset.export];
    if (result) AG.download(`${button.dataset.export}-simulacion.json`, JSON.stringify(result, null, 2), 'application/json');
  }));
  refreshBadges();
  const hash = location.hash.slice(1); showTab(labels[hash] || hash || 'horario');
})();
