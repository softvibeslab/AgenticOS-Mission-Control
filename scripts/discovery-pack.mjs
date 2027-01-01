/** Convierte una ficha corta en el objeto DATA del reporte. Lo usa el sembrado; la fuente publicada es wiki/data. */
export const AREAS = {
  PM: "PM / Gobierno", UX: "UX/UI", IN: "Infra / DevOps", DA: "Data",
  BE: "Backend", FE: "Frontend", AN: "Android", QA: "QA", SE: "Seguridad",
};

const PHASES = {
  F0: "Descubrimiento",
  F1: "Contrato",
  F2: "Construcción",
  F3: "Verificación",
};

export function pack(spec) {
  if (spec.summary.length > 900) throw new Error(`${spec.id} resumen ${spec.summary.length}`);
  const questions = spec.questions.map((q) => ({
    ID: q.id,
    Categoria: q.cat,
    "Pregunta o supuesto": q.q,
    "Recomendacion IA": q.rec,
    "Impacto si se decide mal": q.impacto,
    "Para quien": q.who,
    "Respuesta / decision": "",
    Bloquea: q.bloquea,
    Estado: "Abierta",
  }));
  const ac = spec.ac.map((a) => ({
    ID: a.id,
    "Criterio (Dado / Cuando / Entonces)": a.text,
    Tipo: a.tipo,
    "Estado PO": "Propuesto IA",
  }));
  const esc = spec.esc.map((e) => ({
    ID: e.id,
    "AC cubiertos": e.ac,
    Tipo: e.tipo,
    "Resultado esperado": e.result,
    Datos: e.ds,
    "Nivel de prueba": e.nivel,
    "Estado PO": "Propuesto IA",
  }));
  const covered = new Map(ac.map((a) => [a.ID, []]));
  for (const row of esc) {
    for (const id of row["AC cubiertos"].split(",").map((x) => x.trim())) covered.get(id).push(row.ID);
  }
  const wbs = [];
  spec.groups.forEach((group, index) => {
    const parent = String(index + 1);
    wbs.push({ id: parent, task: group.task, area: group.area, phase: group.phase, dep: "—", leaf: false, parent: false, validation: "Pendiente", hours: "" });
    group.leaves.forEach((leaf, leafIndex) => {
      wbs.push({
        id: `${parent}.${leafIndex + 1}`,
        task: leaf.task,
        area: leaf.area || group.area,
        phase: group.phase,
        dep: leaf.dep || (leafIndex === 0 ? "—" : `${parent}.${leafIndex}`),
        leaf: true,
        parent: true,
        validation: "Pendiente",
        hours: String(leaf.hours),
      });
    });
  });
  const phases = spec.phases.map((phase) => ({ ...phase, "REQ cubiertos": spec.id }));
  return {
    generated: "2026-12-17 07:30",
    meta: { slug: spec.slug, codigo: spec.codigo, area: spec.area },
    story: {
      id: spec.id,
      title: spec.title,
      lane: "Carril Descubrimiento · propuesta sin aprobar",
      readiness: "EN REVISION",
      solicitante: "Equipo AgenticOS",
      po: "Pendiente de nombrar",
      fecha: "2026-12-17",
      design: spec.design,
      designNote: spec.designNote,
      decision_po: "Pendiente",
      summary: spec.summary,
      statement: spec.statement,
      role: spec.role,
      epics: spec.epics,
      excluded: spec.excluded,
      integrations: spec.integrations,
      roles: spec.roles,
      rules: spec.rules,
      nfr: spec.nfr,
      risks: spec.risks,
      ac,
      esc,
      ds: spec.ds.map((d) => ({ ID: d.id, Descripcion: d.text, Registros: d.n, "Validado PO": "Propuesto IA" })),
      coverage: [...covered].map(([id, list]) => ({ AC: id, Escenarios: list.join(", ") || "—", Estado: list.length ? "Cubierto" : "Hueco declarado" })),
      tests: spec.esc.map((e) => ({ Escenario: e.id, "Prueba automatizada prevista": e.test })),
      questions,
      questionAreas: Object.fromEntries(spec.questions.map((q) => [q.id, { area: q.area, why: q.why }])),
      flow: spec.flow,
      designScreens: spec.screens,
      revisions: [{ Version: "v1", Fecha: "2026-12-17", Cambio: "Reporte de descubrimiento generado", Motivo: spec.motivo }],
    },
    cps: [
      { key: "CP0", name: "Intake", status: "Completo", gate: [{ text: "Fuentes del repositorio leídas para este requerimiento", done: true }] },
      { key: "Descubrimiento", name: "Enriquecimiento", status: "Completo", gate: [
        { text: "Análisis por secciones ejecutado", done: true },
        { text: "Propuestas incorporadas al expediente por un editor", done: false },
      ] },
      { key: "Reporte", name: "Reporte de descubrimiento publicado", status: "Publicado", gate: [
        { text: "Reporte publicado en la wiki", done: true },
        { text: "Aprobación del PO: alcance, criterios, escenarios y estimación propuesta", done: false },
      ] },
    ],
    doc: {
      header: `${spec.title} — Documento de requerimientos (propuesta)`,
      raci: spec.raci,
      layers: spec.layers,
      fields: spec.fields,
    },
    phases,
    phaseNames: PHASES,
    tdd: spec.tdd.flatMap((row, index) => {
      const n = String(index + 1).padStart(2, "0");
      return [
        { ID: `T${n}-test`, "AC / REQ": row.ac, Tarea: row.test },
        { ID: `T${n}-impl`, "AC / REQ": row.ac, Tarea: row.impl },
      ];
    }),
    fase6: {
      status: "Propuesta IA",
      planning: phases.map((phase) => {
        const key = phase.Fase.split(" ")[0];
        const sum = wbs.filter((row) => row.leaf && row.phase === key).reduce((total, row) => total + Number(row.hours), 0);
        return { Fase: phase.Fase, "Horas totales (suma manual)": String(sum), "Fecha inicio": "Pendiente", "Fecha fin": "Pendiente", "Hito de salida": phase.Salida, "Aprobada por PO": "Pendiente" };
      }),
      gate: [
        { text: "El PO aprueba el desglose y las horas propuestas", done: false },
        { text: "Personas asignadas por área", done: false },
      ],
    },
    wbs,
    areas: AREAS,
    todo: spec.todo,
    sources: spec.sources,
    verify: { ran: false, items: [], result: "No se ejecutó el verificador automático de historias." },
    texts: {
      genNote: "Propuesto IA · v1 · sin aprobación del PO",
      regenNote: "Regenerado por scripts/build-discovery-wiki.mjs",
      docNote: "Documento propuesta de AgenticOS by Softvibes. No sustituye la decisión del PO.",
    },
  };
}
