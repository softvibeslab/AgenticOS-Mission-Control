# Auditoría de Skool y PR de contenido aprobado — Plan de implementación

> **Para Hermes:** ejecutar este plan paso a paso. No modificar Skool durante la auditoría; Skool solo se actualiza después del merge y con autorización explícita.

**Objetivo:** extraer y documentar el estado completo de AgenticOS en Skool, compararlo con el repositorio, preparar una rama revisable y fusionar únicamente los cambios de contenido aprobados.

**Arquitectura:** el repositorio será la fuente revisable. La captura de Skool se guardará bajo `docs/skool/` como referencia fechada y separada del contenido canónico existente. Una matriz mostrará `igual`, `solo en Skool`, `solo en repo`, `diferente`, `aprobar`, `editar` o `descartar`. El PR incluirá la referencia y únicamente las modificaciones canónicas aprobadas.

**Stack:** MCP de Skool, Markdown, JSON, Git y GitHub CLI. Sin dependencias nuevas.

---

## Contexto verificado

- Comunidad: `emprendedores-con-ia-6640`.
- Repo: `softvibeslab/AgenticOS-Mission-Control`.
- Rama base: `main`.
- Inventario actual: 9 cursos y 51 lecciones reportadas por Skool.
- Comunidad: 5 miembros, 43 visitantes, 3 registros, una categoría y cero eventos.
- Hay respuestas incompletas del listado de lecciones en cuatro cursos: Skool reporta cantidades, pero no devuelve IDs/estructura. Esos cursos requieren lectura individual o fallback del CLI/API.
- No hay PRs abiertos.
- El árbol local tiene cambios previos sin commit en `SETUP_STATUS.md` y `PROJECT_CONTEXT.md`; deben preservarse, pero no mezclarse accidentalmente con la captura.

## Resultado esperado

```text
docs/skool/
├── README.md
├── snapshot-2026-08-01/
│   ├── community.md
│   ├── analytics.json
│   ├── courses.json
│   ├── posts.json
│   ├── events.json
│   ├── manifest.json
│   └── courses/
│       └── <course-slug>/
│           ├── course.md
│           └── lessons/
│               └── <lesson-slug>.md
├── RECONCILIATION.md
└── APPROVAL_MATRIX.md
```

No guardar contraseñas, cookies, tokens, correos privados, bios, URLs de fotos ni un padrón completo de miembros. Solo métricas agregadas y contenido educativo/comunitario necesario para la auditoría.

---

### Tarea 1: Proteger el estado local y crear la rama

**Objetivo:** iniciar la auditoría sin perder ni mezclar cambios existentes.

**Rama propuesta:** `docs/skool-content-audit-20260801`

**Pasos:**

1. Revisar `git status --short` y `git diff`.
2. Confirmar que `SETUP_STATUS.md` y `PROJECT_CONTEXT.md` pertenecen al contexto del proyecto.
3. Crear la rama desde el estado actual para preservar esos cambios:
   ```bash
   git switch -c docs/skool-content-audit-20260801
   ```
4. Hacer un primer commit separado del contexto ya preparado:
   ```bash
   git add SETUP_STATUS.md PROJECT_CONTEXT.md
   git commit -m "docs: add current AgenticOS project context"
   ```
5. Verificar:
   ```bash
   git status --short
   git log -2 --oneline
   ```

**Criterio de salida:** rama correcta, árbol limpio y cambios previos preservados en un commit independiente.

---

### Tarea 2: Crear el esquema de documentación

**Objetivo:** separar evidencia de Skool, análisis y contenido canónico.

**Archivos:**

- Crear: `docs/skool/README.md`
- Crear: `docs/skool/snapshot-2026-08-01/manifest.json`
- Crear: `docs/skool/RECONCILIATION.md`
- Crear: `docs/skool/APPROVAL_MATRIX.md`

**Pasos:**

1. Documentar en `README.md`:
   - Skool es el sistema remoto observado.
   - El snapshot es una referencia fechada, no una aprobación editorial.
   - El contenido canónico aprobado vive en los archivos principales del repo.
   - Ningún cambio del snapshot se publica automáticamente en Skool.
2. Definir en `manifest.json` por elemento:
   - `type`, `id`, `course_id`, `title`, `path`, `source_url`, `privacy`, `captured_at`, `content_status`.
3. Definir estados editoriales permitidos:
   - `pending`, `approved`, `edit_required`, `rejected`.
4. Validar JSON con stdlib:
   ```bash
   python3 -m json.tool docs/skool/snapshot-2026-08-01/manifest.json >/dev/null
   ```
5. Commit:
   ```bash
   git add docs/skool
   git commit -m "docs: add Skool audit structure"
   ```

**Criterio de salida:** estructura mínima, JSON válido y reglas de aprobación explícitas.

---

### Tarea 3: Capturar el inventario comunitario

**Objetivo:** registrar el estado de comunidad sin exponer datos personales innecesarios.

**Fuentes MCP:**

- `skool_get_analytics`
- `skool_get_categories`
- `skool_get_posts`
- `skool_list_events`
- `skool_list_courses`
- `skool_get_members` solo para conteos, roles agregados y contribución agregada.

**Archivos:**

- Crear: `docs/skool/snapshot-2026-08-01/community.md`
- Crear: `docs/skool/snapshot-2026-08-01/analytics.json`
- Crear: `docs/skool/snapshot-2026-08-01/courses.json`
- Crear: `docs/skool/snapshot-2026-08-01/posts.json`
- Crear: `docs/skool/snapshot-2026-08-01/events.json`

**Pasos:**

1. Volver a consultar todas las fuentes para que la captura tenga una sola fecha.
2. Deduplicar posts por ID.
3. Guardar métricas de inventario separadas de métricas de adopción.
4. Excluir PII de miembros.
5. Registrar anomalías del MCP, especialmente cantidades sin items.
6. Validar todos los JSON:
   ```bash
   python3 - <<'PY'
   import json
   from pathlib import Path
   for path in Path('docs/skool/snapshot-2026-08-01').glob('*.json'):
       json.loads(path.read_text())
       print('OK', path)
   PY
   ```
7. Commit:
   ```bash
   git add docs/skool/snapshot-2026-08-01
   git commit -m "docs: capture Skool community inventory"
   ```

**Criterio de salida:** métricas y catálogo reproducibles, posts deduplicados y cero secretos/PII innecesaria.

---

### Tarea 4: Descargar las 51 lecciones

**Objetivo:** conservar una copia Markdown legible de cada curso, módulo y lección.

**Archivos:**

- Crear: `docs/skool/snapshot-2026-08-01/courses/<course-slug>/course.md`
- Crear: `docs/skool/snapshot-2026-08-01/courses/<course-slug>/lessons/<lesson-slug>.md`
- Modificar: `docs/skool/snapshot-2026-08-01/manifest.json`

**Pasos:**

1. Por cada curso, registrar título, descripción, privacidad, ID y short ID.
2. Listar carpetas y lecciones.
3. Obtener cada lección por ID con `skool_get_lesson`.
4. Convertir el HTML recuperado a Markdown conservando:
   - encabezados,
   - listas,
   - enlaces,
   - videos,
   - recursos adjuntos,
   - CTA y entregables.
5. Para los cuatro cursos cuyo listado devuelve cantidades sin items:
   - intentar `skool_get_lesson` con URL/short ID conocido;
   - si no hay IDs, usar el fallback read-only del CLI/API;
   - registrar cualquier lección inaccesible como `capture_failed`, sin inventar contenido.
6. Añadir frontmatter simple a cada lección:
   ```yaml
   ---
   skool_id: "..."
   course: "..."
   source_url: "..."
   captured_at: "2026-08-01"
   approval: pending
   ---
   ```
7. Verificar que el número de archivos coincide con el número de lecciones recuperables y explicar cualquier diferencia.
8. Commit por grupos de cursos, no un commit gigante:
   ```bash
   git add docs/skool/snapshot-2026-08-01/courses docs/skool/snapshot-2026-08-01/manifest.json
   git commit -m "docs: capture Skool classroom content"
   ```

**Criterio de salida:** cada lección recuperable tiene archivo, ID y URL de origen; las faltantes están identificadas explícitamente.

---

### Tarea 5: Reconciliar Skool contra el repositorio

**Objetivo:** mostrar qué coincide, qué falta y qué requiere decisión humana.

**Archivo:** `docs/skool/RECONCILIATION.md`

**Comparar contra:**

- `CURSO_AVATAR_IA_60_MIN.md`
- `CLASE_LOS_3_NIVELES_DE_IA.md`
- `PRIMER_AGENTE_CONTENIDO.md`
- `EPIC_4_PRIMER_AGENTE.md`
- `HERMES_INTRO_AGENTICOS.md`
- `SKOOL_BASE.md`
- `SKOOL_ABOUT.md`
- `SKOOL_COMMUNITY_FOUNDER.md`
- `PLANTILLAS_AVATAR_IA.md`
- `RETO_7_DIAS_AVATAR_IA.md`

**Pasos:**

1. Mapear cada curso/lección remota a su archivo canónico potencial.
2. Clasificar cada elemento:
   - `igual`,
   - `solo_en_skool`,
   - `solo_en_repo`,
   - `diferente`,
   - `sin_equivalente`.
3. Resumir diferencias de título, estructura, contenido, CTA, recursos, privacidad y estado editorial.
4. Detectar duplicados y cursos de prueba.
5. Proponer una acción mínima por elemento: conservar, actualizar repo, actualizar Skool después del merge, archivar o eliminar posteriormente.
6. No modificar todavía archivos canónicos.
7. Commit:
   ```bash
   git add docs/skool/RECONCILIATION.md
   git commit -m "docs: reconcile Skool content with repository"
   ```

**Criterio de salida:** cada curso tiene una decisión propuesta y ninguna diferencia importante queda escondida.

---

### Tarea 6: Preparar la matriz de aprobación

**Objetivo:** permitir que Roger, Vivi y el equipo aprueben contenido sin revisar un volcado técnico.

**Archivo:** `docs/skool/APPROVAL_MATRIX.md`

**Columnas:**

- ID
- Curso/módulo/lección
- Fuente
- Diferencia resumida
- Acción propuesta
- Owner sugerido
- Estado
- Comentario de revisión

**Owners sugeridos:**

- Roger: arquitectura AgenticOS, Hermes, agentes y aprobación final.
- Vivi: propuesta, onboarding, marketing y CTA.
- Omar/Chris: producción, edición, video y claridad práctica.

**Pasos:**

1. Priorizar primero `Crea tu Avatar con IA en 60 minutos`.
2. Marcar cursos de prueba o duplicados como `edit_required` o `rejected`, nunca borrarlos automáticamente.
3. Separar aprobación editorial de acción técnica.
4. Pedir aprobación explícita por IDs, por ejemplo: `AVATAR-01..07 approved`.
5. Commit:
   ```bash
   git add docs/skool/APPROVAL_MATRIX.md
   git commit -m "docs: add Skool content approval matrix"
   ```

**Criterio de salida:** el equipo puede aprobar por ID y entender el impacto sin abrir todos los archivos.

---

### Tarea 7: Aplicar únicamente contenido aprobado al repo

**Objetivo:** convertir decisiones aprobadas en cambios canónicos revisables.

**Archivos:** solo los indicados como `approved` en `APPROVAL_MATRIX.md`.

**Pasos por elemento aprobado:**

1. Cambiar `approval: pending` a `approved` en la referencia.
2. Aplicar el cambio mínimo al archivo canónico correspondiente.
3. Mantener IDs y URLs de Skool solo en `docs/skool/`; no contaminar el contenido educativo.
4. Revisar ortografía, links y estructura.
5. Actualizar `RECONCILIATION.md` con el resultado.
6. Commit por curso aprobado:
   ```bash
   git add <archivos-aprobados> docs/skool/APPROVAL_MATRIX.md docs/skool/RECONCILIATION.md
   git commit -m "docs: approve <nombre-del-curso> content"
   ```

**Criterio de salida:** el diff canónico contiene solo decisiones aprobadas; pendientes y rechazados permanecen como referencia.

---

### Tarea 8: Validación final

**Objetivo:** probar que el snapshot y el PR son completos y seguros.

**Pasos:**

1. Validar JSON.
2. Buscar secretos y credenciales antes de subir:
   ```bash
   git diff main...HEAD --check
   git grep -nE 'TELEGRAM_BOT_TOKEN|auth_token|password|cookie' -- docs/skool || true
   ```
3. Comprobar enlaces y archivos referenciados con un script Python stdlib pequeño o revisión manual.
4. Confirmar:
   - 9 cursos inventariados;
   - 51 lecciones contabilizadas o faltantes explicadas;
   - posts deduplicados;
   - métricas fechadas;
   - matriz sin estados inválidos;
   - ningún cambio escrito en Skool.
5. Revisar el diff:
   ```bash
   git status --short
   git diff --stat main...HEAD
   git diff --check main...HEAD
   ```

**Criterio de salida:** árbol limpio, auditoría trazable y sin secretos.

---

### Tarea 9: Push y PR de revisión

**Objetivo:** abrir un PR claro y no fusionarlo sin aprobación.

**Pasos:**

1. Push:
   ```bash
   git push -u origin docs/skool-content-audit-20260801
   ```
2. Abrir PR inicialmente como draft:
   ```bash
   gh pr create --draft \
     --base main \
     --title "docs: audit and reconcile AgenticOS Skool content" \
     --body-file docs/skool/PR_BODY.md
   ```
3. El cuerpo del PR debe incluir:
   - alcance,
   - snapshot fechado,
   - inventario recuperado/faltante,
   - cursos aprobados,
   - pendientes y rechazados,
   - validaciones,
   - aclaración: no se modificó Skool.
4. Solicitar revisión del equipo.
5. Convertir a ready solo cuando la matriz tenga las aprobaciones necesarias.

**Criterio de salida:** PR abierto con diff comprensible y decisiones explícitas.

---

### Tarea 10: Merge y sincronización posterior

**Objetivo:** fusionar la referencia y el contenido aprobado; después preparar la actualización de Skool.

**Pasos:**

1. Verificar aprobación final y checks del PR.
2. Hacer squash merge:
   ```bash
   gh pr merge --squash --delete-branch
   ```
3. Actualizar `main` local.
4. Generar un reporte `repo aprobado → Skool actual` solo para elementos aprobados.
5. Presentar las operaciones de escritura propuestas en Skool.
6. Esperar autorización explícita antes de editar cursos, lecciones, posts o About.
7. Ejecutar cambios de Skool en lotes pequeños y verificar cada mutación releyendo el elemento.

**Criterio de salida:** `main` contiene la documentación y contenido aprobado; Skool no cambia sin una autorización separada.

---

## Riesgos y controles

- **MCP devuelve conteos sin items:** usar fallback read-only y documentar faltantes; nunca inventar IDs o contenido.
- **Duplicados de posts:** deduplicar por ID estable.
- **Contenido vivo cambia durante la captura:** usar una sola fecha de snapshot y reconsultar antes del sync final.
- **PII de miembros:** guardar solo agregados.
- **Mezcla de cambios previos:** commit separado al inicio.
- **Confundir snapshot con aprobación:** etiquetar todo como `pending` hasta decisión humana.
- **Sobrescribir Skool demasiado pronto:** ninguna escritura remota antes del merge y autorización explícita.

## Decisión lazy

No crear todavía un sincronizador automático. Para 9 cursos, una captura MCP documentada, una matriz y un PR son suficientes. Agregar un script repetible solo si esta auditoría se realizará con frecuencia o el volumen crece.