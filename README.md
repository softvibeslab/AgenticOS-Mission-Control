# AgenticOS Mission Control

Workspace operativo de Softvibes para crear, organizar y lanzar el curso/comunidad AgenticOS: avatares, agentes, automatizaciones y sistemas de negocio con IA.

## Wiki de la app

La documentación de producto de la app web está en [`wiki/Home.md`](wiki/Home.md).

## Abrir dashboard

```bash
open dashboard/index.html
# o
./scripts/open_dashboard.sh
```

## Qué incluye

- Dashboard interactivo local en `dashboard/index.html`.
- Kanban de tareas, subtareas, owners y progreso.
- Wiki de recursos y herramientas para creación del curso.
- Plan del sistema de creación del curso.
- Materiales de Skool, prompts, marca, assets y curso Avatar IA.
- Research de repos, MCPs, Skool y herramientas de course creation.

## Estructura del repositorio

| Carpeta / archivo | Qué es |
|---|---|
| `marketing/01_base_conocimiento/` | **Base de conocimientos canónica**: `AGENTICOS_BRIEF.md` (brief maestro), `MANIFIESTO_FUENTES.md` y `fuentes/` con 9 áreas temáticas. |
| `marketing/02_estrategias/` | Estrategia maestra, propuesta de oferta fundadora e investigación (MIFA, benchmarks, cerebros de creadores). |
| `marketing/03_redes_y_contenido/` | Parrillas, borradores, snapshot de Skool y kit de vestir redes. |
| `marketing/04_metodo_contenido/` | Método 4×4 de contenido: matriz xlsx, dashboard de prompts, specs del agente estratega. |
| `entregables/` | Paquetes entregables: `AgenticOS_Lucia_ChatGPT_2026-11-28/` (KB + prompts + casting de Lucía, también como `.zip` para compartir) y piloto Higgsfield 5s. |
| `brand-kit/` (+ `brand-kit 2/3/4`) | Kit de marca (logos, favicons, OG images); las carpetas numeradas son iteraciones previas. `AgenticOS-BrandKit-v1.zip` es el empaquetado para compartir. |
| `brandbook/`, `branding-hub/` | Brandbook navegable y hub de branding. |
| `guiones-video/` | Guiones, prompts y assets de video (pitch 12×5, casting avatar Lucía). |
| `agenticos-club/` | Plan y materiales del sitio agenticos.club. |
| `multimedia/`, `assets/` | Material audiovisual y assets generales. |
| `redes/` | Plan de redes sociales. |
| `dashboard/` | Mission Control interactivo local. |
| `PROJECT_CONTEXT.md` | Contexto general del proyecto para agentes/colaboradores. |

## Archivos clave

- `dashboard/index.html` — Mission Control interactivo.
- `RESOURCES_WIKI.md` — wiki curada de herramientas/repos/MCPs.
- `COURSE_CREATION_SYSTEM_PLAN.md` — plan para convertir recursos en curso.
- `PLAN.md` — plan estratégico AgenticOS.
- `PROMPTS.md` — prompts reutilizables.
- `TOOLS_SKILLS_MCPS.md` — stack AI/Hermes/MCP.
- `SKOOL_BASE.md` / `SKOOL_ABOUT.md` — copy para comunidad Skool.
- `CURSO_AVATAR_IA_60_MIN.md` — lead magnet / curso inicial.

## Equipo

- Vivi — Growth Marketing & Event Coordinator.
- Omar — marketing, producción y edición de contenido con AI.
- Chris — ventas, contenido, workflows, video AI, HeyGen, Premiere.
- Roger — Forward Deployed Engineer, Android Senior, liderazgo, mentoría y coaching.

## Nota de seguridad

No subir tokens ni `.env`. El script `scripts/set_telegram_token.py` usa un token local de BotFather, pero el valor real debe vivir fuera del repo.
