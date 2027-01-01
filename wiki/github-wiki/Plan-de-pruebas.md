Documentación de producto de AgenticOS. Índice: [Home](Home).

# Plan de pruebas

Matriz resumida tomada de un reporte QA interno. Aquí solo quedan identificador, REQ, prioridad y resultado esperado. Se omitieron hosts, ambientes internos, datos personales y casos que describen hallazgos explotables.

Prioridad: **P0** bloqueante · **P1** alto · **P2** medio.

Las pruebas que escriben datos se hacen en un ambiente de ensayo, con cuentas de prueba y autorización del dueño. En el sitio público solo caben lecturas.

## Salud y humo

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-001 | REQ-013 | P0 | `GET /api/health` responde ok y no se cachea. |
| TC-002 | REQ-012 | P0 | La portada responde sin error de consola. |
| TC-003 | REQ-013 | P0 | El ambiente de ensayo responde en portada y health. |
| TC-004 | REQ-013 | P1 | Las cabeceras de seguridad previstas están presentes. |
| TC-005 | REQ-013 | P2 | Si la base no responde, health devuelve no disponible. |

## Autenticación y sesión

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-006 | REQ-002 | P0 | Sin sesión, las rutas privadas redirigen a `/login?next=…`. |
| TC-007 | REQ-001 | P0 | Google con una cuenta de prueba entra a `/inicio`. |
| TC-008 | REQ-001 | P0 | Una cuenta no autorizada en el proveedor no crea sesión de miembro. |
| TC-009 | REQ-001 | P1 | El enlace mágico vale antes de 15 minutos y se rechaza después. |
| TC-010 | REQ-001 | P1 | El mismo correo verificado no mezcla cuentas sin la regla de vinculación vigente. |
| TC-011 | REQ-009 | P1 | Tras cerrar sesión, Atrás no reabre vistas privadas. |
| TC-012 | REQ-001 | P2 | La sesión dura 14 días y se renueva con actividad. |

## Flujos del miembro

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-013 | REQ-003 | P0 | La entrevista se guarda, se retoma y Inicio indica el paso. |
| TC-014 | REQ-003 | P0 | Al confirmar, Inicio muestra nombre, proyecto, objetivo y tarea. |
| TC-015 | REQ-006 | P0 | Mi bóveda pinta los 8 pilares con datos reales. |
| TC-016 | REQ-006 | P1 | La cuenta B no ve el contexto de A. |
| TC-017 | REQ-007 | P0 | Un borrador del Playground persiste; Ejecutar sigue apagado. |
| TC-018 | REQ-007 | P1 | Un id ajeno o inexistente no muestra datos. |
| TC-019 | REQ-004 | P1 | Inicio cubre sin contexto, con borrador y con contexto confirmado. |
| TC-020 | REQ-004 | P1 | Con vínculo MCP vigente, Inicio debería decir el estado real. |
| TC-021 | REQ-009 | P1 | Con vínculo vigente, Perfil debería dejar de decir «Desconectado» fijo. |
| TC-022 | REQ-009 | P2 | Notificaciones e idioma no quedan como enlaces muertos. |
| TC-023 | REQ-009 | P2 | Pedir copia y consentimientos llegan a las anclas de privacidad. |

## Pantallas de demostración y shell

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-024 | REQ-005 | P0 | Mi ruta muestra «Datos de ejemplo». |
| TC-025 | REQ-008 | P0 | Marketplace muestra «Datos de ejemplo» y no cobra. |
| TC-026 | REQ-008 | P1 | Una búsqueda vacía muestra estado vacío útil. |
| TC-027 | REQ-005 | P1 | Los nombres de nivel coinciden con el catálogo oficial cuando exista. |
| TC-028 | REQ-014 | P2 | El chip de sincronización refleja el estado real o se retira. |

## MCP de miembros

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-029 | REQ-010 | P0 | `POST /api/mcp` sin Bearer se rechaza. |
| TC-030 | REQ-010 | P0 | `GET /api/mcp` responde 405. |
| TC-031 | REQ-010 | P0 | El token se muestra una vez, queda hasheado y se puede revocar. |
| TC-032 | REQ-010 | P0 | `tools/list` publica solo `mi_contexto` y `mis_workflows`. |
| TC-033 | REQ-010 | P0 | Una herramienta fuera de esa lista se rechaza y no dispara acciones externas. |
| TC-034 | REQ-010 | P1 | Tras revocar, una nueva llamada se rechaza. |
| TC-035 | REQ-010 | P1 | El token de A solo lee el contexto de A. |
| TC-036 | REQ-010 | P1 | `/conecta-muse` no marca una función real como dato de ejemplo. |
| TC-037 | REQ-010 | P2 | Un cliente MCP de lectura obtiene el contexto confirmado. |

## Páginas públicas y privacidad

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-038 | REQ-012 | P0 | Privacidad y términos responden sin sesión. |
| TC-040 | REQ-001 | P0 | Portada, privacidad y términos del dominio de la app responden. |
| TC-042 | REQ-009 | P1 | `/eliminar-datos` es pública y explica el proceso. |
| TC-043 | REQ-002 | P2 | `/probar-muse` es una guía y no expone datos de cuenta. |

Los casos de revisión legal, domicilio y jurisdicción se quedan en el reporte interno.

## Interfaz contra diseño

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-044 | REQ-004 | P1 | Inicio en móvil y escritorio conserva la jerarquía de A01. |
| TC-045 | REQ-001 | P1 | Login coincide con la versión canónica de L01. |
| TC-046 | REQ-010 | P1 | Conecta Muse se alinea con O04; se decide si X02 entra. |
| TC-047 | REQ-005 | P2 | Mi ruta, bóveda, marketplace y perfil se comparan con sus PNG. |
| TC-048 | REQ-011 | P2 | La PWA se puede instalar y la franja no se repite. |
| TC-049 | REQ-014 | P2 | Los seis destinos funcionan en móvil y escritorio. |

## Casos del alcance futuro (KB y taller)

Estos casos no aplican al código actual. Quedan como recordatorio de lo que habría que probar **si** el dueño de producto mete diagnóstico, portal del taller o telemetría.

| ID | REQ | Prio | Resultado esperado |
| --- | --- | --- | --- |
| TC-050 | REQ-015 | P0 | La rúbrica de diagnóstico tiene versión y mapeo de pregunta a eje. |
| TC-051 | REQ-015 | P0 | Casos dorados producen avatar y puntajes deterministas. |
| TC-052 | REQ-015 | P1 | Un vector sin avatar exacto tiene regla de desempate. |
| TC-053 | REQ-015 | P1 | El diagnóstico cabe en pocos turnos y pocos minutos. |
| TC-054 | REQ-005 | P1 | Tras el diagnóstico, los niveles usan un solo catálogo. |
| TC-055 | REQ-003 | P2 | Diagnóstico y entrevista no crean dos perfiles contradictorios. |
| TC-063 | Nuevo | P0 | El portal público del taller, si entra, responde y es usable en el celular. |
| TC-064 | Nuevo | P0 | Un país sin Muse llega a un Plan B con el mismo diagnóstico. |
| TC-066 | Nuevo | P1 | El kit estático de respaldo, si entra, es público y no trae datos de miembros. |
| TC-067 | Nuevo | P2 | La lista de países con Muse sale de una sola configuración. |
| TC-068 | Nuevo | P0 | El recorrido del taller emite los eventos acordados, sin datos personales en claro. |
| TC-069 | Nuevo | P1 | Sin consentimiento de analítica, no se envían eventos. |
| TC-070 | Nuevo | P2 | El embudo por cohorte se puede reproducir. |
| TC-071 | REQ-012 | P0 | El sitio público muestra una fecha vigente o «por anunciar». |
| TC-073 | REQ-012 | P0 | El guion pide revisar el entrenamiento del asistente antes de datos sensibles. |
| TC-075 | REQ-012 | P1 | Dominio de la app, documentos y material del taller coinciden. |
| TC-076 | Nuevo | P2 | Los enlaces cruzados entre comunidad, sitio y estudio responden. |

Los casos de autenticación compartida del taller, de higiene de otros sitios y de revisión legal no se copian aquí.

## Orden sugerido

1. Humo de solo lectura en el sitio público.
2. Ambiente de ensayo con base migrada y respaldo.
3. P0 con escritura: acceso, entrevista, Playground, MCP y aislamiento.
4. P1/P2, comparación con wireframes y re-prueba.
