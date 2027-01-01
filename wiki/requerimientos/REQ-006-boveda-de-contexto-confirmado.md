# REQ-006 · Bóveda del contexto confirmado

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Pantalla /boveda implementada para el contexto |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 4 | 0 de 5 | 10 |

**Qué se va a construir**

Mi bóveda muestra el contexto confirmado en ocho pilares definidos en context-schema.ts. Si hay borrador, conserva a la vista la última versión confirmada. Indica que no comparte datos con asistentes externos y que la carga de archivos es próximamente. No usa el fixture vault de sample-data.ts ni inventa documentos (boveda/page.tsx).

**Historia:** Como miembro quiero ver mi contexto confirmado, organizado en pilares, para saber qué quedó guardado en mi cuenta.

**Épicas**

- EP-01 Bóveda de contexto
- EP-02 Fuentes futuras

**Fuera de alcance**

- Carga de archivos
- Grafo en Hermes
- Métricas de fuentes de ejemplo

**Qué falta para arrancar desarrollo**

- **Frontera:** confirmar que archivos no entran en esta pantalla.
- **Fixture:** decidir si vault de sample-data.ts se retira.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| member_context | Lectura | Solo confirmed llega a la bóveda | DA |
| Ocho pilares | Esquema fijo | Conteo de pilares con algún dato | DA |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/boveda/page.tsx | completa |
| App/web/src/lib/context-schema.ts | completa |
| App/web/src/lib/sample-data.ts | parcial |
| App/web/ONBOARDING.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | DA · Data | ¿La bóveda del piloto es solo el contexto confirmado o incluye archivos? | Dejar los archivos en REQ-017. Esta pantalla sigue siendo el contexto. | Mezclarlas haría pasar la entrevista por un repositorio de documentos. | PO | — | Sí | Abierta |
| Q-02 | FE · Frontend | ¿Se retira el fixture vault para que nadie lo vuelva a conectar? | Sí, en un cambio aparte, cuando se confirme que ninguna pantalla lo importa. | Dejarlo facilita reintroducir archivos ficticios. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Describir la bóveda real | DA | F0 | — |  |
| 1.1 | Citar pilares y el vacío de boveda/page.tsx | DA | F0 | — | 2 |
| 1.2 | Confirmar que sample-data.vault no se importa | FE | F0 | 1.1 | 1 |
| 2 | Separar archivos de esta entrega | DA | F1 | — |  |
| 2.1 | Dejar REQ-017 como único lugar de la carga | PM | F1 | — | 1 |
| 3 | Cubrir vacío y borrador | QA | F2 | — |  |
| 3.1 | Escribir tests/boveda-context.test.mts | QA | F2 | — | 4 |
| 4 | Revisar la pantalla con una cuenta simulada | QA | F3 | — |  |
| 4.1 | Comprobar versión, aviso y ausencia de input file | FE | F3 | — | 2 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 1 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 4 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 2 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un contexto confirmado, cuando se abre /boveda, entonces se ven los ocho pilares y la versión confirmedVersion (boveda/page.tsx:30-34). | Funcional | Propuesto IA |
| AC-02 | Dado que no hay confirmado, cuando se abre /boveda, entonces el vacío no lista archivos de sample-data.ts (boveda/page.tsx:37). | Negativo | Propuesto IA |
| AC-03 | Dado un borrador distinto, cuando se pinta la bóveda, entonces sigue el confirmado y aparece el aviso (boveda/page.tsx:26). | Borde | Propuesto IA |
| AC-04 | Dado el pie de la página, cuando se busca carga de archivos, entonces el texto dice próximamente (boveda/page.tsx:38). | Negativo | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Con datos | Pilares y versión visibles. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Vacío | Sin documentos de ejemplo. | DS-02 | UI | Propuesto IA |
| ESC-03 | AC-03 | Borrador | El confirmado no cambia. | DS-01 | UI | Propuesto IA |
| ESC-04 | AC-04 | Archivos | No hay input de archivo. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Contexto simulado con tres pilares llenos y un borrador distinto. | 1 | Propuesto IA |
| DS-02 | Cuenta simulada sin confirmado. | 1 | Propuesto IA |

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
| T01-test | AC-02 | Assert de que el vacío no contiene nombres de sample-data.vault. |
| T01-impl | AC-02 | No importar vault en boveda/page.tsx. |
| T02-test | AC-03 | Borrador distinto conserva confirmed. |
| T02-impl | AC-03 | Mantener la rama de boveda/page.tsx:26. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Bóveda actual de contexto. | REQ-006 | Hallazgos citados. |
| F1 Contrato | Frontera con archivos. | REQ-006 | Preguntas listas para el PO. |
| F2 Construcción | Pruebas de vacío y borrador. | REQ-006 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido de la pantalla. | REQ-006 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Sin confirmado, la bóveda dice que está vacía y no muestra documentos de ejemplo. | App/web/src/app/(app)/boveda/page.tsx:22-37 | El texto niega métricas inventadas. |
| BR-02 | El conteo usa pilares con alguna respuesta, sobre los ocho de context-schema.ts. | App/web/src/app/(app)/boveda/page.tsx:13 | Un pilar sin texto no suma. |
| BR-03 | Un borrador pendiente no sustituye la versión confirmada en esta pantalla. | App/web/src/app/(app)/boveda/page.tsx:14-26 | El aviso lo dice de forma explícita. |
| BR-04 | La fuente citada es la entrevista y la versión confirmedVersion. | App/web/src/app/(app)/boveda/page.tsx:34-35 | No se marca como verificada por un tercero. |
| BR-05 | La sincronización con Hermes o Muse se anuncia pendiente. | App/web/src/app/(app)/boveda/page.tsx:27 | El guardado no comparte datos con asistentes externos. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Ver su confirmado y abrir la entrevista para corregirlo. | Subir un archivo desde esta pantalla. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Minimización | La pantalla no lista archivos porque esa carga no existe (boveda/page.tsx:38). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | sample-data.ts todavía trae un vault con archivos de ejemplo que esta página ya no usa. | No volver a conectar ese fixture a /boveda. | FE |
| Dependencia | La bóveda de documentos descrita en App/spec.md no está en esta pantalla. | Tratarla como REQ-017, no como ya entregada. | DA |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-006 | Miembro | EP-01 Bóveda de contexto; EP-02 Fuentes futuras | Bóveda del contexto confirmado |

**Historia:** Como miembro quiero ver mi contexto confirmado, organizado en pilares, para saber qué quedó guardado en mi cuenta.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /boveda.
2. Se lee su contexto.
3. Si hay confirmado, se pintan los pilares.
4. Puede volver a la entrevista.

Flujos alternos y de error:

- Sin confirmado, estado vacío.
- Con borrador, se conserva lo ya confirmado.
- No hay carga de archivo.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | La bóveda de documentos descrita en App/spec.md no está en esta pantalla. | Tratarla como REQ-017, no como ya entregada. | DA |
| Bloqueante Q-01 | ¿La bóveda del piloto es solo el contexto confirmado o incluye archivos? | Dejar los archivos en REQ-017. Esta pantalla sigue siendo el contexto. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Muestra la entrevista confirmada. Archivos y sincronización con Hermes siguen anunciados como pendientes.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /boveda | Sí, en código | Contexto real, no el fixture. |
| Carga de archivos | No | Texto próximamente en la línea 38. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- La fuente es la entrevista confirmada.
- No hay objetos de archivo en esta tabla.
- El aviso de sincronización es texto, no un conector.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| confirmedVersion | entero | Sí si hay confirmado | Número que muestra la bóveda | Por definir | Propuesto IA · BR-04 |
| pillars | lista | Sí | Ocho grupos de context-schema.ts | Por definir | Propuesto IA · BR-02 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Data | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Fijar que la bóveda viva hoy es el contexto confirmado. |

