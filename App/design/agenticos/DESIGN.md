---
name: AgenticOS
colors:
  surface: '#101414'
  surface-dim: '#101414'
  surface-bright: '#363a3a'
  surface-container-lowest: '#0b0f0f'
  surface-container-low: '#181c1c'
  surface-container: '#1c2020'
  surface-container-high: '#262b2b'
  surface-container-highest: '#313635'
  on-surface: '#e0e3e2'
  on-surface-variant: '#bacbbc'
  inverse-surface: '#e0e3e2'
  inverse-on-surface: '#2d3131'
  outline: '#849588'
  outline-variant: '#3b4a3f'
  surface-tint: '#00e38c'
  primary: '#d1ffde'
  on-primary: '#00391f'
  primary-container: '#2ef59b'
  on-primary-container: '#006c40'
  inverse-primary: '#006d40'
  secondary: '#9ed1c1'
  on-secondary: '#00382d'
  secondary-container: '#205145'
  on-secondary-container: '#90c3b3'
  tertiary: '#d4ffd6'
  on-tertiary: '#003916'
  tertiary-container: '#8aed9d'
  on-tertiary-container: '#006d31'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#55ffa8'
  primary-fixed-dim: '#00e38c'
  on-primary-fixed: '#002110'
  on-primary-fixed-variant: '#00522f'
  secondary-fixed: '#baeddc'
  secondary-fixed-dim: '#9ed1c1'
  on-secondary-fixed: '#002019'
  on-secondary-fixed-variant: '#1d4f43'
  tertiary-fixed: '#94f8a7'
  tertiary-fixed-dim: '#78db8d'
  on-tertiary-fixed: '#00210a'
  on-tertiary-fixed-variant: '#005323'
  background: '#101414'
  on-background: '#e0e3e2'
  surface-variant: '#313635'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.05'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '800'
    lineHeight: '1.12'
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '800'
    lineHeight: '1.15'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.55'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1.25'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 24px
  margin: 32px
  space-xs: 4px
  space-sm: 8px
  space-md: 16px
  space-lg: 24px
  space-xl: 32px
  space-xxl: 48px
---

## Brand & Style

This design system establishes a practical, calm, capable, and personal workspace aesthetic. It projects a professional, high-tech tone focused on AI delegation, featuring a dark-first environment complemented by precise typographic hierarchies and a strict 70/20/10 color distribution (dark canvas, neutral text, and vibrant green accents). 

The design style merges **Minimalism** with **Modern Corporate / Dark-UI Systems**, relying on deep neutral surfaces, restrained frosted-glass details, and intentional neon-accent states for primary workflows. A specialized warm nighttime aesthetic is isolated for the optional Radio module, providing a contextual shift without breaking the core system's foundational tokens.

## Colors

The core color architecture uses a dark-first philosophy anchored by a deep neutral black (`#070B0B`) and layered graphite containers (`#111817`). Action states and verified outcomes utilize a vibrant emerald green (`#2EF59B`), which shifts to a brighter mint (`#82E596`) on hover. 

Secondary palettes accommodate alternative contexts: a clean light-mode override for universal accessibility, and a distinct warm nighttime palette featuring amber (`#F2B66D`) and coral (`#EF947E`) specifically bound to the Radio module.

## Typography

The typographic system unifies around **Inter** across high-impact display moments, structured headlines, interactive labels, body paragraphs, and metadata. Letter spacing is slightly compressed on larger headings to reinforce a precise, engineered feel. Maintain strict adherence to line-height pairings to preserve legibility across dark and light canvases.

## Layout & Spacing

The layout model is built on a 4/8px base rhythm. Desktop environments utilize a 12-column fixed grid system with 24px gutters, a fixed 240px sidebar, and a 72px header. 

Content expands up to a maximum width container of `1280px`. Mobile layouts utilize a fluid grid with a standard `16px` outer margin. Ensure touch targets maintain a minimum dimension of `44px` across all form factors.

## Elevation & Depth

Visual hierarchy relies primarily on tonal surface layers (`surface`, `surface-container`, `surface-container-high`) rather than heavy drop shadows. 

When elevation is required for floating modals or layered dark panels, apply a restrained shadow (`0 16px 40px rgba(0,0,0,0.24)`). Standard cards feature subtle 1px crystal-tinted borders (`#25302E`) and small inset highlights. Frosted-glass effects should be used sparingly on featured overlays, always accompanied by solid-color fallbacks.

## Shapes

The shape language uses structured, rounded geometry to balance technical precision with approachability. 

- **Small elements:** `8px` (`sm`) for compact badges and tags.
- **Interactive controls & inputs:** `12px` (`md`) for buttons and text fields.
- **Containers & cards:** `24px` (`xl`) for standard cards, panels, and modal containers.
- **Pills & chips:** `9999px` (`full`) for status indicators and selection pills.

## Components

### Buttons
- **Primary:** Filled with `#2EF59B` (or `#0B7A4B` in light mode), dark text (`#070B0B`), `12px` border radius, and `label-lg` typography. On hover, transition smoothly to `#82E596`.
- **Secondary:** Transparent fill with `1px` outline border, utilizing `surface-container` backgrounds where appropriate.

### Input Fields
- Rendered with a `12px` border radius, `1px` `outline` border, and `body-md` text. Focus states must engage a primary color border glow without layout shift.

### Cards & Panels
- Constructed using `surface-container` or `light.surface-container` backgrounds, `24px` corner radii, and inner padding matching the `lg` spacing token (`24px`).

### Chips & Badges
- Fully rounded (`9999px`) pill containers featuring high-contrast text and low-opacity contextual backgrounds (e.g., `forest` green container with `secondary` text).

### Checkboxes & Radio Buttons
- Precision-engineered with `2px` stroke boundaries, snapping instantly to filled primary accent states upon selection.

### Additional Modules
- **Radio Player:** Utilizes the dedicated warm palette (`radio-surface`, `radio-primary`), accompanied by active waveform animations that pause instantly when playback stops.