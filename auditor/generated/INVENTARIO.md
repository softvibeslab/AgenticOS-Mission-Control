# Inventario de codebases y assets — AgenticOS

> Generado por `auditor/inventory.mjs` desde `auditor/candidates.json`. No editar a mano: correr `node auditor/inventory.mjs`.

## Resumen

- Candidatos: **29**
- Archivos en repo (sin .git/node_modules/.next/.env): **2680**
- Marcadores (package.json/compose/requirements/index.html): **27**
- Marcadores fuera de todo candidato: **0**
- Por tipo: app-web=1, catalogo-datos=1, contenido=1, contenido-marketing=1, dashboard-datos=1, dashboard-estatico=2, diagramas-html=1, diseno-html=1, documentacion=1, documentacion-html=1, documentacion-muse=1, entregables=2, investigacion=1, kit-marca=4, marca-assets=3, notas-externas=1, prototipo-infra=1, proyecto-auditor=1, raiz-documentos=1, scripts-sueltos=1, sitio-estatico=1, sitio-y-propuestas=1

## Tabla de candidatos

| id | path | tipo | archivos | tamaño | html | tests | recomendación (hipótesis) |
|---|---|---|---:|---:|---:|---:|---|
| raiz | `.` | raiz-documentos | 36 | 10.3 MB | 2 | 0 | inventariar |
| club | `agenticos-club` | sitio-y-propuestas | 39 | 1.8 MB | 12 | 0 | inventariar |
| club-site | `agenticos-club/site` | sitio-estatico | 16 | 376.5 KB | 4 | 0 | mantener-si-publicado |
| agentlab | `agentlab` | notas-externas | 1 | 8.4 KB | 0 | 0 | absorber-a-wiki |
| app-archify | `App/.archify` | diagramas-html | 18 | 2.9 MB | 3 | 0 | referencia |
| app-design | `App/design` | diseno-html | 15 | 1.7 MB | 6 | 0 | referencia-diseno |
| app-entregables | `App/entregables` | entregables | 247 | 43.7 MB | 26 | 0 | inventariar-por-paquete |
| app-manuales | `App/manuales` | documentacion-html | 1 | 18.0 KB | 1 | 0 | referencia |
| muse-bridge | `App/muse-bridge` | prototipo-infra | 30 | 133.2 KB | 0 | 8 | mantener-prototipo-bloqueado |
| app-web | `App/web` | app-web | 135 | 2.7 MB | 0 | 11 | mantener-canonica |
| assets | `assets` | marca-assets | 8 | 2.1 MB | 0 | 0 | inventariar |
| auditor | `auditor` | proyecto-auditor | 5 | 30.7 KB | 0 | 0 | mantener |
| brand-kit | `brand-kit` | kit-marca | 212 | 11.5 MB | 1 | 0 | elegir-canonica |
| brand-kit-2 | `brand-kit 2` | kit-marca | 210 | 11.5 MB | 1 | 0 | consolidar-duplicado |
| brand-kit-3 | `brand-kit 3` | kit-marca | 212 | 11.5 MB | 1 | 0 | consolidar-duplicado |
| brand-kit-4 | `brand-kit 4` | kit-marca | 210 | 11.5 MB | 1 | 0 | consolidar-duplicado |
| brandbook | `brandbook` | marca-assets | 19 | 8.4 MB | 1 | 0 | referencia-marca |
| branding-hub | `branding-hub` | marca-assets | 52 | 4.0 MB | 0 | 0 | inventariar |
| catalogo | `catalogo` | catalogo-datos | 82 | 354.8 KB | 1 | 0 | mantener-fuente-de-verdad |
| catalogo-dashboard | `catalogo/dashboard` | dashboard-estatico | 33 | 86.4 KB | 1 | 0 | remediar-credenciales-antes-de-conservar |
| content-raiz | `content` | contenido | 3 | 6.9 KB | 0 | 0 | revisar-antes-de-archivar |
| dashboard-raiz | `dashboard` | dashboard-estatico | 4 | 64.7 KB | 3 | 0 | revisar-solapamiento |
| entregables-raiz | `entregables` | entregables | 105 | 195.3 MB | 0 | 0 | inventariar-por-paquete |
| marketing | `marketing` | contenido-marketing | 845 | 277.1 MB | 149 | 0 | inventariar-por-kit |
| marketing-dashboard | `marketing/dashboard` | dashboard-datos | 5 | 63.8 KB | 2 | 0 | revisar-solapamiento |
| muse-raiz | `muse` | documentacion-muse | 4 | 221.0 KB | 0 | 0 | absorber-a-wiki |
| research | `research` | investigacion | 30 | 8.2 MB | 1 | 0 | inventariar |
| scripts-raiz | `scripts` | scripts-sueltos | 3 | 1.3 KB | 0 | 0 | revisar-antes-de-archivar |
| wiki | `wiki` | documentacion | 19 | 2.0 MB | 2 | 0 | mantener |

## Detalle por candidato

### raiz — `.`

- Tipo: raiz-documentos · Recomendación: **inventariar**
- Nota: Solo archivos de nivel raíz (docs .md, .gitignore, AGENTS.md). No es un codebase: se audita aparte para no inflar conteos.
- Archivos: 36 · Tamaño: 10.3 MB · HTML: 2 · Markdown: 31 · Tests (heurística): 0
- Extensiones top: .md×31, (sin extensión)×2, .html×2, .zip×1

### club — `agenticos-club`

- Tipo: sitio-y-propuestas · Recomendación: **inventariar**
- Nota: Sitio publicado + propuestas/mockups + redirect + respaldo v1. Separar sitio vivo de mockups y respaldo.
- Archivos: 39 · Tamaño: 1.8 MB · HTML: 12 · Markdown: 2 · Tests (heurística): 0
- Extensiones top: .html×12, (sin extensión)×6, .jpg×5, .png×4, .txt×3, .css×2, .svg×2, .php×2
- index.html: 9 (agenticos-club/_respaldo/site-v1-lima-20261127/index.html, agenticos-club/_respaldo/site-v1-lima-20261127/privacidad/index.html, agenticos-club/_respaldo/site-v1-lima-20261127/taller/gracias/index.html, agenticos-club/_respaldo/site-v1-lima-20261127/taller/index.html, agenticos-club/redirect-agenticos-softvibes-art/index.html, agenticos-club/site/index.html, agenticos-club/site/privacidad/index.html, agenticos-club/site/taller/gracias/index.html, agenticos-club/site/taller/index.html)

### club-site — `agenticos-club/site`

- Tipo: sitio-estatico (dentro de `agenticos-club`) · Recomendación: **mantener-si-publicado**
- Nota: HTML estático (index, taller, privacidad). Verificar si sigue siendo el sitio vivo o quedó reemplazado por App/web.
- Archivos: 16 · Tamaño: 376.5 KB · HTML: 4 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .jpg×4, .html×4, (sin extensión)×2, .css×1, .ico×1, .png×1, .svg×1, .txt×1
- index.html: 4 (agenticos-club/site/index.html, agenticos-club/site/privacidad/index.html, agenticos-club/site/taller/gracias/index.html, agenticos-club/site/taller/index.html)

### agentlab — `agentlab`

- Tipo: notas-externas · Recomendación: **absorber-a-wiki**
- Nota: EVIDENCIADO: un solo archivo (muse/composio.md) = captura de pantalla de conectores Composio (Gmail, GitHub, Notion, WhatsApp, etc.). Nota de referencia, sin código. PEGAR en wiki y archivar carpeta. No contiene secretos, solo nombres de cuenta.
- Archivos: 1 · Tamaño: 8.4 KB · HTML: 0 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: .md×1

### app-archify — `App/.archify`

- Tipo: diagramas-html · Recomendación: **referencia**
- Nota: Diagramas HTML generados (arquitectura ecosistema, OAuth/MCP, registro a Muse).
- Archivos: 18 · Tamaño: 2.9 MB · HTML: 3 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .json×15, .html×3

### app-design — `App/design`

- Tipo: diseno-html · Recomendación: **referencia-diseno**
- Nota: Pantallas Stitch móvil (code.html + screen.png). Diseño, no rutas implementadas.
- Archivos: 15 · Tamaño: 1.7 MB · HTML: 6 · Markdown: 2 · Tests (heurística): 0
- Extensiones top: .html×6, .png×6, .md×2, (sin extensión)×1

### app-entregables — `App/entregables`

- Tipo: entregables · Recomendación: **inventariar-por-paquete**
- Nota: Paquetes Stitch, Acertijos, Informe Wiki, Mapa/PiAgenticos, Audición Sinapsis. Cotizar por subpaquete, no como un solo codebase.
- Archivos: 247 · Tamaño: 43.7 MB · HTML: 26 · Markdown: 24 · Tests (heurística): 0
- Extensiones top: .svg×71, .png×50, .html×26, .md×24, .txt×18, .mp3×14, .json×13, .js×10
- index.html: 1 (App/entregables/Acertijos_AgenticOS_2026-12-08/html/index.html)

### app-manuales — `App/manuales`

- Tipo: documentacion-html · Recomendación: **referencia**
- Nota: Manual conecta-muse.html. Documentación, no runtime.
- Archivos: 1 · Tamaño: 18.0 KB · HTML: 1 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .html×1

### muse-bridge — `App/muse-bridge`

- Tipo: prototipo-infra · Recomendación: **mantener-prototipo-bloqueado**
- Nota: Broker + Chrome por miembro + Hermes por miembro. Gates P0 abiertos: borrado de volúmenes, fencing in-flight, egress, login real.
- Archivos: 30 · Tamaño: 133.2 KB · HTML: 0 · Markdown: 3 · Tests (heurística): 8
- Extensiones top: .mjs×17, (sin extensión)×5, .md×3, .yaml×3, .json×2
- Node `App/muse-bridge/package.json` scripts: test
- Compose: App/muse-bridge/compose.broker.staging.yaml, App/muse-bridge/compose.template.yaml

### app-web — `App/web`

- Tipo: app-web · Recomendación: **mantener-canonica**
- Nota: Next.js publicada (agenticapp.softvibes.cloud). Única app de producto con auth, catálogo sincronizado y tests.
- Archivos: 135 · Tamaño: 2.7 MB · HTML: 0 · Markdown: 6 · Tests (heurística): 11
- Extensiones top: .tsx×40, .ts×39, .mts×9, .png×7, .md×6, .mjs×6, .css×5, (sin extensión)×3
- Node `App/web/package.json` scripts: build, db:migrate, dev, lint, prebuild, predev, start, test:context, test:context:http, test:muse, test:muse:consent, test:muse:usage, test:pwa, test:workflows, test:workflows:browser, test:workflows:http, typecheck

### assets — `assets`

- Tipo: marca-assets · Recomendación: **inventariar**
- Nota: Assets sueltos de raíz. Revisar si pertenecen a brandbook/branding-hub.
- Archivos: 8 · Tamaño: 2.1 MB · HTML: 0 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .svg×5, .png×3

### auditor — `auditor`

- Tipo: proyecto-auditor · Recomendación: **mantener**
- Nota: Este proyecto auditor. Solo lectura sobre el resto del repo; escribe solo en auditor/generated/ y auditor/audits/.
- Archivos: 5 · Tamaño: 30.7 KB · HTML: 0 · Markdown: 2 · Tests (heurística): 0
- Extensiones top: .md×2, .json×2, .mjs×1
- Node `auditor/package.json` scripts: check, inventory

### brand-kit — `brand-kit`

- Tipo: kit-marca · Recomendación: **elegir-canonica**
- Nota: Copia MÁS RECIENTE: index.html con enlaces de 'abrir' en tamaño real + zip de descarga + README enlazado. Base para consolidación.
- Archivos: 212 · Tamaño: 11.5 MB · HTML: 1 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: .png×139, .svg×29, .pdf×28, .txt×3, .jpg×3, .cjs×2, .ttf×2, (sin extensión)×2
- index.html: 1 (brand-kit/index.html)
- requirements.txt: brand-kit/_fuente/requirements.txt

### brand-kit-2 — `brand-kit 2`

- Tipo: kit-marca · Recomendación: **consolidar-duplicado**
- Nota: EVIDENCIADO: ~98% idéntica a brand-kit; difiere solo index.html (versión intermedia, sin 'abrir' ni zip) y 2 scripts _fuente. Redundante: descartar.
- Archivos: 210 · Tamaño: 11.5 MB · HTML: 1 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: .png×139, .svg×29, .pdf×28, .txt×3, .jpg×3, .cjs×2, .ttf×2, .py×1
- index.html: 1 (brand-kit 2/index.html)
- requirements.txt: brand-kit 2/_fuente/requirements.txt

### brand-kit-3 — `brand-kit 3`

- Tipo: kit-marca · Recomendación: **consolidar-duplicado**
- Nota: EVIDENCIADO: index.html MÁS ANTIGUO (sin enlaces, sin botón de descarga). Redundante: descartar.
- Archivos: 212 · Tamaño: 11.5 MB · HTML: 1 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: .png×139, .svg×29, .pdf×28, .txt×3, .jpg×3, .cjs×2, .ttf×2, (sin extensión)×2
- index.html: 1 (brand-kit 3/index.html)
- requirements.txt: brand-kit 3/_fuente/requirements.txt

### brand-kit-4 — `brand-kit 4`

- Tipo: kit-marca · Recomendación: **consolidar-duplicado**
- Nota: EVIDENCIADO: misma variante antigua que brand-kit 3 en index.html. Redundante: descartar.
- Archivos: 210 · Tamaño: 11.5 MB · HTML: 1 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: .png×139, .svg×29, .pdf×28, .txt×3, .jpg×3, .cjs×2, .ttf×2, .py×1
- index.html: 1 (brand-kit 4/index.html)
- requirements.txt: brand-kit 4/_fuente/requirements.txt

### brandbook — `brandbook`

- Tipo: marca-assets · Recomendación: **referencia-marca**
- Nota: Asset book estático (index.html + media). Referencia de marca, no app.
- Archivos: 19 · Tamaño: 8.4 MB · HTML: 1 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .png×9, .jpg×8, .pdf×1, .html×1
- index.html: 1 (brandbook/index.html)

### branding-hub — `branding-hub`

- Tipo: marca-assets · Recomendación: **inventariar**
- Nota: Hub de branding con README. Revisar solapamiento con brandbook y brand-kit.
- Archivos: 52 · Tamaño: 4.0 MB · HTML: 0 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: (sin extensión)×10, .pfb×10, .php×9, .ttf×4, .js×3, .wasm×3, .mjs×2, .jpg×2

### catalogo — `catalogo`

- Tipo: catalogo-datos · Recomendación: **mantener-fuente-de-verdad**
- Nota: catalogo.json (41 fichas) + esquema + misiones. Fuente que App/web sincroniza a 25 plantillas editoriales.
- Archivos: 82 · Tamaño: 354.8 KB · HTML: 1 · Markdown: 45 · Tests (heurística): 0
- Extensiones top: .md×45, .svg×26, .json×5, .py×2, .js×2, .html×1, .css×1
- index.html: 1 (catalogo/dashboard/public/index.html)

### catalogo-dashboard — `catalogo/dashboard`

- Tipo: dashboard-estatico (dentro de `catalogo`) · Recomendación: **remediar-credenciales-antes-de-conservar**
- Nota: Torre de Control (server.js + public/). SEGURIDAD: config.json y server.js tienen admin code y session secret en claro COMMITEDOS (solo escucha 127.0.0.1, pero el valor viaja por GitHub). Rotar y mover a .env antes de conservarlo. Solapa con dashboard/ y marketing/dashboard: decidir uno canónico.
- Archivos: 33 · Tamaño: 86.4 KB · HTML: 1 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .svg×26, .json×2, .js×2, .py×1, .html×1, .css×1
- index.html: 1 (catalogo/dashboard/public/index.html)

### content-raiz — `content`

- Tipo: contenido · Recomendación: **revisar-antes-de-archivar**
- Nota: 3 archivos: avatar-demo (heygen script, srt, pack). Contenido demo, sin codebase.
- Archivos: 3 · Tamaño: 6.9 KB · HTML: 0 · Markdown: 1 · Tests (heurística): 0
- Extensiones top: .srt×1, .md×1, .txt×1

### dashboard-raiz — `dashboard`

- Tipo: dashboard-estatico · Recomendación: **revisar-solapamiento**
- Nota: index.html + links + skool-audit-plan. Dashboard histórico/operativo suelto.
- Archivos: 4 · Tamaño: 64.7 KB · HTML: 3 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .html×3, .json×1
- index.html: 1 (dashboard/index.html)

### entregables-raiz — `entregables`

- Tipo: entregables · Recomendación: **inventariar-por-paquete**
- Nota: Entregables multimedia de raíz (Higgsfield, Lucia...). Incluye duplicado 'Lucia 2'. No confundir con App/entregables.
- Archivos: 105 · Tamaño: 195.3 MB · HTML: 0 · Markdown: 23 · Tests (heurística): 0
- Extensiones top: .png×51, .md×23, .json×17, .txt×7, .mp4×3, (sin extensión)×1, .jpg×1, .py×1

### marketing — `marketing`

- Tipo: contenido-marketing · Recomendación: **inventariar-por-kit**
- Nota: Kits HTML de redes, publicaciones, método de contenido y research ads en crudo. Activo de contenido, no un solo codebase.
- Archivos: 845 · Tamaño: 277.1 MB · HTML: 149 · Markdown: 203 · Tests (heurística): 0
- Extensiones top: .json×221, .md×203, .html×149, .png×131, .jpg×60, .py×24, .txt×16, .sh×7

### marketing-dashboard — `marketing/dashboard`

- Tipo: dashboard-datos (dentro de `marketing`) · Recomendación: **revisar-solapamiento**
- Nota: Solo datos (clickup_ids.json). Sin entrypoint propio: depende de otro dashboard para verse.
- Archivos: 5 · Tamaño: 63.8 KB · HTML: 2 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .html×2, .py×2, .json×1

### muse-raiz — `muse`

- Tipo: documentacion-muse · Recomendación: **absorber-a-wiki**
- Nota: EVIDENCIADO: 4 archivos de guía Muse (mcpsetup, MENSAJE_SQUAD_KB, CRUCE_BASES x2 .md/.pdf). Documentación, sin código; NO colisiona con App/muse-bridge a nivel de contenido. Mover a wiki o App/manuales. OJO: scripts/set_telegram_token.py guarda token; revisar que no exista token real en muse/.
- Archivos: 4 · Tamaño: 221.0 KB · HTML: 0 · Markdown: 3 · Tests (heurística): 0
- Extensiones top: .md×3, .pdf×1

### research — `research`

- Tipo: investigacion · Recomendación: **inventariar**
- Nota: Investigación (attentionos y otros). Datos y documentos, no producto.
- Archivos: 30 · Tamaño: 8.2 MB · HTML: 1 · Markdown: 9 · Tests (heurística): 0
- Extensiones top: .md×9, .json×9, .jpg×3, (sin extensión)×2, .png×2, .mp4×2, .csv×1, .html×1
- index.html: 1 (research/attentionos/template/index.html)

### scripts-raiz — `scripts`

- Tipo: scripts-sueltos · Recomendación: **revisar-antes-de-archivar**
- Nota: 3 scripts: open_dashboard.sh, start_kanban_sprint.sh, set_telegram_token.py (guarda token de Telegram). El último no debe quedar expuesto: verificar y reubicar a App/web/scripts o eliminar.
- Archivos: 3 · Tamaño: 1.3 KB · HTML: 0 · Markdown: 0 · Tests (heurística): 0
- Extensiones top: .sh×2, .py×1

### wiki — `wiki`

- Tipo: documentacion · Recomendación: **mantener**
- Nota: Wiki del proyecto (incluye PiAgenticos) + diagramas. Documentación viva, no runtime.
- Archivos: 19 · Tamaño: 2.0 MB · HTML: 2 · Markdown: 9 · Tests (heurística): 0
- Extensiones top: .md×9, .json×8, .html×2

## Marcadores fuera de candidato

Ninguno: todo marcador real del repo cae dentro de la taxonomía curada. Si aparece algo aquí tras correr el auditor, falta un candidato en `candidates.json`.

## Decisiones pendientes (no resueltas por este inventario)

1. **Duplicados `brand-kit*`**: elegir copia canónica y consolidar las otras tres.
2. **Solapamiento de dashboards**: `catalogo/dashboard`, `dashboard/` y `marketing/dashboard` — decidir cuál es el operativo.
3. **Carpetas sueltas debiles**: `agentlab/`, `muse/`, `scripts/`, `content/` — absorber o archivar con inventario por archivo.
4. **Sitio vivo**: ¿`agenticos-club/site` sigue publicado o lo reemplazó `App/web`?
5. **Marca fragmentada**: `brandbook/` vs `branding-hub/` vs `assets/` vs kit canónico.

