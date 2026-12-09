# 03 · Playground, Stitch, roles y biblioteca de flujos

[Índice](README.md) · [Arquitectura](02-arquitectura-y-rutas.md) · [Plan](04-plan-paso-a-paso.md)

## La experiencia que propongo

No reemplazar de golpe [`/playground/nuevo`](<../../App/web/src/app/(app)/playground/nuevo/page.tsx>). Añadir antes una capa **Explorar → Comparar → Componer → Crear borrador**. El usuario puede descubrir el valor de la ficha aunque todavía no haya conexión con Gmail, Notion o Muse. El editor actual conserva su fortaleza: propiedad por cuenta, versionado, canvas y exportación.

### Cinco vistas, cuatro niveles de verdad

1. **Mapa de posibilidades:** 25 fichas `wf/ec` del snapshot actual; buscar por resultado, app sugerida, nivel y rol editorial. Badge «Ficha del catálogo · no conectada», salvo evidencia específica.
2. **Detalle de ficha:** qué resuelve, qué datos necesita, alternativa manual, riesgo, aprobación y origen exacto. Nunca «Instalar» si no existe instalación.
3. **Compositor:** secuencia ordenable de hasta un máximo razonable de fichas; advertir si no hay trigger, datos, consentimiento o conector. Exportación solo conceptual en el prototipo HTML.
4. **Editor actual:** transformar una selección **solo por acción explícita** a `WorkflowDraft`; parsear y guardar. `estado=borrador` siempre.
5. **Ejecuciones futuras:** timeline real por job, tool-call y coste; aparecerá únicamente cuando exista runner, autorización y evidencia. No maquetar números como si fueran telemetría.

**Microcopy:** «Preparar borrador» en lugar de «Automatizar ya»; «Apps sugeridas» en lugar de «Apps conectadas»; «Aprobación por diseñar» en lugar de «Paso protegido». El CTA Ejecutar permanece deshabilitado mientras no haya contrato y permisos.

## Matriz de roles editoriales

| Perspectiva | Pregunta inicial | Fichas para explorar | Primer entregable seguro | Riesgo de confusión |
|---|---|---|---|---|
| Fundador | ¿Qué decisión me roba tiempo esta semana? | `wf-n2-009`, `wf-n3-009`, `ec-n4-006` | Brief de investigación con fuentes revisadas | Mostrar dashboard N4 como operación real. |
| Creador | ¿Qué puedo preparar antes de publicar? | `wf-n2-007`, `wf-n3-004`, `wf-n3-010` | Banco/borrador de contenido revisable | Publicación sin aprobación de texto/destinatario. |
| Operaciones | ¿Qué rutina tiene entradas claras? | `wf-n2-005`, `wf-n3-001`, `wf-n3-008` | Agenda/digest de prueba manual | Confundir cron guardado con cron activo. |
| Comercial | ¿Qué debo saber antes de escribir? | `wf-n2-004`, `wf-n2-009`, `ec-n4-002` | Ficha de cliente con campos faltantes | Scraping o envío a terceros sin permisos. |
| Facilitador | ¿Qué ayuda necesita el participante? | `wf-n2-008`, `wf-n3-007`, `ec-n4-003` | Checklist y evidencia consentida | Suposición de acceso a cuentas ajenas. |

Estos roles son **filtros de descubrimiento**. Un permiso de facilitador/admin se implementaría aparte, con grants de servidor. El nivel N2/N3/N4 representa complejidad del catálogo, no seniority del usuario ni acceso a credenciales.

## 25 fichas: índice íntegro por nivel

**N2 (9):** `wf-n2-001` Bandeja unificada; `wf-n2-002` Inbox cero; `wf-n2-004` CRM de arranque; `wf-n2-005` Agenda inteligente; `wf-n2-006` Presencia digital; `wf-n2-007` Banco de contenido; `wf-n2-008` Minuta; `wf-n2-009` Investigación de cliente; `wf-n2-010` Moodboard.

**N3 (10):** `wf-n3-001` Digest; `wf-n3-002` WhatsApp + CRM; `wf-n3-003` Radar de clientes; `wf-n3-004` Publicador; `wf-n3-005` Cobranza amable; `wf-n3-006` Monitor de marca; `wf-n3-007` Onboarding de cliente; `wf-n3-008` Sincronización Workspace; `wf-n3-009` Reporte semanal; `wf-n3-010` Clipping de video.

**N4 (6):** `ec-n4-001` Departamento de contenido; `ec-n4-002` Máquina de ventas; `ec-n4-003` Soporte 24/7; `ec-n4-004` Back-office; `ec-n4-005` Fábrica white-label; `ec-n4-006` Torre de control.

Los nombres completos y apps sugeridas están en el [snapshot JSON](../../App/web/src/generated/workflow-catalog.json) y en el [dashboard](../../App/entregables/Mapa_AgenticOS_2026-12-09/dashboard.html). No inventar 25 flujos ejecutables a partir de estos títulos. Las 16 fichas canónicas restantes tienen otros prefijos y no aparecen en el Playground actual: deben clasificarse aparte antes de añadirlas a esta vista.

## Diseñar alternativas y pasos faltantes

Para cada ficha, exigir estos campos antes de mostrar una conexión:

| Campo | Pregunta de validación | Estado vacío útil |
|---|---|---|
| Resultado | ¿Qué artefacto visible obtiene el miembro? | Mostrar ejemplo rotulado, no resultado inventado. |
| Fuente | ¿Qué dato humano/archivo/cuenta alimenta el paso? | Solicitar dato o usar modo manual. |
| Consentimiento | ¿Autoriza almacenar, analizar y/o enviar? Son verbos distintos | Mantener bloqueado el envío. |
| Conector | ¿Existe, qué scopes tiene, cuándo se probó? | «No conectado» con alternativa manual. |
| Aprobación | ¿Qué acción necesita un «sí» humano por instancia? | Producir borrador, no mandar a tercero. |
| Coste/límite | ¿Qué presupuesto y cuota se aplican? | No ofrecer ejecución. |
| Evidencia | ¿Qué evento prueba el resultado? | «Resultado no confirmado». |
| Fallo | ¿Qué se conserva y qué no se reintenta? | Recuperar borrador; revisar estado externo. |

### Tres alternativas para un mismo objetivo: «responder mejor a clientes»

- **Manual guiada (ahora):** `wf-n2-009` → checklist de investigación → borrador de respuesta → revisión. Sin apps externas.
- **Asistida (fase futura):** Gmail de ese usuario en modo lectura con scopes mínimos → propuesta, nunca envío sin confirmación.
- **Autónoma acotada (última fase):** trigger verificado → deduplicación → propuesta → aprobación → envío y evento correlacionado. Requiere cancelación y revocación efectivas.

La comparación debe mostrar qué se gana, qué permiso se solicita y qué falla. No vender lo autónomo como nivel superior obligatorio; un modo manual honesto puede ser mejor para un taller.

## Stitch: selección, no copia indiscriminada

- Mantener paleta y tipografía de [`App/design/agenticos/DESIGN.md`](../../App/design/agenticos/DESIGN.md). Priorizar estado, contenido y contraste sobre efectos.
- [`STITCH_PROJECT.md`](../../App/entregables/Stitch_App_principal_2026-12-04/STITCH_PROJECT.md) marca A01 vigente y borradores antiguos de marca incorrecta; no usar pantallas marcadas «sin marca exacta».
- [`SCREEN_MAP.md`](../../App/entregables/AgenticOS_Stitch_Design_Package_2026-12-04/docs/SCREEN_MAP.md) recomienda lista alternativa a gráficos en móvil y separa Operación de miembros. Eso debe sobrevivir al traslado al código.
- Las seis parejas `screen.png`/`code.html` en `App/design` son referencias visuales para Marketplace, Perfil, Bóveda, Login, Ruta y Muse. No son componentes conectados.
- Radio usa subtema cálido propio. No convertir el Playground general en pantalla de Radio ni confundir «Mi podcast» con programación editorial.

## Criterios UX antes de integrar el HTML en Next.js

- Sesión requerida en ruta privada; no exponer datos de un miembro en un HTML estático.
- Búsqueda, filtros y compositor accesibles con teclado; focus visible y anuncio del número de resultados. Vista lista en ancho móvil, sin arrastrar como única opción.
- Tags de estado derivados de fuente verificable, no asignaciones hardcodeadas del prototipo. Roles no autorizan lectura/escritura.
- Sin scripts externos ni credenciales en el cliente; `estado=concepto_no_ejecutable` nunca entra al runner.
- Prueba de usuario: un principiante identifica en menos de un minuto qué puede hacer **hoy** y qué necesita para el paso siguiente; al exportar entiende que no ha ejecutado nada.
