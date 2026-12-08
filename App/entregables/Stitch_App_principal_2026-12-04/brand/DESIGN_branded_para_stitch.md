# BRAND LOCK — AgenticOS by Softvibes (Brand Book v1.0, nov 2026) — NON-NEGOTIABLE

These values come from the official brandbook. Use EXACT hex values. Never derive tonal palettes, never generate Material tonal variants, never shift hue/lightness.

## Official palette (name · hex · Pantone ref · role)
- Negro Sistema · #070B0B · Black 6 C · canvas/background (≈70% with Grafito)
- Grafito · #111817 · 419 C · cards and surfaces
- Acero · #25302E · 426 C · lines, dividers, card borders
- Niebla · #8E9C98 · 443 C · secondary text (6.9:1)
- Blanco Señal · #F5F7F4 · 11-0601 TCX · headlines and body text (≈20%)
- Verde Agente · #2EF59B · 7479 C (aprox.) · accent MAX 10%: "OS" of logo, primary CTA, active nav, verified states, connection nodes
- Menta Señal · #82E596 · 7479 C (aprox.) · hover of primary, highlighted subtitles
- Cristal · #C3F7E6 · 351 C (aprox.) · glass reflections, node dot, subtle borders
- Esmeralda · #0B7A4B · 3415 C · green ONLY on light backgrounds, progress bars
- Bosque · #0E3B2A · 3435 C · deep green fills (chips, selected regions)
Functional only (never decorative, always with icon+text): warning #F5C76B, error #FF8B8B, outline-strong #667D74.

## Exact role mapping (use these, not generated ones)
background=#070B0B, surface=#070B0B, surface-container=#111817, surface-container-high=#17211E,
on-background=#F5F7F4, on-surface=#F5F7F4, on-surface-variant=#8E9C98, outline=#25302E,
primary=#2EF59B, on-primary=#070B0B, primary-hover=#82E596, secondary=#C3F7E6, tertiary=#82E596,
chip background=#0E3B2A with text #C3F7E6.
FORBIDDEN colors in the main app: #d1ffde, #dbe5db, #0d150f, #00e38c, #9ed1c1, #2e3730, any violet/purple, cyan #06B6D4, orange #F97316, blue-navy #050816 (old July palette is obsolete).

## 70 · 20 · 10 rule
70% Negro Sistema + Grafito, 20% Blanco Señal text, at most 10% Verde Agente. If green exceeds 10% it stops being a signal.

## Logo (never redraw, never invent an icon)
Isotipo "Nodo" = exactly this SVG (rounded glass plate, ring = the O of OS, connection line, node):
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><title>AgenticOS — isotipo</title><g transform="translate(0.00 0.00) scale(4.26667)"><rect x="3" y="3" width="114" height="114" rx="32" fill="#111817" stroke="#2EF59B" stroke-opacity=".4" stroke-width="3"/><circle cx="47" cy="60" r="21" fill="none" stroke="#2EF59B" stroke-width="9"/><path d="M68 60H84" stroke="#2EF59B" stroke-width="5" stroke-linecap="round"/><circle cx="91" cy="60" r="9" fill="#C3F7E6"/></g></svg>
Wordmark: "Agentic" in Blanco Señal #F5F7F4 + "OS" in Verde Agente #2EF59B, same word, no space, Inter Tight ExtraBold 800, letter-spacing -0.035em, line-height 1.
Descriptor (optional): "BY SOFTVIBES" Inter SemiBold 600, uppercase, letter-spacing 0.32em, color Niebla #8E9C98, small, under the wordmark.
Horizontal lockup = isotipo + wordmark side by side, gap 0.32em. Min width 96px; isotipo alone min 24px. Clear space = height of the "O".
NEVER: lightning bolts, molecules/network glyphs, robots, stars as the logo; no glow on the logotype; no stretching; no recoloring. On light backgrounds "OS" becomes Esmeralda #0B7A4B.

## Typography
Headlines/buttons/numbers: Inter Tight (600–800). Body/labels/nav: Inter (400–600). Code: JetBrains Mono. Max 3 weights per screen.

## Iconography
Line icons, 24px grid, 1.75px stroke, round caps and joins, color Verde Agente, optionally inside a small glass plate (Grafito fill, Cristal border at low opacity). No filled/duotone emoji-like icons.

## Imagery & motifs
AI is shown as a system that orders (connected cards, nodes, a check), never as a humanoid robot. Subtle grid backgrounds and radial green glow rgba(46,245,155,.16–.25) only as atmosphere, never behind body text.

## Voice
Spanish (Mexico), direct, practical, encouraging, "cero humo de gurú". Tagline: "Menos prompts, más sistemas."
---
version: "alpha"
name: "AgenticOS by Softvibes"
description: "A private AI learning and delegation workspace, with an optional personal radio module. Spanish interface; dark-first visual identity."
colors:
  primary: "#2EF59B"
  on-primary: "#070B0B"
  secondary: "#C3F7E6"
  surface: "#070B0B"
  surface-container: "#111817"
  surface-container-high: "#17211E"
  on-surface: "#F5F7F4"
  on-surface-variant: "#8E9C98"
  outline: "#25302E"
  outline-strong: "#667D74"
  forest: "#0E3B2A"
  mint: "#82E596"
  success: "#2EF59B"
  warning: "#F5C76B"
  error: "#FF8B8B"
  light:
    surface: "#F5F7F4"
    surface-container: "#FFFFFF"
    on-surface: "#070B0B"
    on-surface-variant: "#52635B"
    primary: "#0B7A4B"
    on-primary: "#F5F7F4"
  radio:
    surface: "#171310"
    surface-container: "#241D18"
    primary: "#F2B66D"
    on-primary: "#171310"
    accent: "#EF947E"
    on-surface: "#FFF1DC"
    on-surface-variant: "#C7B5A3"
    outline: "#514237"
typography:
  display:
    fontFamily: "Inter Tight"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: "Inter Tight"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: -0.025em
  headline-md:
    fontFamily: "Inter Tight"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: "Inter Tight"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: "Inter Tight"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  headline-mobile:
    fontFamily: "Inter Tight"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: -0.02em
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px
  sidebar: 240px
  header: 72px
  max-content: 1280px
  mobile-margin: 16px
  desktop-margin: 32px
  touch-target: 44px
rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 16px
  card:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 16px
  status-chip:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.secondary}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 8px
  radio-card:
    backgroundColor: "{colors.radio.surface-container}"
    textColor: "{colors.radio.on-surface}"
    rounded: "{rounded.xl}"
    padding: 24px
  divider-strong:
    backgroundColor: "{colors.outline-strong}"
    height: 1px
  status-success:
    textColor: "{colors.success}"
    typography: "{typography.caption}"
  status-warning:
    textColor: "{colors.warning}"
    typography: "{typography.caption}"
  card-light:
    backgroundColor: "{colors.light.surface-container}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.xl}"
  page-light:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-variant}"
  button-primary-light:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    height: 48px
    rounded: "{rounded.md}"
  radio-button:
    backgroundColor: "{colors.radio.primary}"
    textColor: "{colors.radio.on-primary}"
    height: 48px
    rounded: "{rounded.md}"
  radio-episode-label:
    textColor: "{colors.radio.accent}"
    typography: "{typography.label-md}"
  radio-divider:
    backgroundColor: "{colors.radio.outline}"
    height: 1px
---

# AgenticOS by Softvibes — Product Design System

## Overview

AgenticOS helps people turn their knowledge and repetitive business work into useful AI-assisted workflows. The interface feels capable, calm, practical, and personal. Its center is a private learning and work environment: the user's project, context vault, next mission, agents, skills, and reviewed results.

Start with **Inicio / Tu centro de mando** in desktop and mobile layouts. The primary action is **Continuar mi misión** for an active member and **Cuéntame tu proyecto** for a new member. The first screen makes the next meaningful action apparent before presenting the broader ecosystem.

The November 2026 AgenticOS brand book and exported brand kit define the core identity: dark surfaces, green light, frosted glass, connected nodes, and precise typography. All user-facing content is Spanish, with Mexican vocabulary and a direct, encouraging tone. Use **AgenticOS by Softvibes** as the complete product name.

This document combines existing brand values with proposed application rules for responsive layouts, states, spacing, and components. The supplied Nodo symbol remains a provisional brand asset, as recorded in the original kit. Use the supplied artwork consistently; keep it replaceable.

The package also includes **Radio AgenticOS**. Its source documents prescribe a warm nighttime radio aesthetic. The `radio` tokens below are a proposed translation of that direction into exact colors for an explicitly scoped radio view. They do not replace the main app's green identity. Radio's private owner workflow and the general member podcast are separate product capabilities; consult the product brief for their distinct scope.

Product requirements: `@docs/PRODUCT_BRIEF.md`. Screen sequence and states: `@docs/SCREEN_MAP.md`. Radio requirements: `@docs/RADIO_BRIEF.md`.

## Colors

Use **Negro Sistema #070B0B** for the canvas and **Grafito #111817** for panels. **Blanco Señal #F5F7F4** carries primary text. **Niebla #8E9C98** carries secondary text on dark surfaces. The brand balance is predominantly dark, with restrained white typography and green accents: approximately 70% dark, 20% light, and at most 10% green.

**Verde Agente #2EF59B** marks the main action, selected navigation, verified outcomes, and meaningful connections. Primary buttons use dark text. **Cristal #C3F7E6** provides subtle highlights; **Bosque #0E3B2A** supports selected or contextual regions. **Acero #25302E** is a decorative separator, not the sole outline of an interactive input. Use the stronger outline token when a control's boundary is needed for recognition.

On light surfaces use **Esmeralda #0B7A4B** for green text and controls. Keep the bright green for dark backgrounds or filled buttons with dark labels. Warning and error colors are functional extensions; pair them with text and an icon so state is never conveyed through color alone.

For Radio only, use warm charcoal **#171310**, brown panels **#241D18**, amber **#F2B66D**, coral **#EF947E**, cream **#FFF1DC**, and muted cream **#C7B5A3**. These exact radio hex values are design proposals based on the source's named palette. Keep Radio navigation and interaction conventions consistent with the main application.

## Typography

Use the supplied **Inter Tight** for page titles, card titles, important numbers, and buttons. Use **Inter** for paragraphs, navigation, labels, forms, and tables. Both font files and their OFL licenses are bundled. Preserve accents, ñ, inverted punctuation, and full Spanish strings.

The app uses a restrained type scale: page titles 28 px on mobile and 36 px on desktop; section titles 20–28 px; body 16 px; compact metadata 12–14 px. The 48 px display style is reserved for exceptional onboarding moments. Dense marketing-cover typography should not overwhelm the working interface.

Use no more than three active font weights in a normal screen. Body text stays at comfortable line height and readable width. Use system monospace for code snippets if needed; JetBrains Mono is an optional brand-book recommendation and is not bundled. Do not silently substitute a new display font for Radio: retain the supplied font families while expressing warmth through color and editorial layout.

## Layout

Desktop uses a 240 px sidebar, a compact 72 px header, and content with 32 px outer padding and a maximum width of 1280 px. Use a 12-column responsive grid with 24 px gaps. On tablets, collapse the sidebar and use an 8-column content grid. On mobile, use a single content column with 16 px margins and 16 px card spacing.

Use 4/8/16/24/32/48/64 px spacing steps. Cards normally have 24 px inner padding, reduced to 16 px where needed on mobile. Interactive targets are at least 44 × 44 px, with visible keyboard focus. At 320 px viewport width, ordinary content must reflow without horizontal scrolling. Graphs and production boards offer a list mode.

Proposed primary navigation: **Inicio, Mi bóveda, Mi ruta, Mis agentes, Casos de uso, Mi podcast, Radio, Conexiones**. The private graph is accessible from the vault and dashboard. Account/privacy controls and restricted operations are secondary. On mobile, show **Inicio, Mi ruta, Mi bóveda, Más**; expose the remaining views through Más. Radio can have a scoped subnavigation for **En el aire, Biblioteca, Producción, Formato**.

Home hierarchy: project and stated priority → next mission → learning level and honest progress → four personalized recommendations → personal audio → vault/connection health → activity. Exactly four recommendations appear only after adequate context; earlier states request the missing information.

Design both a first-visit home and a returning-member home. Desktop can arrange the mission and podcast in an asymmetric two-column region; mobile keeps the mission first. Use 3D artwork as selective context rather than an obstruction over working controls.

## Elevation & Depth

The interface uses layered dark surfaces and quiet borders. Standard cards have a subtle 1 px crystal-tinted border and a small inset highlight. A restrained panel shadow may use `0 16px 40px rgba(0,0,0,0.24)`. Keep reading surfaces sufficiently opaque.

Use frosted-glass effects sparingly on featured cards, overlays, and the map's detail panel. Provide solid-color fallbacks. The next-mission card can receive a narrow green edge or subtle accent wash; its entire surface should remain readable.

Reserve glows for connection nodes, selected emphasis, and decorative artwork. Avoid glow on the logotype and body text. A soft background grid is suitable for the context map and onboarding illustration, while forms and dense lists use plain surfaces.

## Shapes

Cards use 24 px corners, compact panels 16 px, buttons and fields 12 px, and small labels 8 px. Status chips can use pill shapes. Preserve the original proportions of supplied logos.

Icons use a 24 × 24 grid, 1.75 px strokes, round caps, and round joins. Use the extracted brand icons wherever they match the action. Supplementary application icons live in a separately identified folder and follow the same construction. Render standard toolbar icons at 20–24 px with sufficient touch space.

The brand connection motif uses 2–3 px lines with rounded turns and terminal nodes. Keep relationship direction understandable through labels, arrows where useful, and a readable details panel. Decorative connections must not imply a live integration.

## Motion & Micro-interaction

Use 120 ms feedback for local state changes, 220 ms for entering surfaces, and 160 ms for exits. Prefer opacity and transform. Respect reduced-motion preferences and keep navigation understandable without animation.

Progress animates only after a recorded event. A waveform can animate during actual audio playback and must pause with the player. Static waveform artwork is decorative and must not imply an active broadcast. Do not auto-play audio. Long operations show a descriptive state and recovery path; do not animate an invented percentage.

## Voice & Content Strategy

Write in Spanish using sentence case and clear action verbs. Tone: practical, encouraging, and candid. Use **Tú diriges, la IA ayuda** as the central relationship. Explain context, requirements, and the next action without requiring the user to understand internal architecture.

Use the canonical terms **Mi bóveda**, **Mi ruta**, **Misión**, **Caso de uso**, **Skill**, and **Mi podcast** consistently. Explain Skill as **instrucciones reutilizables para una tarea** on first use. In member-facing copy, describe Muse as **tu asistente de IA** before introducing its name. Hermes is the context service; show its technical name where it helps connection setup or troubleshooting.

Examples: **Cuéntame tu proyecto**, **Añadir conocimiento**, **Confirmar mi resumen**, **Continuar mi misión**, **Probar este caso**, **Escuchar mi resumen**, **Conectar mi asistente**, **Exportar mis datos**. For Radio: **En el aire**, **Preparar emisión**, **Abrir en Spotify**, **Actualizar biblioteca**.

Missing data is **Sin dato**. Distinguish **Nivel provisional** from **Nivel verificado**. Progress can be **Declarado**, **Con evidencia**, or **Verificado**. Connection states include **Desconectado**, **Autorizado, sin primera llamada**, **Conectado**, and **Sincronización pendiente**. A local save is **Guardado en este dispositivo**. A script ready for audio is **Guion listo**, not an available episode.

Errors state what happened and how to proceed: **No pudimos sincronizar tu bóveda. Tu copia local sigue disponible. Reintentar** only if the local copy actually exists. Empty states identify what belongs there and provide a useful action. Dates follow the user's timezone; use human-readable Spanish dates and explicit timezone labels for scheduled events. Format data using es-MX. Do not hardcode a workshop date, price, result, duration, or capability that remains undecided.

## Components

### Application shell and navigation

Use the horizontal **AgenticOS by Softvibes** logo on dark surfaces. Keep secondary navigation subdued and highlight only the active item. Profile, connection notices, and essential notifications live in a compact header. A member never sees the privileged operator bridge or other members' private information.

### Buttons, fields, and selectors

Use one dominant primary CTA per main region. Secondary buttons have quiet dark fills and clear boundaries. Text actions remain visibly interactive. Every field has a persistent label, helpful requirements, and inline validation. Build unchecked, checked, indeterminate, disabled, focused, loading, and error states. Confirmation dialogs explain the concrete action. Tooltips supplement labels; they do not replace them.

### Mission and recommendation cards

Mission cards show one action, its purpose, prerequisites, and completion evidence. Recommendation cards show the task, why it fits this user, required access, first step, and expected deliverable. Distinguish a recommendation from a completed trial and a verified recurring workflow. If the user lacks an integration, provide a manual or pasted-data option where supported.

### Vault, graph, and sources

The vault supports the eight context pillars, documents, versions, and source detail. The graph opens a source-backed side panel and an equivalent list view. Users can correct facts, inspect conflicts, and identify inferences. Empty or unknown fields remain explicit. Upload items show received, processing, processed, and failed states with recovery actions.

### Route and agent laboratory

Learning-world cards lead to real project missions and prerequisites. Level names remain configurable pending confirmation. The agent lab presents task, role, context, instructions, tools, permissions, test input, output, and review. Explain skill-document delivery separately from installed or executable tools.

### Personal audio and Radio

The member podcast has request, script, generating, ready, and failed states. Playback controls and download become available only for an actual audio file. Its MVP target is one private, on-demand 3–5 minute episode.

Radio has an **En el aire** hero, three program blocks, a dated library, an ordered day playlist, a production board, and an editorial format page. Visually distinguish episode rows from song rows. Use the scoped warm palette. **Abrir en Spotify** is the primary listening action when a valid personal link exists. The documented Radio workflow produces episodes on request; its three blocks do not imply automatic daily generation. A native Radio player is a future capability, distinct from the member podcast player.

### Privacy, plans, and operations

Provide per-source consent, optional social connection, revocation, export, and deletion with clear scope. Keep these data rights accessible even when premium access expires. Billing is a future area with no invented prices. Facilitator operations use a separate authorized view for jobs, delivery status, checklist, and named responsibility; do not expose personal content without appropriate access.

Asset provenance and usage: `@README-ASSETS.md`. The full visual inventory is in `@ASSET_INDEX.html`. Working sample styles are in `@tokens/agenticos.css`; components shown in the preview are illustrative design references.

## Do's and Don'ts

- Preserve the supplied wordmarks, colors, spacing, and transparent backgrounds. The main wordmark should be at least 96 px wide; the standalone symbol at least 24 px. Leave clear space around the logo approximately equal to the height of its O.
- Keep the main app's dark/green identity and the optional Radio warm theme deliberately scoped. Historical violet/cyan assets are not the current main brand direction.
- Design around the user's next useful action, with accessible text, keyboard interaction, visible focus, and labeled controls. Validate ordinary text contrast and interactive boundaries.
- Use supplied 3D imagery for atmosphere and explanation. Do not stretch low-resolution cover art, cover text with artwork, or use generated lettering as interface text.
- Treat personal context as private. A shared schema does not mean a shared graph of member data.
- Use truthful pending, empty, unavailable, and provisional states. A guide, local package, or mock screenshot is not a functioning backend connection.
- Mark example content as **Datos de ejemplo** in previews. Do not fabricate verified progress, working integration status, testimonials, income, schedules, or automatic task execution.
- Keep sensitive external actions subject to explicit user authorization. Avoid making mock controls appear to grant actual permissions.
- Keep product design, backend implementation, and operations approval distinct. This package describes and illustrates the desired design; it does not deploy integrations or certify production readiness.
