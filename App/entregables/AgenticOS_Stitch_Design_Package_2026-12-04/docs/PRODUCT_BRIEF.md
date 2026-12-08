# AgenticOS by Softvibes — Product brief

Design specification · 4 December 2026 · English handoff, Spanish product UI

This brief describes the intended product experience. A designed screen is not evidence that its backend or integration is operational. Use `../DESIGN.md` for the main brand system, `SCREEN_MAP.md` for screen priorities and states, and `RADIO_BRIEF.md` for the distinct Radio companion module.

## 1. Product and audience

AgenticOS by Softvibes helps people in Mexico who already use AI turn real work into repeatable, supervised workflows without programming. Learning is grounded in the member's own business or professional project.

Each member has a private knowledge vault. Hermes builds a versioned context graph from that member's approved sources, interview, diagnosis, and activity. The member's own AI assistant, called Muse in the source specification, can use an authenticated integration to retrieve context, a learning route, and skills, and report progress.

The central loop is: **understand my project → choose a useful task → configure an assistant → test and review the result → record evidence → decide the next step**. Gamification makes progress understandable; useful work remains the objective. A guide character can help explain the journey. Pet feeding, care meters, and fictional agent needs are not product requirements.

## 2. Product invariants

- The context schema is common; each member's data is private and isolated.
- Diagnosis, route, recommendations, and personal podcast use a consistent version of the member's context.
- Every factual claim in context retains its source and version. Inferences are labeled; members can correct information. Unknown values remain **Sin dato**.
- Skills adapt to the member's niche and experience without changing the common context schema.
- A recommendation, a tested result, and a verified recurring automation are separate achievements.
- Connection and delivery states describe actual events. A saved script is not an audio episode, authorization is not a successful connection, and a local package is not a synchronized server vault.
- Members remain in control of connected accounts, external actions, sharing, export, and deletion.

## 3. First screen: Inicio / Tu centro de mando

Design the personal home screen first, in desktop and mobile variants. It answers **“What should I do next, and why?”**

### New member

Present a short welcome, the CTA **Cuéntame tu proyecto**, and a resumable onboarding checklist. Explain what the member will leave with: a useful task, a personal route, four relevant cases when enough context is available, and a first practical result. Use meaningful empty states for the vault, diagnosis, audio, and connections.

### Returning member

1. Current project and the priority the member actually stated.
2. A prominent **Tu siguiente paso** mission: one action, rationale, prerequisites, time estimate when known, and a completion criterion. CTA: **Continuar mi misión**.
3. Current level and evidence-backed progress, labeled **Provisional** or **Verificado** as appropriate.
4. Exactly four personalized use-case cards if diagnosis is sufficient. Otherwise, show the missing information and an action to provide it.
5. **Mi podcast** with generation state, duration, playback, and download only when an audio file exists.
6. Compact **Mi bóveda** and **Conexiones** summaries, with clear recovery actions.
7. A private activity feed of actual uploads, reviewed evidence, generated outputs, completed actions, and pending deliveries.

Avoid decorative metrics, default completion percentages, fake live activity, or generic recommendations presented as personalized.

## 4. Member journey and feature requirements

### A. Empieza aquí — Registration, consent, interview, diagnosis

Provide registration and account recovery appropriate to the chosen pilot mode. A workshop alias identifies a participant; it is not a password or access key. Connected mode requires a verified account.

Ask for source-specific consent. Social-profile analysis is optional, and declining it must not block the learning journey or lower the member's assessed capability. Do not ask for social-account passwords in an interview.

The empathetic **Cuéntame tu proyecto** guide collects the context that social profiles cannot establish: goals, strengths, friction, work, people, priorities, available tools, and useful tasks. Preserve answers across steps and interruptions. Let the member review and correct a summary before it is saved. Save the confirmed summary by default rather than requiring a permanent full transcript.

The interview precedes diagnosis. Use a single versioned rubric and explain the signals supporting a result. The proposed levels are **Explorador → Operador → Delegador → Orquestador**; labels remain configurable pending confirmation. Self-report without workflow evidence produces a provisional diagnosis. Social visibility is not evidence of orchestration skill.

The first-result journey ends with a usable context package, a real attempted use case, its result or explicit pending state, an audio episode when successfully generated, and a next step selected and dated by the member. Include feedback and a precise checklist of outstanding work.

### B. Mi bóveda — Private knowledge and context

Accept notes, project information, and supported documents. Start with text/JSON. Text PDFs require a supported, validated parser; Office files, spreadsheets, audio, and OCR are later format expansions. Explain accepted formats before upload.

Show source name, type, date, processing state, version, and relevant action. Support review, correction, export, and deletion. Processing can be pending, received, processing, confirmed, or failed; failed work must not look incorporated.

The fixed context pillars are:

1. **Identidad**
2. **Propósito**
3. **Superpoderes y fricciones**
4. **Oferta y trabajo**
5. **Personas**
6. **Proyectos y tareas**
7. **Preferencias**
8. **Aprendizaje**

Let members inspect sources, correct claims, and resolve conflicting information. Deleting a source excludes it from future context use and invalidates dependent material according to the approved retention policy. Do not promise instantaneous physical deletion from every backup.

### C. Mi mapa — Personal context and ecosystem

Create a private interactive map of projects, tasks, sources, agents, skills, and connected tools. Selecting a node opens its details, relationships, source references, verification state, and relevant action. A map connection can represent a documented relationship, a planned integration, or a verified connection; make these visually distinct.

Provide search, filters, zoom controls, keyboard access, and an equivalent list view, especially on mobile. Keep this context map distinct from the learning-world map. Do not imply cross-member knowledge sharing or that every diagram edge is an executing workflow.

### D. Mi ruta — Learning worlds, missions, and achievements

Organize learning into worlds by work area. Missions solve tasks from the member's project. Each mission includes a purpose, prerequisites, steps, relevant skill, expected deliverable, and review criterion.

Use one configurable world catalog. The source documents disagree on world names, so this package does not establish a final taxonomy. Separate earned historical achievements from the current diagnosis of capability.

Progress states are **Declarado**, **Con evidencia**, and **Verificado**. A Muse report alone is not verification. XP and completion derive from recorded events; duplicate submissions must not award duplicate progress. Keep a simple next-step route usable before advanced world visualization is implemented.

### E. Mis agentes y skills — Configuration and practice lab

Help members choose a real task, define the assistant's role, attach relevant private context, write instructions, select available tools, establish permissions and review checkpoints, test a sample, and inspect the result.

Offer skill documents adapted to the member's niche, with requirements, version, source context, and feedback. Configuration and practice do not imply foundation-model training. A skill document is not automatically installed executable code. Distinguish **Instrucciones listas**, **Requisitos pendientes**, **Conectado**, and **Prueba revisada** where relevant.

Members can refine instructions after observing a failure. Generated code is not silently installed, and private examples are not published or reused across members without permission.

### F. Casos de uso — Four recommendations and template library

When context is sufficient, recommend exactly four distinct catalog cases:

- At least two address tasks consuming the member's time.
- At least one fits the current or next learning level.
- At least one is a quick win. These categories may overlap.

Each recommendation shows the task, why it fits, the supporting context, prerequisites, required account access, first step, and expected deliverable. If information is insufficient, ask for it instead of fabricating relevance.

Offer manual or pasted-data alternatives when an integration is unavailable. Separate **Recomendado**, **Probado una vez**, and **Automatización recurrente verificada**. Include a wider searchable library in addition to the four selected cards. A pilot should enable one real use-case attempt and an exportable result.

### G. Mi podcast — Private learning guidance

The main-app MVP provides one private, on-demand, measured **3–5 minute** episode. It summarizes the project, diagnosis, four cases, and next action. Ask about priorities when missing. Provide transcript, sources/context version, playback, and download when available.

Distinguish **Guion listo**, **Generando audio**, **Audio listo**, and **No se pudo generar**. Do not show a working player for a transcript-only result. Productive planning frameworks may inform suggestions, but the UI should not claim a mathematically optimal day. Calendar edits and external delegation need the member's authorization.

Scheduled morning/afternoon/evening guidance is a later main-app capability. The separate **Radio AgenticOS** companion is described in `RADIO_BRIEF.md`; its existing source scope is a personal station, not an automatically available feature for every member.

### H. Conexiones — Muse and approved tools

Show **Desconectado**, **Autorizado, sin primera llamada**, **Conectado**, **Sincronización pendiente**, and actionable error states. A successful authenticated call establishes connection, not merely accepting permissions.

Explain what each connection can read or change, why it is useful, consent, revocation, and the last successful synchronization. Show pending requirements before a member starts a case that depends on them. Revocation should stop future access.

### I. Mi cuenta — Preferences, data rights, future plans

Include profile, language, timezone, source-specific consent, connection revocation, export, and deletion. Keep export and deletion available even if premium access expires.

Reserve an area for plans and usage, but do not invent prices, quotas, a payment provider, or plan entitlements. The pilot has no integrated billing. Commercial tiers referenced in the source require a separate confirmed plan definition before implementation.

### J. Operación — Restricted facilitator workspace

Create an authorized role for workshop checklists, participant-approved information, pending deliveries, processing status, retryable failures, responsible owner, private follow-up channel, and next action. A participant's status should show what is complete and what remains deferred.

Members cannot access operator tools or another member's information. A named team does not imply that staff are assigned or currently handling a task. Do not include privileged operator controls in the normal member navigation.

## 5. Pilot modes and release scope

### Guided pilot

Local profile and context package, resumable interview, provisional diagnosis, export, four recommendations, a real attempted case, and a first on-demand audio when generation succeeds. Incorporation into Hermes may be deferred. Display **Guardado en este dispositivo** and **Sincronización pendiente** accurately. Provide an exportable copy and a private, recoverable follow-up process for deferred deliveries.

### Connected pilot

Everything above plus verified server identity, a persistent private vault, and an authenticated user-scoped Muse call that retrieves that member's context and route. Access isolation and revocation must work before accepting real participant data.

### Subsequent full-product phases

Expand file formats, graph exploration, private adapted skills, evidence-backed missions and XP, recurring audio, companion Radio integration, and subscription/entitlements as separate capabilities. Design the full navigation now while making unavailable functions clearly unavailable or forthcoming.

The pilot date, capacity, voice provider, budget, final levels, world taxonomy, billing, and retention deadlines are configuration/decision points, not assumptions in mockups.

## 6. Radio companion and design boundary

Include a related **Radio AgenticOS** experience in the package: **En el aire**, **Biblioteca**, **Emisión del día**, **Producción**, and **Formato**. It turns a consenting owner's real briefing into spoken episodes and a daily music-and-episode playlist. Production is requested, not automatically scheduled merely because three blocks are possible.

The main product retains the black/green AgenticOS identity. Radio has a scoped warm charcoal/amber/coral/cream subtheme prescribed by its own design source. This is a companion treatment, not a global rebrand. Its extension from a personal station to a multiuser service remains a separate product and integration decision.

## 7. Technical handoff, outside the everyday UI

The application uses a Hermes application gateway and shared domain services. Muse uses a separate user-authorized MCP surface. Privileged operator tools and credentials are not the member-facing backend.

Required capabilities cover user context, route, next step, recommended cases, knowledge upload, progress reporting, processing status, private skill retrieval, and connection status. Authenticate ownership server-side for data, jobs, files, exports, and audio. Use isolated storage, versioned context snapshots, background processing, safe retries, and explicit stale/pending/error states. Treat uploaded documents as untrusted data rather than executable instructions.

An operation is complete only when its persisted artifact can be read by its owner and denied to other users, and the requested workflow works. A preview, status message, or successful request alone is insufficient.

## 8. Design deliverables and acceptance

- Responsive home for new and returning members, then the complete onboarding-to-first-result journey.
- Connected screen system for vault, map, route, lab, cases, audio, connections, account, restricted operations, and the Radio companion.
- Empty, loading, processing, success, permission-denied, disconnected, failed, stale, and unavailable-capability states.
- Spanish interface copy, real reading hierarchy, keyboard navigation, visible focus, adequate contrast, and reduced-motion support.
- Clearly labeled sample data. No actual personal accounts, production credentials, private episode links, participant details, or internal infrastructure in previews.
- Handoff distinguishes designed screens, local prototype behavior, and capabilities requiring backend integration.

## 9. Requirement traceability

| Source requirement | Coverage |
|---|---|
| SPEC-00 Vision | Product, audience, invariants, truthful scope |
| SPEC-01 Architecture | Gateway/domain services and separate user integration |
| SPEC-02 Vault | Private sources, supported formats, ingestion, export, deletion |
| SPEC-03 Context graph | Eight pillars, evidence, versions, corrections, private map |
| SPEC-04 User MCP | Connections, scoped identity, capabilities, status |
| SPEC-05 Diagnosis | Versioned rubric, provisional/verified level, evidence |
| SPEC-06 Guide | Interview, confirmed summary, resume, correction |
| SPEC-07 Skills | Niche adaptation, versions, requirements, practice lab |
| SPEC-08 Gamification | Worlds, missions, earned skills, event-backed progress |
| SPEC-09 Cases | Four relevant cases, reproducible catalog, real first result |
| SPEC-10 Podcast | Private real audio, priorities, later recurrence |
| SPEC-11 Pilot | Guided/connected modes, checklist, deferred delivery |
| SPEC-12 Monetization | Future plans, pilot without billing, continuing data rights |
| SPEC-13 Privacy | Consent, isolation, permissions, deletion, safe content handling |
| SPEC-14 Operation | Restricted facilitator role, ownership, delivery evidence |
| MVP-01 | Registration, alias vs authenticated identity, recovery |
| MVP-02 | Optional social analysis, sources, missing-data fallback |
| MVP-03 | Interview before diagnosis, confirmed reusable summary |
| MVP-04 | Single explainable diagnosis rubric, saved signals |
| MVP-05 | Reviewable/exportable context package, processing state |
| MVP-06 | Verified user connection or explicit deferred synchronization |
| MVP-07 | Four relevant distinct cards, one practical attempt |
| MVP-08 | Actual private audio, measured 3–5 minute duration |
| MVP-09 | Completion checklist, feedback, dated next action, owned follow-up |

## 10. Source basis and unresolved alignment

Prepared from the app specification, Hermes validation, app design brief, and the four Radio product documents supplied with the project. These are product-design sources, not a fresh verification of deployed systems.

The main-app podcast and personal Radio station have different audiences, durations, cadence, and playback surfaces. Preserve both scopes explicitly. The core world names and diagnosis scoring disagree across earlier sources; use configurable labels and a single rubric contract, without silently choosing a final scoring system. Radio's warm palette belongs only to its companion views. Access to Radio for all members, integration permissions, provider choices, and commercial packaging remain to be defined.
