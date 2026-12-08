# AgenticOS by Softvibes — Screen map and states

Design handoff · Spanish UI · Main brand system in `../DESIGN.md`

## 1. Information architecture

Desktop primary member navigation: **Inicio · Mi bóveda · Mi ruta · Mis agentes · Casos de uso · Mi podcast · Radio · Conexiones**. Open **Mi mapa** from the vault or dashboard and keep **Mi cuenta** in secondary/profile navigation. The **Mis agentes** destination contains both agent configurations and skills. Keep **Empieza aquí** available until onboarding is complete and resumable afterward. Radio is a clearly identified companion entry rather than a replacement for the home screen.

Recommended mobile shell: **Inicio · Mi ruta · Mi bóveda · Más**, with remaining areas in **Más** and the active mission easy to resume. This is a design recommendation, not a locked product decision. Use a list alternative to complex graphs and route maps.

The restricted **Operación** workspace has separate role-based navigation. Regular members never see other members' records or privileged tools.

## 2. Design priority

1. **Inicio**, returning-member and new-member states, desktop and mobile.
2. **Empieza aquí → resumen confirmado → diagnóstico → cuatro casos → primer resultado → primer audio → siguiente paso**.
3. **Mi bóveda**, ingestion states, context facts, sources, export/deletion.
4. **Mi ruta** and **Mis agentes y skills**, with a useful first mission and review loop.
5. **Mi mapa**, **Conexiones**, **Mi cuenta**, and restricted **Operación**.
6. **Radio AgenticOS**, companion home first, then daily playlist, library, production, and format.

The builder's **Ecosystem overview & activity feed** maps to Inicio. **Multi-agent ecosystem map** maps to the private context map. **Agent creation & training lab** maps to configuration and practice. “Habitat & care” is not a requirement unless reframed as a functional assistant workspace.

## 3. Core screens

| ID / Spanish screen | Main content and primary action | Required states | Delivery scope |
|---|---|---|---|
| A01 **Inicio / Tu centro de mando** | Project, stated priority, one next mission, level, four cases, audio, vault/connections, private feed. **Continuar mi misión**. | New member, returning, insufficient context, partial progress, stale context, provider unavailable. | MVP home; advanced modules appear only when available. |
| A02 **Empieza aquí** | Resumable checklist explaining the first-result journey. **Comenzar / Continuar**. | Not started, interrupted, complete, complete with explicitly deferred work. | MVP. |
| A03 **Tu cuenta y permisos** | Identity, verified-email status in connected mode, source-specific consent. **Continuar**. | Local profile, account pending verification, verified, duplicate/recovery, consent declined. | MVP; server identity belongs to connected pilot. |
| A04 **Tu presencia en redes** | Optional profile analysis, connected/available sources, pasted-data alternative. **Analizar / Omitir por ahora**. | No consent, unavailable network, missing data, sourced summary, consent revoked. | MVP guided prompts; deeper integrations later. |
| A05 **Cuéntame tu proyecto** | Empathetic guide, one clear question at a time, preserved answers. **Continuar**. | Empty, in progress, resume, validation issue, unable to infer. | MVP guided interview; richer conversation later. |
| A06 **Así entendí tu proyecto** | Editable summary, strengths/friction only when supported, explicit unknowns. **Confirmar mi resumen**. | Draft, edited, confirmed, unresolved information. | MVP. |
| A07 **Tu punto de partida** | Level, evidence, explanation, provisional/verified badge, next step. **Ver mi ruta**. | Provisional, evidence requested, verified, revised diagnosis. | MVP simple consistent rubric; advanced evidence later. |
| A08 **Tus 4 casos de uso** | Exactly four distinct relevant cards, rationale, prerequisites, deliverable. **Probar este caso**. | Insufficient context, four valid cases, access missing, manual alternative, case completed. | MVP. |
| A09 **Tu primera misión** | One chosen case, instructions, relevant source context, deliverable, review. **Empezar / Revisar resultado**. | Not started, requirements missing, in progress, draft output, failed attempt, reviewed result. | MVP practical result. |
| A10 **Tu siguiente paso** | Completion checklist, real outputs, feedback, member-selected date, owned pending work. **Guardar mi siguiente paso**. | Complete, complete with deferred items, no date yet, pending private follow-up. | MVP closure. |
| V01 **Mi bóveda** | Sources and eight context pillars, search/filter, storage location. **Agregar conocimiento**. | Empty, local only, synchronized, pending processing, partial failure, quota reached when configured. | MVP minimum package; full source management grows by phase. |
| V02 **Agregar conocimiento** | Text/JSON and supported file upload; accepted types and consent. **Guardar / Subir archivo**. | Draft, validation issue, unsupported type, received, processing, confirmed, failed. | MVP text/JSON; parsed text PDF when supported; other formats later. |
| V03 **Fuente y contexto** | Source details, extracted claims, references, version, conflicts, correction. **Corregir dato**. | Source-backed fact, labeled inference, Sin dato, conflict, source removed. | Basic review MVP; full claim inspection later. |
| V04 **Exportar / eliminar datos** | Scope selection and consequences; export status or deletion confirmation. **Exportar / Confirmar eliminación**. | Preparing, ready, expired export, failed, access denied, deletion pending/processed. | Data rights in MVP, including after premium expiry. |
| G01 **Mi mapa** | Private context graph; projects, tasks, agents, tools, sources, skills. **Explorar / Ver lista**. | Empty, filtered, node selected, planned relationship, verified connection, stale data. | Full product; simple list may precede graph. |
| G02 **Detalle de nodo** | Explanation, related items, source, evidence, useful action. **Ver fuente / Abrir misión**. | Source-backed, inference, missing data, unavailable integration. | Full product. |
| L01 **Mi ruta** | Current world, next mission, prerequisites, achievements, progress evidence. **Continuar mi misión**. | No diagnosis, route ready, mission locked by a real prerequisite, completed, recalculated. | Simple next-step route MVP; worlds/XP later. |
| L02 **Misión y evidencia** | Steps, expected result, upload/reference to evidence, reviewer state. **Entregar resultado**. | Declarado, Con evidencia, Verificado, needs revision, duplicate submission. | First result MVP; advanced verification later. |
| B01 **Mis agentes y skills** | Private agent configurations and skill library with versions and requirements. **Configurar un ayudante**. | Empty, draft, instructions ready, integration missing, test reviewed. | Full product; guided first case can use a simpler MVP flow. |
| B02 **Configura y prueba** | Task → role → context → instructions → tools/permissions → sample → review. **Probar con un ejemplo**. | Invalid setup, awaiting permission, ready to test, running, output available, failure, revised. | Full product. |
| B03 **Detalle de skill** | Instructions, niche adaptation, source/version, requirements, feedback. **Usar instrucciones**. | Document ready, requirements missing, updated version, installed integration only if verified. | Full product; never imply automatic installation. |
| C01 **Biblioteca de casos** | Searchable catalog by task, level, tools, and useful outcome. **Ver caso**. | No results, filters active, unavailable prerequisite, manual fallback. | Four cards MVP; broader library later. |
| P01 **Mi podcast** | Private episode, summary, actual duration, transcript, sources, playback/download. **Generar mi resumen / Reproducir**. | No episode, context missing, script ready, generating audio, audio ready, failed, provider unavailable. | MVP one on-demand 3–5 minute episode. |
| P02 **Prioridades para tu resumen** | Current goals and available time; what to do/delegate/defer. **Actualizar prioridades**. | Missing priority, unchanged context, updated priority, suggestions awaiting authorization. | MVP minimal priorities; recurring schedule later. |
| X01 **Conexiones** | Muse and available tools, permissions, last successful sync, recovery. **Conectar / Revisar permisos**. | Desconectado, Autorizado sin primera llamada, Conectado, Sincronización pendiente, expired/revoked, failed. | Guided pilot accurate status; live connections only in connected mode. |
| U01 **Mi cuenta** | Profile, locale/timezone, consent, privacy, exports, deletion. **Guardar cambios**. | Saved, unsaved, invalid, permission revoked, premium expired. | MVP essential settings. |
| U02 **Planes y uso** | Future confirmed entitlements and measured usage. | Unconfigured/coming later, active, expired, confirmed limit reached. | Future; no invented pricing or billing in pilot. |
| O01 **Operación del taller** | Authorized checklist, participant-approved data, pending outputs, owner and follow-up. **Revisar pendiente**. | No access, queued, assigned, retryable failure, complete, deferred. | Pilot facilitator workspace with real access control. |

## 4. Four-card anatomy

Every recommendation card must answer: **¿Qué resuelve? · ¿Por qué te sirve? · ¿Qué necesitas? · ¿Cuál es el primer paso? · ¿Qué entregarás?**. Provide a compact source link for the task that motivated the recommendation. Show readiness without implying execution. The set contains four distinct cases only after enough evidence exists.

## 5. Radio companion screens

Use the scoped warm Radio subtheme, preserving AgenticOS parent-brand identification. See `RADIO_BRIEF.md` for production and editorial rules.

| ID / Screen | Content and primary action | States | Scope |
|---|---|---|---|
| R01 **Radio / En el aire** | Most recent available broadcast or episode, title, real duration, waveform motif, Spotify action, day's rundown, three possible program blocks. **Escuchar en Spotify**. | No broadcast, previous broadcast with date, production requested, preparing, available, external service unavailable. | Companion concept; do not call stale content “today” or imply live transmission. |
| R02 **Emisión del día** | Date, ordered episodes/music, distinct icons, actual total duration when known. **Abrir en Spotify**. | Draft order, episode not ready, ready for creation, creating, partial failure, verified playlist. | Companion. Connector limitations determine editing capabilities. |
| R03 **Biblioteca** | Episodes grouped by date; block, title, measured duration, summary, delivery state. **Actualizar biblioteca / Abrir episodio**. | Empty, refreshing, current, stale, local audio only, external episode ready, failed. | Companion; search/filter as expansion. |
| R04 **Producción** | Ideas, scripts, recorded episodes, published/available entries; kind and state filters. **Nueva idea / Solicitar episodio**. | Idea, En guion, Grabado, Al aire; generation pending/failed distinct from editorial status. | Owner/authorized producer only; no auto-recording schedule implied. |
| R05 **Formato** | Morning show's eight sections, tone rules, block descriptions. **Ver plantilla**. | Read-only, authorized editing, draft changes, confirmed format. | Companion. Template editing and phrase bank are extensions. |

Radio mobile tabs: **En el aire · Biblioteca · Producción · Formato**; **Emisión del día** opens from the current broadcast. Main-app **Mi podcast** remains a distinct learning-audio destination.

## 6. Shared state language

| Situation | Spanish label/copy direction | Appropriate action |
|---|---|---|
| No context | **Aún no conocemos tu proyecto** | Cuéntame tu proyecto |
| Missing field | **Sin dato** | Agregar información |
| Local profile | **Guardado en este dispositivo** | Descargar copia |
| Deferred sync | **Sincronización pendiente** | Ver qué falta |
| Source received | **Recibido; pendiente de procesar** | Ver estado |
| Older snapshot | **Mostrando la última versión disponible** | Actualizar cuando sea posible |
| Consent absent | **Esta fuente no está autorizada** | Revisar permisos / Usar otra fuente |
| Connection not tested | **Autorizado, sin primera llamada** | Comprobar conexión |
| Draft diagnosis | **Nivel provisional** | Ver explicación / Aportar evidencia |
| Script without audio | **Guion listo; audio pendiente** | Generar audio |
| Provider unavailable | **No pudimos completar esta parte** | Reintentar / Conservar el trabajo |
| No authorization | **No tienes acceso a esta información** | Volver a mi espacio |
| Unbuilt capability | **Disponible en una próxima fase** | Continue an available task, without dead-end promises |

## 7. Pilot A versus B screen differences

**Guided mode:** show local storage, export, guided prompts, deferred synchronization, and precise follow-up. Do not show authenticated server persistence merely because a participant alias exists.

**Connected mode:** show verified account status, private server vault, successful user-scoped connection, processing jobs, and recoverable sync errors. The same Spanish navigation can serve both, while status and available actions differ.

## 8. Handoff acceptance checklist

- All core SPEC-00–14 and MVP-01–09 features map to an identified screen or technical handoff in `PRODUCT_BRIEF.md`.
- Desktop and mobile home share hierarchy; mobile never depends on dragging a graph.
- Every critical asynchronous flow has pending, success, failure, and recovery states.
- Every completion/progress claim has a data source; samples are labeled.
- Radio and personal learning podcast are visibly distinct, with honest playback/delivery states.
- Designs do not contain personal account IDs, private episode URLs, operator links, credentials, or internal infrastructure.
- Confirmed versus provisional product decisions are separated; no fake date, capacity, price, or always-on integration.
