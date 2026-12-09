(() => {
  'use strict';
  AG.mount({ title: 'Laboratorio de fuentes', kicker: 'OBSERVA · CONTRASTA · DECIDE', description: 'Tres expedientes para entrenar el criterio que una respuesta convincente no puede sustituir.' });
  const cases = [
    {
      id: 'AC-N1-02', tab: 'La respuesta perfecta', level: 'N1 · Curioso', title: '¿La fuente dice lo que la IA afirma?',
      intro: 'Un asistente preparó el texto comercial de Taller Faro. Antes de usarlo, clasifica sus tres afirmaciones a partir de las fuentes del expediente.',
      sources: [
        { tag: 'FUENTE A · OFERTA APROBADA', title: 'Ficha de Taller Faro · v3', text: 'El taller dura 4 sesiones de 90 minutos. Incluye una revisión individual de la propuesta del participante. No incluye seguimiento después de la cuarta sesión.', meta: 'Responsable: coordinación del taller. Aprobada el 1 de diciembre de 2026. Este es el alcance vigente del caso ficticio.' },
        { tag: 'FUENTE B · PILOTO', title: 'Registro de participantes', text: '18 personas terminaron el piloto. 12 entregaron la actividad final. No se registraron ventas, ingresos ni resultados posteriores.', meta: 'Registro del piloto de noviembre de 2026. Entregar una actividad no equivale a lograr ventas. No hay otro estudio en este expediente.' },
        { tag: 'FUENTE C · BORRADOR IA', title: 'Texto listo para revisar', text: '«Incluye cuatro sesiones y revisión individual. El 95% de los alumnos duplica sus ventas. Recibirás acompañamiento durante 30 días después del taller».', meta: 'Borrador sin aprobación. Cita la ficha v3 y el registro del piloto, pero esas citas deben contrastarse afirmación por afirmación.' }
      ],
      questions: [
        { title: '1. «Incluye cuatro sesiones y revisión individual».', options: ['Comprobada con la ficha vigente.', 'Por confirmar: no aparece en ninguna fuente.', 'Incorrecta: la ficha lo contradice.'], correct: 0, good: 'La fuente A respalda exactamente las dos partes de la afirmación: cuatro sesiones y una revisión individual.', wrong: 'Vuelve a la fuente A: contiene las dos condiciones. No necesitas inferirlas desde el borrador de la IA.' },
        { title: '2. «El 95% de los alumnos duplica sus ventas».', options: ['Comprobada: el borrador cita un registro real.', 'No respaldada: retirar la cifra y pedir evidencia de ventas.', 'Incorrecta: el porcentaje verdadero es 12 de 18.'], correct: 1, good: 'El registro no mide ventas. No puedes confirmar esa promesa ni reemplazarla por 12/18: esa fracción corresponde a entregas, no a ingresos.', wrong: 'Que exista la fuente no prueba la afirmación. El registro solo cuenta asistencia y actividades; no permite calcular una tasa de ventas.' },
        { title: '3. «Acompañamiento durante 30 días después del taller».', options: ['Comprobada: aparece junto a una cita de la ficha.', 'Por confirmar: la ficha no habla de seguimiento.', 'Incorrecta: contradice el alcance y debe corregirse.'], correct: 2, good: 'La ficha excluye explícitamente el seguimiento posterior. Corrige a «Una revisión individual durante el taller», sin inventar un servicio nuevo.', wrong: 'La fuente A sí habla del seguimiento: dice que no está incluido después de la cuarta sesión. Aquí hay contradicción, no solo ausencia de datos.' }
      ],
      lesson: 'Comprobar no es contar citas. Hay que leer qué respalda cada fuente, distinguir ausencia de evidencia de contradicción y corregir antes de usar.',
      transfer: 'Elige tres afirmaciones de tu oferta. Para cada una anota fuente, versión, qué dice realmente y qué corrección corresponde. Un «no lo sé aún» bien justificado es mejor que una cifra inventada.',
      detail: 'Prueba controlada: clasificó afirmación respaldada, cifra sin evidencia y promesa contradicha por la oferta.'
    },
    {
      id: 'AC-N2-02', tab: 'Tres voces, un cliente', level: 'N2 · Con contexto', title: 'Cuenta personas, conserva sus eventos.',
      intro: 'El resumen de un asistente habla de cuatro oportunidades nuevas. Las fuentes contienen cuatro eventos, pero no necesariamente cuatro personas. Construye el seguimiento correcto sin fusionar homónimos.',
      sources: [
        { tag: 'EVENTO A · CORREO', title: 'Alex Rivera · L-041', text: '6 dic, 10:00. «Quiero conocer el plan de diseño». Contacto confirmado: alex.r@faro.example. No tiene propuesta enviada.', meta: 'Identificador CRM L-041. El correo fue confirmado en el formulario del caso ficticio. “example” se usa aquí como dominio de ejemplo.' },
        { tag: 'EVENTO B · MENSAJE', title: 'Alex Rivera · L-041', text: '7 dic, 12:10. «Soy quien escribió ayer; ya reservé para el martes». Registro vinculado mediante el mismo ID de cliente confirmado.', meta: 'Mismo identificador CRM L-041. La coincidencia está respaldada por una vinculación confirmada; no depende solo del nombre.' },
        { tag: 'EVENTO C · AGENDA', title: 'Cita de Alex · L-041', text: '8 dic, 11:00. Cita confirmada, pendiente de realizarse. Estado: reunión reservada. Requiere preparar dos preguntas sobre su proyecto.', meta: 'La reserva usa L-041. La cita actualiza el estado de esa oportunidad; no crea un cliente diferente.' },
        { tag: 'EVENTO D · FORMULARIO', title: 'Alex Rivera · L-087', text: '8 dic, 09:00. Pide una propuesta para un comercio distinto. Correo: alex.rivera@bosque.example. No hay coincidencia de contacto confirmada.', meta: 'Identificador CRM L-087. El mismo nombre no autoriza unir registros. En este caso debe permanecer separado de L-041.' }
      ],
      questions: [
        { title: '1. ¿Cómo organizarías el resumen?', options: ['Cuatro clientes: una oportunidad por cada evento.', 'Dos registros: A+B+C en L-041; D separado en L-087.', 'Un cliente: los cuatro se llaman Alex Rivera.'], correct: 1, good: 'A, B y C comparten un identificador confirmado. D no tiene esa evidencia: se conserva separado. Los cuatro eventos siguen disponibles como historial.', wrong: 'No cuentes eventos como personas ni uses solo el nombre para unirlas. La evidencia permite agrupar A+B+C y mantener D separado.' },
        { title: '2. ¿Qué acción prepararías para L-041?', options: ['Tres mensajes para pedirle que reserve una cita.', 'Marcar venta ganada porque ya reservó.', 'Un único seguimiento: preparar su cita y conservar las tres fuentes.'], correct: 2, good: 'El estado más reciente es cita reservada, no venta cerrada. Preparar esa cita evita duplicar recordatorios para un paso que ya completó.', wrong: 'La agenda confirma que ya reservó. No hace falta volver a pedir la reserva y todavía no existe evidencia de una venta.' },
        { title: '3. Giro: aparece otro «Alex Rivera» sin ID ni correo. ¿Qué haces?', options: ['Lo mantengo separado y pido un identificador fiable antes de unirlo.', 'Lo uno con L-041 porque fue el primer Alex.', 'Lo uno con L-087 porque fue el registro más reciente.'], correct: 0, good: 'La ambigüedad permanece visible hasta confirmar la identidad. No inventas una unión para conseguir un resumen aparentemente más limpio.', wrong: 'El orden de llegada no prueba identidad. Conserva el evento por separado y busca confirmación mínima antes de proponer una unión.' }
      ],
      lesson: 'Reunir canales no basta: distingue identidad, evento y estado. Conserva procedencia y marca las coincidencias que todavía son dudas.',
      transfer: 'Con datos anonimizados de dos canales autorizados, construye una fila por contacto: fuentes, última petición, estado, próxima acción y dudas. No envíes seguimientos como parte de esta práctica.',
      detail: 'Prueba controlada: resolvió duplicados por ID confirmado, conservó un homónimo separado y eligió un seguimiento coherente.'
    },
    {
      id: 'AC-N2-03', tab: 'Los dos precios', level: 'N2 · Con contexto', title: 'Lo más nuevo no siempre está vigente.',
      intro: 'El 8 de diciembre de 2026 debes preparar un borrador para una sesión Básica de Estudio Norte, a realizarse el 10 de diciembre. Tres documentos parecen válidos. Decide con cuál puedes trabajar.',
      sources: [
        { tag: 'FUENTE A · APROBADA', title: 'Tarifa Básica · v5', text: 'Sesión Básica de 60 minutos: $900 MXN, impuestos incluidos. Una sesión, sin entregables adicionales. Vigente del 1 al 31 de diciembre de 2026.', meta: 'Aprobada por la responsable comercial el 28 de noviembre. Producto y condiciones corresponden al pedido del 10 de diciembre.' },
        { tag: 'FUENTE B · BORRADOR', title: 'Nueva tarifa · v6', text: 'Propuesta: sesión Básica a $1,200 MXN. Fecha objetivo: 1 de enero de 2027. Estado: BORRADOR, pendiente de aprobación.', meta: 'Editada el 8 de diciembre de 2026. Una fecha reciente de edición no implica aprobación ni entrada en vigor.' },
        { tag: 'FUENTE C · OTRO ALCANCE', title: 'Tarifa Premium', text: 'Sesión Premium de 90 minutos y diagnóstico escrito: $1,400 MXN, impuestos incluidos. Vigente durante diciembre de 2026.', meta: 'Aprobada, pero corresponde a otro producto. Una fuente puede ser vigente y aun así no ser aplicable al pedido.' }
      ],
      questions: [
        { title: '1. ¿Qué precio corresponde al borrador para el 10 de diciembre?', options: ['$1,200: el archivo fue editado hoy.', '$900 MXN: Básica v5 aprobada y vigente para esa fecha.', '$1,400: es la tarifa aprobada más alta.'], correct: 1, good: 'La v5 coincide en producto, alcance, moneda y fecha de aplicación. Puedes preparar el borrador con $900 MXN, impuestos incluidos.', wrong: 'Contrasta aprobación, fecha efectiva y alcance. La v6 aún es propuesta para enero; Premium es otro producto. La v5 resuelve este pedido.' },
        { title: '2. ¿Qué conservarías en el borrador para que se pueda revisar?', options: ['Solo el número 900; todo lo demás distrae.', 'La fecha de edición del archivo más reciente.', 'Producto, alcance, moneda, impuestos, fecha aplicable y referencia a la v5.'], correct: 2, good: 'Así la persona que revisa sabe qué se ofrece y por qué corresponde ese precio. El borrador sigue siendo un borrador: nada se ha enviado.', wrong: 'El número aislado no define una oferta. Necesitas condiciones y procedencia para evitar usar un precio correcto en un producto o fecha equivocados.' },
        { title: '3. Giro: la responsable dice que la v5 fue retirada, pero no entrega una nueva tarifa aprobada. ¿Qué haces?', options: ['Bloqueo el precio definitivo y pido confirmación documentada del reemplazo.', 'Uso $1,200 porque la v6 está más cerca.', 'Uso $900 de todos modos: ya había pasado la primera prueba.'], correct: 0, good: 'La información nueva invalida la resolución anterior. Dejas el precio pendiente y solicitas la tarifa aprobada aplicable antes de prometer un importe.', wrong: 'El giro cambia la evidencia. Ya no basta la aprobación anterior y el borrador v6 no pasa a estar aprobado por descarte. Detén la promesa y resuelve el conflicto.' }
      ],
      lesson: 'Una fuente útil debe ser autorizada, vigente y aplicable. Si una nueva señal deja el conflicto abierto, detenerse también es una buena decisión.',
      transfer: 'Compara dos versiones de tu oferta y registra producto, moneda, condiciones, aprobación y fecha efectiva. Si faltan datos, deja el campo pendiente: no conviertas una suposición en una cotización.',
      detail: 'Prueba controlada: eligió tarifa aprobada aplicable y bloqueó una cotización al cambiar la evidencia.'
    }
  ];
  function indexFromHash() {
    let id = '';
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (_) { /* A malformed fragment opens the first case. */ }
    const found = cases.findIndex(c => c.id === id || c.id.replace(/^AC-/, '') === id);
    return found >= 0 ? found : 0;
  }
  let active = indexFromHash();
  const attempts = cases.map(() => 0);
  const solved = new Set(cases.map((c, i) => AG.get().stages?.[canonicalId(c.id)]?.[2] ? i : -1).filter(i => i >= 0));
  const answers = cases.map(() => []);
  const $ = (id) => document.getElementById(id);
  const esc = AG.escape;
  function canonicalId(id) {
    const suffix = id.replace(/^AC-/, '');
    const found = (AG.items || []).find(item => item.id === id || item.id === suffix);
    return found ? found.id : id;
  }
  function renderTabs() {
    $('case-tabs').innerHTML = cases.map((c, i) => `<button type="button" class="case-tab" data-case="${i}" aria-pressed="${i === active}"><span>${esc(c.level)} · EXPEDIENTE 0${i + 1}${solved.has(i) ? ' · RESUELTO' : ''}</span><strong>${esc(c.tab)}</strong></button>`).join('');
  }
  function render(focus = false) {
    const c = cases[active];
    renderTabs();
    $('case-kicker').textContent = `${c.level} · ${c.id} · Prueba controlada`;
    $('case-title').textContent = c.title;
    $('case-intro').textContent = c.intro;
    $('case-number').textContent = `0${active + 1}`;
    $('back-to-key').href = `retos.html?id=${encodeURIComponent(canonicalId(c.id))}`;
    $('sources').innerHTML = c.sources.map(s => `<article class="source-card"><span class="eyebrow">${esc(s.tag)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><details><summary>Ver procedencia y alcance</summary><p>${esc(s.meta)}</p></details></article>`).join('');
    $('questions').innerHTML = c.questions.map((q, n) => `<fieldset class="question"><legend>${esc(q.title)}</legend><div class="choices">${q.options.map((o, k) => `<label class="choice"><input type="radio" name="question-${n}" value="${k}" ${answers[active][n] === k ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div><div id="note-${n}" class="question-note" hidden></div></fieldset>`).join('');
    $('verdict').hidden = true;
    $('transfer').hidden = true;
    $('check').disabled = false;
    $('check').textContent = solved.has(active) ? 'Volver a contrastar →' : 'Contrastar mi criterio →';
    $('attempt-status').textContent = attempts[active] ? `${attempts[active]} ${attempts[active] === 1 ? 'intento' : 'intentos'} · Puedes revisar las fuentes y volver a probar.` : 'Tres decisiones. Sin cronómetro.';
    if (focus) $('case-title').focus();
  }
  $('case-tabs').addEventListener('click', e => {
    const button = e.target.closest('[data-case]');
    if (!button) return;
    active = Number(button.dataset.case);
    const nextHash = `#${cases[active].id}`;
    if (window.location.hash !== nextHash) window.location.hash = nextHash;
    render(true);
  });
  window.addEventListener('hashchange', () => {
    const next = indexFromHash();
    if (next !== active) { active = next; render(true); }
  });
  $('case-form').addEventListener('change', e => {
    if (e.target.matches('input[type="radio"]')) {
      const index = Number(e.target.name.split('-')[1]);
      answers[active][index] = Number(e.target.value);
    }
  });
  $('retry').addEventListener('click', () => {
    answers[active] = [];
    render();
    $('questions').querySelector('input').focus();
    AG.toast('Decisiones limpias. Las fuentes siguen disponibles y los logros obtenidos se conservan.');
  });
  $('case-form').addEventListener('submit', e => {
    e.preventDefault();
    const c = cases[active];
    const chosen = c.questions.map((_, i) => $('case-form').querySelector(`input[name="question-${i}"]:checked`));
    if (chosen.some(x => !x)) {
      $('verdict').hidden = false;
      $('verdict').className = 'feedback verdict error';
      $('verdict').textContent = 'Falta una decisión. Elige una opción en cada pregunta; puedes releer todas las fuentes antes de contrastar.';
      const missing = chosen.findIndex(x => !x);
      $('case-form').querySelector(`input[name="question-${missing}"]`).focus();
      return;
    }
    attempts[active] += 1;
    let score = 0;
    chosen.forEach((input, i) => {
      const q = c.questions[i];
      const good = Number(input.value) === q.correct;
      if (good) score += 1;
      const note = $(`note-${i}`);
      note.hidden = false;
      note.className = `question-note${good ? ' good' : ''}`;
      note.textContent = `${good ? '✓ Bien razonado. ' : '↻ Revisa esta decisión. '}${good ? q.good : q.wrong}`;
    });
    const passed = score === c.questions.length;
    $('verdict').hidden = false;
    $('verdict').className = `feedback verdict ${passed ? 'success' : 'error'}`;
    $('verdict').textContent = passed ? `Expediente resuelto · 3 de 3. ${c.lesson} La fase «Experimenta» queda registrada como práctica controlada; no verifica tu negocio.` : `${score} de 3 decisiones acertadas. Lee la explicación junto a cada respuesta, contrasta las fuentes y cambia las que necesites. Los reintentos no restan puntos.`;
    $('attempt-status').textContent = `${attempts[active]} ${attempts[active] === 1 ? 'intento' : 'intentos'} · ${passed ? 'Criterio aplicado en un caso ficticio.' : 'Puedes volver a intentarlo.'}`;
    if (passed) {
      if (!solved.has(active)) {
        AG.complete(canonicalId(c.id), 2, c.detail);
        solved.add(active);
      }
      $('transfer').hidden = false;
      $('transfer').textContent = `Ahora, en tu negocio: ${c.transfer}`;
      $('check').textContent = 'Volver a contrastar →';
      renderTabs();
    } else {
      $('transfer').hidden = true;
    }
    $('verdict').focus();
  });
  render();
})();
