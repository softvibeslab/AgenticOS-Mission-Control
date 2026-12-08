/**
 * DATOS DE EJEMPLO. Nothing here comes from Hermes or the member's vault.
 * Every screen that renders this data shows the "Datos de ejemplo" badge.
 * Replace with calls to the Hermes gateway (mi_contexto, mi_ruta, mis_casos_de_uso…).
 */

export type LevelStatus = "completado" | "en_curso" | "proximo" | "bloqueado";

/** Levels adopted from the Stitch "Mi ruta" layout (Roger, 4-dic-2026). Labels stay configurable. */
export const levels: { id: string; name: string; description: string; done: number; total: number; status: LevelStatus }[] = [
  { id: "curioso", name: "Curioso", description: "Preguntas sueltas y respuestas genéricas. Empiezas a usar la IA, pero aún no conoce tu contexto.", done: 3, total: 3, status: "completado" },
  { id: "con-contexto", name: "Con contexto", description: "Le das contexto real de tu negocio. Tu asistente ya te conoce y te da claridad.", done: 1, total: 4, status: "en_curso" },
  { id: "autonomo", name: "Autónomo", description: "La IA ejecuta tareas complejas sin que estés presente. Aquí empieza el retorno real.", done: 0, total: 4, status: "proximo" },
  { id: "ecosistema", name: "Ecosistema", description: "Varios agentes coordinándose entre sí para resolver retos que nadie abordaría solo.", done: 0, total: 5, status: "bloqueado" },
];

export const member = {
  name: "Ana López",
  firstName: "Ana",
  email: "ana.lopez@gmail.com",
  alias: "ag-ana-0412",
  project: "Consultoría de marca para restaurantes en Guadalajara",
  priority: "Responder más rápido a clientes nuevos",
  level: { name: "Con contexto", index: 1, provisional: true, basis: "Basado en tu entrevista y 1 resultado revisado" },
};

export const activeMission = {
  title: "Junta tu correo, WhatsApp e Instagram en una sola bandeja",
  why: "Porque dijiste que tardas 2 días en responder a clientes nuevos.",
  minutes: 25,
  done: "Listo cuando revises 1 resumen generado con mensajes reales.",
  steps: [
    { label: "Plantilla de diagnóstico", state: "listo" as const },
    { label: "Conecta tus canales", state: "falta 3" as const },
  ],
};

export const useCases = [
  { tag: "Ahorra tiempo", title: "Respuestas a cotizaciones", why: "Respondes en minutos con tus precios base.", firstStep: "Sube 1 ejemplo de correo real.", deliverable: "Borrador listo para enviar.", readiness: { label: "Listo para probar", tone: "verde" as const } },
  { tag: "Victoria rápida", title: "Resumen semanal de clientes", why: "Evitas perder seguimientos.", firstStep: "Conecta tu bandeja de correo.", deliverable: "Lista de pendientes cada lunes.", readiness: { label: "Falta acceso al correo", tone: "aviso" as const } },
  { tag: "Tu nivel", title: "Calendario de publicaciones", why: "Mantienes presencia sin improvisar.", firstStep: "Define 3 temas de tu consultoría.", deliverable: "Parrilla mensual con textos.", readiness: { label: "Probado una vez", tone: "neutro" as const } },
  { tag: "Ahorra tiempo", title: "Propuestas desde notas de reunión", why: "Conviertes minutas en alcances claros.", firstStep: "Pega tus notas de la última llamada.", deliverable: "Documento estructurado por fases.", readiness: { label: "Listo para probar", tone: "verde" as const } },
];

export type SourceState = "procesado" | "procesando" | "pendiente" | "fallido";
export const vault = {
  sources: 12,
  pillarsActive: 4,
  /** The 8 fixed context pillars of the spec (common schema for every member). */
  pillars: [
    { id: "identidad", name: "Identidad", state: "completo" },
    { id: "proposito", name: "Propósito", state: "completo" },
    { id: "superpoderes", name: "Superpoderes y fricciones", state: "falta" },
    { id: "oferta", name: "Oferta y trabajo", state: "completo" },
    { id: "personas", name: "Personas", state: "completo" },
    { id: "proyectos", name: "Proyectos y tareas", state: "falta" },
    { id: "preferencias", name: "Preferencias", state: "sin_dato" },
    { id: "aprendizaje", name: "Aprendizaje", state: "sin_dato" },
  ] as { id: string; name: string; state: "completo" | "falta" | "sin_dato" }[],
  recent: [
    { name: "BrandBook 2026.pdf", when: "Hoy, 09:42", state: "procesado" as SourceState },
    { name: "Informe ejecutivo.docx", when: "Ayer", state: "procesado" as SourceState },
    { name: "Notas de reunión con clientes.txt", when: "Hace 2 días", state: "pendiente" as SourceState },
  ],
};

export const marketplace = [
  { kind: "Template", plan: "Gratis · Comunidad", title: "Asistente de análisis de presencia digital", description: "Revisa tus redes, tu perfil de Google y tu sitio, compáralos con tu competencia y te entrega 5 mejoras priorizadas." },
  { kind: "Integración", plan: "Premium", title: "Conector WhatsApp Business + CRM", description: "Sincroniza conversaciones, califica prospectos y registra seguimientos en tu CRM." },
  { kind: "Template", plan: "Gratis · Comunidad", title: "Generador de propuestas desde minutas", description: "Convierte notas de reunión en propuestas comerciales con alcance, tiempos y entregables." },
  { kind: "Integración", plan: "Premium", title: "Sincronización con Google Workspace", description: "Conecta Drive, Calendar y Gmail para que tus agentes organicen archivos y agenden por ti." },
] as const;

export const recentActivity = [
  { text: "Subiste «Menú 2026.pdf» — procesado", when: "Hoy, 09:42" },
  { text: "Revisaste el resultado de «Respuestas a cotizaciones»", when: "Ayer, 18:15" },
  { text: "Se generó tu audio semanal", when: "Lun, 08:00" },
];
