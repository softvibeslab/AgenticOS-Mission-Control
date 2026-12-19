# Bitácora

Lo más reciente arriba. Formato: fecha · qué · dónde quedó · pendiente.

## 2026-12-19 · Documentación del trabajo y plan en el repo
- Se crea `bitacora/` con esta bitácora, el plan vigente (`PLAN.md`) y las tareas para AlianHub (`tareas-alianhub.csv`).
- Se agrega a `AGENTS.md` la regla de documentar todo trabajo aquí.
- AlianHub: la conexión no tenía sesión iniciada, así que las tareas quedan listas en CSV para importarlas en cuanto se reconecte.

## 2026-12-18 · Base de conocimiento para agentes (PR #4, abierto)
- PR #4 `docs(kb)`: estructura de la base de conocimiento para los agentes. Pendiente de revisión y merge.

## 2026-12-17 · Legal y wiki (PR #2 y #3, abiertos)
- PR #3: actualiza el domicilio legal en aviso de privacidad y términos. Pendiente de revisión.
- PR #2: wiki y dashboard de descubrimiento de AgenticOS. Pendiente de revisión.

## 2026-12-12 · Plan MVP del taller y kit Muse
- Plan MVP del taller (Claude Doc): https://claude.ai/artifact/WzrbCqhLrpEq98mASCAX9r. Resumido en `PLAN.md`.
- Kit del taller "Reto AgenticOS con Muse": artefacto https://claude.ai/artifact/JU5uRuiwqkLwERFvMgEszN y PR #1 (`taller/muse-agentico/`: prompts Muse, esquemas JSON de solicitud y huella digital, arquitectura y guía para asistentes). PR #1 sigue abierto.
- Propuesta de puente por correo para la huella digital (Muse → Gmail → buzón del taller → perfil Hermes `taller-diagnostico` → respuesta `[AgenticOS-HUELLA]`). No montado aún.

## 2026-12-08 · Vínculo Muse ↔ AgenticOS (release `muse-link-20261208`)
- `0090362` vínculo seguro Muse ↔ AgenticOS vía MCP por miembro: `/conecta-muse` y `POST /api/mcp` de solo lectura (`mi_contexto`, `mis_workflows`).
- `d3998bb` guía pública para probar Muse desde el celular.
- `0c55ebc` seguridad: se bloquea a propósito el envío de tareas de miembros al gateway Hermes del operador.
- `40f0dad` aclara que el MCP es de solo lectura y evita tokens en el chat.
- `8c204f4` release documentada en `App/web/DEPLOYMENT.md` (15 pruebas Node, smoke HTTPS correcto, backup previo de SQLite).
- `e9805d0` / `b987865` app web, catálogo de workflows, wiki y agentlab llegan a `main`.

## 2026-12-05 · Playground v1 y PWA
- Playground publicado (25 plantillas, editor, borradores, versiones, exportación JSON). Copiloto, conexiones y **Ejecutar** siguen deshabilitados.
- PWA instalable (`/instalar`) y entrevista de onboarding con código de taller (`member_context`).

## 2026-12-04 y antes
- `008b67e` base de conocimientos, brand kit, entregables y marketing.
- `b3b15b8` método de contenido con parrilla y calendario.

## Estado de los otros repos
- `appagenticos`: copia vieja (5 dic) de `App/web`, sin Playground, MCP ni Muse. Su PR #1 (avatar 3D "Compañero") hay que portarlo aquí.
- `AgenticOs-PC`: vacío, sin commits.
