# REQ-013 · Salud, SQLite y despliegue del piloto

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Docker, healthcheck y /api/health implementados |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 4 | 0 de 4 | 8 |

**Qué se va a construir**

GET /api/health responde ok si puede leer la tabla user y 503 si no. La base local es SQLite con WAL y llaves foráneas; la ruta sale de DATABASE_FILE. La imagen corre la migración y Next como usuario node, publica el puerto solo en loopback y limita memoria y CPU. El healthcheck de compose pega a /api/health. No hay monitoreo externo en el documento del piloto (health/route.ts, db.ts, Dockerfile, compose.yaml).

**Historia:** Como operador quiero saber si la app y su base responden para no enviar tráfico a un proceso caído.

**Épicas**

- EP-01 Salud del proceso
- EP-02 Piloto en contenedor

**Fuera de alcance**

- PostgreSQL
- Alertas externas
- Copia de respaldos fuera del servidor

**Qué falta para arrancar desarrollo**

- **Alertas:** decidir si el piloto espera aviso cuando health falle.
- **Motor:** no migrar a PostgreSQL dentro de este requerimiento.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| SQLite | Base del piloto | Tablas de sesión, contexto, flujos y vínculo | DA |
| Docker Compose | Proceso | Arranque con migración y healthcheck | IN |
| Caddy | Proxy TLS | HTTPS del dominio del piloto | IN |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/api/health/route.ts | completa |
| App/web/src/lib/db.ts | completa |
| App/web/Dockerfile | completa |
| App/web/compose.yaml | completa |
| App/web/DEPLOYMENT.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | IN · Infra / DevOps | ¿El piloto puede seguir sin copia externa ni alerta cuando /api/health falle? | No abrirlo a más personas hasta tener al menos alerta del healthcheck. | Una base dañada puede pasar horas sin que alguien lo note. | PO | — | Sí | Abierta |
| Q-02 | DA · Data | ¿El siguiente corte cambia de motor o consolida SQLite con el aislamiento por user id? | Consolidar el comportamiento actual y tratar el motor nuevo como REQ-018. | Migrar sin diseño de RLS puede dar una falsa sensación de aislamiento. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Leer salud y contenedor | IN | F0 | — |  |
| 1.1 | Citar health, Dockerfile y compose | IN | F0 | — | 2 |
| 2 | Decidir la brecha de alertas | IN | F1 | — |  |
| 2.1 | Registrar Q-01 sin tocar el servidor desde este repo | PM | F1 | — | 1 |
| 3 | Cubrir ok y 503 | QA | F2 | — |  |
| 3.1 | Escribir tests/health.test.mts con base temporal | QA | F2 | — | 3 |
| 4 | Revisar el contrato de arranque | IN | F3 | — |  |
| 4.1 | Confirmar usuario node, migración y loopback en los archivos | IN | F3 | — | 2 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 2 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 1 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 3 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 2 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un SQLite con la tabla user, cuando GET /api/health corre, entonces el cuerpo es status ok (health/route.ts:7-8). | Funcional | Propuesto IA |
| AC-02 | Dado un fallo al leer esa tabla, cuando el catch corre, entonces responde 503 unavailable (health/route.ts:10). | Negativo | Propuesto IA |
| AC-03 | Dado el Dockerfile, cuando el proceso arranca, entonces antes ejecuta scripts/migrate.mts y escucha en 0.0.0.0 como node (Dockerfile:15-17). | Funcional | Propuesto IA |
| AC-04 | Dado compose.yaml, cuando se publica el puerto, entonces el bind es 127.0.0.1 y no 0.0.0.0 (compose.yaml:9). | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Sana | 200 y status ok. | DS-01 | API | Propuesto IA |
| ESC-02 | AC-02 | Base rota | 503. | DS-02 | API | Propuesto IA |
| ESC-03 | AC-03 | Arranque | El CMD incluye la migración. | DS-01 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Puerto | Bind de loopback. | DS-02 | Unitaria | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Archivo SQLite temporal con la tabla user vacía de personas reales. | 1 | Propuesto IA |
| DS-02 | Ruta de base ilegible para forzar 503, sin tocar la base del piloto. | 1 | Propuesto IA |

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
| T01-test | AC-01 | Caso ok con base temporal. |
| T01-impl | AC-01 | Conservar el SELECT de health/route.ts. |
| T02-test | AC-02 | Caso 503 con base ilegible. |
| T02-impl | AC-02 | No responder ok si la lectura falla. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Piloto actual. | REQ-013 | Hallazgos citados. |
| F1 Contrato | Alertas y motor. | REQ-013 | Preguntas listas para el PO. |
| F2 Construcción | Prueba de health. | REQ-013 | Cambio propuesto sin aprobar. |
| F3 Verificación | Contrato de contenedor. | REQ-013 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Health hace SELECT 1 sobre user y responde ok o 503. | App/web/src/app/api/health/route.ts:6-10 | Base ilegible no dice ok. |
| BR-02 | La base no va a Git; la ruta por defecto es .data/agenticos.db. | App/web/src/lib/db.ts:8-10 | DATABASE_FILE la mueve en el contenedor a /data. |
| BR-03 | El contenedor ejecuta la migración y luego Next, como usuario node. | App/web/Dockerfile:15-17 | No arranca como root. |
| BR-04 | El puerto publicado del compose es 127.0.0.1:18896. | App/web/compose.yaml:9 | No queda abierto en todas las interfaces. |
| BR-05 | El documento del piloto dice que no hay monitoreo externo ni alertas. | App/web/DEPLOYMENT.md | El healthcheck local no avisa a una persona. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Operador | Consultar /api/health y los logs del contenedor. | Leer secretos desde el repositorio: viven fuera, en el env del servidor. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Recursos | mem_limit 1g y cpus 2 en compose.yaml:16-17. |
| NFR-02 | Arranque | Healthcheck cada 30 s con start_period de 30 s (compose.yaml:18-22). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | SQLite no aplica el RLS que el comentario de db.ts marca como destino. | El aislamiento actual es por consultas con user id. El cambio de motor es REQ-018. | DA |
| Dependencia | Respaldos externos y alertas siguen pendientes en DEPLOYMENT.md. | No dar por cerrado el piloto operativo. | IN |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-013 | Operador | EP-01 Salud del proceso; EP-02 Piloto en contenedor | Salud, SQLite y despliegue del piloto |

**Historia:** Como operador quiero saber si la app y su base responden para no enviar tráfico a un proceso caído.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El contenedor migra.
2. Next escucha.
3. El healthcheck pide /api/health.
4. SQLite responde.
5. El proceso queda healthy.

Flujos alternos y de error:

- La tabla no se lee y hay 503.
- El puerto no se publica fuera de loopback.
- No hay alerta externa.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | Respaldos externos y alertas siguen pendientes en DEPLOYMENT.md. | No dar por cerrado el piloto operativo. | IN |
| Bloqueante Q-01 | ¿El piloto puede seguir sin copia externa ni alerta cuando /api/health falle? | No abrirlo a más personas hasta tener al menos alerta del healthcheck. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

El piloto usa SQLite. PostgreSQL con RLS está descrito como destino y no está en este compose.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /api/health | Sí, en código | JSON ok o unavailable. |
| compose.yaml | Sí, en código | Límites y loopback. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- Secretos fuera del repositorio.
- SQLite en volumen /data.
- Caddy termina TLS según DEPLOYMENT.md; este reporte no lo reconfigura.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| status | texto | Sí | ok o unavailable | Por definir | Propuesto IA · BR-01 |
| DATABASE_FILE | ruta | No | Destino del archivo SQLite | Por definir | Propuesto IA · BR-02 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Infra | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Describir cómo el piloto declara que está vivo y dónde guarda los datos. |

