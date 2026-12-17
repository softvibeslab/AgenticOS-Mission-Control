# REQ-017 · Carga de fuentes en la bóveda

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | No hay carga de archivos |
| Estado en código | Pendiente |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 4 | 0 de 4 | 8 |

**Qué se va a construir**

La bóveda no acepta archivos. El pie de /boveda lo anuncia como próximamente y el vacío niega documentos de ejemplo. Aun así sample-data.ts conserva nombres de archivos ficticios y estados de procesamiento que ninguna pantalla de bóveda lee. No hay tabla de objetos ni endpoint de subida en las rutas API leídas.

**Historia:** Como miembro quiero subir una fuente propia a mi bóveda para que más adelante alimente mi contexto, sin ver archivos que no son míos.

**Épicas**

- EP-01 Subida ausente
- EP-02 Sin documentos ficticios

**Fuera de alcance**

- OCR
- Office y audio en el primer corte
- Procesar un archivo dentro de este reporte

**Qué falta para arrancar desarrollo**

- **Formato:** hace falta tipo y tope antes de construir la subida.
- **Fixture:** no pintar los archivos de ejemplo.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| /boveda | Pantalla | Sigue sin input de archivo | FE |
| sample-data.vault | Fixture sin uso en la bóveda | No reconectarlo | DA |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/boveda/page.tsx | completa |
| App/web/src/lib/sample-data.ts | completa |
| App/web/src/app/api | completa |
| App/spec.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | DA · Data | ¿La primera carga acepta solo texto pegado, o también PDF, y con qué tope? | No construir la subida hasta fijar tipo, tope y borrado. | Aceptar de más complica aislamiento y retención. | PO | — | Sí | Abierta |
| Q-02 | FE · Frontend | ¿Se elimina el fixture de archivos de sample-data.ts? | Sí, cuando se confirme que nadie lo importa. | Dejarlo invita a pintar documentos que nadie subió. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Demostrar la ausencia | DA | F0 | — |  |
| 1.1 | Citar el pie de bóveda y las rutas API | DA | F0 | — | 2 |
| 2 | Esperar tipo y tope | DA | F1 | — |  |
| 2.1 | No elegir un formato mientras Q-01 siga abierta | PM | F1 | — | 2 |
| 3 | Proteger el vacío | QA | F2 | — |  |
| 3.1 | Assert de que vault no se importa en boveda/page.tsx | QA | F2 | — | 2 |
| 4 | Revisar la pantalla | QA | F3 | — |  |
| 4.1 | Confirmar que no hay selector de archivo | FE | F3 | — | 2 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 2 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 2 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 2 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 2 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado /boveda, cuando se busca un input de archivo, entonces no está y el texto dice próximamente (boveda/page.tsx:38). | Negativo | Propuesto IA |
| AC-02 | Dado el vacío, cuando se pinta, entonces no aparecen los nombres de sample-data.vault (boveda/page.tsx:37). | Negativo | Propuesto IA |
| AC-03 | Dado App/web/src/app/api, cuando se buscan rutas de subida, entonces no hay un endpoint de archivos. | Negativo | Propuesto IA |
| AC-04 | Dado boveda/page.tsx, cuando alguien proponga un tamaño de archivo, entonces queda como pregunta y no como regla: la pantalla no declara un tope. | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Pantalla | Sin input file. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Fixture | Esos nombres no se renderizan. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | API | No hay ruta de subida. | DS-02 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Tamaño | Sin constante de tamaño de archivo en el código de bóveda. | DS-02 | Unitaria | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Cuenta simulada sin archivos y expectativa de no ver nombres del fixture. | 1 | Propuesto IA |
| DS-02 | Lista simulada de rutas API conocidas, sin una de subida. | 1 | Propuesto IA |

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
| T01-test | AC-02 | La página no importa vault. |
| T01-impl | AC-02 | No conectar sample-data a /boveda. |
| T02-test | AC-03 | No aparece una ruta api de archivos. |
| T02-impl | AC-03 | No crear el endpoint en este corte. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Ausencia de subida. | REQ-017 | Hallazgos citados. |
| F1 Contrato | Decisión de formato. | REQ-017 | Preguntas listas para el PO. |
| F2 Construcción | Prueba contra el fixture. | REQ-017 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido de la bóveda. | REQ-017 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | La carga de archivos se anuncia como próximamente. | App/web/src/app/(app)/boveda/page.tsx:38 | No hay control de archivo. |
| BR-02 | El vacío de la bóveda prohíbe documentos de ejemplo. | App/web/src/app/(app)/boveda/page.tsx:37 | No se listan los nombres del fixture. |
| BR-03 | El fixture vault sigue en el repositorio con archivos y estados. | App/web/src/lib/sample-data.ts:46-64 | La página de bóveda no lo importa. |
| BR-04 | Las rutas API leídas no incluyen una subida de archivos. | App/web/src/app/api | Existen auth, context, health, mcp, muse link y workflows. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Ver su contexto confirmado. | Subir, borrar o procesar un archivo desde la app actual. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Aislamiento | Una fuente futura debe colgar del user id de la sesión, no de un nombre enviado por el cliente. |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Reconectar vault mostraría archivos que el miembro no subió. | Prohibido en AC-02. | FE |
| Dependencia | App/spec.md propone formatos y tamaños que este código no confirma. | Dejar tamaño y formatos en Q-01. | DA |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-017 | Miembro | EP-01 Subida ausente; EP-02 Sin documentos ficticios | Carga de fuentes en la bóveda |

**Historia:** Como miembro quiero subir una fuente propia a mi bóveda para que más adelante alimente mi contexto, sin ver archivos que no son míos.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre Mi bóveda.
2. Ve su contexto o el vacío.
3. No puede elegir un archivo.

Flujos alternos y de error:

- El fixture existe pero no se pinta.
- No hay procesamiento.
- No hay borrado de archivo porque no hay archivo.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | App/spec.md propone formatos y tamaños que este código no confirma. | Dejar tamaño y formatos en Q-01. | DA |
| Bloqueante Q-01 | ¿La primera carga acepta solo texto pegado, o también PDF, y con qué tope? | No construir la subida hasta fijar tipo, tope y borrado. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

boveda/page.tsx dice próximamente. sample-data.vault lista archivos que la pantalla no usa.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /boveda | Sin carga | Texto próximamente. |
| vault de ejemplo | No usado por la bóveda | Sigue en sample-data.ts. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- No hay almacén de objetos en el código leído.
- El contexto de texto no es un archivo.
- El tamaño de archivo no está decidido.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| archivo | ausente | No | No hay columna de fuentes en member_context | Por definir | Propuesto IA · BR-01 |
| estado de proceso | ausente | No | Los estados del fixture no se persisten | Por definir | Propuesto IA · BR-03 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Data | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Registrar la carga de fuentes como anuncio, no como función. |

