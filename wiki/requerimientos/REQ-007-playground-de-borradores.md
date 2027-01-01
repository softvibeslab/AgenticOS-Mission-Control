# REQ-007 · Playground de borradores

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Editor React Flow implementado |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 5 | 0 de 5 | 10 |

**Qué se va a construir**

El miembro crea y retoma borradores privados, parte de plantillas del catálogo y los edita con disparador, diez tipos de paso y conexiones. SQLite guarda por cuenta, con versión optimista, tope de 80 pasos y 160 conexiones, y cuerpo de 256 KB. El JSON exportado no es un contrato de ejecución. Copiloto, Hermes, Composio y Skills siguen pendientes (PLAYGROUND.md, workflow-schema.ts, workflows/route.ts).

**Historia:** Como miembro quiero dibujar y guardar flujos de mi cuenta para preparar automatizaciones sin ejecutarlas todavía.

**Épicas**

- EP-01 Borradores privados
- EP-02 Catálogo de plantillas

**Fuera de alcance**

- Ejecutar un flujo
- Horarios activos
- Conexiones Composio por usuario

**Qué falta para arrancar desarrollo**

- **Ejecución:** mantener Ejecutar apagado hasta REQ-016.
- **Plantillas:** no convertirlas solas en acciones de apps.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| SQLite member_workflows | Tabla | Borrador JSON por user_id | BE |
| Catálogo wf/ec | Artefacto | Plantillas de solo partida | FE |
| React Flow | UI | Edición, deshacer y conexiones | FE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/PLAYGROUND.md | completa |
| App/web/src/lib/workflow-schema.ts | completa |
| App/web/src/app/api/workflows/route.ts | completa |
| App/web/README.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | BE · Backend | ¿Este corte sigue prohibiendo cualquier ejecución, incluida una simulación local? | Sí. La ejecución se diseña en REQ-016, con aislamiento. | Encender Ejecutar ahora dispararía acciones que el validador no interpreta. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿Las 25 plantillas siguen siendo solo punto de partida, sin convertirse solas en acciones de apps? | Sí, como dice PLAYGROUND.md: no convierten una receta completa en acciones. | Convertirlas solas prometería accesos que el miembro no dio. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Leer el alcance publicado | FE | F0 | — |  |
| 1.1 | Contrastar PLAYGROUND.md con workflow-schema.ts | FE | F0 | — | 2 |
| 1.2 | Listar lo que el botón Ejecutar no hace | BE | F0 | 1.1 | 1 |
| 2 | Mantener el contrato de no ejecución | BE | F1 | — |  |
| 2.1 | Dejar escrito el rechazo de Q-01 en el expediente | PM | F1 | — | 1 |
| 3 | Sostener las suites actuales | QA | F2 | — |  |
| 3.1 | Correr tests/workflows.test.mts y workflows-http.test.mts | QA | F2 | — | 3 |
| 4 | Smoke de aislamiento y botón | QA | F3 | — |  |
| 4.1 | Revisar 404 cruzado y Ejecutar deshabilitado | QA | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 1 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 3 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 3 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un borrador válido de la sesión, cuando POST /api/workflows guarda, entonces responde 201 y el estado es borrador (workflow-schema.ts:20). | Funcional | Propuesto IA |
| AC-02 | Dado un grafo con más de 80 pasos, cuando parseWorkflowDraft corre (workflow-schema.ts:85), entonces lo rechaza. | Negativo | Propuesto IA |
| AC-03 | Dado el id de otra cuenta, cuando se pide GET /api/workflows/[id], entonces la respuesta es 404 según PLAYGROUND.md. | Negativo | Propuesto IA |
| AC-04 | Dado un conflicto de versión o un fallo de red, cuando el editor guarda, entonces conserva los cambios en pantalla (PLAYGROUND.md). | Borde | Propuesto IA |
| AC-05 | Dado el botón Ejecutar, cuando se abre un borrador, entonces permanece deshabilitado (PLAYGROUND.md). | Negativo | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Alta | 201 y estado borrador. | DS-01 | API | Propuesto IA |
| ESC-02 | AC-02 | Tope | Error de validación. | DS-02 | Unitaria | Propuesto IA |
| ESC-03 | AC-03 | Aislamiento | 404 cruzado. | DS-03 | API | Propuesto IA |
| ESC-04 | AC-04 | Conflicto | La pantalla no pierde el grafo local. | DS-01 | UI | Propuesto IA |
| ESC-05 | AC-05 | Ejecución | Control deshabilitado. | DS-01 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Borrador simulado de dos pasos con disparador manual, sin URLs reales. | 1 | Propuesto IA |
| DS-02 | Grafo simulado de 81 pasos. | 1 | Propuesto IA |
| DS-03 | Dos cuentas simuladas dueno.a@example.test y dueno.b@example.test. | 2 | Propuesto IA |

**Cobertura**

| AC | Escenarios | Estado |
| --- | --- | --- |
| AC-01 | ESC-01 | Cubierto |
| AC-02 | ESC-02 | Cubierto |
| AC-03 | ESC-03 | Cubierto |
| AC-04 | ESC-04 | Cubierto |
| AC-05 | ESC-05 | Cubierto |

**Pares TDD (RED → GREEN)**

| ID | AC / REQ | Tarea |
| --- | --- | --- |
| T01-test | AC-02 | Conservar el tope de 80 en tests/workflows.test.mts. |
| T01-impl | AC-02 | No subir el tope sin decisión. |
| T02-test | AC-03 | Conservar el 404 cruzado en tests/workflows-http.test.mts. |
| T02-impl | AC-03 | Seguir filtrando por sesión. |
| T03-test | AC-05 | Assert de Ejecutar deshabilitado en el smoke de navegador. |
| T03-impl | AC-05 | No enlazar el botón a un runner. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Contrato del borrador. | REQ-007 | Hallazgos citados. |
| F1 Contrato | Frontera con la ejecución. | REQ-007 | Preguntas listas para el PO. |
| F2 Construcción | Regresión de suites. | REQ-007 | Cambio propuesto sin aprobar. |
| F3 Verificación | Smoke de dos cuentas. | REQ-007 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Guardar un borrador nunca programa ni ejecuta. | App/web/src/lib/workflow-schema.ts:1 | estado queda en borrador. |
| BR-02 | Hay como máximo 80 pasos y 160 conexiones. | App/web/src/lib/workflow-schema.ts:85-86 | Pasar el tope rechaza el JSON. |
| BR-03 | Los identificadores de paso son únicos y __trigger__ está reservado. | App/web/src/lib/workflow-schema.ts:91 | Un id repetido no se guarda. |
| BR-04 | El propietario sale de la sesión; otra cuenta recibe 404. | App/web/PLAYGROUND.md | El cliente no fija el dueño. |
| BR-05 | La escritura exige Origin y X-Workflow-Account igual a la sesión. | App/web/src/app/api/workflows/route.ts:19 | El header no autoriza por sí solo. |
| BR-06 | El catálogo generado no se edita a mano; la fuente es catalogo/catalogo.json cuando existe. | App/web/PLAYGROUND.md | sync-workflow-catalog.mjs corre antes de dev y build. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Crear, editar, exportar y reabrir sus borradores. | Activar un flujo o leer el de otra cuenta. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Tamaño | Cuerpo acotado a 256 KB según PLAYGROUND.md. |
| NFR-02 | Aislamiento | Las consultas filtran por usuario e id y responden 404 si el flujo es de otra cuenta. |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Un borrador con nodos de aprobación puede leerse como un permiso ya concedido. | PLAYGROUND.md pide no presentarlos como barrera de ejecución. | UX |
| Dependencia | La ejecución real está en REQ-016 y hoy el botón sigue deshabilitado. | No habilitar Ejecutar en este requerimiento. | BE |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-007 | Miembro | EP-01 Borradores privados; EP-02 Catálogo de plantillas | Playground de borradores |

**Historia:** Como miembro quiero dibujar y guardar flujos de mi cuenta para preparar automatizaciones sin ejecutarlas todavía.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /playground.
2. Elige una plantilla o un borrador vacío.
3. Edita pasos y conexiones.
4. Guarda con su versión.
5. Puede exportar el JSON.

Flujos alternos y de error:

- Grafo inválido no se guarda.
- Versión vieja conserva la pantalla.
- Otra cuenta no lee el flujo.
- Ejecutar no corre.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | La ejecución real está en REQ-016 y hoy el botón sigue deshabilitado. | No habilitar Ejecutar en este requerimiento. | BE |
| Bloqueante Q-01 | ¿Este corte sigue prohibiendo cualquier ejecución, incluida una simulación local? | Sí. La ejecución se diseña en REQ-016, con aislamiento. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Guardar no ejecuta. Ejecutar permanece deshabilitado según PLAYGROUND.md.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /playground | Sí, en código | Lista y plantillas. |
| /playground/[id] | Sí, en código | Editor. Ejecutar deshabilitado. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- El cliente no elige propietario.
- No se evalúan código, URLs ni condiciones al guardar (PLAYGROUND.md).
- La exportación es un borrador, no un contrato de Hermes.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| nombre | texto | Sí | Hasta 160 caracteres | Por definir | Propuesto IA · BR-02 |
| nodes | lista | No | Máximo 80 pasos | Por definir | Propuesto IA · BR-02 |
| version | entero | Sí al actualizar | Control optimista | Por definir | Propuesto IA · BR-05 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Frontend | R | Pendiente |
| Backend | C | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Describir el playground que ya guarda y lo que todavía no corre. |

