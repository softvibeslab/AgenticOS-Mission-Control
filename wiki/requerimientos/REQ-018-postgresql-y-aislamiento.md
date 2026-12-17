# REQ-018 · PostgreSQL y aislamiento por tenant

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | No implementado en el compose del piloto |
| Estado en código | Pendiente |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 4 | 8 |

**Qué se va a construir**

El comentario de db.ts fija PostgreSQL con RLS forzado y tenant_id como destino, pero el código abre SQLite, enciende llaves foráneas y no crea políticas. ONBOARDING.md dice que la unidad del piloto es la cuenta individual y que todavía no hay RLS. El aislamiento actual depende de que cada consulta use el user id de la sesión. Cambiar de motor no está hecho ni decidido en una migración del repo.

**Historia:** Como operador quiero un aislamiento que no dependa solo de acordarme el filtro, para que una consulta nueva no mezcle cuentas.

**Épicas**

- EP-01 Motor actual
- EP-02 RLS todavía no construido

**Fuera de alcance**

- Migrar la base del piloto en este corte
- Apagar SQLite sin plan de respaldo
- Inventar políticas RLS que no están en el repo

**Qué falta para arrancar desarrollo**

- **Motor:** decidir si el piloto se queda en SQLite.
- **Organizaciones:** no modelarlas mientras la unidad sea la cuenta.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| SQLite | Motor vigente | Sigue siendo el del piloto | IN |
| PostgreSQL RLS | Destino escrito, no construido | Ninguno hasta una decisión | DA |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/lib/db.ts | completa |
| App/web/compose.yaml | completa |
| App/web/ONBOARDING.md | parcial |
| App/web/DEPLOYMENT.md | parcial |
| App/web/src/app/api/context/route.ts | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | IN · Infra / DevOps | ¿El siguiente corte migra a PostgreSQL con RLS o formaliza SQLite como motor del piloto? | Formalizar SQLite para el piloto y abrir la migración solo con respaldo, ensayo y pruebas de dos cuentas. | Migrar sin ensayo corta el piloto; quedarse sin decirlo deja un comentario que parece ya hecho. | PO | — | Sí | Abierta |
| Q-02 | DA · Data | ¿La unidad sigue siendo la cuenta individual o habrá organizaciones? | Cuenta individual, como ONBOARDING.md, hasta una decisión distinta. | Modelar organizaciones ahora cambia todas las tablas. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Separar comentario y runtime | IN | F0 | — |  |
| 1.1 | Citar db.ts, compose y ONBOARDING.md | IN | F0 | — | 2 |
| 2 | Elegir unidad de aislamiento | DA | F1 | — |  |
| 2.1 | Esperar Q-01 y Q-02 antes de un esquema nuevo | PM | F1 | — | 2 |
| 3 | Reforzar el filtro actual | QA | F2 | — |  |
| 3.1 | Revisar que las pruebas de dos cuentas sigan en contexto y workflows | SE | F2 | — | 3 |
| 4 | No ejecutar una migración de motor | IN | F3 | — |  |
| 4.1 | Dejar el compose como está y registrar el no-go | IN | F3 | — | 1 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 2 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 2 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 3 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 1 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado el arranque, cuando db.ts abre la base, entonces usa better-sqlite3 y no un cliente Postgres (db.ts:15). | Funcional | Propuesto IA |
| AC-02 | Dado compose.yaml, cuando se buscan servicios, entonces no hay un servicio Postgres. | Negativo | Propuesto IA |
| AC-03 | Dado el comentario de RLS en db.ts:7, cuando se buscan políticas en el código de migración leído, entonces no hay CREATE POLICY. | Negativo | Propuesto IA |
| AC-04 | Dado un cuerpo que traiga otro user id, cuando context/route.ts guarda, entonces el propietario sigue siendo el de la sesión (línea 21). | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Motor | Archivo SQLite. | DS-01 | Unitaria | Propuesto IA |
| ESC-02 | AC-02 | Compose | Un solo servicio web. | DS-01 | Unitaria | Propuesto IA |
| ESC-03 | AC-03 | RLS | Sin políticas en las migraciones leídas. | DS-02 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Propietario | El cuerpo no elige la cuenta. | DS-02 | API | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Base SQLite temporal vacía, sin cuentas reales. | 1 | Propuesto IA |
| DS-02 | Dos usuarios simulados y un cuerpo que intenta escribir con el id del otro. | 2 | Propuesto IA |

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
| T01-test | AC-02 | El compose no declara Postgres. |
| T01-impl | AC-02 | No agregar el servicio en este corte. |
| T02-test | AC-04 | El cuerpo no sustituye a la sesión. |
| T02-impl | AC-04 | Conservar el user id de requireSession. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Motor real contra motor anunciado. | REQ-018 | Hallazgos citados. |
| F1 Contrato | Decisión de piloto. | REQ-018 | Preguntas listas para el PO. |
| F2 Construcción | Pruebas del filtro actual. | REQ-018 | Cambio propuesto sin aprobar. |
| F3 Verificación | Sin cambio de motor. | REQ-018 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | La base que abre el código es SQLite. | App/web/src/lib/db.ts:15 | No hay cadena de conexión Postgres en compose.yaml. |
| BR-02 | El destino escrito es PostgreSQL con RLS y tenant_id, y no está implementado aquí. | App/web/src/lib/db.ts:6-8 | El comentario lo separa del archivo actual. |
| BR-03 | La unidad de aislamiento del piloto es la cuenta individual, sin RLS. | App/web/ONBOARDING.md | No hay organizaciones compartidas. |
| BR-04 | Las escrituras de contexto, flujos y token toman el user id de la sesión. | App/web/src/app/api/context/route.ts:21 | El mismo patrón está en workflows y muse link. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Operador | Respaldar el archivo SQLite como indica DEPLOYMENT.md. | Dar por existente una política RLS. |
| Desarrollo | Filtrar por el user id de la sesión. | Aceptar un user id del cuerpo como propietario. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Aislamiento | Hoy se demuestra con pruebas de dos usuarios en contexto, workflows y muse, no con una política RLS. |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Una consulta nueva que olvide el user id cruzaría cuentas, porque SQLite no lo impide. | Revisión y pruebas de dos cuentas en cada tabla nueva. | SE |
| Dependencia | Mover de motor exige respaldo y un plan que DEPLOYMENT.md no trae ejecutado. | No migrar dentro de este reporte. | IN |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-018 | Operador | EP-01 Motor actual; EP-02 RLS todavía no construido | PostgreSQL y aislamiento por tenant |

**Historia:** Como operador quiero un aislamiento que no dependa solo de acordarme el filtro, para que una consulta nueva no mezcle cuentas.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. La app abre SQLite.
2. Cada escritura usa la sesión.
3. Las pruebas de dos cuentas buscan cruces.
4. No hay política RLS.

Flujos alternos y de error:

- Una consulta nueva puede olvidar el filtro.
- Postgres no está en el compose.
- No se migra el archivo del piloto.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | Mover de motor exige respaldo y un plan que DEPLOYMENT.md no trae ejecutado. | No migrar dentro de este reporte. | IN |
| Bloqueante Q-01 | ¿El siguiente corte migra a PostgreSQL con RLS o formaliza SQLite como motor del piloto? | Formalizar SQLite para el piloto y abrir la migración solo con respaldo, ensayo y pruebas de dos cuentas. | PO |
| Bloqueante Q-02 | ¿La unidad sigue siendo la cuenta individual o habrá organizaciones? | Cuenta individual, como ONBOARDING.md, hasta una decisión distinta. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

db.ts lo nombra como destino. El piloto opera en SQLite sin RLS.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| db.ts | Comentario de destino | El runtime es SQLite. |
| compose.yaml | Sin Postgres | Un servicio web. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- Aislamiento por aplicación, no por política.
- FK a user con borrado en cascada en las tablas aditivas.
- El cambio de motor queda bloqueado por las preguntas.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| user_id | texto | Sí | Propietario actual de contexto, flujos y vínculo | Por definir | Propuesto IA · BR-04 |
| tenant_id | ausente | No | Nombrado en el comentario, no en las tablas leídas | Por definir | Propuesto IA · BR-02 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Infra | R | Pendiente |
| Data | C | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Separar el aislamiento que el piloto ya practica del RLS que solo está anunciado. |

