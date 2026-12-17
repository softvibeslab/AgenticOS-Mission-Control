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

export const specsRestB = [
  {
    id: "REQ-004", slug: "inicio-del-miembro", codigo: "listo", area: "FE",
    title: "Inicio con el contexto confirmado",
    design: "Pantalla /inicio implementada",
    designNote: "Usa el contexto real. El estado de Muse está escrito fijo, no leído de muse_link.",
    summary: "Inicio saluda con el nombre confirmado o el de la cuenta, muestra proyecto, objetivo y tarea, y distingue borrador pendiente de contexto confirmado. Declara que la ruta personalizada y Muse no están disponibles y que diagnóstico, casos y podcast no se han generado. La lista de pasos marca la conexión y la primera consulta de Muse como pendientes aunque exista un vínculo (inicio/page.tsx).",
    statement: "Como miembro quiero ver en Inicio solo lo que ya confirmé para no confundir un ejemplo con mi proyecto.",
    role: "Miembro",
    epics: ["EP-01 Tablero de entrada", "EP-02 Honestidad del estado"],
    excluded: ["Métricas inventadas", "Recomendaciones generadas por IA", "Diagnóstico de nivel"],
    integrations: [
      { Elemento: "memberContext.read", Tipo: "Lectura", "Cambio esperado": "Solo el confirmado alimenta el saludo", Responsable: "BE" },
      { Elemento: "InstallInvite", Tipo: "PWA", "Cambio esperado": "Franja de instalación en Inicio", Responsable: "FE" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Retomar la entrevista o abrir Mi bóveda si ya confirmó.", "Que no puede hacer": "Ver actividad, nivel o métricas que la pantalla no calcula." },
    ],
    rules: [
      { ID: "BR-01", Regla: "El saludo usa preferredName confirmado y, si no hay, el primer nombre de la cuenta.", Fuente: "App/web/src/app/(app)/inicio/page.tsx:19", Ejemplo: "Sin contexto, el título es Empecemos con tu proyecto." },
      { ID: "BR-02", Regla: "Un borrador distinto del confirmado se anuncia como pendiente y no reemplaza lo publicado.", Fuente: "App/web/src/app/(app)/inicio/page.tsx:14-25", Ejemplo: "El botón pasa a Continuar entrevista." },
      { ID: "BR-03", Regla: "La tarea mostrada sale de las respuestas confirmadas y el texto dice que no es una recomendación de IA.", Fuente: "App/web/src/app/(app)/inicio/page.tsx:35-36", Ejemplo: "Sin tarea confirmada se dice que todavía no se confirma." },
      { ID: "BR-04", Regla: "La lista fija marca conexión con Muse y primera consulta como pendientes.", Fuente: "App/web/src/app/(app)/inicio/page.tsx:43-44", Ejemplo: "No consulta museLinks.status." },
      { ID: "BR-05", Regla: "Diagnóstico, casos personalizados y podcast se declaran no generados.", Fuente: "App/web/src/app/(app)/inicio/page.tsx:50", Ejemplo: "Guardar contexto no completa una misión ni verifica un nivel." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Veracidad", "Requisito medible": "Sin contexto confirmado no se rellenan nivel, actividad ni métricas (ONBOARDING.md)." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "Inicio dice Muse pendiente aunque /conecta-muse ya puede crear un token.", Mitigacion: "Q-01 decide si Inicio lee muse_link antes de cambiar el texto.", Responsable: "FE" },
      { Tipo: "Dependencia", Descripcion: "El estado útil de Inicio depende de REQ-003.", Mitigacion: "No mostrar pilares vacíos como si tuvieran dato.", Responsable: "BE" },
    ],
    ac: [
      { id: "AC-01", tipo: "Funcional", text: "Dado un contexto confirmado, cuando se pinta /inicio, entonces el h1 usa preferredName y el objetivo muestra context.goal (inicio/page.tsx:19-21)." },
      { id: "AC-02", tipo: "Funcional", text: "Dado un borrador distinto, cuando se calcula hasDraft (inicio/page.tsx:14), entonces el chip dice Borrador pendiente de confirmar." },
      { id: "AC-03", tipo: "Negativo", text: "Dado que no hay contexto, cuando se pinta la tarea, entonces el texto es Todavía no has confirmado una tarea (inicio/page.tsx:35)." },
      { id: "AC-04", tipo: "Borde", text: "Dado cualquier cuenta, cuando se pinta Empieza aquí, entonces las dos líneas de Muse quedan en pendiente (inicio/page.tsx:43-44) porque no hay lectura de muse_link." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Con contexto", result: "Saludo y objetivo salen del confirmado.", ds: "DS-01", nivel: "UI", test: "tests/inicio-context.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Borrador", result: "Chip de borrador y enlace a continuar.", ds: "DS-02", nivel: "UI", test: "tests/inicio-context.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Vacío", result: "No aparece una tarea de ejemplo.", ds: "DS-03", nivel: "UI", test: "tests/inicio-context.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Muse", result: "El texto sigue en pendiente aunque el vínculo exista, hasta cerrar Q-01.", ds: "DS-02", nivel: "UI", test: "tests/inicio-context.test.mts" },
    ],
    ds: [
      { id: "DS-01", text: "Contexto simulado con preferredName Nube y proyecto Taller simulado.", n: 1 },
      { id: "DS-02", text: "Borrador simulado distinto del confirmado, con y sin fila en muse_link.", n: 2 },
      { id: "DS-03", text: "Cuenta simulada sin fila en member_context.", n: 1 },
    ],
    questions: [
      { id: "Q-01", cat: "Estado", area: "FE", bloquea: "Sí", who: "PO", why: "El texto fijo contradice el vínculo implementado en muse-link.", q: "¿Inicio debe leer museLinks.status antes de marcar la conexión como pendiente?", rec: "Sí: mostrar desconectado, autorizado sin llamada, o con última llamada, según muse-link-store.ts.", impacto: "Dejar el texto fijo hace ver roto un vínculo que sí existe." },
      { id: "Q-02", cat: "Producto", area: "PM", bloquea: "Sí", who: "PO", why: "inicio/page.tsx:50 nombra tres capacidades no generadas.", q: "¿Diagnóstico, casos personalizados y podcast entran al siguiente corte o siguen fuera de Inicio?", rec: "Siguen fuera hasta tener reglas propias. No inventar tarjetas.", impacto: "Pintarlos con sample-data repetiría el problema que Inicio ya evitó." },
    ],
    groups: [
      g("F0", "FE", "Contrastar Inicio con el vínculo Muse", [["Leer inicio/page.tsx contra museLinks.status", 2, "FE"], ["Anotar la frase de capacidades no generadas", 1, "PM"]]),
      g("F1", "FE", "Definir el estado honesto de Muse", [["Diseñar los tres textos según linked y connected", 3, "UX"]]),
      g("F2", "FE", "Conectar el estado si el PO lo aprueba", [["Sustituir las dos líneas fijas por el estado real", 4, "FE"]]),
      g("F3", "QA", "Probar los tres vacíos", [["Cubrir sin contexto, borrador y confirmado", 3, "QA"]]),
    ],
    phases: ph("Lectura de Inicio.", "Decisión del estado de Muse y del alcance.", "Ajuste del chip si se aprueba.", "Prueba de los tres estados de contexto."),
    tdd: [
      { ac: "AC-02", test: "Fijar hasDraft con borrador distinto.", impl: "Conservar la comparación JSON de inicio/page.tsx:14." },
      { ac: "AC-03", test: "Fijar la copia cuando no hay tarea.", impl: "No caer a sample-data.ts." },
      { ac: "AC-04", test: "Caracterizar el texto fijo actual.", impl: "Cambiarlo solo con la respuesta de Q-01." },
    ],
    flow: { main: ["requireSession identifica al miembro.", "Se lee member_context.", "Se saluda con lo confirmado.", "Se ofrece seguir la entrevista o ver la bóveda."], alt: ["Sin confirmado, el vacío se dice en voz alta.", "Con borrador, no se publica.", "Muse se muestra pendiente por texto fijo."] },
    screens: [screen("/inicio", "Sí, en código", "No usa sample-data.ts."), screen("Chip de instalación", "Sí, en código", "InstallInvite en la misma página.")],
    layers: ["La página es de servidor y llama requireSession.", "No calcula nivel ni actividad.", "El estado de Muse está hardcodeado en las líneas 43 y 44."],
    fields: [
      { field: "preferredName", type: "texto", required: "No", description: "Saludo si existe confirmado", rule: "BR-01" },
      { field: "goal", type: "texto", required: "No", description: "Objetivo mostrado tal cual", rule: "BR-01" },
      { field: "task", type: "texto", required: "No", description: "Tarea elegida por el miembro", rule: "BR-03" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Frontend", role: "R" }],
    todo: [
      { strong: "Estado Muse:", text: "decidir si Inicio lee el vínculo antes de decir pendiente." },
      { strong: "Alcance:", text: "no pintar diagnóstico, casos ni podcast sin una spec propia." },
    ],
    sources: ["App/web/src/app/(app)/inicio/page.tsx | completa", "App/web/ONBOARDING.md | completa", "App/web/src/lib/muse-link-store.ts | parcial"],
    motivo: "Dejar escrito qué promete Inicio y qué todavía no calcula.",
  },
  {
    id: "REQ-005", slug: "mi-ruta-de-demostracion", codigo: "demo", area: "FE",
    title: "Mi ruta con datos de ejemplo",
    design: "Pantalla /ruta implementada como demostración",
    designNote: "Los niveles y la misión salen de sample-data.ts. La página no muestra SampleBadge.",
    summary: "Mi ruta pinta cuatro niveles (Curioso, Con contexto, Autónomo, Ecosistema), barras y una misión activa tomados de sample-data.ts, incluido un miembro de ejemplo. No lee member_context ni un diagnóstico. El botón Continuar mi misión no navega. Inicio dice que la ruta personalizada no está disponible. App/spec.md además propone otros nombres de nivel y un puntaje distinto.",
    statement: "Como miembro quiero que Mi ruta refleje mi avance real para no seguir una misión de ejemplo.",
    role: "Miembro",
    epics: ["EP-01 Ruta demostrada", "EP-02 Ruta futura por evidencia"],
    excluded: ["XP persistente", "Verificación de misiones", "Reemplazo silencioso del catálogo de niveles"],
    integrations: [
      { Elemento: "sample-data.ts", Tipo: "Fixture de UI", "Cambio esperado": "Ninguno hasta sustituir la fuente", Responsable: "FE" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Ver la demostración dentro de su sesión.", "Que no puede hacer": "Registrar avance real desde esta pantalla." },
    ],
    rules: [
      { ID: "BR-01", Regla: "levels, member y activeMission son constantes de ejemplo, no del usuario.", Fuente: "App/web/src/lib/sample-data.ts:10-36", Ejemplo: "El nivel mostrado es Con contexto para todas las cuentas." },
      { ID: "BR-02", Regla: "La página no importa requireSession; la sesión la exige el layout.", Fuente: "App/web/src/app/(app)/ruta/page.tsx:1-4", Ejemplo: "Fuera del layout quedaría pública con datos de ejemplo." },
      { ID: "BR-03", Regla: "El botón Continuar mi misión no tiene destino.", Fuente: "App/web/src/app/(app)/ruta/page.tsx:64", Ejemplo: "Es un Button, no un enlace." },
      { ID: "BR-04", Regla: "El archivo de ejemplo advierte que quien lo pinte debe mostrar la insignia Datos de ejemplo.", Fuente: "App/web/src/lib/sample-data.ts:1-4", Ejemplo: "ruta/page.tsx no renderiza SampleBadge." },
      { ID: "BR-05", Regla: "Inicio declara que la ruta personalizada todavía no está disponible.", Fuente: "App/web/src/app/(app)/inicio/page.tsx:26", Ejemplo: "La contradicción con /ruta queda abierta en Q-01." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Honestidad", "Requisito medible": "Toda vista que use sample-data.ts debe identificarse como ejemplo, según el comentario del propio archivo." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "La demostración puede leerse como avance personal.", Mitigacion: "Mostrar SampleBadge y no guardar esos números.", Responsable: "UX" },
      { Tipo: "Dependencia", Descripcion: "App/spec.md trae otra escalera de niveles y otro puntaje.", Mitigacion: "No elegir catálogo hasta Q-02.", Responsable: "PM" },
    ],
    ac: [
      { id: "AC-01", tipo: "Funcional", text: "Dado cualquier miembro, cuando abre /ruta, entonces los niveles salen de sample-data.ts:10 y no de su member_context." },
      { id: "AC-02", tipo: "Negativo", text: "Dado el botón Continuar mi misión (ruta/page.tsx:64), cuando se inspecciona, entonces no cambia de ruta ni escribe avance." },
      { id: "AC-03", tipo: "Borde", text: "Dado el comentario de sample-data.ts:3, cuando se compara con ruta/page.tsx, entonces falta SampleBadge en esa página." },
      { id: "AC-04", tipo: "Negativo", text: "Dado que ruta/page.tsx solo lee sample-data.ts, cuando se recarga /ruta, entonces el avance mostrado no cambia por acciones del miembro." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Dos cuentas", result: "Ambas ven el mismo nivel de ejemplo.", ds: "DS-01", nivel: "UI", test: "tests/ruta-demo.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Botón", result: "No hay navegación ni POST.", ds: "DS-01", nivel: "UI", test: "tests/ruta-demo.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Insignia", result: "Hoy la insignia no está; la prueba falla hasta agregarla.", ds: "DS-02", nivel: "UI", test: "tests/ruta-demo.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Persistencia", result: "Recargar no altera los conteos fijos.", ds: "DS-02", nivel: "UI", test: "tests/ruta-demo.test.mts" },
    ],
    ds: [
      { id: "DS-01", text: "Dos sesiones simuladas miembro.a@example.test y miembro.b@example.test.", n: 2 },
      { id: "DS-02", text: "Fixture de niveles de sample-data.ts usado solo como expectativa de demostración.", n: 4 },
    ],
    questions: [
      { id: "Q-01", cat: "Honestidad", area: "UX", bloquea: "Sí", who: "PO", why: "La pantalla parece personal y el comentario del fixture pide insignia.", q: "¿Mi ruta lleva ya la insignia Datos de ejemplo y un texto de que no es tu avance?", rec: "Sí, antes de seguir el piloto. No cambiar todavía los números.", impacto: "Sin insignia, el miembro puede creer que ya completó misiones." },
      { id: "Q-02", cat: "Catálogo", area: "PM", bloquea: "Sí", who: "PO", why: "sample-data y App/spec.md no usan la misma escalera.", q: "¿Los niveles oficiales son Curioso/Con contexto/Autónomo/Ecosistema o Explorador/Operador/Delegador/Orquestador?", rec: "No implementar la ruta real hasta elegir un catálogo. La demo conserva las etiquetas de sample-data.ts.", impacto: "Elegir en silencio deja dos productos distintos." },
    ],
    groups: [
      g("F0", "FE", "Marcar la demostración", [["Inventariar campos de sample-data usados por ruta/page.tsx", 2], ["Comparar nombres con App/spec.md sección de niveles", 2, "PM"]]),
      g("F1", "UX", "Proponer la insignia y el texto", [["Redactar la aclaración sin presentar la misión como propia", 2]]),
      g("F2", "FE", "Aplicar la insignia si el PO la aprueba", [["Montar SampleBadge en /ruta", 2]]),
      g("F3", "QA", "Probar que no hay avance personal", [["Recorrer dos cuentas simuladas y el botón sin destino", 3]]),
    ],
    phases: ph("La pantalla es demostración.", "Insignia y catálogo de niveles.", "Cambio mínimo de honestidad.", "Prueba de dos cuentas."),
    tdd: [
      { ac: "AC-01", test: "Assert de que la página no llama memberContext.", impl: "Seguir importando solo sample-data hasta la ruta real." },
      { ac: "AC-03", test: "Buscar SampleBadge en el render de /ruta.", impl: "Agregarlo cuando Q-01 se responda a favor." },
    ],
    flow: { main: ["El miembro abre /ruta con sesión.", "La página lee constantes.", "Pinta nivel, misión y mundos.", "El botón no continúa un flujo."], alt: ["Sin sesión, el layout redirige.", "No hay guardado.", "Los conteos no dependen de la entrevista."] },
    screens: [screen("/ruta", "Sí, como demostración", "Sin SampleBadge pese a sample-data.ts:3."), screen("Misión activa", "Solo en el fixture", "activeMission no tiene API.")],
    layers: ["No hay lectura de diagnóstico.", "No hay escritura.", "El catálogo visual y el de App/spec.md están en conflicto."],
    fields: [
      { field: "levels[].done", type: "entero", required: "Sí en el fixture", description: "Conteo fijo de misiones de ejemplo", rule: "BR-01" },
      { field: "activeMission.title", type: "texto", required: "Sí en el fixture", description: "Misión que ven todas las cuentas", rule: "BR-01" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "UX", role: "R" }],
    todo: [
      { strong: "Insignia:", text: "decidir el texto que evita leer la demo como avance propio." },
      { strong: "Catálogo:", text: "no unificar niveles hasta Q-02." },
    ],
    sources: ["App/web/src/app/(app)/ruta/page.tsx | completa", "App/web/src/lib/sample-data.ts | completa", "App/web/src/app/(app)/inicio/page.tsx | parcial", "App/spec.md | parcial"],
    motivo: "Separar la demostración de una ruta personal que el código no calcula.",
  },
  {
    id: "REQ-006", slug: "boveda-de-contexto-confirmado", codigo: "listo", area: "DA",
    title: "Bóveda del contexto confirmado",
    design: "Pantalla /boveda implementada para el contexto",
    designNote: "Muestra la entrevista confirmada. Archivos y sincronización con Hermes siguen anunciados como pendientes.",
    summary: "Mi bóveda muestra el contexto confirmado en ocho pilares definidos en context-schema.ts. Si hay borrador, conserva a la vista la última versión confirmada. Indica que no comparte datos con asistentes externos y que la carga de archivos es próximamente. No usa el fixture vault de sample-data.ts ni inventa documentos (boveda/page.tsx).",
    statement: "Como miembro quiero ver mi contexto confirmado, organizado en pilares, para saber qué quedó guardado en mi cuenta.",
    role: "Miembro",
    epics: ["EP-01 Bóveda de contexto", "EP-02 Fuentes futuras"],
    excluded: ["Carga de archivos", "Grafo en Hermes", "Métricas de fuentes de ejemplo"],
    integrations: [
      { Elemento: "member_context", Tipo: "Lectura", "Cambio esperado": "Solo confirmed llega a la bóveda", Responsable: "DA" },
      { Elemento: "Ocho pilares", Tipo: "Esquema fijo", "Cambio esperado": "Conteo de pilares con algún dato", Responsable: "DA" },
    ],
    roles: [
      { Rol: "Miembro", "Que puede hacer": "Ver su confirmado y abrir la entrevista para corregirlo.", "Que no puede hacer": "Subir un archivo desde esta pantalla." },
    ],
    rules: [
      { ID: "BR-01", Regla: "Sin confirmado, la bóveda dice que está vacía y no muestra documentos de ejemplo.", Fuente: "App/web/src/app/(app)/boveda/page.tsx:22-37", Ejemplo: "El texto niega métricas inventadas." },
      { ID: "BR-02", Regla: "El conteo usa pilares con alguna respuesta, sobre los ocho de context-schema.ts.", Fuente: "App/web/src/app/(app)/boveda/page.tsx:13", Ejemplo: "Un pilar sin texto no suma." },
      { ID: "BR-03", Regla: "Un borrador pendiente no sustituye la versión confirmada en esta pantalla.", Fuente: "App/web/src/app/(app)/boveda/page.tsx:14-26", Ejemplo: "El aviso lo dice de forma explícita." },
      { ID: "BR-04", Regla: "La fuente citada es la entrevista y la versión confirmedVersion.", Fuente: "App/web/src/app/(app)/boveda/page.tsx:34-35", Ejemplo: "No se marca como verificada por un tercero." },
      { ID: "BR-05", Regla: "La sincronización con Hermes o Muse se anuncia pendiente.", Fuente: "App/web/src/app/(app)/boveda/page.tsx:27", Ejemplo: "El guardado no comparte datos con asistentes externos." },
    ],
    nfr: [
      { ID: "NFR-01", Atributo: "Minimización", "Requisito medible": "La pantalla no lista archivos porque esa carga no existe (boveda/page.tsx:38)." },
    ],
    risks: [
      { Tipo: "Riesgo", Descripcion: "sample-data.ts todavía trae un vault con archivos de ejemplo que esta página ya no usa.", Mitigacion: "No volver a conectar ese fixture a /boveda.", Responsable: "FE" },
      { Tipo: "Dependencia", Descripcion: "La bóveda de documentos descrita en App/spec.md no está en esta pantalla.", Mitigacion: "Tratarla como REQ-017, no como ya entregada.", Responsable: "DA" },
    ],
    ac: [
      { id: "AC-01", tipo: "Funcional", text: "Dado un contexto confirmado, cuando se abre /boveda, entonces se ven los ocho pilares y la versión confirmedVersion (boveda/page.tsx:30-34)." },
      { id: "AC-02", tipo: "Negativo", text: "Dado que no hay confirmado, cuando se abre /boveda, entonces el vacío no lista archivos de sample-data.ts (boveda/page.tsx:37)." },
      { id: "AC-03", tipo: "Borde", text: "Dado un borrador distinto, cuando se pinta la bóveda, entonces sigue el confirmado y aparece el aviso (boveda/page.tsx:26)." },
      { id: "AC-04", tipo: "Negativo", text: "Dado el pie de la página, cuando se busca carga de archivos, entonces el texto dice próximamente (boveda/page.tsx:38)." },
    ],
    esc: [
      { id: "ESC-01", ac: "AC-01", tipo: "Con datos", result: "Pilares y versión visibles.", ds: "DS-01", nivel: "UI", test: "tests/boveda-context.test.mts" },
      { id: "ESC-02", ac: "AC-02", tipo: "Vacío", result: "Sin documentos de ejemplo.", ds: "DS-02", nivel: "UI", test: "tests/boveda-context.test.mts" },
      { id: "ESC-03", ac: "AC-03", tipo: "Borrador", result: "El confirmado no cambia.", ds: "DS-01", nivel: "UI", test: "tests/boveda-context.test.mts" },
      { id: "ESC-04", ac: "AC-04", tipo: "Archivos", result: "No hay input de archivo.", ds: "DS-02", nivel: "UI", test: "tests/boveda-context.test.mts" },
    ],
    ds: [
      { id: "DS-01", text: "Contexto simulado con tres pilares llenos y un borrador distinto.", n: 1 },
      { id: "DS-02", text: "Cuenta simulada sin confirmado.", n: 1 },
    ],
    questions: [
      { id: "Q-01", cat: "Alcance", area: "DA", bloquea: "Sí", who: "PO", why: "La página y App/spec.md no describen la misma bóveda.", q: "¿La bóveda del piloto es solo el contexto confirmado o incluye archivos?", rec: "Dejar los archivos en REQ-017. Esta pantalla sigue siendo el contexto.", impacto: "Mezclarlas haría pasar la entrevista por un repositorio de documentos." },
      { id: "Q-02", cat: "Fixture", area: "FE", bloquea: "No", who: "PO", why: "El vault de sample-data.ts sigue en el repo sin usarse aquí.", q: "¿Se retira el fixture vault para que nadie lo vuelva a conectar?", rec: "Sí, en un cambio aparte, cuando se confirme que ninguna pantalla lo importa.", impacto: "Dejarlo facilita reintroducir archivos ficticios." },
    ],
    groups: [
      g("F0", "DA", "Describir la bóveda real", [["Citar pilares y el vacío de boveda/page.tsx", 2], ["Confirmar que sample-data.vault no se importa", 1, "FE"]]),
      g("F1", "DA", "Separar archivos de esta entrega", [["Dejar REQ-017 como único lugar de la carga", 1, "PM"]]),
      g("F2", "QA", "Cubrir vacío y borrador", [["Escribir tests/boveda-context.test.mts", 4]]),
      g("F3", "QA", "Revisar la pantalla con una cuenta simulada", [["Comprobar versión, aviso y ausencia de input file", 2, "FE"]]),
    ],
    phases: ph("Bóveda actual de contexto.", "Frontera con archivos.", "Pruebas de vacío y borrador.", "Recorrido de la pantalla."),
    tdd: [
      { ac: "AC-02", test: "Assert de que el vacío no contiene nombres de sample-data.vault.", impl: "No importar vault en boveda/page.tsx." },
      { ac: "AC-03", test: "Borrador distinto conserva confirmed.", impl: "Mantener la rama de boveda/page.tsx:26." },
    ],
    flow: { main: ["El miembro abre /boveda.", "Se lee su contexto.", "Si hay confirmado, se pintan los pilares.", "Puede volver a la entrevista."], alt: ["Sin confirmado, estado vacío.", "Con borrador, se conserva lo ya confirmado.", "No hay carga de archivo."] },
    screens: [screen("/boveda", "Sí, en código", "Contexto real, no el fixture."), screen("Carga de archivos", "No", "Texto próximamente en la línea 38.")],
    layers: ["La fuente es la entrevista confirmada.", "No hay objetos de archivo en esta tabla.", "El aviso de sincronización es texto, no un conector."],
    fields: [
      { field: "confirmedVersion", type: "entero", required: "Sí si hay confirmado", description: "Número que muestra la bóveda", rule: "BR-04" },
      { field: "pillars", type: "lista", required: "Sí", description: "Ocho grupos de context-schema.ts", rule: "BR-02" },
    ],
    raci: [{ who: "PO", role: "A" }, { who: "Data", role: "R" }],
    todo: [
      { strong: "Frontera:", text: "confirmar que archivos no entran en esta pantalla." },
      { strong: "Fixture:", text: "decidir si vault de sample-data.ts se retira." },
    ],
    sources: ["App/web/src/app/(app)/boveda/page.tsx | completa", "App/web/src/lib/context-schema.ts | completa", "App/web/src/lib/sample-data.ts | parcial", "App/web/ONBOARDING.md | parcial"],
    motivo: "Fijar que la bóveda viva hoy es el contexto confirmado.",
  },
];
