# REQ-010 · Vínculo Muse y MCP de solo lectura

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Página /conecta-muse y POST /api/mcp implementados |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 6 | 0 de 5 | 11 |

**Qué se va a construir**

Con consentimiento, el miembro crea un token personal que se muestra una vez y se guarda solo como hash SHA-256. POST /api/mcp exige Bearer, rechaza lotes y ofrece mi_contexto y mis_workflows. No hay enviar_a_hermes en TOOLS. El aviso dice que el token no vincula la sesión de Muse ni permite enviar tareas a Hermes. GET /api/mcp responde 405 (api/mcp/route.ts, muse-link-store.ts, conecta-muse/page.tsx).

**Historia:** Como miembro quiero entregar a mi cliente MCP un token revocable para que lea mi contexto confirmado y mis flujos, sin darle el puente de operadores.

**Épicas**

- EP-01 Token personal
- EP-02 MCP de lectura

**Fuera de alcance**

- Enviar tareas a Hermes
- Vincular la sesión de Muse
- Herramientas administrativas del operador

**Qué falta para arrancar desarrollo**

- **Herramienta:** resolver la mención de enviar_a_hermes en DEPLOYMENT.md.
- **Insignia:** decidir si SampleBadge sale de /conecta-muse.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| POST /api/mcp | MCP JSON-RPC | initialize, tools/list y tools/call | BE |
| muse_link | Tabla | Hash, consentimiento y revocación | SE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/api/mcp/route.ts | completa |
| App/web/src/app/api/muse/link/route.ts | completa |
| App/web/src/lib/muse-link-store.ts | completa |
| App/web/src/app/conecta-muse/page.tsx | completa |
| App/web/DEPLOYMENT.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | BE · Backend | ¿enviar_a_hermes queda fuera del MCP de miembros, como dice el código actual? | Sí. Actualizar DEPLOYMENT.md para que no lo liste. No reimplementarlo aquí. | Reactivarla daría un camino al gateway de operadores que el código acaba de cerrar. | PO | — | Sí | Abierta |
| Q-02 | UX · UX/UI | ¿Se quita la insignia de ejemplo ahora que el token es real? | Sí, porque el flujo ya escribe muse_link. Conservar el texto de que la sesión de Muse no queda vinculada. | Dejar la insignia hace dudar de un token que sí funciona. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Contrastar documento y código | BE | F0 | — |  |
| 1.1 | Citar TOOLS y el párrafo de DEPLOYMENT.md | BE | F0 | — | 2 |
| 1.2 | Releer el aviso de solo lectura | SE | F0 | 1.1 | 1 |
| 2 | Cerrar la contradicción de la herramienta | BE | F1 | — |  |
| 2.1 | Proponer el ajuste documental de Q-01 | PM | F1 | — | 2 |
| 3 | Aclarar la página si se aprueba | UX | F2 | — |  |
| 3.1 | Quitar SampleBadge sin cambiar el alcance de lectura | UX | F2 | — | 2 |
| 4 | Probar 401, catálogo y revocación | QA | F3 | — |  |
| 4.1 | Extender tests/muse-link.test.mts al catálogo de dos tools | QA | F3 | — | 4 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 2 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 2 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 4 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un POST /api/muse/link sin el aviso vigente, cuando corre route.ts:30, entonces responde 400. | Negativo | Propuesto IA |
| AC-02 | Dado un consentimiento válido, cuando se crea el vínculo, entonces la respuesta trae el token una vez y el estado linked (muse-link-store.ts:56-66). | Funcional | Propuesto IA |
| AC-03 | Dado un Bearer ausente o revocado, cuando POST /api/mcp corre, entonces responde 401 (mcp/route.ts:71). | Negativo | Propuesto IA |
| AC-04 | Dado tools/list con token vigente, cuando responde, entonces solo aparecen mi_contexto y mis_workflows (mcp/route.ts:15-26). | Funcional | Propuesto IA |
| AC-05 | Dado un miembro sin contexto confirmado, cuando se llama mi_contexto, entonces el texto pide la entrevista y no rellena datos (mcp/route.ts:49-51). | Negativo | Propuesto IA |
| AC-06 | Dado un arreglo JSON-RPC, cuando se valida el cuerpo (mcp/route.ts:81), entonces se rechaza el lote. | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Sin aviso | 400. | DS-01 | API | Propuesto IA |
| ESC-02 | AC-02 | Alta | Token de un solo uso y hash guardado. | DS-01 | API | Propuesto IA |
| ESC-03 | AC-03 | Anónimo | 401. | DS-02 | API | Propuesto IA |
| ESC-04 | AC-04 | Catálogo | Dos herramientas, sin envío a Hermes. | DS-02 | API | Propuesto IA |
| ESC-05 | AC-05 | Sin contexto | Texto de entrevista pendiente. | DS-03 | API | Propuesto IA |
| ESC-06 | AC-06 | Lote | Solicitud no válida. | DS-03 | API | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Cuenta simulada miembro.mcp@example.test que autoriza el aviso v2. | 1 | Propuesto IA |
| DS-02 | Token simulado revocado y token simulado vigente, sin imprimir un secreto real. | 2 | Propuesto IA |
| DS-03 | Miembro simulado sin member_context y un cuerpo por lote. | 2 | Propuesto IA |

**Cobertura**

| AC | Escenarios | Estado |
| --- | --- | --- |
| AC-01 | ESC-01 | Cubierto |
| AC-02 | ESC-02 | Cubierto |
| AC-03 | ESC-03 | Cubierto |
| AC-04 | ESC-04 | Cubierto |
| AC-05 | ESC-05 | Cubierto |
| AC-06 | ESC-06 | Cubierto |

**Pares TDD (RED → GREEN)**

| ID | AC / REQ | Tarea |
| --- | --- | --- |
| T01-test | AC-04 | Assert de los nombres publicados en tools/list. |
| T01-impl | AC-04 | No agregar herramientas sin una versión nueva. |
| T02-test | AC-03 | Conservar el 401 anónimo. |
| T02-impl | AC-03 | Seguir exigiendo Bearer. |
| T03-test | AC-02 | Assert de que el claro no se vuelve a leer de la tabla. |
| T03-impl | AC-02 | Guardar solo el hash. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Contrato de lectura. | REQ-010 | Hallazgos citados. |
| F1 Contrato | Contradicción con DEPLOYMENT.md. | REQ-010 | Preguntas listas para el PO. |
| F2 Construcción | Ajuste de insignia. | REQ-010 | Cambio propuesto sin aprobar. |
| F3 Verificación | Pruebas del token simulado. | REQ-010 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Crear el token exige consent true y noticeVersion muse-link-readonly-2026-12-08-v2. | App/web/src/app/api/muse/link/route.ts:28-30 | Sin eso responde 400. |
| BR-02 | El token en claro se devuelve una vez; la tabla guarda SHA-256. | App/web/src/lib/muse-link-store.ts:56-60 | Regenerar anula el anterior y limpia la última llamada. |
| BR-03 | Sin Bearer válido la RPC responde 401. | App/web/src/app/api/mcp/route.ts:69-71 | Un token revocado no entra. |
| BR-04 | Las únicas herramientas publicadas son mi_contexto y mis_workflows. | App/web/src/app/api/mcp/route.ts:15-26 | enviar_a_hermes no está en TOOLS. |
| BR-05 | Sin contexto confirmado, mi_contexto pide completar la entrevista y no inventa pilares. | App/web/src/app/api/mcp/route.ts:49-51 | El texto lo dice al cliente. |
| BR-06 | GET y DELETE de /api/mcp responden 405. | App/web/src/app/api/mcp/route.ts:117-122 | No hay stream que reanudar. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Crear, ver el estado y revocar su token. | Leer el token otra vez después de crearlo ni llamar herramientas de otro miembro. |
| Cliente MCP | Leer contexto confirmado y la lista de workflows con el Bearer vigente. | Enviar tareas al gateway de operadores. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Secreto | El hash se compara en tiempo constante y el prefijo exigido es agos_mcp_ (muse-link-store.ts:75-79). |
| NFR-02 | Tamaño | El cuerpo RPC mayor a 65536 bytes responde 413 (mcp/route.ts:76). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | DEPLOYMENT.md todavía lista enviar_a_hermes entre las herramientas, y route.ts no. | Corregir el documento o el código solo después de Q-01. No reactivar la herramienta en silencio. | BE |
| Dependencia | verificar el token recorre todos los hash vigentes (muse-link-store.ts:78). | Revisar ese costo antes de un cupo grande. | SE |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-010 | Miembro | EP-01 Token personal; EP-02 MCP de lectura | Vínculo Muse y MCP de solo lectura |

**Historia:** Como miembro quiero entregar a mi cliente MCP un token revocable para que lea mi contexto confirmado y mis flujos, sin darle el puente de operadores.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /conecta-muse.
2. Acepta el aviso.
3. Recibe el token una vez.
4. Su cliente llama /api/mcp.
5. Puede revocar el vínculo.

Flujos alternos y de error:

- Sin aviso, 400.
- Sin Bearer, 401.
- Sin contexto, la herramienta lo dice.
- GET al MCP responde 405.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | verificar el token recorre todos los hash vigentes (muse-link-store.ts:78). | Revisar ese costo antes de un cupo grande. | SE |
| Bloqueante Q-01 | ¿enviar_a_hermes queda fuera del MCP de miembros, como dice el código actual? | Sí. Actualizar DEPLOYMENT.md para que no lo liste. No reimplementarlo aquí. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Sigue el SampleBadge y el paso 4 de 5. DEPLOYMENT.md nombra enviar_a_hermes; el código no publica esa herramienta.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /conecta-muse | Sí, en código | Todavía muestra SampleBadge. |
| Respuesta tools/list | Sí, en código | Dos herramientas. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- El token no es sesión de Muse.
- No se reenvía el secreto del operador al navegador.
- verifyToken no acepta un user id escrito por el cliente.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| token_hash | hex | Sí | SHA-256 del token, nunca el claro | Por definir | Propuesto IA · BR-02 |
| consent_version | texto | Sí | Aviso v2 de solo lectura | Por definir | Propuesto IA · BR-01 |
| revoked_at | fecha | No | Marca de revocación | Por definir | Propuesto IA · BR-03 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Backend | R | Pendiente |
| Seguridad | C | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Fijar el MCP de miembros como lectura y registrar la contradicción documental. |

