# AgenticOS Content Staging System

Fecha: 2026-07-02
Estado: implementado en dashboard público

URL:

https://agenticos.salesmastersminds.com/

## Objetivo

Convertir el dashboard en un intermediario operativo antes de publicar contenido en Instagram, YouTube, Skool, email o landing.

La regla es:

Idea → Brief → Producción → Review → Aprobado → Publicado/Exportado

Nada debería pasar a Skool o redes sin:

- owner
- canal
- asset multimedia
- copy
- CTA
- revisión de riesgo/promesa
- evidencia/link final

## Módulos agregados

### 1. Parrilla

Gestiona piezas de contenido por fecha, canal, formato, pilar, owner, hook, CTA, asset vinculado, copy vinculado y estado.

Estados:

- Idea
- Brief
- Producción
- Review
- Aprobado
- Programado
- Publicado
- Blocked

### 2. Multimedia

Biblioteca de assets:

- videos
- imágenes
- thumbnails
- screen recordings
- documentos
- PDFs
- recursos de curso

Cada asset incluye estado, owner, derechos, uso y link/fuente.

### 3. Copys

Banco de:

- hooks
- captions
- posts Skool
- emails
- CTAs
- objeciones
- disclaimers/riesgos

Sirve como fuente de verdad antes de publicar.

### 4. Skool Staging

Clon editorial de Skool dentro del dashboard.

Sirve para preparar:

- cursos
- módulos
- lecciones
- posts
- community prompts
- classroom content

Primero se aprueba aquí. Después se pasa a Skool manualmente o por MCP cuando la integración esté validada.

### 5. Aprobación

Flujo de gates:

1. Intake
2. Brief
3. Producción
4. Review
5. Aprobado
6. Publicado/Exportado

Incluye prompt de revisión para Hermes/AI.

### 6. Superpoderes

Inventario de capacidades implementables:

- Content Gate
- AI Brief Generator
- Copy Bank
- Media Library
- Skool Staging
- Manual/MCP Export
- Risk & Compliance Check
- Repurpose Engine

## MCP / Skool

El dashboard deja preparado el flujo para Skool MCP, pero Skool MCP sigue clasificado como experimental.

Recomendación operativa:

1. Usar export/manual primero.
2. Validar login, permisos y estabilidad del MCP.
3. Solo automatizar publicación cuando el equipo acepte el riesgo.
4. Mantener evidencia en el dashboard después de publicar.

## Archivos modificados

Dashboard fuente:

`/root/softvibeslab-agentic-community/dashboard/agenticos_mission_control.html`

Seed/data:

`/root/softvibeslab-agentic-community/dashboard/agenticos-dashboard.seed.json`

Deploy:

`/var/www/html/agenticos/index.html`

## Verificación

- JSON válido.
- JavaScript embebido válido con `node --check`.
- Dashboard publicado por nginx.
- HTTPS activo.
