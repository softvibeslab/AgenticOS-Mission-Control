# AgenticOS Mission Control

Workspace operativo de Softvibes para crear, organizar y lanzar el curso/comunidad AgenticOS: avatares, agentes, automatizaciones y sistemas de negocio con IA.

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
