/** Shared field definitions; no credentials or database access in this module. */
export const CONTEXT_NOTICE_VERSION = "contexto-piloto-2026-12-05-v1";
export const CONTEXT_NOTICE = "Autorizo guardar estas respuestas en mi cuenta de AgenticOS para retomar la entrevista y construir mi contexto. No autoriza análisis de redes ni compartirlo con asistentes externos.";
export const steps = ["Tu perfil", "Tu proyecto", "Tu trabajo", "Cómo aprendes", "Revisa y confirma"];
export const fields = [
  { key: "preferredName", label: "¿Cómo te gusta que te llamen?", step: 0, max: 80, required: true },
  { key: "role", label: "¿A qué te dedicas?", step: 0, max: 300 },
  { key: "timezone", label: "Zona horaria", step: 0, max: 80, required: true },
  { key: "workshopCode", label: "Código de taller (opcional)", step: 0, max: 80 },
  { key: "projectName", label: "¿Cómo se llama tu proyecto?", step: 1, max: 160, required: true },
  { key: "goal", label: "¿Qué quieres lograr con este proyecto?", step: 1, max: 1500, required: true },
  { key: "offering", label: "¿Qué ofreces o qué trabajo realizas?", step: 1, max: 1500 },
  { key: "audience", label: "¿A quién ayudas o con quién trabajas? Describe roles, no datos personales.", step: 1, max: 1500 },
  { key: "strengths", label: "¿Qué haces bien y quieres aprovechar?", step: 2, max: 1500 },
  { key: "frictions", label: "¿Qué te quita tiempo o te cuesta resolver?", step: 2, max: 1500 },
  { key: "task", label: "Elige una tarea concreta que te gustaría mejorar", step: 2, max: 1500, required: true },
  { key: "tools", label: "¿Qué herramientas utilizas hoy?", step: 3, max: 1500 },
  { key: "preferences", label: "¿Cómo prefieres trabajar y qué límites debe respetar tu asistente?", step: 3, max: 1500 },
  { key: "learning", label: "¿Qué has probado con IA y qué te gustaría aprender?", step: 3, max: 1500 },
] as const;
export type FieldKey = typeof fields[number]["key"];
export type Answers = Record<FieldKey, string>;
export type ContextState = {
  draft: Answers; confirmed: Answers | null; step: number; revision: number;
  confirmedVersion: number; updatedAt: string | null; confirmedAt: string | null;
  consentVersion: string | null;
};
export function emptyAnswers(): Answers {
  return Object.fromEntries(fields.map(f => [f.key, f.key === "timezone" ? "America/Mexico_City" : ""])) as Answers;
}
export function emptyContext(): ContextState {
  return { draft: emptyAnswers(), confirmed: null, step: 0, revision: 0, confirmedVersion: 0, updatedAt: null, confirmedAt: null, consentVersion: null };
}
export const pillars: { id: string; title: string; keys: FieldKey[] }[] = [
  { id: "identidad", title: "Identidad", keys: ["preferredName", "role"] },
  { id: "proposito", title: "Propósito", keys: ["goal"] },
  { id: "superpoderes", title: "Superpoderes y fricciones", keys: ["strengths", "frictions"] },
  { id: "oferta", title: "Oferta y trabajo", keys: ["offering"] },
  { id: "personas", title: "Personas", keys: ["audience"] },
  { id: "proyectos", title: "Proyectos y tareas", keys: ["projectName", "task"] },
  { id: "preferencias", title: "Preferencias", keys: ["tools", "preferences", "timezone"] },
  { id: "aprendizaje", title: "Aprendizaje", keys: ["learning"] },
];
export class ContextInputError extends Error {}
export type SaveContext = { action: "draft" | "confirm"; answers: Answers; step: number; revision: number; consent: true; noticeVersion: string };
function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
export function parseContextInput(value: unknown): SaveContext {
  if (!record(value) || Object.keys(value).some(k => !["action", "answers", "step", "revision", "consent", "noticeVersion"].includes(k))) throw new ContextInputError("Solicitud no válida.");
  if (value.consent !== true || value.noticeVersion !== CONTEXT_NOTICE_VERSION) throw new ContextInputError("Revisa y autoriza el guardado de tu contexto antes de continuar.");
  if (value.action !== "draft" && value.action !== "confirm") throw new ContextInputError("Acción no válida.");
  if (!Number.isSafeInteger(value.revision) || (value.revision as number) < 0) throw new ContextInputError("Versión no válida.");
  if (!Number.isInteger(value.step) || (value.step as number) < 0 || (value.step as number) >= steps.length) throw new ContextInputError("Paso no válido.");
  if (!record(value.answers) || Object.keys(value.answers).some(k => !fields.some(f => f.key === k))) throw new ContextInputError("Respuestas no válidas.");
  const answers = emptyAnswers();
  for (const field of fields) {
    const text = value.answers[field.key];
    if (typeof text !== "string" || text.length > field.max) throw new ContextInputError(`${field.label}: máximo ${field.max} caracteres.`);
    answers[field.key] = text.trim();
    if (value.action === "confirm" && "required" in field && !answers[field.key]) throw new ContextInputError(`Falta completar: ${field.label}`);
  }
  if (answers.timezone) {
    try { new Intl.DateTimeFormat("es-MX", { timeZone: answers.timezone }); }
    catch { throw new ContextInputError("Selecciona una zona horaria válida."); }
  }
  return { action: value.action, answers, step: value.step as number, revision: value.revision as number, consent: true, noticeVersion: CONTEXT_NOTICE_VERSION };
}
