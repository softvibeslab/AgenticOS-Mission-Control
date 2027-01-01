# REQ-003 · Entrevista y contexto por cuenta

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Formulario /onboarding implementado |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 6 | 0 de 5 | 12 |

**Qué se va a construir**

La entrevista /onboarding guarda borrador y contexto confirmado por cuenta en member_context. No hay autosave. Confirmar exige nombre, zona horaria, proyecto, objetivo y tarea, más un aviso versionado. PUT /api/context limita 64 KiB, exige Origin y rechaza otra cuenta con 409. Inicio y Mi bóveda leen solo lo confirmado (ONBOARDING.md, context-schema.ts, context/route.ts).

**Historia:** Como miembro quiero guardar y confirmar mi entrevista para retomar mi contexto sin mezclarlo con otra cuenta.

**Épicas**

- EP-01 Entrevista guiada
- EP-02 Contexto confirmado

**Fuera de alcance**

- Conversación con un LLM
- Análisis de redes
- Historial completo de versiones del texto

**Qué falta para arrancar desarrollo**

- **Aviso:** confirmar si la versión de consentimiento del piloto sigue vigente.
- **Agente:** no sustituir el formulario hasta una decisión explícita.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| SQLite member_context | Tabla | Borrador y confirmado por user_id | DA |
| Aviso de consentimiento | Texto versionado | consent true y noticeVersion exacta | PM |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/ONBOARDING.md | completa |
| App/web/src/lib/context-schema.ts | completa |
| App/web/src/lib/context-store.ts | completa |
| App/web/src/app/api/context/route.ts | completa |
| App/web/src/app/(app)/inicio/page.tsx | completa |
| App/spec.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | PM · PM / Gobierno | ¿El texto contexto-piloto-2026-12-05-v1 puede seguir usándose mientras el aviso legal siga en borrador? | Sí para el piloto, sin ampliar el consentimiento a redes ni a Muse. | Cambiar el texto obliga a pedir de nuevo el aviso; ampliarlo contradice context-schema.ts:2. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿La entrevista sigue como formulario de cinco pasos o se reemplaza por un agente? | Mantener el formulario hasta que exista un diseño del agente. El código actual no llama a un LLM. | Prometer el agente hoy contradice ONBOARDING.md y context-schema.ts. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Leer el contrato de contexto | BE | F0 | — |  |
| 1.1 | Contrastar ONBOARDING.md con context-schema.ts | BE | F0 | — | 2 |
| 1.2 | Revisar códigos 401, 403, 409, 413 y 422 | QA | F0 | 1.1 | 2 |
| 2 | Resolver el alcance del aviso | PM | F1 | — |  |
| 2.1 | Registrar la respuesta de Q-01 sin ampliar el texto | PM | F1 | — | 2 |
| 3 | Sostener las pruebas ya escritas | QA | F2 | — |  |
| 3.1 | Correr tests/context.test.mts y context-http.test.mts | QA | F2 | — | 3 |
| 4 | Verificar borrador contra confirmado | QA | F3 | — |  |
| 4.1 | Recorrer guardar, salir y retomar con usuario simulado | FE | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 4 | Pendiente | Pendiente | Hallazgos citados y preguntas abiertas. | Pendiente |
| F1 Contrato | 2 | Pendiente | Pendiente | Decisiones del PO pendientes de una versión nueva. | Pendiente |
| F2 Construcción | 3 | Pendiente | Pendiente | Cambio o prueba propuesta, sin aprobar. | Pendiente |
| F3 Verificación | 3 | Pendiente | Pendiente | Evidencia sobre datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un PUT sin consent true o con otro noticeVersion, cuando parseContextInput corre (context-schema.ts:51), entonces rechaza el guardado. | Negativo | Propuesto IA |
| AC-02 | Dado action confirm sin projectName, goal o task, cuando corre context-schema.ts:61, entonces responde el campo faltante. | Negativo | Propuesto IA |
| AC-03 | Dado timezone que Intl no acepta, cuando corre context-schema.ts:63-66, entonces pide una zona válida. | Borde | Propuesto IA |
| AC-04 | Dado un cuerpo mayor a 64 KiB, cuando el stream pasa de 65536 (context/route.ts:34), entonces responde 413. | Negativo | Propuesto IA |
| AC-05 | Dado revision distinta a la guardada, cuando context-store.ts:37 compara, entonces lanza conflicto y no escribe. | Negativo | Propuesto IA |
| AC-06 | Dado un borrador guardado, cuando Inicio lee el estado, entonces no trata el borrador como contexto confirmado (inicio/page.tsx:14-16). | Funcional | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Sin aviso | Error de autorización del guardado. | DS-01 | Unitaria | Propuesto IA |
| ESC-02 | AC-02 | Confirmación incompleta | 422 con el campo obligatorio. | DS-01 | API | Propuesto IA |
| ESC-03 | AC-03 | Zona inválida | Mensaje de zona horaria. | DS-02 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Payload grande | 413. | DS-02 | API | Propuesto IA |
| ESC-05 | AC-05 | Conflicto | 409 y el registro anterior intacto. | DS-03 | API | Propuesto IA |
| ESC-06 | AC-06 | Borrador | Inicio ofrece continuar y no publica el borrador como confirmado. | DS-03 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Respuestas simuladas de persona.ensayo@example.test con proyecto Taller simulado y campos obligatorios vacíos o completos. | 2 | Propuesto IA |
| DS-02 | Zona horaria falsa y cuerpo simulado de más de 64 KiB. | 2 | Propuesto IA |
| DS-03 | Dos revisiones simuladas de la misma cuenta y un borrador sin confirmar. | 2 | Propuesto IA |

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
| T01-test | AC-01 | Conservar el caso de consentimiento en tests/context.test.mts. |
| T01-impl | AC-01 | No guardar si noticeVersion cambia sin decisión. |
| T02-test | AC-05 | Conservar el caso de revisión en tests/context-http.test.mts. |
| T02-impl | AC-05 | Mantener ContextConflictError. |
| T03-test | AC-06 | Cubrir en navegador que el borrador no aparece como confirmado. |
| T03-impl | AC-06 | Seguir la comparación de inicio/page.tsx:14. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Contrato de entrevista ya implementado. | REQ-003 | Hallazgos citados y preguntas abiertas. |
| F1 Contrato | Aviso y diferencia con el agente de App/spec.md. | REQ-003 | Decisiones del PO pendientes de una versión nueva. |
| F2 Construcción | Regresión de las suites de contexto. | REQ-003 | Cambio o prueba propuesta, sin aprobar. |
| F3 Verificación | Recorrido de borrador y confirmación. | REQ-003 | Evidencia sobre datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Sin consent true y noticeVersion contexto-piloto-2026-12-05-v1 no se guarda. | App/web/src/lib/context-schema.ts:51 | El aviso no autoriza redes ni asistentes externos (línea 2). |
| BR-02 | Confirmar exige preferredName, timezone, projectName, goal y task. | App/web/src/lib/context-schema.ts:5-16 | El resto puede ir vacío y se muestra como sin dato. |
| BR-03 | La zona horaria debe ser válida para es-MX. | App/web/src/lib/context-schema.ts:63-66 | Un nombre inventado rechaza el guardado. |
| BR-04 | El PUT exige Origin igual a BETTER_AUTH_URL y X-Context-Account igual a la sesión. | App/web/src/app/api/context/route.ts:19-22 | Cuenta cambiada en otra pestaña responde 409. |
| BR-05 | El cuerpo se corta a 64 KiB leyendo el stream. | App/web/src/app/api/context/route.ts:34-36 | Supera el tope y responde 413. |
| BR-06 | Si revision no coincide, no se pisa el contexto. | App/web/src/lib/context-store.ts:37 | ContextConflictError termina en 409. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Guardar borrador, continuar y confirmar su propia entrevista. | Confirmar sin los campos obligatorios ni autorizar el aviso. |
| Otra cuenta | Nada sobre este contexto. | Escribir con un header de la cuenta anterior. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Aislamiento | PK user_id con FK y ON DELETE CASCADE (context-store.ts:5-6). |
| NFR-02 | Tamaño | Tope de lectura 65536 bytes (context/route.ts:34). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | ONBOARDING.md dice que atrás del navegador no garantiza conservar cambios sin guardar. | Mantener el aviso de salida y no prometer autosave. | FE |
| Dependencia | El aviso integral sigue como borrador pendiente de revisión, según ONBOARDING.md. | No marcar legalReviewed mientras siga en false. | PM |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-003 | Miembro | EP-01 Entrevista guiada; EP-02 Contexto confirmado | Entrevista y contexto por cuenta |

**Historia:** Como miembro quiero guardar y confirmar mi entrevista para retomar mi contexto sin mezclarlo con otra cuenta.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /onboarding.
2. Completa un paso.
3. Autoriza el aviso.
4. Guarda borrador o confirma.
5. Inicio y Mi bóveda leen solo lo confirmado.

Flujos alternos y de error:

- Sin aviso, no hay escritura.
- Falta un obligatorio al confirmar.
- Otra pestaña gana la revisión y hay 409.
- Cerrar sin guardar no promete conservar el texto.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | El aviso integral sigue como borrador pendiente de revisión, según ONBOARDING.md. | No marcar legalReviewed mientras siga en false. | PM |
| Bloqueante Q-01 | ¿El texto contexto-piloto-2026-12-05-v1 puede seguir usándose mientras el aviso legal siga en borrador? | Sí para el piloto, sin ampliar el consentimiento a redes ni a Muse. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Cinco pasos en context-schema.ts. No es un agente conversacional.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /onboarding | Sí, en código | Cinco pasos listados en context-schema.ts:3. |
| Resumen de pilares | Sí, en código | ContextSummary.tsx pinta las respuestas, no un grafo. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- El propietario sale de la sesión.
- Borrador y confirmado viven en columnas distintas (context-store.ts:6-7).
- No se llama a un modelo en este flujo.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| preferredName | texto | Sí para confirmar | Cómo quiere que le llamen, máximo 80 | Por definir | Propuesto IA · BR-02 |
| timezone | zona IANA | Sí para confirmar | Zona validada con Intl | Por definir | Propuesto IA · BR-03 |
| projectName | texto | Sí para confirmar | Nombre del proyecto, máximo 160 | Por definir | Propuesto IA · BR-02 |
| goal | texto | Sí para confirmar | Objetivo, máximo 1500 | Por definir | Propuesto IA · BR-02 |
| task | texto | Sí para confirmar | Tarea concreta, máximo 1500 | Por definir | Propuesto IA · BR-02 |
| revision | entero | Sí | Control optimista | Por definir | Propuesto IA · BR-06 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Backend | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Inventario de la entrevista que ya persiste por cuenta. |

