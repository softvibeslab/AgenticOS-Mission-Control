# Plan de rediseño UI — Torre de Control `/templates`

**Objetivo:** que https://agentios.softvibes.art/templates se vea y se sienta como https://agenticos.club/ (brandbook v1), con fichas tipo marketplace (portada 3D + iconos de integraciones) y un detalle de ficha tipo página de template, no solo un formulario.

Referencias analizadas: `App/inspiration/card_workflows/` (site.png, ejemploficha1-3.png, keyacount.png, marketing.png, detalleworkflow.png, detallefichatemplate.png, fichaagentic.jpg) y `brandbook/AgenticOS-BrandBook-v1.pdf`.

---

## 1 · Análisis del estado actual

| Hoy | Problema | Meta |
|---|---|---|
| Cards de solo texto (chips + título + problema) | No comunican de un vistazo qué apps usa la ficha ni invitan a abrir | Portada 3D con marca + iconos de apps (como keyacount.png pero estilo AgenticOS) |
| Detalle = formulario de edición (detalleworkflow.png) | Mezcla consumo con administración; no "vende" la ficha | Página de template (detallefichatemplate.png): hero + sidebar de datos + secciones; editar queda como modo aparte |
| Estilo genérico oscuro | No sigue 70·20·10 ni Inter Tight ni los elementos gráficos del brandbook | Tokens del brandbook aplicados en todo |

## 2 · Tokens de diseño (del brandbook, obligatorios)

```css
--negro-sistema:#070B0B; --grafito:#111817; --acero:#25302E;      /* 70% */
--blanco-senal:#F5F7F4; --niebla:#8E9C98;                         /* 20% */
--verde-agente:#2EF59B; --menta:#82E596; --cristal:#C3F7E6;       /* máx 10% */
--esmeralda:#0B7A4B; --bosque:#0E3B2A; --error:#FFB4AB;
--font-display:"Inter Tight"; --font-body:"Inter"; --font-mono:"JetBrains Mono";
```

Reglas duras: titulares Inter Tight ExtraBold/Black tracking −3%…−4.5%; verde solo como señal (CTA, «OS», luz) y nunca >10% de la pieza; placas de cristal radio 16–32 px, borde 1 px Cristal al 16%; línea de conexión 2–3 px que termina en nodo; anillo con palomita = «ya funciona»; retícula + piso de luz como fondo; nada de glow sobre el logotipo.

## 3 · La nueva card de ficha (SPEC-UI-01 … 04)

Anatomía (mezcla ejemploficha1-3.png + keyacount.png):

```
┌───────────────────────────────┐
│  PORTADA 3D 16:9              │ ← imagen generada por ficha (ver §5)
│  AgenticOS (logo 4%)          │   overlay: iconos de apps en placas
│                               │   de cristal conectadas por luz verde
├───────────────────────────────┤
│  Nombre de la ficha (H3)      │  Inter Tight Bold, blanco
│  Problema en 2 líneas…        │  Inter 400, Niebla, line-clamp:2
│  ⬡N2 · comunicacion   [G][W]+2│  chips izq · iconos apps der (máx 3 + “+n”)
│  ▓▓▓ Free·Comunidad  ⚡ en vivo│  footer: plan + badge validado
└───────────────────────────────┘
```

- **SPEC-UI-01** Card con portada: `assets/portadas/<id>.webp`; si no existe, fallback al cover del mundo (`covers/<mundo>.webp`).
- **SPEC-UI-02** Iconos de integraciones: fila inferior derecha, máx 3 + «+n»; tooltip con nombre de la app. Sin apps ⇒ no se muestra nada (no texto «sin integraciones»).
- **SPEC-UI-03** Badges: nivel (N1–N4 con color por nivel: N1 Niebla, N2 Cristal, N3 Menta, N4 Verde Agente), tipo, ⚡ si `validado_en_vivo`.
- **SPEC-UI-04** Hover: borde Cristal 40% + elevación; la línea de conexión de la portada se anima (CSS, 300 ms).

## 4 · Detalle de ficha tipo template (SPEC-UI-05 … 08)

Layout 2 columnas (como detallefichatemplate.png de Rerun, traducido a AgenticOS):

- **Columna principal:** breadcrumb (Catálogo → Nivel → Ficha) · H1 + resultado como subtítulo · portada grande · secciones: *Qué hace* (resultado + métricas), *Qué necesitas* (requisitos con checklist), *Pasos*, *Prompt listo para Muse* (bloque JetBrains Mono con botón copiar), *Sin conexión* (alternativa SPEC-09), *Cómo lo verifica Hermes* (3 estados: declarado → con artefacto → verificado), *Siguiente paso* (card de la ficha `siguiente`), *Cierra estos gaps* (si algún gap la lista en `cierra_con`).
- **Sidebar sticky:** plan (Free·Comunidad / Premium) · nivel y mundo · apps con icono y nombre · tiempo/valor · estado + versión · validado en vivo · botón CTA verde «Úsala en Muse» (copia el prompt) · «Construido por Softvibes ◦ Oficial».
- **SPEC-UI-07** «Lo que necesitarás»: chips blancos con icono de cada app (como en Rerun).
- **SPEC-UI-08** El editor actual (formulario) se conserva íntegro pero se abre con botón «Editar» (requiere sesión); el detalle es la vista por defecto. Rutas: `#/ficha/<id>` (detalle) y `#/ficha/<id>/editar`.

## 5 · Pipeline de portadas por ficha (SPEC-UI-09)

**Prompt base (brandbook p.22) + contexto de la ficha + composición de apps:**

```
dark cinematic 3D render, matte black and frosted glass objects, soft emerald
neon edge light (#2EF59B), glowing connection lines ending in nodes, reflective
black floor, shallow depth of field, premium minimal tech, 16:9, no text, no letters,
[ESCENA]: <metáfora del contexto de la ficha>
```

Metáforas por mundo (elige/ajusta según la ficha):
- **contexto** → tarjeta de cristal con retícula de grafo saliendo de ella
- **comunicacion** → 3 placas (sobres/burbujas) convergiendo en una bandeja de cristal
- **contenido** → placas apiladas saliendo de un portal con luz
- **ventas** → embudo de cristal con nodos que terminan en palomita
- **operacion** → engranes planos de cristal conectados por línea de luz
- **aprendizaje** → escalera/podio de placas con anillo-palomita al final

**Iconos de apps: NO van dentro de la imagen generada** (el brandbook prohíbe texto/logos generados y así los iconos quedan nítidos y mantenibles). Van como **overlay HTML**: placas de cristal CSS en las esquinas de la portada con el SVG oficial de cada app, conectadas al centro con la línea de luz (replica keyacount.png pero en nuestro estilo). Un solo componente `<CoverCard apps={[...]}>` lo resuelve para las 41 fichas.

Generación: lote de 6 covers por mundo + ~15 portadas específicas para las fichas insignia (pl-n1-001, wf-n2-001, wf-n3-001, ec-n4-005…), formato webp 1280×720, en `dashboard/public/portadas/`. Herramienta: nanobanana / gpt-image / ComfyUI local — la que esté disponible al ejecutar.

## 6 · Set de iconos de integraciones (SPEC-UI-10)

SVG locales en `dashboard/public/icons/` (sin CDN, sin tracking): gmail, googlecalendar, googlesheets, googledocs, googledrive, googletasks, github, notion, serpapi, firecrawl, tavily, youtube, figma, googlemaps, browserbase, whatsapp, canva, ngrok, 2chat. Fuente: simple-icons (CC0) + genéricos para los que falten. Mapping central `icons.json`: `{slug → {file, nombre, color}}` — el mismo mapping sirve a card, detalle y futuro Playground.

## 7 · Prompts para Stitch (Google Stitch)

**Pantalla 1 — Catálogo:**
> Dark premium marketplace for an AI academy called AgenticOS. Background #070B0B with a subtle grid and a soft emerald glow floor. Top bar: logo "AgenticOS" (white, "OS" in #2EF59B, Inter Tight ExtraBold), search input, filter chips (Nivel, Mundo, Tipo, Plan). Stats row of 5 small glass cards (#111817, 1px border rgba(195,247,230,.16), radius 16px). Main area: responsive grid of template cards; each card has a 16:9 dark 3D cover with frosted-glass objects lit by emerald edge light, then title in white Inter Tight Bold, a 2-line gray (#8E9C98) description, a row with level chip + small app icons (Gmail, WhatsApp, Notion) bottom-right, and a footer plan tag. One green (#2EF59B) primary button "Nueva ficha". UI copy in Spanish. Flat, minimal, no purple, no blue accents.

**Pantalla 2 — Detalle de ficha:**
> Detail page for a template in the same AgenticOS dark system (#070B0B, emerald #2EF59B accents only). Left column: breadcrumb, H1 title Inter Tight ExtraBold white, subtitle gray, large 16:9 dark 3D cover card, then sections "Qué hace" (bullet list), "Qué necesitas" (white chips with app icons), "Pasos" (numbered), a code block with JetBrains Mono on #111817 with a copy button labeled "Copiar prompt", "Cómo lo verifica Hermes" (3-step progress: declarado → con artefacto → verificado, last step with an emerald ring-check), "Siguiente paso" small card. Right sticky sidebar glass card: rows Price/Plan, Nivel, Mundo, Apps (icons+names), Tiempo, Estado; big emerald CTA "Úsala en Muse"; badge "Oficial · Softvibes". Spanish copy.

**Pantalla 3 — Login:**
> Minimal dark login: centered glass card on #070B0B with grid + emerald floor glow, AgenticOS logo, one passcode input, emerald button "Entrar", footer "Torre de control · agentios.softvibes.art". Spanish.

## 8 · Fases

| Fase | Entregable | Est. |
|---|---|---|
| A1 | Tokens + layout base (topbar, grid, tipografías, fondo retícula) | ½ día |
| A2 | Card nueva + iconos de apps + covers por mundo (6 imágenes) | 1 día |
| A3 | Vista detalle tipo template + ruta editar | 1 día |
| A4 | Portadas específicas por ficha (lote insignia 15 → resto) | 1 día |
| A5 | QA brandbook (regla 70·20·10, contraste AAA) + deploy VPS | ½ día |

Sin dependencias nuevas: todo sigue siendo HTML/CSS/JS vanilla sobre el server Node actual.
