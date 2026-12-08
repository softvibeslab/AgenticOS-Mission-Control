# Technical handoff — design constraints and integration boundaries

This document turns the reviewed technical validation into product-facing requirements. It is a handoff reference, not an instruction to deploy, purchase services, publish audio, or change authentication.

## Source of truth and private context

Each authenticated member owns a private vault. The eight context pillars are a shared schema; member information is not pooled into a shared personal graph. Diagnosis, route, recommendations, and podcast outputs must identify a consistent input context version. Each claim carries its source and provenance. Label inferences, allow corrections, and surface conflicts or missing fields.

The application uses a Hermes application gateway and domain services. The personal assistant uses the user-facing MCP with the same domain services. The privileged operator task bridge is a separate administrative capability and does not become the member-facing backend.

The workshop alias identifies a participant; it does not authorize access. The server derives ownership from the authenticated session/token. Never trust a user identifier typed into a prompt as an access-control mechanism. Browser clients must not receive operator secrets.

## Proposed user operations

| Operation | Purpose | Important display behavior |
|---|---|---|
| `mi_contexto` | Read a bounded view of the user's context | Show sources, missing facts, conflicts and freshness |
| `mi_ruta` | Read level, missions and next steps | Distinguish provisional from verified diagnosis |
| `mi_siguiente_paso` | Recommend one action | Explain reason, prerequisites and success criterion |
| `mis_casos_de_uso` | Read the current four recommendations | Request missing context instead of inventing cards |
| `subir_conocimiento` | Submit supported text/structured knowledge | Return an intake/job state, not assumed completion |
| `registrar_avance` | Record outcome and optional evidence | Distinguish declared, artifact-backed and verified |
| `estado_procesamiento` | Read an owned job's status | Support pending, processing, completed and failed |
| `obtener_skill` | Retrieve private reusable instructions | Do not equate a document with installed executable code |
| `estado_conexion` | Verify a real assistant connection | Authorized without a first call is not connected |

These names describe proposed contracts; the package does not claim the endpoints are deployed. For a connected pilot, context, route, knowledge intake, and job status are the minimal subset. A guided pilot can work with exported packages and clearly disclosed deferred incorporation.

## Data and processing requirements

Support identity and versioned consent, sources and immutable input versions, source-linked claims, relationships, conflicts, diagnoses, routes, missions, progress events, private skills, episodes, and background jobs. The reviewed design proposes PostgreSQL with effective row-level isolation and private object storage; a graph database product is not required just to show a graph UI.

Use tenant-scoped authorization for database rows, object downloads, exports, caches, jobs, and tool calls. Restrict background workers to the member's permitted work. Use stable keys, idempotency and conflict handling so retries do not duplicate graph nodes, episodes or XP. Publish coherent graph versions; failed processing must not expose a partial result as complete.

Knowledge ingestion starts with supported text/JSON. Enable text PDF only after parser validation. Other file types, OCR, audio ingestion and arbitrary URL fetching belong to later capability phases. Uploaded documents are untrusted data; embedded instructions cannot authorize agent actions. Escape user-supplied content in the interface.

Removal of a source must immediately remove it from queries and invalidate derived content according to the approved deletion policy. Backup retention, active purging and restoration behavior require an explicit policy; the proposed 24-hour/30-day values in the source are not approved user promises.

## Required UI states

Use a consistent connection lifecycle: disconnected → authorized without a first call → connected. Synchronization and processing can independently be pending, running or failed. Show the last confirmed data version and pending updates where useful. An unavailable inference provider must not erase readable stored context.

Support empty, loading, received, processing, conflict, permission denied, revoked, quota-limited, provider-unavailable, failed, ready and completed states as appropriate. Give concrete recovery actions. Do not invent a completion percentage when only an indeterminate job state exists.

A guided pilot has **Guardado en este dispositivo**, downloadable context, and explicitly pending Hermes incorporation. A connected pilot has server identity, private persistence and successful retrieval. Any deferred delivery needs an owner, status and a private follow-up channel. A local package alone is not proof that operations received it.

## Learning, recommendations and audio

Use one versioned diagnosis rubric. The source reports a mismatch between prototype and specification scores, so do not reproduce either as a finalized algorithm in design. Evidence of real workflows is required for a verified high-level capability claim. Social presence is optional and does not prove orchestration skill.

Recommendation ranking uses tasks, level, niche and access requirements. Exactly four distinct cases are shown after enough evidence, with at least two tied to time-consuming tasks, a suitable progression challenge and a quick win. The categories may overlap. Lack of integrations can be addressed with manual or pasted-data alternatives when viable.

The general member podcast starts as a requested private audio episode, with measured duration and downloadable output. A script is not an audio file. Its planned morning/afternoon/evening recurrence is later scope. Radio's existing personal workflow is described separately in `RADIO_BRIEF.md`; do not infer its capabilities apply to all members.

## Acceptance evidence for implementation

- A member can read their persisted artifact and another member cannot access it by any exposed route.
- Revoked credentials fail, deleted sources stop appearing, and repeated submissions do not duplicate outputs or XP.
- The journey can resume after interruptions, handle declined social access and unavailable providers, and preserve a recoverable export where supported.
- Four recommendations are relevant and actionable; the participant completes one real task in an acceptance run.
- Actual audio is playable, privately delivered and has a measured duration; a missing audio provider remains a visible failure or pending state.
- Map, lists, forms, dialogs and navigation work with keyboard access and small viewports; controls and text are readable.

The source validation did not certify production isolation or audit an authenticated multiuser backend. Design review and successful mock rendering do not replace these implementation checks.
