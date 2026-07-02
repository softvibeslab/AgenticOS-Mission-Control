# AgenticOS Meta/Skool Staging UI

Fecha: 2026-07-02
Estado: implementado

## Objetivo

Mejorar los módulos de publicación del dashboard para que se parezcan más a herramientas reales de operación:

- Parrilla: inspirada en Meta Business Suite / planner de contenido.
- Multimedia: inspirada en asset manager con preview visual y video.
- Copys: banco de variantes con preview tipo post/anuncio.
- Skool Staging: clon editorial inspirado en Skool con About, cover, métricas, classroom y demo.

## Fuente real usada

Página pública revisada:

`https://www.skool.com/emprendedores-con-ia-6640/about`

Datos incorporados:

- Nombre: AgenticOS/Emprende Inteligente.
- Estado: Private.
- Miembros: 2.
- Online: 0.
- Admins: 2.
- Precio: Free.
- Owner público: Chris G.
- Tagline/meta description pública.
- About público completo.
- Imagen de portada pública.

## Assets agregados

- `dashboard/assets/agenticos/skool-cover-real.png`
- `dashboard/assets/agenticos/softvibeslab-demo-workflow-v0.mp4`
- `assets/agenticos/skool-cover-real.png`
- `assets/agenticos/softvibeslab-demo-workflow-v0.mp4`

La portada se descargó desde el asset público de Skool.
El video demo se copió desde:

`/root/softvibeslab-agentic-community/demo_workflow/output/softvibeslab_demo_workflow_v0.mp4`

## Cambios de UX

### Parrilla

Ahora tiene:

- Vista tipo Meta planner.
- Panel de estados.
- Cards por fecha/hora/canal/placement.
- Campos de campaña, objetivo, audiencia, budget, asset y copy.
- Preview social lateral.

### Multimedia

Ahora tiene:

- Preview de imagen.
- Preview de MP4 local.
- Embed de YouTube cuando hay URL.
- Botón “Vincular YouTube”.
- Campos de thumbnail, placement, derechos y fuente original.

### Copys

Ahora tiene:

- Lista de copys con estado.
- Hook, body, CTA y riesgo.
- Preview tipo teléfono/post/anuncio.

### Skool Staging

Ahora tiene:

- Hero con portada real de Skool.
- Métricas reales públicas.
- About real capturado.
- Video demo local o YouTube.
- Cards tipo classroom para cursos/posts.
- Links a video demo, YouTube y checklist de publicación.

## Validación

Antes de deploy:

```bash
python3 -m json.tool dashboard/agenticos-dashboard.seed.json >/tmp/seed-ok.json
node --check /tmp/agenticos_mission_control.js
node --check /tmp/index.js
```

Después de deploy:

```bash
curl -sI https://agenticos.salesmastersminds.com/
curl -s https://agenticos.salesmastersminds.com/ | grep -E 'Planner estilo Meta|Skool clone/staging|AgenticOS/Emprende Inteligente|Vincular YouTube'
```

## Nota

Si un navegador ya tiene localStorage antiguo, el dashboard ahora migra registros nuevos por ID para que aparezcan los nuevos assets, copys, piezas de parrilla y staging sin borrar datos locales.
