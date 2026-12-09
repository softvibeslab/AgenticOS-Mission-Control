# 01 · Estado real e inventario de fuentes

[Índice](README.md) · [Informe base](../../App/entregables/Mapa_AgenticOS_2026-12-09/INFORME.md)

## Método de lectura

Prioridad de evidencia para afirmar «funciona»: (1) código actual y test reproducible; (2) build local; (3) release documentada; (4) smoke del entorno real; (5) operación observada de usuario. La presencia de un diseño o un plan no salta ninguno de esos escalones. Esta wiki verifica sobre todo (1) y usa el historial (3); no presume (4) ni (5).

## Matriz de capacidades

| Área | Fuente actual | Estado observado | Límite / siguiente evidencia |
|---|---|---|---|
| Sesión | [`auth.ts`](../../App/web/src/lib/auth.ts), [`session.ts`](../../App/web/src/lib/session.ts) | Better Auth con Google condicional, enlace mágico configurado y `session.user.id` | Probar proveedores habilitados en cada entorno; no equiparar automáticamente ese ID al `sub` de Google. |
| Onboarding | [`context-store.ts`](../../App/web/src/lib/context-store.ts), [`/api/context`](../../App/web/src/app/api/context/route.ts) | Borrador, consentimiento, confirmación versionada por usuario en `member_context` | No sincroniza Bóveda con Hermes. |
| Inicio / Bóveda | [`inicio/page.tsx`](<../../App/web/src/app/(app)/inicio/page.tsx>), [`boveda/page.tsx`](<../../App/web/src/app/(app)/boveda/page.tsx>) | Contexto confirmado real; Bóveda tiene una fuente inicial | No hay ingesta arbitraria de archivos ni grafo personal confirmado. |
| Playground | [`PLAYGROUND.md`](../../App/web/PLAYGROUND.md), [`workflow-schema.ts`](../../App/web/src/lib/workflow-schema.ts), [`workflow-store.ts`](../../App/web/src/lib/workflow-store.ts) | Canvas manual, 4 triggers y 10 tipos de nodo, guardado por cuenta con versión | Todo es `estado: borrador`; Ejecutar no está habilitado. |
| Catálogo | [`catalogo.json`](../../catalogo/catalogo.json), [`workflow-catalog.json`](../../App/web/src/generated/workflow-catalog.json) | 41 fichas canónicas; 25 plantillas `wf`/`ec` en la app (19/6; N2 9, N3 10, N4 6) | `apps` = sugerencias, no cuentas conectadas. Revisar drift con `node App/web/scripts/sync-workflow-catalog.mjs --check`. |
| MCP personal | [`/api/mcp`](../../App/web/src/app/api/mcp/route.ts) | Token personal para `mi_contexto` y `mis_workflows` de solo lectura | No expone escritura, envío a operador ni herramientas futuras descritas en la wiki de 5 dic. |
| Conecta Muse | [`conecta-muse/page.tsx`](../../App/web/src/app/conecta-muse/page.tsx), [`muse-pilot.ts`](../../App/web/src/lib/muse-pilot.ts) | Ruta con modo lectura general y piloto remoto por allowlist/feature flag | Código del piloto en rama, deshabilitado en producción según historial; no afirmar conexión real. |
| Marketplace / Mi ruta | [`sample-data.ts`](../../App/web/src/lib/sample-data.ts), [`marketplace/page.tsx`](<../../App/web/src/app/(app)/marketplace/page.tsx>), [`ruta/page.tsx`](<../../App/web/src/app/(app)/ruta/page.tsx>) | Pantallas con datos de ejemplo | Nunca usar sus números como métrica del miembro. |
| Perfil y privacidad | [`perfil/page.tsx`](<../../App/web/src/app/(app)/perfil/page.tsx>), [`privacidad/page.tsx`](../../App/web/src/app/privacidad/page.tsx) | Identidad y contexto real; algunas filas llevan a `#` o texto provisional | Gestión integral de permisos y exportación no completa. |
| Muse aislado | [`broker/README.md`](../../App/muse-bridge/broker/README.md), [`message/route.ts`](../../App/web/src/app/api/muse/message/route.ts) | Broker, Chrome, worker Hermes aislado y límite diario de 5 intentos en prototipo | Sin prueba real de `muse_chat`; gates P0 en [05](05-muse-seguridad-operacion.md). |
| Chat / squad | [`PLAN_AGENTE_APP.md`](../../App/PLAN_AGENTE_APP.md), [`App/hermes/squad`](../../App/hermes/squad/README.md) | Plan y SOULs | No hay ruta de chat central ni runner multiagente por miembro en la app. |
| Radio / podcast | [`SPECS_RADIO_AGENTICOS.md`](../../App/muse/radio/SPECS_RADIO_AGENTICOS.md), [`App/podcast/README.md`](../../App/podcast/README.md) | Documentación/editorial de dos productos distintos | No confundir estación Radio con podcast privado generado para cada miembro. |

## Ramas y procedencia

En el corte de 9 dic: `origin/main` termina en `40f0dad`; `origin/feature/kb-brandkit-entregables` en `b987865` está incorporada por `e9805d0`; `origin/feature/muse-remote-isolation-prototype` llega a `a599311`; `origin/feature/muse-isolated-pilot-hardening` llega a `fece7c5`; `origin/dashboard_agentico` termina en `b3b15b8` y es ancestro histórico. `PiAgenticos` nace de `fece7c5` y agrega documentación/prototipo local; **no crea un release**. La presencia de `origin/Cursor` en la misma punta no le confiere estado especial.

## Qué hacer para repetir esta auditoría

1. `git fetch --prune origin` y anotar SHA de `main`, rama de trabajo y última release real.
2. Comparar ramas con `git merge-base --is-ancestor` antes de proponer merges. No volver a fusionar ramas ya ancestrales.
3. Contar fichas en la fuente y en snapshot; verificar `generatedBy/sourceSha256` sin editar el snapshot a mano.
4. Enumerar `App/web/src/app/**/page.tsx` y `api/**/route.ts`; contrastar cada pantalla con su API y tabla.
5. Leer `sample-data.ts` antes de marcar módulos como funcionales.
6. Comprobar flags y disponibilidad de conectores *en el entorno de destino* antes de cambiar el estado a publicado.
7. Conservar evidencia de fechas, pruebas, responsable y resultado. Un test sintético no es una prueba de login Meta.

## Discrepancias frente a visión histórica

La [arquitectura de 5 dic](../ARQUITECTURA_ECOSISTEMA.md) propone `google_sub` como ID canónico, herramientas MCP de diagnóstico/bóveda/ejecución, conexión Composio y bandeja bidireccional. Hoy el código usa `session.user.id` de Better Auth como propietario de tablas y firma al broker; el MCP expone **solo dos tools de lectura**. No hay evidencia de código que materialice esa tabla de identidades, el canje de código de un uso, Composio por usuario ni la bandeja. Mantener la visión como hipótesis; cualquier migración de identidad necesita plan de compatibilidad, no sustituir IDs existentes.

## Inventario de activos de diseño y conocimiento

- [`STITCH_PROJECT.md`](../../App/entregables/Stitch_App_principal_2026-12-04/STITCH_PROJECT.md): proyecto privado, pantallas vigentes A01 y lotes L01/O04/X02; lista borradores descartados, no usarlos.
- [`SCREEN_MAP.md`](../../App/entregables/AgenticOS_Stitch_Design_Package_2026-12-04/docs/SCREEN_MAP.md): IA deseada y estados de 30+ pantallas, incluida Radio; muchos destinos aún no son rutas Next.js.
- [`App/design`](../../App/design/agenticos/DESIGN.md): tokens y seis parejas móvil `screen.png`/`code.html`, referencias visuales no integradas.
- [`App/entregables/Playground_2026-12-05`](../../App/web/PLAYGROUND.md): evidencia descrita de la primera entrega.
- `catalogo/dashboard`, `dashboard`, `marketing`, `wiki/diagramas`, `.archify`, `brandbook`, `brand-kit`, `research/attentionos`, `App/hermes/squad`: conocimientos, tableros o diagramas, **no** nuevos servicios de ejecución por su mera existencia.

**Cobertura:** inventario de funcionalidades y fuentes por subsistema, no listado binario de cada imagen, video o archivo de marketing. El [dashboard local](../../App/entregables/Mapa_AgenticOS_2026-12-09/dashboard.html) sí enumera las 25 plantillas actuales.
