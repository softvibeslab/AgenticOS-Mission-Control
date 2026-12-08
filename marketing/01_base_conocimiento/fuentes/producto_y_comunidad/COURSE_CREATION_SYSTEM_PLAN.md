# AgenticOS Course Creation System Plan

Objetivo: convertir investigación, herramientas y comunidad en un sistema operativo para crear el curso de forma organizada, automatizada y accionable.

## Decisiones lazy

1. Skool sigue como plataforma principal por ahora.
2. El dashboard local es el command center del equipo.
3. La wiki de recursos vive dentro del dashboard + `RESOURCES_WIKI.md`.
4. MCP/Skool se prueba como spike, no se automatiza publicación todavía.
5. LearnHouse/101.school/generadores propios son referencia, no dependencia inmediata.

## Stack recomendado por etapa

### 1. Diseño curricular
- Community Canvas: identidad, miembros, valores, rituales, experiencia.
- awesome-ml-courses / awesome-ai-courses / Coursera list: benchmark de rutas.
- course-builder: patrón research-driven para convertir fuentes en módulos.

Output: mapa de módulos, promesa por módulo, ejercicios y entregables.

### 2. Producción de contenido
- ai-course-creation-tools: comparar herramientas para guion/slides/quizzes/LMS.
- PalmPoweredCourseGenerator / 101.school: inspiración para generador interno.
- youtube-content skill: extraer transcripts y convertir videos en clases/briefs.
- humanizer skill: volver el copy más mexicano, claro y menos genérico.

Output: guiones, slides, ejercicios, quizzes, clips y posts.

### 3. Comunidad y Skool
- pcuo1404/skool: checklist de features y pricing.
- Community Canvas: onboarding, reglas, rituales, pertenencia.
- Skool MCP / MCPMarket: posible automatización de miembros, posts, cursos, reportes.

Output: setup de Skool, posts iniciales, onboarding, rituales y métricas.

### 4. Operación AI/Hermes
- hermes-project-ops-launch: workspace, plan, tablero, prompts.
- writing-plans: convertir ideas en tareas pequeñas.
- kanban-orchestrator/worker: ejecución multiagente.
- native-mcp: conectar MCPs de Skool o herramientas externas.
- cronjob: reporte semanal y recordatorios.

Output: tablero vivo, tareas por owner, reportes y automatizaciones.

## Backlog inmediato

### Sprint 1 — Wiki y estructura
- Revisar recursos en dashboard.
- Marcar 5 recursos core.
- Definir módulos del curso desde Community Canvas + course-builder.
- Crear checklist de configuración Skool.

### Sprint 2 — Producción
- Crear outline del curso Avatar IA en 60 min.
- Producir primera clase completa.
- Crear 3 piezas de captación por clase.
- Crear quiz/checklist por módulo.

### Sprint 3 — Automatización controlada
- Probar Skool MCP en modo lectura.
- Documentar auth y límites.
- Generar reporte de comunidad manual/semiautomático.
- Solo después habilitar acciones de escritura.

## Riesgos

- Scraping o APIs no oficiales de Skool pueden romperse.
- Demasiadas herramientas distraen al equipo.
- Generar cursos con IA sin criterio produce contenido genérico.

## Regla operativa

Cada herramienta nueva debe responder:
1. ¿Qué entregable acelera?
2. ¿Quién la usa?
3. ¿Qué tarea concreta desbloquea esta semana?
4. ¿Se queda en la wiki o entra al stack operativo?
