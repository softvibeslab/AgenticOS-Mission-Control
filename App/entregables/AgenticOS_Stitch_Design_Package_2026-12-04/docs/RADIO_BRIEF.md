# Radio AgenticOS — Companion module

Design handoff · Spanish UI · Private personal station concept

## Purpose and relationship to the main app

Radio AgenticOS turns an owner's real daily briefing into a warm personal radio experience: spoken **La Colmena** episodes interleaved with songs from the owner's approved music sources in a daily Spotify playlist. Mood comes before information; each capsule gives one useful idea and a practical next step.

The supplied Radio documents describe an existing personal workflow using Muse, a workspace, and Spotify. This package has not independently verified that workflow. It must not be presented as an already deployed multiuser AgenticOS feature. The designs can represent its intended companion experience and future integration.

This module is distinct from the main app's MVP **Mi podcast**, which provides one private on-demand learning summary of 3–5 minutes. Radio has its own editorial blocks, episode lengths, music rundown, and external listening destination.

## Visual direction

Keep the parent name **AgenticOS by Softvibes** recognizable. Use a scoped Radio subtheme inspired by a warm studio at night: charcoal-brown surfaces, amber and coral accents, cream text, restrained soft light, rounded cards, and a subtle waveform/equalizer motif. Main-app black/green tokens remain unchanged.

Use a readable, compatible type system with expressive station headings and a clear sans-serif for lists. The source does not specify an exact Radio font family or hex palette; final tokens are a design treatment to validate. Motion should be optional and never imply a live audio signal when nothing is playing.

## Audience, roles, and permissions

- **Owner/listener:** requests episodes, approves sources and formats, listens, and controls sharing.
- **Muse/authorized producer:** gathers permitted context, prepares a script, generates audio, delivers the episode, and assembles an approved playlist.
- **Hermes/AgenticOS:** may supply approved project and task context.

Do not expose personal source accounts, private playlist IDs, voice-provider IDs, or internal production paths. If the module later serves many members, each station, source, script, audio file, and playlist relationship needs owner-specific authorization.

## Program blocks

| UI title | Character | Source duration target |
|---|---|---|
| **La Colmena al Despertar** | Encouraging start, mood first, one priority and manageable next actions | Approximately 6–7 minutes |
| **La Colmena al Mediodía** | How the day is going, useful information, adjustments, practical plan | Approximately 5–6 minutes |
| **La Colmena de Regreso** | Recognize progress, move unfinished work to tomorrow without guilt, calm closure | Approximately 5–6 minutes |

These are three possible editorial slots, not a promise to generate three episodes automatically every day. Production happens on request. An automatic library refresh is separate from episode generation. Show a schedule only when explicitly configured; do not invent exact broadcast times.

## Morning format: eight fixed sections

1. **Despertador:** warm greeting, verified date and available weather in a short phrase; no task dump.
2. **La frase de la mañana:** a suitable phrase and brief reflection.
3. **Respira:** a calm guided affirmation or breathing pause.
4. **Lo bueno primero:** progress and good news before demands.
5. **El menú del día:** at most three parts of the day; a clear calendar can mean freedom.
6. **Noticias que te sirven:** at most two relevant news items, each tied to a concrete project benefit.
7. **Tu plan de acción:** one main action and first step; verified work already underway; at most two urgent items each paired with action and date; what can wait.
8. **Grítalo:** one closing affirmation and warm farewell.

Morning rule: no more than three named pending tasks. An unresolved issue without a next action does not become an alarmist morning audio segment. Keep full detail in the written briefing. The midday and return blocks retain useful news and a practical or calm closing with more flexible structure.

Do not invent quotes, events, progress, calendar entries, weather, or news. An unavailable source is not evidence of an empty source. Explain missing access honestly; if a verified calendar is empty, frame it constructively.

## Functional experience

### En el aire

Show the latest available emission or episode with its actual date, title, duration, summary, and **Escuchar en Spotify** action when delivery is confirmed. “En el aire” is editorial language, not proof of live broadcasting. Below it, show the day's rundown and the three program blocks.

### Emisión del día

One playlist per day with produced episodes. The intended pattern is **opening song → morning episode → two songs → midday episode → two songs → return episode → closing song**. Songs come from owner-approved sources. Show episodes and tracks with different icons and actual titles only when sourced; use visibly labeled fictional data in previews.

Plan and review the complete order before creation. The supplied connector workflow cannot reorder/remove items afterward; do not design working reorder controls for an already-created playlist unless the chosen implementation supports them. A corrected replacement must be explicit.

Wait for every episode's external ready state before playlist creation. Show missing episodes, processing, partial creation, failure, and verification. Do not claim a playlist is complete until its actual contents and episode availability are checked. Runtime is measured/calculated from known items, not a fixed decorative value.

### Biblioteca

Group episodes by date and block. Show title, measured duration, short summary, local-audio versus external-delivery state, and available action. Provide **Actualizar biblioteca**, visible freshness, and later search by date, block, or summary. Avoid invented listening statistics: the supplied personal-save workflow does not provide them.

### Producción

Provide an owner/producer board with **Ideas → En guion → Grabado → Al aire**. Items may be ideas, scripts, or morning phrases. Keep editorial states separate from technical jobs such as queued, generating audio, waiting for external readiness, and failed. Creating an idea does not automatically record or share it. Request/approve production explicitly.

### Formato

An editorial page with the eight morning sections, block descriptions, and tone rules. The source requires format changes to be owner-controlled. Reusable phrase bank and editable script templates are planned expansions rather than default permissions for all viewers.

## Production and delivery boundaries

The logical flow is **approved sources → script → review against format → generated audio → measured duration → library entry → confirmed external delivery → verified daily playlist**. Generated speech and music are separate items; do not imply that the audio generator mixes licensed background songs into the episode.

Listening in the supplied workflow happens through Spotify. A standalone in-app Radio player is a future capability. A decorative waveform must not masquerade as a functioning player. The main-app private podcast may separately have playback/download when real audio is available.

Personal-save delivery is not public RSS publication. Public distribution, new providers, and sharing private briefings are separate explicit choices. Do not promise platform privacy properties beyond those verified for the selected integration.

## Scope and unresolved alignment

- **Design now:** the five Radio screens, mobile navigation, editorial/rundown pattern, status model, warm companion theme, and relationship to the main app.
- **Integration required:** owner-specific source permissions, production capabilities, audio storage, external delivery, catalog synchronization, and playlist verification.
- **Later:** broader member availability, custom playback, recurring generation only if explicitly selected, phrase-bank/template editing, and public distribution if separately requested. Include optional private ready-notifications within owner-approved contact hours (RF-06.4, phase 2), and requested special episodes such as weekly recaps or single-topic programs (RF-02.7, phase 3). Do not adopt the source owner's personal contact schedule as a default for every member.
- **Keep distinct:** learning-podcast 3–5 minute MVP vs Radio block durations; private member vault vs a personal station; scheduled refresh vs requested production; black/green parent brand vs warm scoped Radio treatment.

No personal accounts, episode links, show IDs, playlist IDs, voice IDs, credentials, infrastructure URLs, or source-user history are embedded in this design brief.
