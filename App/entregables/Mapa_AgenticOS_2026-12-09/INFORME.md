# AgenticOS · mapa de capacidades y plan de conexiones

**Corte del repositorio:** 9 dic 2026, rama local `feature/muse-isolated-pilot-hardening`, commit `fece7c5`. Análisis estático de archivos y ramas remotas tras `git fetch --prune`; **no es una auditoría del estado vivo del VPS**. El dashboard hermano `dashboard.html` es una herramienta local de exploración, no la app publicada ni un ejecutor.

**Abrir el prototipo local:** [dashboard.html](dashboard.html). Su selector de roles es exploratorio y no confiere permisos ni ejecuta tareas.

## 1. Lectura ejecutiva

Hay tres productos superpuestos: **(A) app de miembro** con identidad, contexto confirmado y borradores de flujos reales; **(B) catálogo/metodología y activos visuales** mucho más amplios que la app; **(C) puente experimental Muse/Hermes** separado y bloqueado. El error a evitar es presentar la amplitud de (B) como automatización ya entregada por (A), o abrir (C) para lograr la demo. La oportunidad es hacer del Playground un **tablero de posibilidades honestas**: elegir objetivo/rol → elegir ficha → ver datos, permisos y pasos faltantes → configurar un borrador → revisar → solo más adelante ejecutar con un contrato verificable.

**Idea rectora:** el producto no vende un botón mágico, sino una escalera de autonomía. Cada tarjeta responde «qué puedo hacer hoy», «qué depende de mí» y «qué falta para automatizarlo».

## 2. Ramas y últimos cambios

| Referencia remota | Punta observada | Relación con esta rama | Lectura |
|---|---:|---|---|
| `origin/main` / `origin/HEAD` | `40f0dad` | ancestro | Base pública del repo; MCP de lectura y bloqueo del gateway Hermes privilegiado. |
| `origin/feature/kb-brandkit-entregables` | `b987865` | ancestro vía merge `e9805d0` | App web, catálogo, wiki y entregables integrados; no hace falta fusionarla otra vez. |
| `origin/dashboard_agentico` y `origin/feature/metodo-contenido-parrilla` | `b3b15b8` | ancestro histórico | Material de marketing y tablero; no equivale al nuevo Playground de miembro. |
| `origin/feature/muse-remote-isolation-prototype` | `a599311` | ancestro | Contenedores de navegador aislados, aún prototipo. |
| `origin/feature/muse-isolated-pilot-hardening` / `origin/Cursor` | `fece7c5` | rama analizada | Consentimiento, broker, Hermes por usuario, límite diario, documentación y entregables adicionales; **no desplegada**. |

Los commits más recientes de esta rama son `977c1f6` (piloto aislado con consentimiento/límite) y `fece7c5` (acertijos e investigación AttentionOS). Las ramas antiguas `feat/meta-skool-staging-ui-*` y `feat/softvibeslab-agenticos-homologation` contienen trabajo histórico de staging; no se debe inferir que sus pantallas están en la app actual. **No fusionar a `main` ni desplegar el piloto Muse solo por estar en GitHub.**

## 3. Inventario funcional, con estado

Estados: **funcional** = código y persistencia/ruta comprobables en el repo; **publicado según documentación** = hay registro de release, sin prueba HTTP fresca en este informe; **borrador** = diseño guardable, no ejecutable; **prototipo bloqueado** = código que no debe activarse; **diseño** = mockup/spec sin integración; **muestra** = datos de ejemplo.

| Dominio | Inventario comprobado | Estado y fuente |
|---|---|---|
| Cuenta y sesión | Better Auth, login Google, sesión servidor, rutas privadas, perfil y PWA | Funcional; `App/web/src/lib/auth.ts`, `session.ts`, `src/app/login`, `src/app/(app)/perfil`; despliegue histórico `App/web/DEPLOYMENT.md`. |
| Proyecto/contexto | Entrevista resumible, consentimiento versionado, confirmación, SQLite por usuario; Inicio y Bóveda muestran contexto real | Funcional; `App/web/src/app/api/context/route.ts`, `src/lib/context-store.ts`, `src/app/(app)/inicio/page.tsx`, `boveda/page.tsx`. No hay sincronización con Hermes/Muse. |
| Playground de miembro | `/playground`, `/playground/nuevo`, `/playground/[id]`; búsqueda, 25 plantillas, canvas React Flow, 4 disparadores, 10 tipos de paso, deshacer, exportación y borradores SQLite por usuario | Publicado según `App/web/PLAYGROUND.md`; **solo borradores**, Ejecutar deshabilitado. Plantilla = propuesta inicial, no receta de apps completa. |
| Catálogo canónico | `catalogo/catalogo.json`: 41 fichas; snapshot web validado de 25 fichas `wf-*`/`ec-*` (19 `wf`, 6 `ec`; 9 N2, 10 N3, 6 N4) | Contenido disponible; `App/web/src/generated/workflow-catalog.json`, generado desde la fuente. No son 25 automatizaciones desplegadas. |
| Nodos del editor | Agente, acción de app, herramienta, HTTP, código, subflujo, memoria, condición, transformar, aprobación; disparadores manual, cron, evento, webhook | **Esquema de borrador**, no runtime; `App/web/src/lib/workflow-schema.ts`. |
| Marketplace y Mi ruta | Pantallas, filtros y niveles; tarjetas demostrativas | **Muestra**, `App/web/src/lib/sample-data.ts`; páginas `marketplace/page.tsx` y `ruta/page.tsx`. No usar progreso o instalaciones como métricas reales. |
| MCP personal | Token individual revocable; herramientas `mi_contexto` y `mis_workflows` de solo lectura | Funcional en código; `App/web/src/app/api/mcp/route.ts`. `enviar_a_hermes` privilegiado está bloqueado, no usarlo para miembros. |
| Muse por cuenta | Login Chrome remoto, broker, contenedor perfil, worker Hermes aislado, `muse_chat`, consentimiento y 5 intentos/día | **Prototipo bloqueado** en esta rama; `App/muse-bridge/`, `App/web/src/app/api/muse/`. Sin login Meta real ni respuesta exitosa confirmada. |
| Diseños Stitch | App principal, pantallas login/onboarding/MCP, 6 pantallas móviles sueltas en `App/design`, paquete de marca y screen map, capturas de Playground | **Diseño/referencia**, no prueba de implementación; `App/entregables/Stitch_App_principal_2026-12-04/STITCH_PROJECT.md`, `AgenticOS_Stitch_Design_Package_2026-12-04/docs/SCREEN_MAP.md`. |
| Radio y audio personal | Requisitos, specs y prompt Stitch de Radio; documentos para podcast y reglas de producción | **Documentación/editorial**, no confundir Radio compartida con un podcast privado generado dentro de la app; `App/muse/radio/`, `App/podcast/`. |
| Agentes y marketing | SOULs del squad, plan de agente conversacional, metodología y parrilla de marketing, wiki/arquitectura | **Specs y activos**; `App/hermes/squad/`, `App/PLAN_AGENTE_APP.md`, `marketing/`, `wiki/`. El chat central no aparece en rutas de la app actual. |
| Otros activos del repo | `catalogo/dashboard`, `dashboard`, `agentlab`, `brandbook`, `brand-kit`, `App/entregables`, `research/attentionos`, `.archify` | Tableros, recursos, investigaciones y diagramas de procedencias distintas. No importarlos como capacidades de runtime sin contrato y pruebas. |

**Cobertura:** este es un inventario completo **por subsistema y capacidad**, no una lista de cada asset/archivo (marketing y marca suman cientos). El dashboard lista las 25 fichas configurables. El catálogo canónico contiene 16 fichas adicionales de otros tipos que no aparecen como plantillas del editor; inventariarlas a nivel de ficha sería una ampliación distinta.

## 4. Diagramas de arquitectura y rutas críticas

### 4.1 Lo que hoy se conecta en la app

```mermaid
flowchart LR
  U[Miembro] --> A[Better Auth / sesión]
  A --> C[Entrevista y consentimiento]
  C --> DB[(SQLite: member_context)]
  DB --> I[Inicio / Bóveda]
  A --> P[Playground]
  CAT[(catálogo 41 fichas)] --> S[snapshot web 25 wf/ec]
  S --> P
  P --> D[(SQLite: member_workflows · borradores)]
  DB --> MCP[MCP personal: mi_contexto]
  D --> MCP2[MCP personal: mis_workflows]
  MCP --> X[lectura con token personal]
  MCP2 --> X
  P -. no ejecuta .-> H[Hermes de operador: PROHIBIDO para miembros]
```

### 4.2 Ruta deseada del primer resultado (propuesta, no producción)

```mermaid
flowchart LR
  R[Rol / intención del miembro] --> F[Ficha con procedencia]
  F --> REQ{Datos y permisos suficientes?}
  REQ -- no --> M[Alternativa manual / pedir dato]
  REQ -- sí --> D[Borrador por cuenta]
  D --> V[Validar esquema y capacidades]
  V --> AP[Aprobación humana por acción sensible]
  AP --> JOB[Trabajo aislado con identidad del miembro]
  JOB --> EV[Resultado, evidencia y costo]
  EV --> BV[Bóveda versionada tras confirmación]
  JOB -. falló / incierto .-> REC[Estado recuperable, sin reintento ambiguo]
```

### 4.3 Ruta crítica Muse: detener antes de publicar

```mermaid
flowchart LR
  AUTH[Sesión AgenticOS] --> ALLOW[Allowlist piloto]
  ALLOW --> CONS[Consentimiento específico]
  CONS --> B[Broker privado]
  B --> CH[Chrome aislado / perfil del usuario]
  B --> HE[Hermes aislado / solo Muse MCP]
  HE --> MC[muse_chat con tool_result exitoso]
  MC --> RESP[Respuesta en app]
  CONS --> REV[Revocación]
  REV --> CLEAN{Borrar perfil y ambos volúmenes; cercar tareas activas}
  CLEAN -- no comprobado --> STOP[NO ACTIVAR]
  CH --> NET{Egreso privado bloqueado en red?}
  NET -- no comprobado --> STOP
  MC --> REAL{Login y envío real verificados?}
  REAL -- no --> STOP
```

Riesgos P0 del piloto: se borra el subdirectorio Chrome pero persisten volúmenes Docker de navegador y worker; revocar no cancela necesariamente una tarea Hermes ya arrancada; falta aislamiento de egreso revisado, build Docker final y login real. Ver `App/muse-bridge/broker/README.md`. El contador de intentos no convierte un envío incierto en entrega confirmada.

## 5. Stitch → implementación: qué conservar

| Material | Uso propuesto | No inferir |
|---|---|---|
| Brand Book + `App/design/agenticos/DESIGN.md` | Tokens oscuros, acento verde, tipografía, estados, accesibilidad | Que todas las maquetas estén aprobadas o construidas. |
| Stitch A01, L01, O04 y X02 en `STITCH_PROJECT.md` | Home, login, Muse/MCP y estados de permiso | Que los botones de prototipo hagan login real o administren OAuth. |
| 6 `App/design/*/screen.png` con `code.html` | Referencias móviles para Marketplace, Perfil, Bóveda, Login, Ruta, Muse | Que HTML está conectado a datos o que el progreso es real. |
| `SCREEN_MAP.md` | IA futura: Mi mapa, Casos, Mis agentes, Radio, Operación y estados vacíos | Que cada destino existe como ruta Next.js. |
| `App/entregables/Playground_2026-12-05` | Capturas de validación del editor inicial | Que Copiloto/runner funcionan. |
| `App/.archify` y `.archify` | Diagramas históricos para contrastar decisiones | Que sean fuente superior al código vigente. |

**Decisión visual:** usar un dashboard de lectura con mapa y lista accesible en móvil. No copiar literalmente Stitch a producción: adaptar cada pantalla al estado real del dato, fuente, permiso, error y recuperación. Radio mantiene subtema propio; no trasladarlo al resto de la app.

## 6. Playground de inventario y roles: diseño del contrato

El dashboard local ofrece filtros por **fundador, creador, operaciones, comercial y facilitador**. Son perspectivas editoriales, **no roles de autorización**. En producto, permisos se derivan siempre de sesión y políticas del servidor, nunca del selector. El nivel N2/N3/N4 filtra complejidad sugerida, no concede herramientas.

Ficha mínima recomendada: `id`, `nombre`, `resultado`, `nivel`, `apps_sugeridas`, `estado_real`, `fuente`, `rol_sugerido`, `prerequisitos`, `acciones_sensibles`, `alternativa_manual`. El HTML actual exporta `{schemaVersion, estado: "concepto_no_ejecutable", rol, fichas, secuencia, preRequisitos, nota}`; no contiene datos personales, credenciales ni un flag `activo`. La versión futura podría añadir objetivo, pasos y bloqueos, pero requeriría un contrato nuevo. La traducción a `WorkflowDraft` validado exige una acción explícita de «crear borrador» y nunca la exportación directa a runner.

### Recorridos de ejemplo

1. **Fundador / primer valor:** cuenta → contexto confirmado → elegir `wf-n2-009` (investigación de cliente) → propuesta manual → revisar fuentes → guardar borrador. Sin agente autónomo hasta contar con permisos y evidencia.
2. **Creador / publicar con control:** `wf-n2-007` (banco de contenido) → `wf-n3-004` (publicador) → revisión de tono/fuentes → aprobación por publicación → registro de resultado. El editor actual solo modela esta cadena; Notion/Canva/Postiz aún no están conectados.
3. **Operaciones / rutina:** `wf-n2-005` (agenda) → `wf-n3-001` (digest) → revisar zona horaria, apps y límites → prueba sin envíos → aprobación de agenda. Cron guardado no es cron ejecutado.
4. **Comercial / seguimiento:** `wf-n2-004` (CRM inicial) → `wf-n3-005` (cobranza amable) → consentimiento de destinatarios y aprobación por mensaje. No usar credenciales de otro usuario.
5. **Facilitador / taller:** contexto consentido → seleccionar misión del catálogo → verificar evidencia y seguimiento. Una interfaz de Operación requiere autorización real distinta de un filtro visual.

## 7. Plan priorizado, dependencias y gates

| Fase | Entregable concreto | Dependencia / criterio de salida |
|---|---|---|
| 0 · mapa (este paquete) | Informe, diagramas y dashboard local sin red; etiquetas de estado y referencias | Datos comprobables, 25 IDs reales, sin confundir muestra con producción. |
| 1 · inventario vivo | Registro versionado único de capacidades/fichas/estados, generador desde catálogo + rutas, pruebas de drift; página protegida de «Mapa» | Propietario de cada capacidad y fuente; permiso servidor; accesibilidad móvil. |
| 2 · composición segura | Filtros por necesidad/nivel, alternativas manuales, guardar una selección como **borrador** del esquema existente | Validación `parseWorkflowDraft`, ownership, versionado y aprobación de UI; nunca autoactivar. |
| 3 · contratos de ejecución | Jobs por usuario con idempotencia, autorización por acción, aprobaciones efectivas, bitácora de tool-call, límites/costos y cancelación | Modelo de amenazas, tests de acceso cruzado, estados de error e incertidumbre; runner aislado separado del Hermes operador. |
| 4 · conectores | Una integración de bajo riesgo primero; credenciales por usuario, scopes, revocación, simulación y auditoría | Consentimiento, recuperación de tokens y prueba real de punta a punta; después ampliar. |
| 5 · Muse privado | Resolver volúmenes/respaldos, revocación en vuelo y egreso; build Docker, piloto una cuenta y login del usuario | `muse_chat` exitoso verificado, aislamiento y rollback probados; nunca activarlo por defecto. |
| 6 · inteligencia | Copiloto que propone un diff, Flow Scout, recomendaciones por evidencia y role-aware UX | Evaluación de calidad, coste, privacidad, revisión humana y no inventar resultados. |

**No priorizar simultáneamente 25 integraciones.** Primer hito recomendado: inventario vivo y composición a borrador usando una ficha N2 sin datos externos. Da valor navegable sin deuda de credenciales ni falsas promesas de ejecución.

## 8. Decisiones abiertas para Roger

1. ¿El primer «Mapa» debe ser **área privada de miembro** o **tablero interno de producto**? El HTML aquí es interno y local; no contiene datos personales.
2. ¿Qué primer resultado se prioriza: investigación de cliente, agenda/digest o contenido? Escoger **uno** determina el primer conector y el ensayo de aprobación.
3. ¿Los roles serán solo perspectivas de navegación o habrá roles de seguridad (facilitador/admin)? Si hay acceso a datos ajenos, definir RBAC en servidor y auditoría antes de diseñar el selector.
4. ¿Qué política de retención y borrado aplica a perfiles, volúmenes, backups y resultados Hermes? Muse no avanza sin respuesta.

## 9. Verificación y límites de este informe

Se leyeron rutas, schema, catálogo generado/canónico, docs de Playground, Muse y Stitch, y puntas remotas de Git. Se creó en scratch un grafo **estructural parcial** de `App/web/src/lib` (24 archivos, 121 nodos, 164 relaciones, 12 comunidades; 0 tokens de extracción semántica); no prueba relaciones de UI ni runtime. No se consultó el VPS ni se comprobó el HTML publicado en `agenticapp.softvibes.cloud` en este corte. El prototipo local no se ha desplegado ni fusionado a `main`; la documentación y el dashboard se prepararon para la rama `PiAgenticos`, no para activar funcionalidades.
