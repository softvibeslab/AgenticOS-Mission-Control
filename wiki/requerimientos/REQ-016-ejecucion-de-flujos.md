# REQ-016 · Ejecución de flujos y copiloto

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | No implementado: Ejecutar está deshabilitado |
| Estado en código | Pendiente |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 4 | 0 de 4 | 10 |

**Qué se va a construir**

El playground guarda borradores y deja Ejecutar deshabilitado. No hay runner, cola, aprobaciones que bloqueen una acción ni conexión por miembro a apps externas. El MCP de miembros no publica envío a Hermes. Este requerimiento existe para no tratar ese botón como una capacidad lista (PLAYGROUND.md, mcp/route.ts).

**Historia:** Como miembro quiero ejecutar un flujo solo cuando yo lo apruebe y quede aislado de otras cuentas.

**Épicas**

- EP-01 Runner ausente
- EP-02 Aprobación antes de actuar

**Fuera de alcance**

- Activar Ejecutar en el corte actual
- Evaluar código guardado en el nodo
- Usar el token MCP para disparar al operador

**Qué falta para arrancar desarrollo**

- **Runner:** no existe y no se enciende aquí.
- **Aprobación:** definir qué debe aceptar el miembro antes de cualquier efecto.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| Botón Ejecutar | UI deshabilitada | Sigue sin efecto | FE |
| Gateway Hermes | No conectado al miembro | Ningún envío desde el borrador | BE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/PLAYGROUND.md | completa |
| App/web/src/lib/workflow-schema.ts | completa |
| App/web/src/app/api/mcp/route.ts | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | BE · Backend | ¿La primera ejecución será una simulación sin efectos externos o sigue prohibida? | Sigue prohibida hasta definir cola, identidad y aprobaciones. | Simular con efectos reales puede escribir en apps del miembro. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿El copiloto entra en el mismo corte que el runner o después? | Después. No mezclar sugerencias con ejecución. | Un copiloto que aplique cambios solos saltaría la revisión del miembro. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Marcar la capacidad como ausente | BE | F0 | — |  |
| 1.1 | Citar botón, estado borrador y TOOLS | BE | F0 | — | 2 |
| 2 | Condiciones mínimas antes de un runner | SE | F1 | — |  |
| 2.1 | Listar aislamiento, aprobación y ausencia de efectos | SE | F1 | — | 3 |
| 3 | Fijar pruebas que impiden encender el botón | QA | F2 | — |  |
| 3.1 | Assert de deshabilitado y de tools/list | QA | F2 | — | 3 |
| 4 | Revisar que guardar no crea una corrida | QA | F3 | — |  |
| 4.1 | Buscar ausencia de tabla de ejecuciones en las migraciones | DA | F3 | — | 2 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 2 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 3 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 3 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 2 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un borrador guardado, cuando se revisa su tipo, entonces estado es borrador y no hay fecha de ejecución (workflow-schema.ts:20). | Negativo | Propuesto IA |
| AC-02 | Dado el editor, cuando PLAYGROUND.md describe Ejecutar, entonces el control sigue deshabilitado. | Negativo | Propuesto IA |
| AC-03 | Dado tools/list, cuando se lee mcp/route.ts, entonces no aparece una herramienta que envíe el flujo a Hermes. | Negativo | Propuesto IA |
| AC-04 | Dado un nodo aprobacion dentro del JSON, cuando se guarda, entonces no concede un permiso de ejecución (PLAYGROUND.md). | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Estado | Solo borrador. | DS-01 | Unitaria | Propuesto IA |
| ESC-02 | AC-02 | Botón | Deshabilitado. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | MCP | Sin herramienta de envío. | DS-02 | API | Propuesto IA |
| ESC-04 | AC-04 | Aprobación dibujada | El guardado no cambia permisos. | DS-02 | API | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Borrador simulado con un nodo de aprobación y disparador manual. | 1 | Propuesto IA |
| DS-02 | Llamada simulada a tools/list con token de laboratorio, sin secreto real. | 1 | Propuesto IA |

**Cobertura**

| AC | Escenarios | Estado |
| --- | --- | --- |
| AC-01 | ESC-01 | Cubierto |
| AC-02 | ESC-02 | Cubierto |
| AC-03 | ESC-03 | Cubierto |
| AC-04 | ESC-04 | Cubierto |

**Pares TDD (RED → GREEN)**

| ID | AC / REQ | Tarea |
| --- | --- | --- |
| T01-test | AC-02 | El smoke exige Ejecutar deshabilitado. |
| T01-impl | AC-02 | No quitar disabled. |
| T02-test | AC-03 | tools/list no incluye envío. |
| T02-impl | AC-03 | No agregar la herramienta en este corte. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Límite actual. | REQ-016 | Hallazgos citados. |
| F1 Contrato | Condiciones para un futuro runner. | REQ-016 | Preguntas listas para el PO. |
| F2 Construcción | Pruebas de no ejecución. | REQ-016 | Cambio propuesto sin aprobar. |
| F3 Verificación | Ausencia de corridas. | REQ-016 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Guardar no programa ni ejecuta. | App/web/src/lib/workflow-schema.ts:1 | El estado del tipo es borrador. |
| BR-02 | Ejecutar permanece deshabilitado. | App/web/PLAYGROUND.md | La interfaz explica el límite. |
| BR-03 | Un nodo de aprobación del borrador no es un permiso concedido. | App/web/PLAYGROUND.md | No se presenta como barrera ya implementada. |
| BR-04 | El MCP de miembros no incluye una herramienta de envío. | App/web/src/app/api/mcp/route.ts:15-26 | TOOLS tiene dos nombres. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Diseñar y guardar el borrador. | Disparar acciones, horarios o apps desde el editor. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Aislamiento | Ningún borrador se ejecuta con credencial de otro miembro ni del operador. |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Habilitar el botón sin runner aislado ejecutaría parámetros que el guardado no evalúa. | Mantener el botón apagado. | SE |
| Dependencia | Composio y Skills no tienen contrato en este código. | No estimarlos como listos. | BE |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-016 | Miembro | EP-01 Runner ausente; EP-02 Aprobación antes de actuar | Ejecución de flujos y copiloto |

**Historia:** Como miembro quiero ejecutar un flujo solo cuando yo lo apruebe y quede aislado de otras cuentas.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro guarda un borrador.
2. Pulsa o ve Ejecutar.
3. No hay runner.
4. No se crea una corrida.

Flujos alternos y de error:

- El nodo de aprobación no autoriza.
- El MCP no reenvía el flujo.
- Un horario del borrador no se agenda.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | Composio y Skills no tienen contrato en este código. | No estimarlos como listos. | BE |
| Bloqueante Q-01 | ¿La primera ejecución será una simulación sin efectos externos o sigue prohibida? | Sigue prohibida hasta definir cola, identidad y aprobaciones. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

PLAYGROUND.md lista Copiloto, runner, aprobaciones efectivas, Composio y Skills como pendientes.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| Ejecutar | Control deshabilitado | PLAYGROUND.md. |
| Nodo de aprobación | Solo dibujo | No es una barrera viva. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- No hay tabla de ejecuciones en el alcance leído.
- No se interpretan parámetros de apps al guardar.
- El operador y el miembro no comparten herramienta.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| estado | literal | Sí | Siempre borrador en el tipo Workflow | Por definir | Propuesto IA · BR-01 |
| ejecuciones | ausente | No | No hay corridas que consultar | Por definir | Propuesto IA · BR-02 |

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
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Dejar la ejecución como capacidad nombrada y no construida. |

