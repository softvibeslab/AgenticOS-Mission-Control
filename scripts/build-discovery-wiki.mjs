#!/usr/bin/env node
/**
 * Valida wiki/data/REQ-*.json y regenera la wiki y el dashboard.
 * Uso: node scripts/build-discovery-wiki.mjs
 * No edita el código de la app Next.js.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "wiki", "data");
const reqDir = path.join(root, "wiki", "requerimientos");
const dashDir = path.join(root, "wiki", "dashboard");
const templatePath = path.join(dashDir, "template", "discovery-report-template.html");

const AREAS = ["PM", "UX", "IN", "DA", "BE", "FE", "AN", "QA", "SE"];
const AREA_NAMES = {
  PM: "PM / Gobierno",
  UX: "UX/UI",
  IN: "Infra / DevOps",
  DA: "Data",
  BE: "Backend",
  FE: "Frontend",
  AN: "Android",
  QA: "QA",
  SE: "Seguridad",
};
const CODIGOS = ["listo", "demo", "pendiente"];
const CODIGO_LABEL = { listo: "Listo en código", demo: "Demo o stub", pendiente: "Pendiente" };
const ALLOWED_EMAIL = /@(example\.test|example\.com|example\.invalid)$/i;

const errors = [];
function fail(file, message) {
  errors.push(`${file}: ${message}`);
}

function readJson(file) {
  const text = fs.readFileSync(file, "utf8");
  if (text.includes("\u0000")) fail(path.basename(file), "contiene un carácter nulo");
  return JSON.parse(text);
}

function walkKeys(value, visit, trail = "") {
  if (Array.isArray(value)) {
    value.forEach((item, i) => walkKeys(item, visit, `${trail}[${i}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) {
      visit(key, value[key], trail ? `${trail}.${key}` : key);
      walkKeys(value[key], visit, trail ? `${trail}.${key}` : key);
    }
  }
}

function assertCite(file, label, text) {
  if (!/(App\/|\.md\b|\.ts\b|\.tsx\b|\.mjs\b|compose\.yaml|Dockerfile)/.test(text || "")) {
    fail(file, `${label} no cita un archivo leído`);
  }
}

function hoursOf(wbs) {
  return wbs.filter((w) => w.leaf).reduce((sum, w) => sum + Number(w.hours), 0);
}

function blockingOpen(data) {
  return data.story.questions.filter((q) => q.Estado === "Abierta" && q.Bloquea === "Sí");
}

function validate(file, data) {
  const name = path.basename(file);
  walkKeys(data, (key) => {
    if (key.startsWith("_")) fail(name, `clave prohibida «${key}»`);
  });
  const blob = JSON.stringify(data);
  if (/MobilityApps|iamobilityappsinc\.com/i.test(blob)) fail(name, "contiene marca ajena");
  if (/agos_mcp_[a-f0-9]{16,}|sk-[a-zA-Z0-9]{10,}|BEGIN (RSA |OPENSSH )?PRIVATE KEY|BETTER_AUTH_SECRET\s*=/i.test(blob)) {
    fail(name, "parece contener un secreto");
  }
  const emails = blob.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [];
  for (const email of emails) {
    if (!ALLOWED_EMAIL.test(email)) fail(name, `correo no simulado: ${email}`);
  }
  if (/rgarciavital|Olivino\s+125|Jose Rogelio|agenticosvibes@/i.test(blob)) {
    fail(name, "repite un dato personal del aviso legal; cita el archivo, no el valor");
  }

  const meta = data.meta;
  if (!meta || !/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(meta.slug || "")) fail(name, "meta.slug inválido");
  if (!CODIGOS.includes(meta?.codigo)) fail(name, "meta.codigo debe ser listo, demo o pendiente");
  if (!AREAS.includes(meta?.area)) fail(name, "meta.area no está en el catálogo");

  const s = data.story;
  if (!s) return fail(name, "falta story");
  if (!/^REQ-\d{3}$/.test(s.id)) fail(name, "story.id debe ser REQ-nnn");
  if (s.readiness !== "EN REVISION") fail(name, "readiness debe ser EN REVISION");
  if (s.fecha !== "2026-12-17") fail(name, "fecha debe ser 2026-12-17");
  if ((s.summary || "").length > 900) fail(name, `resumen de ${s.summary.length} caracteres (tope 900)`);
  assertCite(name, "resumen", s.summary);
  const caps = [
    ["epics", 5], ["excluded", 6], ["integrations", 5], ["roles", 5], ["rules", 10],
    ["nfr", 5], ["risks", 5], ["ac", 10], ["esc", 12], ["ds", 8], ["questions", 8],
  ];
  for (const [key, max] of caps) {
    if (!Array.isArray(s[key])) fail(name, `story.${key} no es lista`);
    else if (s[key].length > max) fail(name, `story.${key} supera el tope ${max}`);
  }
  if (!s.flow || s.flow.main.length > 8 || s.flow.main.length < 1) fail(name, "flujo principal fuera de tope");
  if (!s.flow || s.flow.alt.length > 5) fail(name, "flujos alternos superan el tope");
  if ((data.doc?.layers || []).length > 5) fail(name, "consideraciones superan el tope de 5");
  if ((data.todo || []).length > 5 || (data.todo || []).length < 1) fail(name, "pendientes fuera de tope 1–5");
  if ((data.phases || []).length > 4 || (data.phases || []).length < 1) fail(name, "fases fuera de tope");
  if (!Array.isArray(data.sources) || data.sources.length < 1) fail(name, "faltan fuentes");
  for (const source of data.sources) {
    if (!/\| (completa|parcial|no leída)$/.test(source)) fail(name, `fuente sin lectura declarada: ${source}`);
  }

  for (const rule of s.rules) {
    if (!/^BR-\d{2}$/.test(rule.ID)) fail(name, `regla ${rule.ID} mal identificada`);
    assertCite(name, rule.ID, `${rule.Regla} ${rule.Fuente}`);
  }
  for (const nfr of s.nfr) if (!/^NFR-\d{2}$/.test(nfr.ID)) fail(name, `NFR ${nfr.ID}`);
  const acIds = new Set();
  for (const ac of s.ac) {
    if (!/^AC-\d{2}$/.test(ac.ID)) fail(name, `criterio ${ac.ID}`);
    if (!["Funcional", "Negativo", "Borde"].includes(ac.Tipo)) fail(name, `${ac.ID} tipo inválido`);
    if (ac["Estado PO"] !== "Propuesto IA") fail(name, `${ac.ID} Estado PO debe ser Propuesto IA`);
    assertCite(name, ac.ID, ac["Criterio (Dado / Cuando / Entonces)"]);
    acIds.add(ac.ID);
  }
  const dsIds = new Set(s.ds.map((d) => d.ID));
  const covered = new Map();
  for (const ds of s.ds) {
    if (!/^DS-\d{2}$/.test(ds.ID)) fail(name, `datos ${ds.ID}`);
    if (ds["Validado PO"] !== "Propuesto IA") fail(name, `${ds.ID} Validado PO`);
    if (!Number.isInteger(ds.Registros) || ds.Registros < 1) fail(name, `${ds.ID} registros`);
  }
  for (const esc of s.esc) {
    if (!/^ESC-\d{2}$/.test(esc.ID)) fail(name, `escenario ${esc.ID}`);
    if (!["UI", "API", "Unitaria"].includes(esc["Nivel de prueba"])) fail(name, `${esc.ID} nivel`);
    if (esc["Estado PO"] !== "Propuesto IA") fail(name, `${esc.ID} Estado PO`);
    if (!dsIds.has(esc.Datos)) fail(name, `${esc.ID} no apunta a un juego de datos`);
    for (const ac of esc["AC cubiertos"].split(",").map((x) => x.trim()).filter(Boolean)) {
      if (!acIds.has(ac)) fail(name, `${esc.ID} cubre un AC inexistente ${ac}`);
      covered.set(ac, [...(covered.get(ac) || []), esc.ID]);
    }
  }
  const coverageIds = new Set((s.coverage || []).map((c) => c.AC));
  for (const ac of acIds) {
    const row = (s.coverage || []).find((c) => c.AC === ac);
    if (!row) fail(name, `${ac} sin fila de cobertura`);
    else if (!["Cubierto", "Hueco declarado"].includes(row.Estado)) fail(name, `${ac} estado de cobertura inválido`);
    else if (row.Estado === "Cubierto" && !(covered.get(ac) || []).length) fail(name, `${ac} marcado cubierto sin escenario`);
    else if (row.Estado === "Hueco declarado" && (covered.get(ac) || []).length) fail(name, `${ac} tiene escenario y hueco a la vez`);
  }
  for (const id of coverageIds) if (!acIds.has(id)) fail(name, `cobertura de AC desconocido ${id}`);
  const escIds = new Set(s.esc.map((e) => e.ID));
  for (const test of s.tests || []) {
    if (!escIds.has(test.Escenario)) fail(name, `prueba de escenario desconocido ${test.Escenario}`);
  }
  for (const esc of s.esc) {
    if (!(s.tests || []).some((t) => t.Escenario === esc.ID && t["Prueba automatizada prevista"])) {
      fail(name, `${esc.ID} sin prueba automatizada prevista`);
    }
  }

  const qIds = new Set();
  for (const q of s.questions) {
    if (!/^Q-\d{2}$/.test(q.ID)) fail(name, `pregunta ${q.ID}`);
    if (q.Estado !== "Abierta") fail(name, `${q.ID} debe estar Abierta`);
    if (!["Sí", "No"].includes(q.Bloquea)) fail(name, `${q.ID} Bloquea`);
    if (!q["Recomendacion IA"] || !q["Impacto si se decide mal"] || !q["Para quien"] || !q["Pregunta o supuesto"]) {
      fail(name, `${q.ID} incompleta`);
    }
    const area = data.story.questionAreas?.[q.ID];
    if (!area || !AREAS.includes(area.area) || !area.why) fail(name, `${q.ID} sin área válida`);
    qIds.add(q.ID);
  }
  for (const key of Object.keys(s.questionAreas || {})) {
    if (!qIds.has(key)) fail(name, `questionAreas sobra ${key}`);
  }

  const testIds = (data.tdd || []).filter((t) => /-test$/.test(t.ID));
  const implIds = (data.tdd || []).filter((t) => /-impl$/.test(t.ID));
  if (testIds.length > 8 || testIds.length < 1) fail(name, "pares TDD fuera de tope 1–8");
  if (testIds.length !== implIds.length) fail(name, "cada Tnn-test necesita su Tnn-impl");
  for (const t of data.tdd || []) {
    if (!/^T\d{2}-(test|impl)$/.test(t.ID)) fail(name, `TDD ${t.ID}`);
    if (!acIds.has(t["AC / REQ"]) && t["AC / REQ"] !== s.id) fail(name, `${t.ID} no apunta a un AC`);
  }

  const ids = new Set((data.wbs || []).map((w) => w.id));
  const leaves = (data.wbs || []).filter((w) => w.leaf);
  if (leaves.length > 20 || leaves.length < 1) fail(name, "subtareas hoja fuera de tope 1–20");
  const phaseKeys = new Set(Object.keys(data.phaseNames || {}));
  for (const w of data.wbs || []) {
    if (!AREAS.includes(w.area)) fail(name, `WBS ${w.id} área`);
    if (!phaseKeys.has(w.phase)) fail(name, `WBS ${w.id} fase ${w.phase}`);
    if (w.dep !== "—" && !ids.has(w.dep)) fail(name, `WBS ${w.id} dependencia ${w.dep}`);
    if (w.leaf) {
      if (w.parent !== true) fail(name, `WBS ${w.id} hoja debe tener parent true`);
      if (!/^\d+(\.\d+)+$/.test(String(w.hours)) && !/^\d+(\.\d+)?$/.test(String(w.hours))) fail(name, `WBS ${w.id} horas`);
      if (!(Number(w.hours) > 0)) fail(name, `WBS ${w.id} horas deben ser mayores a 0`);
    } else {
      if (w.parent !== false) fail(name, `WBS ${w.id} padre debe tener parent false`);
      if (w.hours !== "") fail(name, `WBS ${w.id} padre no lleva horas`);
      if (![...ids].some((id) => id.startsWith(`${w.id}.`))) fail(name, `WBS ${w.id} padre sin hijos`);
    }
  }
  for (const risk of s.risks) {
    if (!["Riesgo", "Dependencia"].includes(risk.Tipo)) fail(name, `riesgo tipo ${risk.Tipo}`);
  }
  const rev = s.revisions || [];
  if (!rev.some((r) => r.Version === "v1" && r.Fecha === "2026-12-17" && r.Cambio && r.Motivo)) {
    fail(name, "falta control de versiones v1 con fecha, cambio y motivo");
  }
  if (JSON.stringify(data.areas) !== JSON.stringify(AREA_NAMES)) fail(name, "catálogo de áreas alterado");

  for (const phase of data.phases) {
    const key = (phase.Fase.match(/^F\d/) || [])[0];
    if (!key || !phaseKeys.has(key)) fail(name, `fase ${phase.Fase} no coincide con phaseNames`);
  }
  for (const row of data.fase6?.planning || []) {
    const key = row.Fase.split(" ")[0];
    const sum = leaves.filter((w) => w.phase === key).reduce((a, w) => a + Number(w.hours), 0);
    const shown = String(row["Horas totales (suma manual)"]).replace(" h", "").replace(",", ".");
    if (Number(shown) !== sum) fail(name, `horas de ${key} (${shown}) no coinciden con las hojas (${sum})`);
  }
}

function mdEscape(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function table(headers, rows) {
  const head = `| ${headers.join(" | ")} |`;
  const sep = `| ${headers.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${row.map(mdEscape).join(" | ")} |`).join("\n");
  return `${head}\n${sep}\n${body}`;
}

function renderRequirement(data) {
  const s = data.story;
  const leaves = data.wbs.filter((w) => w.leaf);
  const hours = hoursOf(data.wbs);
  const block = blockingOpen(data).length;
  const accepted = s.ac.filter((a) => a["Estado PO"] === "Aprobado").length;
  const lines = [];
  lines.push(`# ${s.id} · ${s.title}`);
  lines.push("");
  lines.push("> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.");
  lines.push("");
  lines.push(table(
    ["Campo", "Valor"],
    [
      ["Readiness", s.readiness],
      ["Carril", "Descubrimiento · propuesta sin aprobar"],
      ["Solicitante", s.solicitante],
      ["PO", s.po],
      ["Fecha", s.fecha],
      ["Versión", "v1"],
      ["Estado del diseño", s.design],
      ["Estado en código", CODIGO_LABEL[data.meta.codigo]],
    ],
  ));
  lines.push("");
  lines.push("## 1. Resumen");
  lines.push("");
  lines.push("**Indicadores**");
  lines.push("");
  lines.push(table(
    ["Preguntas bloqueantes abiertas", "Criterios aceptados por el PO", "Subtareas validadas", "Horas planeadas"],
    [[String(block), `${accepted} de ${s.ac.length}`, `0 de ${leaves.length}`, String(hours)]],
  ));
  lines.push("");
  lines.push("**Qué se va a construir**");
  lines.push("");
  lines.push(s.summary);
  lines.push("");
  lines.push(`**Historia:** ${s.statement}`);
  lines.push("");
  lines.push("**Épicas**");
  lines.push("");
  for (const epic of s.epics) lines.push(`- ${epic}`);
  lines.push("");
  lines.push("**Fuera de alcance**");
  lines.push("");
  for (const item of s.excluded) lines.push(`- ${item}`);
  lines.push("");
  lines.push("**Qué falta para arrancar desarrollo**");
  lines.push("");
  for (const item of data.todo) lines.push(`- **${item.strong}** ${item.text}`);
  lines.push("");
  lines.push("**Integraciones y contratos**");
  lines.push("");
  lines.push(table(
    ["Elemento", "Tipo", "Cambio esperado", "Responsable"],
    s.integrations.map((r) => [r.Elemento, r.Tipo, r["Cambio esperado"], r.Responsable]),
  ));
  lines.push("");
  lines.push("**Fuentes de esta versión**");
  lines.push("");
  lines.push(table(
    ["Fuente", "Lectura"],
    data.sources.map((source) => {
      const parts = source.split(" | ");
      return [parts.slice(0, -1).join(" | "), parts.at(-1)];
    }),
  ));
  lines.push("");
  lines.push("## 2. Bloqueantes y preguntas");
  lines.push("");
  lines.push(table(
    ["ID", "Área", "Pregunta o supuesto", "Recomendación IA", "Si sale mal", "Responde", "Decisión", "Bloquea", "Estado"],
    s.questions.map((q) => [
      q.ID,
      `${s.questionAreas[q.ID].area} · ${AREA_NAMES[s.questionAreas[q.ID].area]}`,
      q["Pregunta o supuesto"],
      q["Recomendacion IA"],
      q["Impacto si se decide mal"],
      q["Para quien"],
      q["Respuesta / decision"] || "—",
      q.Bloquea,
      q.Estado,
    ]),
  ));
  lines.push("");
  lines.push("## 3. Tareas (Fase 6)");
  lines.push("");
  lines.push("**Desglose de tareas (WBS)**");
  lines.push("");
  lines.push(table(
    ["ID", "Tarea", "Área", "Fase", "Depende de", "Horas"],
    data.wbs.map((w) => [w.id, w.task, w.area, w.phase, w.dep, w.leaf ? String(w.hours) : ""]),
  ));
  lines.push("");
  lines.push("**Planeación por fase**");
  lines.push("");
  lines.push(table(
    ["Fase", "Horas totales", "Fecha inicio", "Fecha fin", "Hito de salida", "Aprobada por PO"],
    data.fase6.planning.map((r) => [r.Fase, r["Horas totales (suma manual)"], r["Fecha inicio"], r["Fecha fin"], r["Hito de salida"], r["Aprobada por PO"]]),
  ));
  lines.push("");
  lines.push("**Gate**");
  lines.push("");
  for (const gate of data.fase6.gate) lines.push(`- [${gate.done ? "x" : " "}] ${gate.text}`);
  lines.push("");
  lines.push("## 4. Criterios y pruebas");
  lines.push("");
  lines.push("**Criterios de aceptación**");
  lines.push("");
  lines.push(table(
    ["ID", "Criterio (Dado / Cuando / Entonces)", "Tipo", "Estado PO"],
    s.ac.map((a) => [a.ID, a["Criterio (Dado / Cuando / Entonces)"], a.Tipo, a["Estado PO"]]),
  ));
  lines.push("");
  lines.push("**Escenarios de prueba**");
  lines.push("");
  lines.push(table(
    ["ID", "AC cubiertos", "Tipo", "Resultado esperado", "Datos", "Nivel de prueba", "Estado PO"],
    s.esc.map((e) => [e.ID, e["AC cubiertos"], e.Tipo, e["Resultado esperado"], e.Datos, e["Nivel de prueba"], e["Estado PO"]]),
  ));
  lines.push("");
  lines.push("**Datos de prueba (simulados)**");
  lines.push("");
  lines.push(table(
    ["ID", "Descripción", "Registros", "Validado PO"],
    s.ds.map((d) => [d.ID, d.Descripcion, String(d.Registros), d["Validado PO"]]),
  ));
  lines.push("");
  lines.push("**Cobertura**");
  lines.push("");
  lines.push(table(["AC", "Escenarios", "Estado"], s.coverage.map((c) => [c.AC, c.Escenarios, c.Estado])));
  lines.push("");
  lines.push("**Pares TDD (RED → GREEN)**");
  lines.push("");
  lines.push(table(["ID", "AC / REQ", "Tarea"], data.tdd.map((t) => [t.ID, t["AC / REQ"], t.Tarea])));
  lines.push("");
  lines.push("## 5. Fases");
  lines.push("");
  lines.push(table(
    ["Fase", "Contenido", "REQ cubiertos", "Salida"],
    data.phases.map((p) => [p.Fase, p.Contenido, p["REQ cubiertos"], p.Salida]),
  ));
  lines.push("");
  lines.push("## 6. Reglas, roles y riesgos");
  lines.push("");
  lines.push("**Reglas de negocio**");
  lines.push("");
  lines.push(table(["ID", "Regla", "Fuente", "Ejemplo"], s.rules.map((r) => [r.ID, r.Regla, r.Fuente, r.Ejemplo])));
  lines.push("");
  lines.push("**Roles**");
  lines.push("");
  lines.push(table(["Rol", "Qué puede hacer", "Qué no puede hacer"], s.roles.map((r) => [r.Rol, r["Que puede hacer"], r["Que no puede hacer"]])));
  lines.push("");
  lines.push("**Requisitos no funcionales**");
  lines.push("");
  lines.push(table(["ID", "Atributo", "Requisito medible"], s.nfr.map((r) => [r.ID, r.Atributo, r["Requisito medible"]])));
  lines.push("");
  lines.push("**Dependencias y riesgos**");
  lines.push("");
  lines.push(table(["Tipo", "Descripción", "Mitigación", "Responsable"], s.risks.map((r) => [r.Tipo, r.Descripcion, r.Mitigacion, r.Responsable])));
  lines.push("");
  lines.push("## 7. Documento de requerimientos");
  lines.push("");
  lines.push("### I. Especificación Funcional");
  lines.push("");
  lines.push(table(
    ["ID", "Rol (dentro de la aplicación)", "Épica", "Nombre"],
    [[s.id, s.role, s.epics.join("; "), s.title]],
  ));
  lines.push("");
  lines.push(`**Historia:** ${s.statement}`);
  lines.push("");
  lines.push("**Criterios de aceptación:** ver la sección 4.");
  lines.push("");
  lines.push("**A. Diagrama de proceso de negocio**");
  lines.push("");
  s.flow.main.forEach((step, i) => lines.push(`${i + 1}. ${step}`));
  lines.push("");
  lines.push("Flujos alternos y de error:");
  lines.push("");
  for (const alt of s.flow.alt) lines.push(`- ${alt}`);
  lines.push("");
  lines.push("**B. Dependencias y precondiciones**");
  lines.push("");
  const deps = s.risks.filter((r) => r.Tipo === "Dependencia").map((r) => [r.Tipo, r.Descripcion, r.Mitigacion, r.Responsable]);
  for (const q of blockingOpen(data)) {
    deps.push([`Bloqueante ${q.ID}`, q["Pregunta o supuesto"], q["Recomendacion IA"], q["Para quien"]]);
  }
  lines.push(table(["Tipo", "Descripción", "Mitigación / recomendación", "Responsable"], deps));
  lines.push("");
  lines.push("**C. Reglas de negocio:** ver la sección 6.");
  lines.push("");
  lines.push("**D. Maquetas y prototipos**");
  lines.push("");
  lines.push(s.designNote || `Estado del diseño: ${s.design}.`);
  lines.push("");
  lines.push(table(
    ["Pantalla / componente", "Existe en el diseño", "Observaciones"],
    s.designScreens.map((d) => [d["Pantalla / componente"], d["Existe en el diseno"], d.Observaciones]),
  ));
  lines.push("");
  lines.push("### II. Especificación Técnica");
  lines.push("");
  lines.push("**A. Consideraciones de diseño de solución**");
  lines.push("");
  for (const layer of data.doc.layers) lines.push(`- ${layer}`);
  lines.push("");
  lines.push("**B. Descripción de la estructura de datos**");
  lines.push("");
  lines.push(table(
    ["Campo", "Tipo", "Obligatorio", "Descripción", "Tamaño", "Observaciones"],
    data.doc.fields.map((f) => [f.field, f.type, f.required, f.description, "Por definir", `Propuesto IA · ${f.rule}`]),
  ));
  lines.push("");
  lines.push("### III. Control documental");
  lines.push("");
  lines.push("**A. Firmas de aceptación**");
  lines.push("");
  lines.push(table(["Nombre", "RACI", "Fecha y firma"], data.doc.raci.map((r) => [r.who, r.role, "Pendiente"])));
  lines.push("");
  lines.push("**B. Control de versiones**");
  lines.push("");
  lines.push(table(
    ["Versión", "Fecha", "Realizado por", "Resumen del cambio"],
    s.revisions.map((r) => [r.Version, r.Fecha, "—", `${r.Cambio}. ${r.Motivo}`]),
  ));
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function renderReadme(records) {
  const hours = records.reduce((sum, r) => sum + r.hours, 0);
  const block = records.reduce((sum, r) => sum + r.block, 0);
  const lines = [];
  lines.push("# Wiki de descubrimiento · AgenticOS");
  lines.push("");
  lines.push("La documentación de producto (casos de uso, diagramas, arquitectura, wireframes, pruebas y KB) empieza en **[Home](Home.md)**.");
  lines.push("");
  lines.push("Propuesta de descubrimiento generada el 2026-12-17 (v1). Todo el contenido es **Propuesto IA** y no sustituye la decisión del PO.");
  lines.push("");
  lines.push(`- [Dashboard interactivo](dashboard/index.html)`);
  lines.push("- [Contexto del proyecto](proyecto.md)");
  lines.push("- [Preguntas bloqueantes abiertas](preguntas-abiertas.md)");
  lines.push("");
  lines.push(`**Totales:** ${records.length} requerimientos · ${block} preguntas bloqueantes abiertas · ${hours} h propuestas.`);
  lines.push("");
  lines.push(table(
    ["ID", "Título", "Readiness", "Estado en código", "Bloqueantes abiertas", "Horas propuestas", "Versión", "Fecha", "Wiki", "Reporte"],
    records.map((r) => [
      r.data.story.id,
      r.data.story.title,
      r.data.story.readiness,
      CODIGO_LABEL[r.data.meta.codigo],
      String(r.block),
      String(r.hours),
      "v1",
      "2026-12-17",
      `[página](requerimientos/${r.file})`,
      `[HTML](dashboard/${r.html})`,
    ]),
  ));
  lines.push("");
  lines.push("Regenerado por `node scripts/build-discovery-wiki.mjs`. No editar este índice a mano.");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function renderQuestions(records) {
  const lines = [];
  lines.push("# Preguntas bloqueantes abiertas");
  lines.push("");
  lines.push("Generado desde `wiki/data/*.json`. Solo entran preguntas con Bloquea = Sí y Estado = Abierta. Ninguna se cierra en esta versión.");
  lines.push("");
  const grouped = new Map();
  for (const record of records) {
    for (const q of blockingOpen(record.data)) {
      const area = record.data.story.questionAreas[q.ID].area;
      if (!grouped.has(area)) grouped.set(area, []);
      grouped.get(area).push({ req: record.data.story.id, title: record.data.story.title, q, slug: record.html.replace(/\.html$/, "") });
    }
  }
  if (grouped.size === 0) lines.push("No hay preguntas bloqueantes abiertas.");
  for (const area of AREAS) {
    const items = grouped.get(area);
    if (!items?.length) continue;
    lines.push(`## ${area} · ${AREA_NAMES[area]}`);
    lines.push("");
    for (const item of items) {
      lines.push(`### ${item.req} ${item.q.ID} · ${item.q.Categoria}`);
      lines.push("");
      lines.push(item.q["Pregunta o supuesto"]);
      lines.push("");
      lines.push(`- **Recomendación IA:** ${item.q["Recomendacion IA"]}`);
      lines.push(`- **Si sale mal:** ${item.q["Impacto si se decide mal"]}`);
      lines.push(`- **Responde:** ${item.q["Para quien"]}`);
      lines.push(`- **Requerimiento:** [${item.req} ${item.title}](requerimientos/${item.slug}.md)`);
      lines.push("");
    }
  }
  lines.push("Regenerado por `node scripts/build-discovery-wiki.mjs`. No editar a mano.");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function renderHtml(template, data) {
  const title = `${data.story.id} · ${data.story.title} · AgenticOS`;
  const header = `${data.story.id} ${data.story.title}`.replace(/"/g, "");
  return template
    .replaceAll("__TITLE__", escapeHtml(title))
    .replaceAll("__DOC_HEADER__", header)
    .replaceAll("__DOC_VERSION__", "v1")
    .replaceAll("__DASHBOARD__", "index.html")
    .replace("const DATA = /*__DATA__*/null;", `const DATA = ${JSON.stringify(data)};`);
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function renderDashboard(records) {
  const payload = records.map((r) => ({
    id: r.data.story.id,
    title: r.data.story.title,
    slug: r.data.meta.slug,
    codigo: r.data.meta.codigo,
    area: r.data.meta.area,
    readiness: r.data.story.readiness,
    summary: r.data.story.summary,
    hours: r.hours,
    block: r.block,
    questions: r.data.story.questions.length,
    ac: r.data.story.ac.length,
    esc: r.data.story.esc.length,
    tdd: r.data.tdd.filter((t) => t.ID.endsWith("-test")).length,
    html: r.html,
    md: `../requerimientos/${r.file}`,
    phases: Object.fromEntries(Object.keys(r.data.phaseNames).map((key) => [
      key,
      r.data.wbs.filter((w) => w.leaf && w.phase === key).reduce((sum, w) => sum + Number(w.hours), 0),
    ])),
    phaseNames: r.data.phaseNames,
    hoursByArea: Object.fromEntries(AREAS.map((area) => [
      area,
      r.data.wbs.filter((w) => w.leaf && w.area === area).reduce((sum, w) => sum + Number(w.hours), 0),
    ])),
    blocksByArea: Object.fromEntries(AREAS.map((area) => [
      area,
      blockingOpen(r.data).filter((q) => r.data.story.questionAreas[q.ID].area === area).length,
    ])),
  }));
  const proyecto = fs.readFileSync(path.join(root, "wiki", "proyecto.md"), "utf8");
  const preguntas = fs.readFileSync(path.join(root, "wiki", "preguntas-abiertas.md"), "utf8");
  return `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dashboard de descubrimiento · AgenticOS by Softvibes</title>
<style>
.viz-root { color-scheme: light; --navy:#162e50; --page:#f2f6fb; --surface-1:#fff; --surface-2:#eef3fa; --title:#182033; --text-primary:#182033; --text-secondary:#526178; --grid:#dbe4f0; --axis:#bfcee3; --border:#bfcee3; --accent:#1d4ed8; --accent-track:#d8e5fa; --good:#0aac23; --warning:#fbb315; --critical:#dc3c3d; --neutral:#9c9c9c; }
:root[data-theme="dark"] .viz-root { color-scheme: dark; --navy:#0a1628; --page:#050b16; --surface-1:#0a1628; --surface-2:#11223d; --title:#fff; --text-primary:#eef3fb; --text-secondary:#9fb0c8; --grid:#1c2f4d; --axis:#2c4468; --border:rgba(255,255,255,.1); --accent:#5aa5ff; --accent-track:#16325a; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Segoe UI", system-ui, sans-serif; }
.viz-root { background: var(--page); color: var(--text-primary); min-height: 100vh; }
.brandbar { background: var(--navy); color: #fff; }
.brandbar .in { max-width: 1280px; margin: 0 auto; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.wordmark { font-weight: 800; letter-spacing: -.03em; font-size: 20px; }
.wordmark span { color: #2EF59B; }
.by { color: #d7e3f6; font-size: 13px; }
.wrap { max-width: 1280px; margin: 0 auto; padding: 24px 24px 64px; }
h1 { font-size: clamp(26px, 3vw, 34px); margin: 0 0 8px; letter-spacing: -.02em; }
h2 { font-size: 17px; margin: 0 0 8px; }
.sub { color: var(--text-secondary); }
.row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.btn { font: inherit; font-weight: 600; background: var(--surface-1); color: var(--accent); border: 1px solid var(--accent); border-radius: 6px; padding: 8px 14px; cursor: pointer; text-decoration: none; }
.grid { display: grid; gap: 12px; }
.kpis { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }
.card { background: var(--surface-1); border: 1px solid var(--axis); border-radius: 8px; padding: 16px; }
.tile .label { color: var(--text-secondary); font-size: 12px; }
.tile .value { font-size: 30px; font-weight: 700; color: var(--accent); line-height: 1.1; }
.bars { display: flex; flex-direction: column; gap: 8px; }
.barline { display: grid; grid-template-columns: 140px 1fr 48px; gap: 8px; align-items: center; font-size: 13px; }
.track { background: var(--surface-2); border-radius: 6px; height: 12px; overflow: hidden; }
.fill { background: var(--accent); height: 100%; }
.tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--grid); margin: 20px 0 16px; overflow-x: auto; }
.tab { background: none; border: 0; border-bottom: 3px solid transparent; color: var(--text-secondary); padding: 10px 14px; cursor: pointer; font: inherit; white-space: nowrap; }
.tab[aria-selected="true"] { color: var(--accent); border-bottom-color: var(--accent); font-weight: 700; }
.filters { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0; }
input, select { font: inherit; color: inherit; background: var(--surface-1); border: 1px solid var(--border); border-radius: 6px; padding: 8px 10px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { text-align: left; padding: 8px; border-bottom: 1px solid var(--grid); vertical-align: top; }
th { color: var(--text-secondary); font-size: 12px; }
.pill { display: inline-block; border-radius: 99px; padding: 2px 8px; font-size: 12px; font-weight: 700; }
.listo { background: #e5f8ea; color: #0b6b22; }
.demo { background: #fff4d6; color: #7a5600; }
.pendiente { background: #fde8e8; color: #9d1c1c; }
:root[data-theme="dark"] .listo { background: #12321c; color: #b6f0c4; }
:root[data-theme="dark"] .demo { background: #3a2e10; color: #ffd98a; }
:root[data-theme="dark"] .pendiente { background: #3a1616; color: #ffb4b4; }
.wiki { white-space: normal; }
.wiki h1 { font-size: 26px; }
.wiki h2 { margin-top: 18px; }
.wiki h3 { font-size: 15px; margin-top: 14px; }
.wiki table { display: block; overflow-x: auto; }
.wiki code { font-size: 12px; }
.hidden { display: none; }
a { color: var(--accent); }
footer { margin-top: 28px; color: var(--text-secondary); font-size: 12px; }
@media (max-width: 720px) { .barline { grid-template-columns: 1fr; } .wrap { padding: 16px; } }
@media print { .tabs, .filters, #themeBtn { display: none; } .panel { display: block !important; } }
</style>
</head>
<body>
<div class="viz-root">
  <div class="brandbar"><div class="in">
    <div><div class="wordmark">Agentic<span>OS</span></div><div class="by">by Softvibes · Descubrimiento v1</div></div>
    <button class="btn" id="themeBtn" type="button">◐ Tema</button>
  </div></div>
  <div class="wrap">
    <p class="sub">Reporte de descubrimiento · 2026-12-17 · Propuesto IA · readiness EN REVISION</p>
    <h1>Dashboard de requerimientos</h1>
    <p class="sub">Inventario leído del repositorio AgenticOS. Las horas son propuesta de desarrollo asistido por IA, no un compromiso.</p>
    <div class="grid kpis" id="kpis"></div>
    <nav class="tabs" role="tablist">
      <button class="tab" id="t-resumen" type="button" role="tab" aria-selected="true">Resumen</button>
      <button class="tab" id="t-tabla" type="button" role="tab">Requerimientos</button>
      <button class="tab" id="t-preguntas" type="button" role="tab">Preguntas bloqueantes</button>
      <button class="tab" id="t-proyecto" type="button" role="tab">Proyecto</button>
      <button class="tab" id="t-mapa" type="button" role="tab">Mapa de la wiki</button>
    </nav>
    <section id="p-resumen"></section>
    <section id="p-tabla" class="hidden"></section>
    <section id="p-preguntas" class="hidden wiki"></section>
    <section id="p-proyecto" class="hidden wiki"></section>
    <section id="p-mapa" class="hidden"></section>
    <footer>AgenticOS by Softvibes · Dashboard local, sin red · Generado 2026-12-17</footer>
  </div>
</div>
<script>
const REQS = ${JSON.stringify(payload)};
const AREAS = ${JSON.stringify(AREA_NAMES)};
const PROYECTO = ${JSON.stringify(proyecto)};
const PREGUNTAS = ${JSON.stringify(preguntas)};
const CODIGO = ${JSON.stringify(CODIGO_LABEL)};
function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "text") n.textContent = v;
    else if (k === "html") n.innerHTML = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid) n.append(kid);
  return n;
}
function sum(list, pick) { return list.reduce((a, r) => a + pick(r), 0); }
function bars(entries) {
  const max = Math.max(1, ...entries.map((e) => e.value));
  return el("div", { class: "bars" }, entries.filter((e) => e.value > 0).map((e) => el("div", { class: "barline" },
    el("span", { text: e.label }),
    el("div", { class: "track" }, el("div", { class: "fill", style: "width:" + Math.round(e.value / max * 100) + "%" })),
    el("strong", { text: String(e.value) }))));
}
function md(text) {
  const esc = text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const lines = esc.split("\\n");
  let html = "", list = false, table = false;
  const close = () => { if (list) { html += "</ul>"; list = false; } if (table) { html += "</tbody></table>"; table = false; } };
  for (const line of lines) {
    if (line.startsWith("|")) {
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.every((c) => /^-+$/.test(c.replace(/:/g, "")))) continue;
      if (!table) { close(); html += "<table><tbody>"; table = true; }
      html += "<tr>" + cells.map((c) => "<td>" + inline(c) + "</td>").join("") + "</tr>";
      continue;
    }
    if (line.startsWith("- ")) {
      if (!list) { close(); html += "<ul>"; list = true; }
      html += "<li>" + inline(line.slice(2)) + "</li>";
      continue;
    }
    close();
    if (!line.trim()) continue;
    if (line.startsWith("### ")) html += "<h3>" + inline(line.slice(4)) + "</h3>";
    else if (line.startsWith("## ")) html += "<h2>" + inline(line.slice(3)) + "</h2>";
    else if (line.startsWith("# ")) html += "<h1>" + inline(line.slice(2)) + "</h1>";
    else html += "<p>" + inline(line) + "</p>";
  }
  close();
  return html;
}
function inline(text) {
  return text
    .replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g, '<a href="$2">$1</a>')
    .replace(/\`([^\`]+)\`/g, "<code>$1</code>")
    .replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>");
}
const hours = sum(REQS, (r) => r.hours);
const block = sum(REQS, (r) => r.block);
const ac = sum(REQS, (r) => r.ac);
const esc = sum(REQS, (r) => r.esc);
const tdd = sum(REQS, (r) => r.tdd);
const byCode = Object.fromEntries(["listo", "demo", "pendiente"].map((k) => [k, REQS.filter((r) => r.codigo === k).length]));
document.getElementById("kpis").append(
  ...[
    ["Requerimientos", REQS.length, ""],
    ["Listos en código", byCode.listo, ""],
    ["Demo o stub", byCode.demo, ""],
    ["Pendientes", byCode.pendiente, ""],
    ["Bloqueantes abiertas", block, ""],
    ["Criterios / escenarios", ac + " / " + esc, ""],
    ["Pares TDD", tdd, ""],
    ["Horas propuestas", hours + " h", ""],
  ].map(([label, value]) => el("article", { class: "card tile" }, el("div", { class: "label", text: label }), el("div", { class: "value", text: String(value) })))
);
const hoursArea = Object.keys(AREAS).map((code) => ({ label: AREAS[code], value: sum(REQS, (r) => r.hoursByArea[code] || 0) }));
const phaseKeys = [...new Set(REQS.flatMap((r) => Object.keys(r.phaseNames)))].sort();
const hoursPhase = phaseKeys.map((key) => ({ label: key + " " + (REQS.find((r) => r.phaseNames[key])?.phaseNames[key] || ""), value: sum(REQS, (r) => r.phases[key] || 0) }));
const reqArea = Object.keys(AREAS).map((code) => ({ label: AREAS[code], value: REQS.filter((r) => r.area === code).length }));
const reqPhase = phaseKeys.map((key) => ({ label: key, value: REQS.filter((r) => (r.phases[key] || 0) > 0).length }));
const qArea = Object.keys(AREAS).map((code) => ({ label: AREAS[code], value: sum(REQS, (r) => r.blocksByArea[code] || 0) }));
document.getElementById("p-resumen").append(
  el("div", { class: "grid", style: "grid-template-columns:repeat(auto-fit,minmax(280px,1fr))" },
    el("article", { class: "card" }, el("h2", { text: "Horas por área" }), bars(hoursArea)),
    el("article", { class: "card" }, el("h2", { text: "Horas por fase" }), bars(hoursPhase)),
    el("article", { class: "card" }, el("h2", { text: "Requerimientos por área principal" }), bars(reqArea)),
    el("article", { class: "card" }, el("h2", { text: "Requerimientos con horas en cada fase" }), bars(reqPhase)),
    el("article", { class: "card" }, el("h2", { text: "Preguntas bloqueantes abiertas por área" }), bars(qArea)),
    el("article", { class: "card" }, el("h2", { text: "Estado real en código" }), bars([
      { label: "Listo", value: byCode.listo },
      { label: "Demo o stub", value: byCode.demo },
      { label: "Pendiente", value: byCode.pendiente },
    ]))
  )
);
const q = el("input", { type: "search", placeholder: "Buscar id o título", "aria-label": "Buscar" });
const fArea = el("select", { "aria-label": "Área" }, el("option", { value: "", text: "Todas las áreas" }), ...Object.keys(AREAS).map((code) => el("option", { value: code, text: AREAS[code] })));
const fPhase = el("select", { "aria-label": "Fase" }, el("option", { value: "", text: "Todas las fases" }), ...phaseKeys.map((key) => el("option", { value: key, text: key })));
const fEstado = el("select", { "aria-label": "Estado" }, el("option", { value: "", text: "Todo estado" }), ...["listo", "demo", "pendiente"].map((k) => el("option", { value: k, text: CODIGO[k] })));
const fBlock = el("select", { "aria-label": "Bloqueantes" }, el("option", { value: "", text: "Con o sin bloqueantes" }), el("option", { value: "si", text: "Con bloqueantes abiertas" }), el("option", { value: "no", text: "Sin bloqueantes abiertas" }));
const holder = el("div", { style: "overflow-x:auto" });
const count = el("span", { class: "sub" });
function renderTable() {
  const term = q.value.trim().toLowerCase();
  const rows = REQS.filter((r) => {
    if (fArea.value && r.area !== fArea.value) return false;
    if (fPhase.value && !(r.phases[fPhase.value] > 0)) return false;
    if (fEstado.value && r.codigo !== fEstado.value) return false;
    if (fBlock.value === "si" && r.block === 0) return false;
    if (fBlock.value === "no" && r.block > 0) return false;
    if (term && !(r.id + " " + r.title + " " + r.summary).toLowerCase().includes(term)) return false;
    return true;
  });
  count.textContent = rows.length + " de " + REQS.length;
  holder.replaceChildren(el("table", null,
    el("thead", null, el("tr", null, ["ID", "Título", "Estado", "Área", "Bloqueantes", "Horas", "Reporte", "Wiki"].map((h) => el("th", { text: h })))),
    el("tbody", null, rows.map((r) => el("tr", null,
      el("td", { text: r.id }),
      el("td", { text: r.title }),
      el("td", null, el("span", { class: "pill " + r.codigo, text: CODIGO[r.codigo] })),
      el("td", { text: AREAS[r.area] }),
      el("td", { text: String(r.block) }),
      el("td", { text: String(r.hours) }),
      el("td", null, el("a", { href: r.html, text: "7 pestañas" })),
      el("td", null, el("a", { href: r.md, text: "Markdown" })),
    )))
  ));
}
for (const node of [q, fArea, fPhase, fEstado, fBlock]) node.addEventListener("input", renderTable);
document.getElementById("p-tabla").append(el("div", { class: "filters" }, q, fArea, fPhase, fEstado, fBlock, count), holder);
renderTable();
document.getElementById("p-preguntas").innerHTML = md(PREGUNTAS);
document.getElementById("p-proyecto").innerHTML = md(PROYECTO);
document.getElementById("p-mapa").append(el("div", { class: "card" },
  el("h2", { text: "Mapa de la wiki" }),
  el("ul", null,
    el("li", null, el("a", { href: "../proyecto.md", text: "proyecto.md" }), " — contexto, glosario, rutas y arquitectura"),
    el("li", null, el("a", { href: "../preguntas-abiertas.md", text: "preguntas-abiertas.md" }), " — bloqueantes por área"),
    el("li", null, el("a", { href: "../README.md", text: "README.md" }), " — índice maestro"),
    ...REQS.map((r) => el("li", null, el("a", { href: r.md, text: r.id + " " + r.title })))
  )
));
const panels = ["resumen", "tabla", "preguntas", "proyecto", "mapa"];
function select(id) {
  for (const key of panels) {
    document.getElementById("p-" + key).classList.toggle("hidden", key !== id);
    document.getElementById("t-" + key).setAttribute("aria-selected", key === id ? "true" : "false");
  }
  try { history.replaceState(null, "", "#" + id); } catch (e) { /* file:// puede rechazar replaceState */ }
}
for (const key of panels) document.getElementById("t-" + key).addEventListener("click", () => select(key));
document.getElementById("themeBtn").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});
const start = location.hash.slice(1);
select(panels.includes(start) ? start : "resumen");
</script>
</body>
</html>
`;
}

function main() {
  if (!fs.existsSync(templatePath)) {
    console.error("Falta la plantilla: " + templatePath);
    process.exit(1);
  }
  const template = fs.readFileSync(templatePath, "utf8");
  if (/MobilityApps|iamobilityappsinc\.com/i.test(template)) {
    console.error("La plantilla todavía menciona MobilityApps.");
    process.exit(1);
  }
  if (!template.includes("const DATA = /*__DATA__*/null;")) {
    console.error("La plantilla no conserva el marcador DATA.");
    process.exit(1);
  }
  const files = fs.readdirSync(dataDir).filter((name) => /^REQ-\d{3}\.json$/.test(name)).sort();
  if (!files.length) {
    console.error("No hay JSON en wiki/data.");
    process.exit(1);
  }
  const records = [];
  for (const name of files) {
    const file = path.join(dataDir, name);
    const data = readJson(file);
    validate(file, data);
    const expected = `${data.story?.id}.json`;
    if (name !== expected) fail(name, `el archivo debe llamarse ${expected}`);
    records.push({
      data,
      file: `${data.story.id}-${data.meta.slug}.md`,
      html: `${data.story.id}-${data.meta.slug}.html`,
      hours: data.story ? hoursOf(data.wbs || []) : 0,
      block: data.story ? blockingOpen(data).length : 0,
    });
  }
  const ids = records.map((r) => r.data.story.id);
  if (new Set(ids).size !== ids.length) errors.push("hay identificadores de requerimiento repetidos");
  if (errors.length) {
    console.error(`Validación fallida (${errors.length}):`);
    for (const error of errors) console.error(" - " + error);
    process.exit(1);
  }
  fs.mkdirSync(reqDir, { recursive: true });
  fs.mkdirSync(dashDir, { recursive: true });
  for (const record of records) {
    fs.writeFileSync(path.join(reqDir, record.file), renderRequirement(record.data));
    fs.writeFileSync(path.join(dashDir, record.html), renderHtml(template, record.data));
  }
  fs.writeFileSync(path.join(root, "wiki", "preguntas-abiertas.md"), renderQuestions(records));
  fs.writeFileSync(path.join(root, "wiki", "README.md"), renderReadme(records));
  fs.writeFileSync(path.join(dashDir, "index.html"), renderDashboard(records));
  const staleMd = fs.readdirSync(reqDir).filter((name) => /^REQ-\d{3}-.+\.md$/.test(name) && !records.some((r) => r.file === name));
  const staleHtml = fs.readdirSync(dashDir).filter((name) => /^REQ-.*\.html$/.test(name) && !records.some((r) => r.html === name));
  for (const name of staleMd) fs.unlinkSync(path.join(reqDir, name));
  for (const name of staleHtml) fs.unlinkSync(path.join(dashDir, name));
  console.log(`OK ${records.length} requerimientos · ${records.reduce((a, r) => a + r.hours, 0)} h · ${records.reduce((a, r) => a + r.block, 0)} bloqueantes`);
}

main();
