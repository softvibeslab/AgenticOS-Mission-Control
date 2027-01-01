/** REQ-003 a REQ-018. Cada ficha cita archivos leídos; lo no decidido queda Abierto. */
function g(phase, area, task, leaves) {
  return { phase, area, task, leaves: leaves.map(([text, hours, leafArea]) => ({ task: text, hours, area: leafArea })) };
}
function ph(a, b, c, d) {
  return [
    { Fase: "F0 Descubrimiento", Contenido: a, Salida: "Hallazgos citados y preguntas abiertas." },
    { Fase: "F1 Contrato", Contenido: b, Salida: "Decisiones del PO pendientes de una versión nueva." },
    { Fase: "F2 Construcción", Contenido: c, Salida: "Cambio o prueba propuesta, sin aprobar." },
    { Fase: "F3 Verificación", Contenido: d, Salida: "Evidencia sobre datos simulados." },
  ];
}

export const specsRest = [
  {
    id: "REQ-003", slug: "entrevista-y-contexto-por-cuenta", codigo: "listo", area: "BE",
    title: "Entrevista y contexto por cuenta",
    design: "Formulario /onboarding implementado",
    designNote: "Cinco pasos en context-schema.ts. No es un agente conversacional.",
    summary: "La entrevista /onboarding guarda borrador y contexto confirmado por cuenta en member_context. No hay autosave. Confirmar exige nombre, zona horaria, proyecto, objetivo y tarea, más un aviso versionado. PUT /api/context limita 64 KiB, exige Origin y rechaza otra cuenta con 409. Inicio y Mi bóveda leen solo lo confirmado (ONBOARDING.md, context-schema.ts, context/route.ts).",
    statement: "Como miembro quiero guardar y confirmar mi entrevista para retomar mi contexto sin mezclarlo con otra cuenta.",
    role: "Miembro",
    epics: ["EP-01 Entrevista guiada", "EP-02 Contexto confirmado"],
    excluded: ["Conversación con un LLM", "Análisis de redes", "Historial completo de versiones del texto"],
    integrations: [
      { Elemento: "SQLite member_context", Tipo: "Tabla", "Cambio esperado": "Borrador y confirmado por user_id", Responsable: "DA" },
      { Elemento: "Aviso de consentimiento", Tipo: "Texto versionado", "Cambio esperado": "consent true y noticeVersion exacta", Responsable: "PM" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Guardar borrador, continuar y confirmar su propia entrevista.", "Que no puede hacer": "Confirmar sin los campos obligatorios ni autorizar el aviso." },
      { Rol: "Otra cuenta", "Que puede hacer": "Nada sobre este contexto.", "Que no puede hacer": "Escribir con un header de la cuenta anterior." },
    ],
    rules: [
      { ID: "BR-01", Regla: "Sin consent true y noticeVersion contexto-piloto-2026-12-05-v1 no se guarda.", Fuente: "App/web/src/lib/context-schema.ts:51", Ejemplo: "El aviso no autoriza redes ni asistentes externos (línea 2)." },
      { ID: "BR-02", Regla: "Confirmar exige preferredName, timezone, projectName, goal y task.", Fuente: "App/web/src/lib/context-schema.ts:5-16", Ejemplo: "El resto puede ir vacío y se muestra como sin dato." },
      { ID: "BR-03", Regla: "La zona horaria debe ser válida para es-MX.", Fuente: "App/web/src/lib/context-schema.ts:63-66", Ejemplo: "Un nombre inventado rechaza el guardado." },
      { ID: "BR-04", Regla: "El PUT exige Origin igual a BETTER_AUTH_URL y X-Context-Account igual a la sesión.", Fuente: "App/web/src/app/api/context/route.ts:19-22", Ejemplo: "Cuenta cambiada en otra pestaña responde 409." },
      { ID: "BR-05", Regla: "El cuerpo se corta a 64 KiB leyendo el stream.", Fuente: "App/web/src/app/api/context/route.ts:34-36", Ejemplo: "Supera el tope y responde 413." },
      { ID: "BR-06", Regla: "Si revision no coincide, no se pisa el contexto.", Fuente: "App/web/src/lib/context-store.ts:37", Ejemplo: "ContextConflictError termina en 409." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Aislamiento", "Requisito medible": "PK user_id con FK y ON DELETE CASCADE (context-store.ts:5-6)." },
      { ID: "NFR-02", Atributo: "Tamaño", "Requisito medible": "Tope de lectura 65536 bytes (context/route.ts:34)." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "ONBOARDING.md dice que atrás del navegador no garantiza conservar cambios sin guardar.", Mitigacion: "Mantener el aviso de salida y no prometer autosave.", Responsable: "FE" },
      { Tipo: "Dependencia", Descripcion: "El aviso integral sigue como borrador pendiente de revisión, según ONBOARDING.md.", Mitigacion: "No marcar legalReviewed mientras siga en false.", Responsable: "PM" },
    ],
    ac: [
      { id: "AC-01", tipo: "Negativo", text: "Dado un PUT sin consent true o con otro noticeVersion, cuando parseContextInput corre (context-schema.ts:51), entonces rechaza el guardado." },
      { id: "AC-02", tipo: "Negativo", text: "Dado action confirm sin projectName, goal o task, cuando corre context-schema.ts:61, entonces responde el campo faltante." },
      { id: "AC-03", tipo: "Borde", text: "Dado timezone que Intl no acepta, cuando corre context-schema.ts:63-66, entonces pide una zona válida." },
      { id: "AC-04", tipo: "Negativo", text: "Dado un cuerpo mayor a 64 KiB, cuando el stream pasa de 65536 (context/route.ts:34), entonces responde 413." },
      { id: "AC-05", tipo: "Negativo", text: "Dado revision distinta a la guardada, cuando context-store.ts:37 compara, entonces lanza conflicto y no escribe." },
      { id: "AC-06", tipo: "Funcional", text: "Dado un borrador guardado, cuando Inicio lee el estado, entonces no trata el borrador como contexto confirmado (inicio/page.tsx:14-16)." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Sin aviso", result: "Error de autorización del guardado.", ds: "DS-01", nivel: "Unitaria", test: "tests/context.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Confirmación incompleta", result: "422 con el campo obligatorio.", ds: "DS-01", nivel: "API", test: "tests/context-http.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Zona inválida", result: "Mensaje de zona horaria.", ds: "DS-02", nivel: "Unitaria", test: "tests/context.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Payload grande", result: "413.", ds: "DS-02", nivel: "API", test: "tests/context-http.test.mts" },
      { id: "ESC-05", ac: "AC-05", tipo: "Conflicto", result: "409 y el registro anterior intacto.", ds: "DS-03", nivel: "API", test: "tests/context-http.test.mts" },
      { id: "ESC-06", ac: "AC-06", tipo: "Borrador", result: "Inicio ofrece continuar y no publica el borrador como confirmado.", ds: "DS-03", nivel: "UI", test: "tests/context-browser.mjs" },
    ],
    ds: [
      { id: "DS-01", text: "Respuestas simuladas de persona.ensayo@example.test con proyecto Taller simulado y campos obligatorios vacíos o completos.", n: 2 },
      { id: "DS-02", text: "Zona horaria falsa y cuerpo simulado de más de 64 KiB.", n: 2 },
      { id: "DS-03", text: "Dos revisiones simuladas de la misma cuenta y un borrador sin confirmar.", n: 2 },
    ],
    questions: [
      { id: "Q-01", cat: "Aviso", area: "PM", bloquea: "Sí", who: "PO", why: "ONBOARDING.md deja el aviso integral pendiente de revisión.", q: "¿El texto contexto-piloto-2026-12-05-v1 puede seguir usándose mientras el aviso legal siga en borrador?", rec: "Sí para el piloto, sin ampliar el consentimiento a redes ni a Muse.", impacto: "Cambiar el texto obliga a pedir de nuevo el aviso; ampliarlo contradice context-schema.ts:2." },
      { id: "Q-02", cat: "Producto", area: "PM", bloquea: "No", who: "PO", why: "SPEC-06 en App/spec.md describe un agente y el código es un formulario.", q: "¿La entrevista sigue como formulario de cinco pasos o se reemplaza por un agente?", rec: "Mantener el formulario hasta que exista un diseño del agente. El código actual no llama a un LLM.", impacto: "Prometer el agente hoy contradice ONBOARDING.md y context-schema.ts." },
    ],
    groups: [
      g("F0", "BE", "Leer el contrato de contexto", [["Contrastar ONBOARDING.md con context-schema.ts", 2], ["Revisar códigos 401, 403, 409, 413 y 422", 2, "QA"]]),
      g("F1", "PM", "Resolver el alcance del aviso", [["Registrar la respuesta de Q-01 sin ampliar el texto", 2]]),
      g("F2", "QA", "Sostener las pruebas ya escritas", [["Correr tests/context.test.mts y context-http.test.mts", 3]]),
      g("F3", "QA", "Verificar borrador contra confirmado", [["Recorrer guardar, salir y retomar con usuario simulado", 3, "FE"]]),
    ],
    phases: ph("Contrato de entrevista ya implementado.", "Aviso y diferencia con el agente de App/spec.md.", "Regresión de las suites de contexto.", "Recorrido de borrador y confirmación."),
    tdd: [
      { ac: "AC-01", test: "Conservar el caso de consentimiento en tests/context.test.mts.", impl: "No guardar si noticeVersion cambia sin decisión." },
      { ac: "AC-05", test: "Conservar el caso de revisión en tests/context-http.test.mts.", impl: "Mantener ContextConflictError." },
      { ac: "AC-06", test: "Cubrir en navegador que el borrador no aparece como confirmado.", impl: "Seguir la comparación de inicio/page.tsx:14." },
    ],
    flow: { main: ["El miembro abre /onboarding.", "Completa un paso.", "Autoriza el aviso.", "Guarda borrador o confirma.", "Inicio y Mi bóveda leen solo lo confirmado."], alt: ["Sin aviso, no hay escritura.", "Falta un obligatorio al confirmar.", "Otra pestaña gana la revisión y hay 409.", "Cerrar sin guardar no promete conservar el texto."] },
    screens: [
      { "Pantalla / componente": "/onboarding", "Existe en el diseno": "Sí, en código", Observaciones: "Cinco pasos listados en context-schema.ts:3." },
      { "Pantalla / componente": "Resumen de pilares", "Existe en el diseno": "Sí, en código", Observaciones: "ContextSummary.tsx pinta las respuestas, no un grafo." },
    ],
    layers: ["El propietario sale de la sesión.", "Borrador y confirmado viven en columnas distintas (context-store.ts:6-7).", "No se llama a un modelo en este flujo."],
    fields: [
      { field: "preferredName", type: "texto", required: "Sí para confirmar", description: "Cómo quiere que le llamen, máximo 80", rule: "BR-02" },
      { field: "timezone", type: "zona IANA", required: "Sí para confirmar", description: "Zona validada con Intl", rule: "BR-03" },
      { field: "projectName", type: "texto", required: "Sí para confirmar", description: "Nombre del proyecto, máximo 160", rule: "BR-02" },
      { field: "goal", type: "texto", required: "Sí para confirmar", description: "Objetivo, máximo 1500", rule: "BR-02" },
      { field: "task", type: "texto", required: "Sí para confirmar", description: "Tarea concreta, máximo 1500", rule: "BR-02" },
      { field: "revision", type: "entero", required: "Sí", description: "Control optimista", rule: "BR-06" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Backend", role: "R" }],
    todo: [
      { strong: "Aviso:", text: "confirmar si la versión de consentimiento del piloto sigue vigente." },
      { strong: "Agente:", text: "no sustituir el formulario hasta una decisión explícita." },
    ],
    sources: ["App/web/ONBOARDING.md | completa", "App/web/src/lib/context-schema.ts | completa", "App/web/src/lib/context-store.ts | completa", "App/web/src/app/api/context/route.ts | completa", "App/web/src/app/(app)/inicio/page.tsx | completa", "App/spec.md | parcial"],
    motivo: "Inventario de la entrevista que ya persiste por cuenta.",
  },
];
