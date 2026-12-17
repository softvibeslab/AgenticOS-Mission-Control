# REQ-004 · Inicio con el contexto confirmado

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Pantalla /inicio implementada |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 5 | 13 |

**Qué se va a construir**

Inicio saluda con el nombre confirmado o el de la cuenta, muestra proyecto, objetivo y tarea, y distingue borrador pendiente de contexto confirmado. Declara que la ruta personalizada y Muse no están disponibles y que diagnóstico, casos y podcast no se han generado. La lista de pasos marca la conexión y la primera consulta de Muse como pendientes aunque exista un vínculo (inicio/page.tsx).

**Historia:** Como miembro quiero ver en Inicio solo lo que ya confirmé para no confundir un ejemplo con mi proyecto.

**Épicas**

- EP-01 Tablero de entrada
- EP-02 Honestidad del estado

**Fuera de alcance**

- Métricas inventadas
- Recomendaciones generadas por IA
- Diagnóstico de nivel

**Qué falta para arrancar desarrollo**

- **Estado Muse:** decidir si Inicio lee el vínculo antes de decir pendiente.
- **Alcance:** no pintar diagnóstico, casos ni podcast sin una spec propia.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| memberContext.read | Lectura | Solo el confirmado alimenta el saludo | BE |
| InstallInvite | PWA | Franja de instalación en Inicio | FE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/inicio/page.tsx | completa |
| App/web/ONBOARDING.md | completa |
| App/web/src/lib/muse-link-store.ts | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | FE · Frontend | ¿Inicio debe leer museLinks.status antes de marcar la conexión como pendiente? | Sí: mostrar desconectado, autorizado sin llamada, o con última llamada, según muse-link-store.ts. | Dejar el texto fijo hace ver roto un vínculo que sí existe. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿Diagnóstico, casos personalizados y podcast entran al siguiente corte o siguen fuera de Inicio? | Siguen fuera hasta tener reglas propias. No inventar tarjetas. | Pintarlos con sample-data repetiría el problema que Inicio ya evitó. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Contrastar Inicio con el vínculo Muse | FE | F0 | — |  |
| 1.1 | Leer inicio/page.tsx contra museLinks.status | FE | F0 | — | 2 |
| 1.2 | Anotar la frase de capacidades no generadas | PM | F0 | 1.1 | 1 |
| 2 | Definir el estado honesto de Muse | FE | F1 | — |  |
| 2.1 | Diseñar los tres textos según linked y connected | UX | F1 | — | 3 |
| 3 | Conectar el estado si el PO lo aprueba | FE | F2 | — |  |
| 3.1 | Sustituir las dos líneas fijas por el estado real | FE | F2 | — | 4 |
| 4 | Probar los tres vacíos | QA | F3 | — |  |
| 4.1 | Cubrir sin contexto, borrador y confirmado | QA | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 3 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 4 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 3 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un contexto confirmado, cuando se pinta /inicio, entonces el h1 usa preferredName y el objetivo muestra context.goal (inicio/page.tsx:19-21). | Funcional | Propuesto IA |
| AC-02 | Dado un borrador distinto, cuando se calcula hasDraft (inicio/page.tsx:14), entonces el chip dice Borrador pendiente de confirmar. | Funcional | Propuesto IA |
| AC-03 | Dado que no hay contexto, cuando se pinta la tarea, entonces el texto es Todavía no has confirmado una tarea (inicio/page.tsx:35). | Negativo | Propuesto IA |
| AC-04 | Dado cualquier cuenta, cuando se pinta Empieza aquí, entonces las dos líneas de Muse quedan en pendiente (inicio/page.tsx:43-44) porque no hay lectura de muse_link. | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Con contexto | Saludo y objetivo salen del confirmado. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Borrador | Chip de borrador y enlace a continuar. | DS-02 | UI | Propuesto IA |
| ESC-03 | AC-03 | Vacío | No aparece una tarea de ejemplo. | DS-03 | UI | Propuesto IA |
| ESC-04 | AC-04 | Muse | El texto sigue en pendiente aunque el vínculo exista, hasta cerrar Q-01. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Contexto simulado con preferredName Nube y proyecto Taller simulado. | 1 | Propuesto IA |
| DS-02 | Borrador simulado distinto del confirmado, con y sin fila en muse_link. | 2 | Propuesto IA |
| DS-03 | Cuenta simulada sin fila en member_context. | 1 | Propuesto IA |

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
| T01-test | AC-02 | Fijar hasDraft con borrador distinto. |
| T01-impl | AC-02 | Conservar la comparación JSON de inicio/page.tsx:14. |
| T02-test | AC-03 | Fijar la copia cuando no hay tarea. |
| T02-impl | AC-03 | No caer a sample-data.ts. |
| T03-test | AC-04 | Caracterizar el texto fijo actual. |
| T03-impl | AC-04 | Cambiarlo solo con la respuesta de Q-01. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Lectura de Inicio. | REQ-004 | Hallazgos citados. |
| F1 Contrato | Decisión del estado de Muse y del alcance. | REQ-004 | Preguntas listas para el PO. |
| F2 Construcción | Ajuste del chip si se aprueba. | REQ-004 | Cambio propuesto sin aprobar. |
| F3 Verificación | Prueba de los tres estados de contexto. | REQ-004 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | El saludo usa preferredName confirmado y, si no hay, el primer nombre de la cuenta. | App/web/src/app/(app)/inicio/page.tsx:19 | Sin contexto, el título es Empecemos con tu proyecto. |
| BR-02 | Un borrador distinto del confirmado se anuncia como pendiente y no reemplaza lo publicado. | App/web/src/app/(app)/inicio/page.tsx:14-25 | El botón pasa a Continuar entrevista. |
| BR-03 | La tarea mostrada sale de las respuestas confirmadas y el texto dice que no es una recomendación de IA. | App/web/src/app/(app)/inicio/page.tsx:35-36 | Sin tarea confirmada se dice que todavía no se confirma. |
| BR-04 | La lista fija marca conexión con Muse y primera consulta como pendientes. | App/web/src/app/(app)/inicio/page.tsx:43-44 | No consulta museLinks.status. |
| BR-05 | Diagnóstico, casos personalizados y podcast se declaran no generados. | App/web/src/app/(app)/inicio/page.tsx:50 | Guardar contexto no completa una misión ni verifica un nivel. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Retomar la entrevista o abrir Mi bóveda si ya confirmó. | Ver actividad, nivel o métricas que la pantalla no calcula. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Veracidad | Sin contexto confirmado no se rellenan nivel, actividad ni métricas (ONBOARDING.md). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Inicio dice Muse pendiente aunque /conecta-muse ya puede crear un token. | Q-01 decide si Inicio lee muse_link antes de cambiar el texto. | FE |
| Dependencia | El estado útil de Inicio depende de REQ-003. | No mostrar pilares vacíos como si tuvieran dato. | BE |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-004 | Miembro | EP-01 Tablero de entrada; EP-02 Honestidad del estado | Inicio con el contexto confirmado |

**Historia:** Como miembro quiero ver en Inicio solo lo que ya confirmé para no confundir un ejemplo con mi proyecto.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. requireSession identifica al miembro.
2. Se lee member_context.
3. Se saluda con lo confirmado.
4. Se ofrece seguir la entrevista o ver la bóveda.

Flujos alternos y de error:

- Sin confirmado, el vacío se dice en voz alta.
- Con borrador, no se publica.
- Muse se muestra pendiente por texto fijo.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | El estado útil de Inicio depende de REQ-003. | No mostrar pilares vacíos como si tuvieran dato. | BE |
| Bloqueante Q-01 | ¿Inicio debe leer museLinks.status antes de marcar la conexión como pendiente? | Sí: mostrar desconectado, autorizado sin llamada, o con última llamada, según muse-link-store.ts. | PO |
| Bloqueante Q-02 | ¿Diagnóstico, casos personalizados y podcast entran al siguiente corte o siguen fuera de Inicio? | Siguen fuera hasta tener reglas propias. No inventar tarjetas. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Usa el contexto real. El estado de Muse está escrito fijo, no leído de muse_link.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /inicio | Sí, en código | No usa sample-data.ts. |
| Chip de instalación | Sí, en código | InstallInvite en la misma página. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- La página es de servidor y llama requireSession.
- No calcula nivel ni actividad.
- El estado de Muse está hardcodeado en las líneas 43 y 44.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| preferredName | texto | No | Saludo si existe confirmado | Por definir | Propuesto IA · BR-01 |
| goal | texto | No | Objetivo mostrado tal cual | Por definir | Propuesto IA · BR-01 |
| task | texto | No | Tarea elegida por el miembro | Por definir | Propuesto IA · BR-03 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Frontend | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Dejar escrito qué promete Inicio y qué todavía no calcula. |

