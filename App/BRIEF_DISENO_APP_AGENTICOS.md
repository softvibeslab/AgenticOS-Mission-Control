# Brief de diseño — AgenticOS by Softvibes

Preparado el 4 de diciembre de 2026 a partir de `spec.md` y `validacionhermes.md`. Traduce los requisitos a vistas y flujos de producto; no acredita funciones implementadas ni sustituye las decisiones pendientes de los documentos originales.

## Respuesta a “Which view should we design first?”

Seleccionar **4. Ecosystem overview & activity feed**, **2. Multi-agent ecosystem map** y **3. Agent creation & training lab**. La primera pantalla a diseñar es la 4, convertida en un centro de mando personal.

En **Something else…**, pegar:

> Start with a Personal AI Command Center combining a learning dashboard, private knowledge vault, and guided onboarding. Include the ecosystem map and agent configuration lab as connected views. The home screen should prioritize the user's next real-world mission, four personalized use cases, evidence-based progress, a personal podcast, and the actual Muse/Hermes connection status. Design the full AgenticOS by Softvibes journey described in the attached product brief, with Spanish UI copy.

La opción 1, “Main agent habitat & care”, solo tendría sentido si se redefine como el espacio de trabajo del asistente. Las especificaciones describen aprendizaje aplicado, contexto privado y delegación; no establecen mecánicas de alimentación o cuidado de mascotas.

## Prompt completo para el diseñador o constructor

Design the complete product experience for **AgenticOS by Softvibes**, starting with a **Personal AI Command Center**. Use Spanish for all user-facing copy. Create a responsive web application for people in Mexico who already use AI and want to delegate real business tasks without programming.

### Product concept

Each member has a private knowledge vault. Hermes uses that vault to build a versioned personal context graph. The member's own AI assistant, called Muse in the specification, can connect through an authenticated user MCP integration to retrieve context, learning routes, and skills, and report progress.

The experience connects understanding the user's project, choosing useful work, learning through practice, configuring agents, reviewing results, and earning skills through real accomplishments. A friendly guide or character can support the visual experience. Its role is to help the member understand and complete work.

The context schema is shared across members; their personal data remains separate. Diagnosis, recommendations, routes, and podcasts use the same version of each member's context.

### First screen: Inicio / Tu centro de mando

Design two home states: a new member with incomplete onboarding and a returning member with sufficient context.

For a returning member, use this hierarchy:

1. Current project and the user's stated priority.
2. A prominent **Tu siguiente paso** card: one actionable mission, why it matters, prerequisites, and a clear completion criterion. Primary CTA: **Continuar mi misión**.
3. Current learning level and real progress, with a visible provisional or verified status.
4. Exactly four personalized use-case cards when sufficient context exists. If information is missing, ask for it instead of filling cards with invented recommendations.
5. A personal podcast card with generation status, playback, and download when audio exists.
6. A compact overview of the private vault and Muse/Hermes connection, with plain-language status and recovery actions.
7. A personal activity feed showing actual uploads, completed steps, reviewed evidence, generated outputs, and pending work.

For a new member, prioritize **Cuéntame tu proyecto** and the onboarding checklist. Leave unfinished areas in useful empty states with an explanation and next action.

### Complete navigation and connected screens

**1. Empieza aquí — Guided onboarding**

Registration, identity and consent; optional social-profile analysis; an empathetic interview called **Cuéntame tu proyecto**; a user-confirmed summary; diagnosis; a personal context package; four recommendations; a first practical result; a first podcast; and a concrete next step chosen and dated by the member. The interview precedes the diagnosis. Preserve answers across steps and support resuming. Declining social access must not block the journey.

**2. Mi bóveda — Private knowledge vault**

Add and review notes, project information, and supported documents. Start with text/JSON; text PDFs require supported parsing, while additional formats belong to later phases. Show ingestion status, sources, versions, errors, export, and deletion. Display these eight fixed context pillars: **Identidad; Propósito; Superpoderes y fricciones; Oferta y trabajo; Personas; Proyectos y tareas; Preferencias; Aprendizaje**. Missing fields remain **Sin dato**. Let members correct facts and confirm summaries.

**3. Mi mapa — Personal ecosystem and context map**

An interactive private map of context, projects, tasks, agents, skills, and connected tools, with a usable list alternative on mobile. Selecting a node opens its details, source references, relationships, and relevant action. Distinguish sourced facts from inferences. Keep the member's context map distinct from the learning-world map. The ecosystem visualization must not imply that personal vaults are shared or that every displayed connection is operational.

**4. Mi ruta — Learning worlds and missions**

Organize learning around real project tasks, with prerequisites, next actions, skills, and achievements. Proposed level names are **Explorador → Operador → Delegador → Orquestador**; keep them configurable pending confirmation. Use a single configurable world catalog because the existing documents and prototype disagree about world names. Record progress as **Declarado**, **Con evidencia**, or **Verificado**. XP and completion indicators must come from actual events and avoid duplicate rewards. Keep earned achievements distinct from the current diagnosis of capability.

**5. Mis agentes y skills — Configuration and practice lab**

Help members choose a task, define an agent's role, attach relevant context, write instructions, choose available tools, establish permissions and review checkpoints, test a sample, and inspect the output. Provide private skills adapted to the member's niche, with requirements and versions. Here, training means configuration, feedback, and practice. Do not imply that this flow trains a foundation model or installs executable code automatically. A skill document and an installed executable integration have different states.

**6. Casos de uso — Personalized recommendations and template library**

Show exactly four recommendations after sufficient diagnosis: at least two address time-consuming tasks, at least one matches the member's level or the next level, and at least one provides a quick win; categories can overlap. Each card contains the task, why it was recommended, supporting context, required tools/access, first step, and expected deliverable. Offer manual or pasted-data alternatives when integrations are unavailable. Distinguish **Recomendado**, **Probado una vez**, and **Automatización recurrente verificada**. Include a library view beyond the four recommended cards.

**7. Mi podcast — Personal audio guidance**

For the MVP, design one private on-demand episode with an actual 3–5 minute audio output, playback, transcript, and download. It summarizes the project, diagnosis, four cases, and next action. Ask about priorities when missing and allow the member to update them. Separate script-ready, generating, audio-ready, and failed states. Morning, afternoon, and evening recurring episodes are later-phase capabilities. Productivity methods such as Eisenhower, time boxing, Pomodoro, Pareto, and design thinking may inform suggestions; do not label schedules mathematically optimal. Calendar edits and external delegation require the user's authorization.

**8. Conexiones — Muse and connected tools**

Show **Desconectado**, **Autorizado, sin primera llamada**, **Conectado**, **Sincronización pendiente**, and recoverable error states. Mark a connection as working only after a successful authenticated call. Explain consent, available permissions, revocation, and last successful sync. The workshop identifier is a label, not an access credential. Account access comes from authentication.

**9. Mi cuenta — Privacy, data, and future plans**

Include profile preferences, timezone, per-source consent, connection revocation, export, and deletion. Exports and deletion remain accessible after premium access expires. Reserve an area for future plans and usage, but do not invent prices, allowances, or a payment provider. The pilot has no integrated billing. The source references a DBY/DWY/DFY plan document that is not present in this App folder; commercial details require that source before implementation.

**10. Operación — Restricted facilitator workspace**

Provide a separate authorized role for workshop completion checklists, participant-approved information, pending deliveries, job status, retryable failures, assigned owners, and follow-up channels. Regular members cannot access operator tools or other members' information. Do not imply that a named squad is already assigned or operational.

### Pilot modes and truthful product states

Design both variants without treating them as equivalent:

- **Guided pilot:** local context package, exportable copy, guided prompts, local diagnosis, recommendations, and on-demand audio when available. Hermes incorporation may be deferred. Show **Guardado en este dispositivo** and **Sincronización pendiente** accurately, and provide a private follow-up mechanism.
- **Connected pilot:** authenticated server account, persistent private vault, and a successful user-scoped MCP request that retrieves the member's context and route.

Design the full navigation now, then implement in phases. Prioritize the complete first-result journey before advanced gamification, recurring podcasts, and billing. Keep pilot date, capacity, final level names, prices, provider budgets, and retention deadlines configurable until decided.

### Technical handoff requirements

The app accesses a Hermes application gateway and domain services. The user's Muse accesses a separate user-authorized MCP surface backed by the same services. The existing privileged operator bridge is not the member-facing backend, and operator credentials must never appear in browser code.

Support user-scoped context, route, next-step, recommended-case, knowledge-upload, progress-reporting, job-status, skill-read, and connection-status operations. Authenticate ownership on the server for all reads, writes, files, exports, and jobs. Use isolated storage and authorization, versioned context snapshots, background processing, safe retries, and clear pending/error states. Treat uploaded documents as untrusted content rather than executable instructions.

Separate source deletion, derived-data invalidation, and backup retention according to the policy ultimately approved. Support unavailable providers without inventing successful results. Technical implementation details belong in the handoff, while the product UI explains the user's status and available next action in plain Spanish.

### Expected design output

Deliver the home screen first, with desktop and mobile layouts, followed by the linked onboarding-to-first-result journey and the remaining navigation. Include empty, loading, processing, disconnected, permission-denied, failed, and successful states. Use clearly labeled sample data in previews. Distinguish designed screens, local prototype functionality, and capabilities requiring backend integration.

## Trazabilidad del alcance

| Requisitos de origen | Cobertura en el brief |
|---|---|
| SPEC-00 / SPEC-01 | Concepto, primera pantalla y arquitectura de integración |
| SPEC-02 / SPEC-03 | Bóveda, ocho pilares, grafo, fuentes y versiones |
| SPEC-04 | Conexiones, identidad y MCP de usuarios |
| SPEC-05 / SPEC-06 | Entrevista, resumen confirmado y diagnóstico |
| SPEC-07 | Laboratorio y skills privadas adaptadas al nicho |
| SPEC-08 | Ruta, mundos, misiones, XP y evidencia |
| SPEC-09 | Cuatro recomendaciones y catálogo |
| SPEC-10 | Podcast real bajo demanda y evolución recurrente |
| SPEC-11 | Pilotos guiado/conectado y cierre del taller |
| SPEC-12 | Planes futuros, derechos de datos y precios pendientes |
| SPEC-13 | Consentimiento, aislamiento, permisos, exportación y borrado |
| SPEC-14 | Operación restringida, responsables y seguimiento |
| MVP-01 a MVP-09 | Registro → redes opcionales → entrevista → diagnóstico → paquete → conexión/diferido → cuatro casos → audio → siguiente paso |

Este brief cubre los módulos de producto documentados. Los dos archivos de origen siguen siendo la referencia para contratos, pruebas, estimaciones y decisiones técnicas pendientes.
