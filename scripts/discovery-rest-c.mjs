function g(phase, area, task, leaves) {
  return { phase, area, task, leaves: leaves.map(([text, hours, leafArea]) => ({ task: text, hours, area: leafArea })) };
}
function ph(a, b, c, d) {
  return [
    { Fase: "F0 Descubrimiento", Contenido: a, Salida: "Hallazgos citados." },
    { Fase: "F1 Contrato", Contenido: b, Salida: "Preguntas listas para el PO." },
    { Fase: "F2 Construcción", Contenido: c, Salida: "Cambio propuesto sin aprobar." },
    { Fase: "F3 Verificación", Contenido: d, Salida: "Verificación con datos simulados." },
  ];
}
const screen = (name, state, note) => ({ "Pantalla / componente": name, "Existe en el diseno": state, Observaciones: note });

export const specsRestC = [
  {
    id: "REQ-007", slug: "playground-de-borradores", codigo: "listo", area: "FE",
    title: "Playground de borradores",
    design: "Editor React Flow implementado",
    designNote: "Guardar no ejecuta. Ejecutar permanece deshabilitado según PLAYGROUND.md.",
    summary: "El miembro crea y retoma borradores privados, parte de plantillas del catálogo y los edita con disparador, diez tipos de paso y conexiones. SQLite guarda por cuenta, con versión optimista, tope de 80 pasos y 160 conexiones, y cuerpo de 256 KB. El JSON exportado no es un contrato de ejecución. Copiloto, Hermes, Composio y Skills siguen pendientes (PLAYGROUND.md, workflow-schema.ts, workflows/route.ts).",
    statement: "Como miembro quiero dibujar y guardar flujos de mi cuenta para preparar automatizaciones sin ejecutarlas todavía.",
    role: "Miembro",
    epics: ["EP-01 Borradores privados", "EP-02 Catálogo de plantillas"],
    excluded: ["Ejecutar un flujo", "Horarios activos", "Conexiones Composio por usuario"],
    integrations: [
      { Elemento: "SQLite member_workflows", Tipo: "Tabla", "Cambio esperado": "Borrador JSON por user_id", Responsable: "BE" },
      { Elemento: "Catálogo wf/ec", Tipo: "Artefacto", "Cambio esperado": "Plantillas de solo partida", Responsable: "FE" },
      { Elemento: "React Flow", Tipo: "UI", "Cambio esperado": "Edición, deshacer y conexiones", Responsable: "FE" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Crear, editar, exportar y reabrir sus borradores.", "Que no puede hacer": "Activar un flujo o leer el de otra cuenta." },
    ],
    rules: [
      { ID: "BR-01", Regla: "Guardar un borrador nunca programa ni ejecuta.", Fuente: "App/web/src/lib/workflow-schema.ts:1", Ejemplo: "estado queda en borrador." },
      { ID: "BR-02", Regla: "Hay como máximo 80 pasos y 160 conexiones.", Fuente: "App/web/src/lib/workflow-schema.ts:85-86", Ejemplo: "Pasar el tope rechaza el JSON." },
      { ID: "BR-03", Regla: "Los identificadores de paso son únicos y __trigger__ está reservado.", Fuente: "App/web/src/lib/workflow-schema.ts:91", Ejemplo: "Un id repetido no se guarda." },
      { ID: "BR-04", Regla: "El propietario sale de la sesión; otra cuenta recibe 404.", Fuente: "App/web/PLAYGROUND.md", Ejemplo: "El cliente no fija el dueño." },
      { ID: "BR-05", Regla: "La escritura exige Origin y X-Workflow-Account igual a la sesión.", Fuente: "App/web/src/app/api/workflows/route.ts:19", Ejemplo: "El header no autoriza por sí solo." },
      { ID: "BR-06", Regla: "El catálogo generado no se edita a mano; la fuente es catalogo/catalogo.json cuando existe.", Fuente: "App/web/PLAYGROUND.md", Ejemplo: "sync-workflow-catalog.mjs corre antes de dev y build." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Tamaño", "Requisito medible": "Cuerpo acotado a 256 KB según PLAYGROUND.md." },
      { ID: "NFR-02", Atributo: "Aislamiento", "Requisito medible": "Las consultas filtran por usuario e id y responden 404 si el flujo es de otra cuenta." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "Un borrador con nodos de aprobación puede leerse como un permiso ya concedido.", Mitigacion: "PLAYGROUND.md pide no presentarlos como barrera de ejecución.", Responsable: "UX" },
      { Tipo: "Dependencia", Descripcion: "La ejecución real está en REQ-016 y hoy el botón sigue deshabilitado.", Mitigacion: "No habilitar Ejecutar en este requerimiento.", Responsable: "BE" },
    ],
    ac: [
      { id: "AC-01", tipo: "Funcional", text: "Dado un borrador válido de la sesión, cuando POST /api/workflows guarda, entonces responde 201 y el estado es borrador (workflow-schema.ts:20)." },
      { id: "AC-02", tipo: "Negativo", text: "Dado un grafo con más de 80 pasos, cuando parseWorkflowDraft corre (workflow-schema.ts:85), entonces lo rechaza." },
      { id: "AC-03", tipo: "Negativo", text: "Dado el id de otra cuenta, cuando se pide GET /api/workflows/[id], entonces la respuesta es 404 según PLAYGROUND.md." },
      { id: "AC-04", tipo: "Borde", text: "Dado un conflicto de versión o un fallo de red, cuando el editor guarda, entonces conserva los cambios en pantalla (PLAYGROUND.md)." },
      { id: "AC-05", tipo: "Negativo", text: "Dado el botón Ejecutar, cuando se abre un borrador, entonces permanece deshabilitado (PLAYGROUND.md)." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Alta", result: "201 y estado borrador.", ds: "DS-01", nivel: "API", test: "tests/workflows-http.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Tope", result: "Error de validación.", ds: "DS-02", nivel: "Unitaria", test: "tests/workflows.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Aislamiento", result: "404 cruzado.", ds: "DS-03", nivel: "API", test: "tests/workflows-http.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Conflicto", result: "La pantalla no pierde el grafo local.", ds: "DS-01", nivel: "UI", test: "tests/workflows-browser.mjs" },
      { id: "ESC-05", ac: "AC-05", tipo: "Ejecución", result: "Control deshabilitado.", ds: "DS-01", nivel: "UI", test: "tests/workflows-browser.mjs" },
    ],
    ds: [
      { id: "DS-01", text: "Borrador simulado de dos pasos con disparador manual, sin URLs reales.", n: 1 },
      { id: "DS-02", text: "Grafo simulado de 81 pasos.", n: 1 },
      { id: "DS-03", text: "Dos cuentas simuladas dueno.a@example.test y dueno.b@example.test.", n: 2 },
    ],
    questions: [
      { id: "Q-01", cat: "Ejecución", area: "BE", bloquea: "Sí", who: "PO", why: "El editor ya guarda, pero Ejecutar está apagado a propósito.", q: "¿Este corte sigue prohibiendo cualquier ejecución, incluida una simulación local?", rec: "Sí. La ejecución se diseña en REQ-016, con aislamiento.", impacto: "Encender Ejecutar ahora dispararía acciones que el validador no interpreta." },
      { id: "Q-02", cat: "Catálogo", area: "PM", bloquea: "No", who: "PO", why: "PLAYGROUND.md fija 25 plantillas publicadas.", q: "¿Las 25 plantillas siguen siendo solo punto de partida, sin convertirse solas en acciones de apps?", rec: "Sí, como dice PLAYGROUND.md: no convierten una receta completa en acciones.", impacto: "Convertirlas solas prometería accesos que el miembro no dio." },
    ],
    groups: [
      g("F0", "FE", "Leer el alcance publicado", [["Contrastar PLAYGROUND.md con workflow-schema.ts", 2], ["Listar lo que el botón Ejecutar no hace", 1, "BE"]]),
      g("F1", "BE", "Mantener el contrato de no ejecución", [["Dejar escrito el rechazo de Q-01 en el expediente", 1, "PM"]]),
      g("F2", "QA", "Sostener las suites actuales", [["Correr tests/workflows.test.mts y workflows-http.test.mts", 3]]),
      g("F3", "QA", "Smoke de aislamiento y botón", [["Revisar 404 cruzado y Ejecutar deshabilitado", 3, "QA"]]),
    ],
    phases: ph("Contrato del borrador.", "Frontera con la ejecución.", "Regresión de suites.", "Smoke de dos cuentas."),
    tdd: [
      { ac: "AC-02", test: "Conservar el tope de 80 en tests/workflows.test.mts.", impl: "No subir el tope sin decisión." },
      { ac: "AC-03", test: "Conservar el 404 cruzado en tests/workflows-http.test.mts.", impl: "Seguir filtrando por sesión." },
      { ac: "AC-05", test: "Assert de Ejecutar deshabilitado en el smoke de navegador.", impl: "No enlazar el botón a un runner." },
    ],
    flow: { main: ["El miembro abre /playground.", "Elige una plantilla o un borrador vacío.", "Edita pasos y conexiones.", "Guarda con su versión.", "Puede exportar el JSON."], alt: ["Grafo inválido no se guarda.", "Versión vieja conserva la pantalla.", "Otra cuenta no lee el flujo.", "Ejecutar no corre."] },
    screens: [screen("/playground", "Sí, en código", "Lista y plantillas."), screen("/playground/[id]", "Sí, en código", "Editor. Ejecutar deshabilitado.")],
    layers: ["El cliente no elige propietario.", "No se evalúan código, URLs ni condiciones al guardar (PLAYGROUND.md).", "La exportación es un borrador, no un contrato de Hermes."],
    fields: [
      { field: "nombre", type: "texto", required: "Sí", description: "Hasta 160 caracteres", rule: "BR-02" },
      { field: "nodes", type: "lista", required: "No", description: "Máximo 80 pasos", rule: "BR-02" },
      { field: "version", type: "entero", required: "Sí al actualizar", description: "Control optimista", rule: "BR-05" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Frontend", role: "R" }, { who: "Backend", role: "C" }],
    todo: [
      { strong: "Ejecución:", text: "mantener Ejecutar apagado hasta REQ-016." },
      { strong: "Plantillas:", text: "no convertirlas solas en acciones de apps." },
    ],
    sources: ["App/web/PLAYGROUND.md | completa", "App/web/src/lib/workflow-schema.ts | completa", "App/web/src/app/api/workflows/route.ts | completa", "App/web/README.md | parcial"],
    motivo: "Describir el playground que ya guarda y lo que todavía no corre.",
  },
  {
    id: "REQ-008", slug: "marketplace-de-demostracion", codigo: "demo", area: "FE",
    title: "Marketplace de demostración",
    design: "Pantalla /marketplace con fixture",
    designNote: "Cuatro fichas fijas. Premium no cobra. Usar template no abre un flujo.",
    summary: "Marketplace filtra y busca cuatro fichas de sample-data.ts: dos templates de comunidad y dos integraciones Premium. Explorar Premium solo muestra que no hay cobro ni planes en el piloto. Usar template no crea un borrador. La página es cliente y no marca Datos de ejemplo, aunque el fixture lo pide (marketplace/page.tsx, sample-data.ts).",
    statement: "Como miembro quiero entender qué hay en el marketplace sin que una ficha de ejemplo cobre o instale una integración.",
    role: "Miembro",
    epics: ["EP-01 Catálogo demostrado", "EP-02 Monetización futura"],
    excluded: ["Cobro", "Instalación de integraciones", "Recomendación de cuatro casos según el contexto"],
    integrations: [
      { Elemento: "sample-data.marketplace", Tipo: "Fixture", "Cambio esperado": "Ninguno en este corte", Responsable: "FE" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Buscar y filtrar las fichas de ejemplo.", "Que no puede hacer": "Comprar Premium ni instalar un conector." },
    ],
    rules: [
      { ID: "BR-01", Regla: "El catálogo visible es el arreglo marketplace de cuatro elementos.", Fuente: "App/web/src/lib/sample-data.ts:67-72", Ejemplo: "No hay alta ni baja desde la UI." },
      { ID: "BR-02", Regla: "Premium no abre un plan: el texto dice que no hay cobro ni planes activos.", Fuente: "App/web/src/app/(app)/marketplace/page.tsx:89", Ejemplo: "Explorar muestra ese aviso." },
      { ID: "BR-03", Regla: "Usar template no tiene manejador de navegación ni de alta.", Fuente: "App/web/src/app/(app)/marketplace/page.tsx:94", Ejemplo: "El botón no crea un workflow." },
      { ID: "BR-04", Regla: "La búsqueda es local sobre título y descripción.", Fuente: "App/web/src/app/(app)/marketplace/page.tsx:15-23", Ejemplo: "Sin coincidencias hay estado vacío." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Honestidad", "Requisito medible": "El aviso de Premium niega cobro en el piloto (marketplace/page.tsx:89)." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "La página no muestra SampleBadge aunque usa sample-data.ts.", Mitigacion: "Agregar la insignia si el PO confirma Q-01.", Responsable: "UX" },
      { Tipo: "Dependencia", Descripcion: "App/spec.md habla de cuatro casos elegidos por el grafo; esta pantalla no los calcula.", Mitigacion: "No presentar estas fichas como la cereza personal.", Responsable: "PM" },
    ],
    ac: [
      { id: "AC-01", tipo: "Funcional", text: "Dado el filtro Premium, cuando se aplica en marketplace/page.tsx:20, entonces solo quedan fichas con plan Premium." },
      { id: "AC-02", tipo: "Negativo", text: "Dado Explorar en una ficha Premium, cuando se abre el aviso, entonces dice que no hay cobro ni planes (marketplace/page.tsx:89)." },
      { id: "AC-03", tipo: "Negativo", text: "Dado Usar template, cuando se inspecciona el botón (marketplace/page.tsx:94), entonces no crea un borrador ni llama a /api/workflows." },
      { id: "AC-04", tipo: "Borde", text: "Dado un texto que no está en las cuatro fichas, cuando se busca, entonces aparece Sin resultados (marketplace/page.tsx:59-62)." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Filtro", result: "Solo Premium.", ds: "DS-01", nivel: "UI", test: "tests/marketplace-demo.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Cobro", result: "Aviso de piloto sin planes.", ds: "DS-01", nivel: "UI", test: "tests/marketplace-demo.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Template", result: "Sin POST.", ds: "DS-02", nivel: "UI", test: "tests/marketplace-demo.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Vacío", result: "Estado sin resultados.", ds: "DS-02", nivel: "UI", test: "tests/marketplace-demo.test.mts" },
    ],
    ds: [
      { id: "DS-01", text: "Las cuatro fichas fijas del fixture, tratadas como demostración.", n: 4 },
      { id: "DS-02", text: "Búsqueda simulada zzz-sin-ficha y clic en Usar template.", n: 2 },
    ],
    questions: [
      { id: "Q-01", cat: "Honestidad", area: "UX", bloquea: "Sí", who: "PO", why: "El fixture pide insignia y esta página no la pone.", q: "¿Marketplace muestra Datos de ejemplo hasta que el catálogo deje de ser fijo?", rec: "Sí.", impacto: "Sin insignia parece una tienda operable." },
      { id: "Q-02", cat: "Monetización", area: "PM", bloquea: "Sí", who: "PO", why: "SPEC-12 en App/spec.md deja el precio fuera del piloto.", q: "¿Premium sigue sin cobro hasta una decisión de suscripción?", rec: "Sí. No agregar pasarela en este corte.", impacto: "Cobrar ahora no tiene plan, precio ni proveedor en el código." },
    ],
    groups: [
      g("F0", "FE", "Describir el fixture", [["Citar las cuatro fichas y los botones sin efecto", 2]]),
      g("F1", "PM", "Separar tienda de recomendación personal", [["Registrar que no son los cuatro casos del grafo", 2]]),
      g("F2", "FE", "Marcar la demostración si se aprueba", [["Agregar SampleBadge", 2, "UX"]]),
      g("F3", "QA", "Probar filtros y ausencia de cobro", [["Recorrer Premium, vacío y Usar template", 3]]),
    ],
    phases: ph("Catálogo fijo.", "Frontera con cobro y con la cereza.", "Insignia propuesta.", "Recorrido de filtros."),
    tdd: [
      { ac: "AC-02", test: "Assert del texto sin cobro.", impl: "No agregar un checkout." },
      { ac: "AC-03", test: "Assert de que Usar template no llama a la API.", impl: "Dejar el botón sin alta hasta un diseño." },
    ],
    flow: { main: ["El miembro abre /marketplace.", "Filtra o busca.", "Ve las fichas del fixture."], alt: ["Premium explica que no hay cobro.", "Usar template no crea nada.", "Sin coincidencias hay vacío."] },
    screens: [screen("/marketplace", "Sí, como demostración", "Sin SampleBadge."), screen("Aviso Premium", "Sí, en código", "Niega cobro y planes.")],
    layers: ["No hay API de catálogo.", "No hay precio en el código de la página.", "No hay enlace con el playground."],
    fields: [
      { field: "plan", type: "texto", required: "Sí en el fixture", description: "Gratis · Comunidad o Premium", rule: "BR-02" },
      { field: "kind", type: "texto", required: "Sí en el fixture", description: "Template o Integración", rule: "BR-01" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Frontend", role: "R" }],
    todo: [
      { strong: "Insignia:", text: "marcar la pantalla como ejemplo." },
      { strong: "Cobro:", text: "no abrir pasarela sin una decisión de suscripción." },
    ],
    sources: ["App/web/src/app/(app)/marketplace/page.tsx | completa", "App/web/src/lib/sample-data.ts | completa", "App/spec.md | parcial"],
    motivo: "Dejar claro que el marketplace visible es una demostración.",
  },
  {
    id: "REQ-009", slug: "perfil-y-cierre-de-sesion", codigo: "listo", area: "FE",
    title: "Perfil, privacidad y cierre de sesión",
    design: "Pantalla /perfil implementada",
    designNote: "Notificaciones e idioma apuntan a #. El borrado de cuenta es por correo, no por botón.",
    summary: "Perfil muestra nombre, correo, verificación, proyecto y objetivo confirmados, y el chip Nivel: sin diagnóstico. Enlaza a Conecta tu Muse con el texto fijo Desconectado, a legales y a eliminar datos. Preferencias de notificaciones e idioma no tienen destino. El cierre de sesión existe en SignOutButton. No hay botón que borre la cuenta (perfil/page.tsx, eliminar-datos/page.tsx).",
    statement: "Como miembro quiero ver mi cuenta y salir de ella para controlar el acceso a mi contexto.",
    role: "Miembro",
    epics: ["EP-01 Cuenta visible", "EP-02 Salida y derechos"],
    excluded: ["Preferencias de notificación operativas", "Cambio de idioma", "Borrado automático con un botón"],
    integrations: [
      { Elemento: "Better Auth", Tipo: "Sesión", "Cambio esperado": "Cierre de sesión", Responsable: "SE" },
      { Elemento: "Páginas legales", Tipo: "Enlace", "Cambio esperado": "ARCO y eliminación por correo", Responsable: "PM" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Ver su perfil, abrir legales y cerrar sesión.", "Que no puede hacer": "Borrar la cuenta desde un botón que la página todavía no tiene." },
    ],
    rules: [
      { ID: "BR-01", Regla: "El proyecto y el objetivo salen del contexto confirmado, o se dice que no hay.", Fuente: "App/web/src/app/(app)/perfil/page.tsx:53-62", Ejemplo: "Sin contexto: Sin proyecto confirmado." },
      { ID: "BR-02", Regla: "El nivel se muestra como sin diagnóstico.", Fuente: "App/web/src/app/(app)/perfil/page.tsx:54", Ejemplo: "No lee sample-data.member.level." },
      { ID: "BR-03", Regla: "Notificaciones e idioma apuntan a #.", Fuente: "App/web/src/app/(app)/perfil/page.tsx:20-21", Ejemplo: "No hay pantalla detrás." },
      { ID: "BR-04", Regla: "Eliminar mi cuenta enlaza a /eliminar-datos, que pide un correo y avisa que el botón está en preparación.", Fuente: "App/web/src/app/eliminar-datos/page.tsx:27-37", Ejemplo: "No hay API de borrado inmediato en el perfil." },
      { ID: "BR-05", Regla: "El renglón de MCP dice Desconectado de forma fija.", Fuente: "App/web/src/app/(app)/perfil/page.tsx:19", Ejemplo: "No lee museLinks.status." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Veracidad", "Requisito medible": "No se muestra un nivel numérico (perfil/page.tsx:54)." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "El chip Desconectado puede ser falso si ya hay token.", Mitigacion: "Misma decisión que Inicio: leer el estado real.", Responsable: "FE" },
      { Tipo: "Dependencia", Descripcion: "El borrado depende del correo de privacidad definido en legal.ts y de un proceso humano.", Mitigacion: "No prometer borrado instantáneo.", Responsable: "PM" },
    ],
    ac: [
      { id: "AC-01", tipo: "Funcional", text: "Dado un contexto confirmado, cuando se abre /perfil, entonces el proyecto es context.projectName (perfil/page.tsx:53)." },
      { id: "AC-02", tipo: "Negativo", text: "Dado cualquier cuenta, cuando se lee el chip de nivel, entonces dice sin diagnóstico (perfil/page.tsx:54)." },
      { id: "AC-03", tipo: "Borde", text: "Dado el enlace Eliminar mi cuenta, cuando se sigue, entonces llega a /eliminar-datos y el texto dice que el botón aún se prepara (eliminar-datos/page.tsx:36)." },
      { id: "AC-04", tipo: "Negativo", text: "Dado Preferencias de notificaciones, cuando se inspecciona el href, entonces es # (perfil/page.tsx:20)." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Proyecto", result: "Nombre confirmado o el vacío declarado.", ds: "DS-01", nivel: "UI", test: "tests/perfil-cuenta.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Nivel", result: "Chip sin diagnóstico.", ds: "DS-01", nivel: "UI", test: "tests/perfil-cuenta.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Borrado", result: "La vía oficial descrita es el correo, no un botón de perfil.", ds: "DS-02", nivel: "UI", test: "tests/perfil-cuenta.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Preferencias", result: "href #.", ds: "DS-02", nivel: "UI", test: "tests/perfil-cuenta.test.mts" },
    ],
    ds: [
      { id: "DS-01", text: "Cuenta simulada con y sin proyecto confirmado. Correo persona.ensayo@example.test.", n: 2 },
      { id: "DS-02", text: "Recorrido simulado de enlaces de perfil hacia # y hacia /eliminar-datos.", n: 2 },
    ],
    questions: [
      { id: "Q-01", cat: "Estado", area: "FE", bloquea: "Sí", who: "PO", why: "El chip no consulta muse_link.", q: "¿Perfil deja de decir Desconectado fijo y usa el mismo estado que /conecta-muse?", rec: "Sí, junto con la decisión de Inicio.", impacto: "El texto fijo contradice un token vigente." },
      { id: "Q-02", cat: "Borrado", area: "PM", bloquea: "Sí", who: "PO", why: "eliminar-datos/page.tsx anuncia un botón que no existe.", q: "¿El borrado del piloto sigue siendo solo por correo?", rec: "Sí, hasta definir plazos y qué copias alcanza.", impacto: "Un botón sin proceso puede prometer un borrado que la base y los respaldos no cumplen." },
    ],
    groups: [
      g("F0", "FE", "Inventariar enlaces vivos y muertos", [["Separar href reales de los href #", 2]]),
      g("F1", "PM", "Cerrar estado MCP y vía de borrado", [["Alinear Q-01 con REQ-004 y Q-02 con legales", 2]]),
      g("F2", "FE", "Leer el estado del vínculo si se aprueba", [["Sustituir el chip fijo", 3]]),
      g("F3", "QA", "Probar perfil y el texto de eliminación", [["Recorrer con y sin contexto, y abrir /eliminar-datos", 3]]),
    ],
    phases: ph("Mapa del perfil.", "Decisiones de estado y borrado.", "Chip de conexión.", "Recorrido de cuenta."),
    tdd: [
      { ac: "AC-02", test: "Assert del chip sin diagnóstico.", impl: "No leer el nivel de sample-data.ts." },
      { ac: "AC-04", test: "Assert de href # en notificaciones e idioma.", impl: "No inventar pantallas hasta que existan." },
    ],
    flow: { main: ["El miembro abre /perfil.", "Ve identidad y proyecto confirmado.", "Puede ir a legales o a Muse.", "Puede cerrar sesión."], alt: ["Sin proyecto, el vacío se declara.", "Notificaciones no llevan a una pantalla.", "Borrar cuenta pide correo, no un botón."] },
    screens: [screen("/perfil", "Sí, en código", "sample={false} en el encabezado."), screen("/eliminar-datos", "Sí, en código", "Proceso por correo.")],
    layers: ["La página es de servidor.", "No diagnostica.", "SignOutButton es el cierre; no se reimplementa aquí el detalle del cliente."],
    fields: [
      { field: "user.email", type: "texto", required: "Sí", description: "Correo de la sesión, no un dato tecleado en el perfil", rule: "BR-01" },
      { field: "projectName", type: "texto", required: "No", description: "Proyecto confirmado", rule: "BR-01" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Frontend", role: "R" }],
    todo: [
      { strong: "Chip MCP:", text: "alinearlo con el estado real del vínculo." },
      { strong: "Borrado:", text: "no prometer botón hasta definir el proceso." },
    ],
    sources: ["App/web/src/app/(app)/perfil/page.tsx | completa", "App/web/src/app/eliminar-datos/page.tsx | completa", "App/web/src/app/(app)/perfil/SignOutButton.tsx | completa"],
    motivo: "Describir la cuenta que el miembro ya puede ver y lo que el perfil solo anuncia.",
  },
  {
    id: "REQ-010", slug: "vinculo-muse-y-mcp", codigo: "listo", area: "BE",
    title: "Vínculo Muse y MCP de solo lectura",
    design: "Página /conecta-muse y POST /api/mcp implementados",
    designNote: "Sigue el SampleBadge y el paso 4 de 5. DEPLOYMENT.md nombra enviar_a_hermes; el código no publica esa herramienta.",
    summary: "Con consentimiento, el miembro crea un token personal que se muestra una vez y se guarda solo como hash SHA-256. POST /api/mcp exige Bearer, rechaza lotes y ofrece mi_contexto y mis_workflows. No hay enviar_a_hermes en TOOLS. El aviso dice que el token no vincula la sesión de Muse ni permite enviar tareas a Hermes. GET /api/mcp responde 405 (api/mcp/route.ts, muse-link-store.ts, conecta-muse/page.tsx).",
    statement: "Como miembro quiero entregar a mi cliente MCP un token revocable para que lea mi contexto confirmado y mis flujos, sin darle el puente de operadores.",
    role: "Miembro",
    epics: ["EP-01 Token personal", "EP-02 MCP de lectura"],
    excluded: ["Enviar tareas a Hermes", "Vincular la sesión de Muse", "Herramientas administrativas del operador"],
    integrations: [
      { Elemento: "POST /api/mcp", Tipo: "MCP JSON-RPC", "Cambio esperado": "initialize, tools/list y tools/call", Responsable: "BE" },
      { Elemento: "muse_link", Tipo: "Tabla", "Cambio esperado": "Hash, consentimiento y revocación", Responsable: "SE" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Crear, ver el estado y revocar su token.", "Que no puede hacer": "Leer el token otra vez después de crearlo ni llamar herramientas de otro miembro." },
      { Rol: "Cliente MCP", "Que puede hacer": "Leer contexto confirmado y la lista de workflows con el Bearer vigente.", "Que no puede hacer": "Enviar tareas al gateway de operadores." },
    ],
    rules: [
      { ID: "BR-01", Regla: "Crear el token exige consent true y noticeVersion muse-link-readonly-2026-12-08-v2.", Fuente: "App/web/src/app/api/muse/link/route.ts:28-30", Ejemplo: "Sin eso responde 400." },
      { ID: "BR-02", Regla: "El token en claro se devuelve una vez; la tabla guarda SHA-256.", Fuente: "App/web/src/lib/muse-link-store.ts:56-60", Ejemplo: "Regenerar anula el anterior y limpia la última llamada." },
      { ID: "BR-03", Regla: "Sin Bearer válido la RPC responde 401.", Fuente: "App/web/src/app/api/mcp/route.ts:69-71", Ejemplo: "Un token revocado no entra." },
      { ID: "BR-04", Regla: "Las únicas herramientas publicadas son mi_contexto y mis_workflows.", Fuente: "App/web/src/app/api/mcp/route.ts:15-26", Ejemplo: "enviar_a_hermes no está en TOOLS." },
      { ID: "BR-05", Regla: "Sin contexto confirmado, mi_contexto pide completar la entrevista y no inventa pilares.", Fuente: "App/web/src/app/api/mcp/route.ts:49-51", Ejemplo: "El texto lo dice al cliente." },
      { ID: "BR-06", Regla: "GET y DELETE de /api/mcp responden 405.", Fuente: "App/web/src/app/api/mcp/route.ts:117-122", Ejemplo: "No hay stream que reanudar." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Secreto", "Requisito medible": "El hash se compara en tiempo constante y el prefijo exigido es agos_mcp_ (muse-link-store.ts:75-79)." },
      { ID: "NFR-02", Atributo: "Tamaño", "Requisito medible": "El cuerpo RPC mayor a 65536 bytes responde 413 (mcp/route.ts:76)." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "DEPLOYMENT.md todavía lista enviar_a_hermes entre las herramientas, y route.ts no.", Mitigacion: "Corregir el documento o el código solo después de Q-01. No reactivar la herramienta en silencio.", Responsable: "BE" },
      { Tipo: "Dependencia", Descripcion: "verificar el token recorre todos los hash vigentes (muse-link-store.ts:78).", Mitigacion: "Revisar ese costo antes de un cupo grande.", Responsable: "SE" },
    ],
    ac: [
      { id: "AC-01", tipo: "Negativo", text: "Dado un POST /api/muse/link sin el aviso vigente, cuando corre route.ts:30, entonces responde 400." },
      { id: "AC-02", tipo: "Funcional", text: "Dado un consentimiento válido, cuando se crea el vínculo, entonces la respuesta trae el token una vez y el estado linked (muse-link-store.ts:56-66)." },
      { id: "AC-03", tipo: "Negativo", text: "Dado un Bearer ausente o revocado, cuando POST /api/mcp corre, entonces responde 401 (mcp/route.ts:71)." },
      { id: "AC-04", tipo: "Funcional", text: "Dado tools/list con token vigente, cuando responde, entonces solo aparecen mi_contexto y mis_workflows (mcp/route.ts:15-26)." },
      { id: "AC-05", tipo: "Negativo", text: "Dado un miembro sin contexto confirmado, cuando se llama mi_contexto, entonces el texto pide la entrevista y no rellena datos (mcp/route.ts:49-51)." },
      { id: "AC-06", tipo: "Borde", text: "Dado un arreglo JSON-RPC, cuando se valida el cuerpo (mcp/route.ts:81), entonces se rechaza el lote." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Sin aviso", result: "400.", ds: "DS-01", nivel: "API", test: "tests/muse-link.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Alta", result: "Token de un solo uso y hash guardado.", ds: "DS-01", nivel: "API", test: "tests/muse-link.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Anónimo", result: "401.", ds: "DS-02", nivel: "API", test: "tests/muse-mcp.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Catálogo", result: "Dos herramientas, sin envío a Hermes.", ds: "DS-02", nivel: "API", test: "tests/muse-mcp.test.mts" },
      { id: "ESC-05", ac: "AC-05", tipo: "Sin contexto", result: "Texto de entrevista pendiente.", ds: "DS-03", nivel: "API", test: "tests/muse-mcp.test.mts" },
      { id: "ESC-06", ac: "AC-06", tipo: "Lote", result: "Solicitud no válida.", ds: "DS-03", nivel: "API", test: "tests/muse-mcp.test.mts" },
    ],
    ds: [
      { id: "DS-01", text: "Cuenta simulada miembro.mcp@example.test que autoriza el aviso v2.", n: 1 },
      { id: "DS-02", text: "Token simulado revocado y token simulado vigente, sin imprimir un secreto real.", n: 2 },
      { id: "DS-03", text: "Miembro simulado sin member_context y un cuerpo por lote.", n: 2 },
    ],
    questions: [
      { id: "Q-01", cat: "Contrato", area: "BE", bloquea: "Sí", who: "PO", why: "DEPLOYMENT.md y route.ts no listan las mismas herramientas.", q: "¿enviar_a_hermes queda fuera del MCP de miembros, como dice el código actual?", rec: "Sí. Actualizar DEPLOYMENT.md para que no lo liste. No reimplementarlo aquí.", impacto: "Reactivarla daría un camino al gateway de operadores que el código acaba de cerrar." },
      { id: "Q-02", cat: "Interfaz", area: "UX", bloquea: "No", who: "PO", why: "La página sigue con SampleBadge y el rótulo Paso 4 de 5.", q: "¿Se quita la insignia de ejemplo ahora que el token es real?", rec: "Sí, porque el flujo ya escribe muse_link. Conservar el texto de que la sesión de Muse no queda vinculada.", impacto: "Dejar la insignia hace dudar de un token que sí funciona." },
    ],
    groups: [
      g("F0", "BE", "Contrastar documento y código", [["Citar TOOLS y el párrafo de DEPLOYMENT.md", 2], ["Releer el aviso de solo lectura", 1, "SE"]]),
      g("F1", "BE", "Cerrar la contradicción de la herramienta", [["Proponer el ajuste documental de Q-01", 2, "PM"]]),
      g("F2", "UX", "Aclarar la página si se aprueba", [["Quitar SampleBadge sin cambiar el alcance de lectura", 2]]),
      g("F3", "QA", "Probar 401, catálogo y revocación", [["Extender tests/muse-link.test.mts al catálogo de dos tools", 4]]),
    ],
    phases: ph("Contrato de lectura.", "Contradicción con DEPLOYMENT.md.", "Ajuste de insignia.", "Pruebas del token simulado."),
    tdd: [
      { ac: "AC-04", test: "Assert de los nombres publicados en tools/list.", impl: "No agregar herramientas sin una versión nueva." },
      { ac: "AC-03", test: "Conservar el 401 anónimo.", impl: "Seguir exigiendo Bearer." },
      { ac: "AC-02", test: "Assert de que el claro no se vuelve a leer de la tabla.", impl: "Guardar solo el hash." },
    ],
    flow: { main: ["El miembro abre /conecta-muse.", "Acepta el aviso.", "Recibe el token una vez.", "Su cliente llama /api/mcp.", "Puede revocar el vínculo."], alt: ["Sin aviso, 400.", "Sin Bearer, 401.", "Sin contexto, la herramienta lo dice.", "GET al MCP responde 405."] },
    screens: [screen("/conecta-muse", "Sí, en código", "Todavía muestra SampleBadge."), screen("Respuesta tools/list", "Sí, en código", "Dos herramientas.")],
    layers: ["El token no es sesión de Muse.", "No se reenvía el secreto del operador al navegador.", "verifyToken no acepta un user id escrito por el cliente."],
    fields: [
      { field: "token_hash", type: "hex", required: "Sí", description: "SHA-256 del token, nunca el claro", rule: "BR-02" },
      { field: "consent_version", type: "texto", required: "Sí", description: "Aviso v2 de solo lectura", rule: "BR-01" },
      { field: "revoked_at", type: "fecha", required: "No", description: "Marca de revocación", rule: "BR-03" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Backend", role: "R" }, { who: "Seguridad", role: "C" }],
    todo: [
      { strong: "Herramienta:", text: "resolver la mención de enviar_a_hermes en DEPLOYMENT.md." },
      { strong: "Insignia:", text: "decidir si SampleBadge sale de /conecta-muse." },
    ],
    sources: ["App/web/src/app/api/mcp/route.ts | completa", "App/web/src/app/api/muse/link/route.ts | completa", "App/web/src/lib/muse-link-store.ts | completa", "App/web/src/app/conecta-muse/page.tsx | completa", "App/web/DEPLOYMENT.md | parcial"],
    motivo: "Fijar el MCP de miembros como lectura y registrar la contradicción documental.",
  },
];
