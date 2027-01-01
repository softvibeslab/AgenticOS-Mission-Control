# REQ-012 · Portada, aviso y términos

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Portada y documentos legales publicados como borrador |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 4 | 8 |

**Qué se va a construir**

La portada pública explica bóveda, ruta y asistente, y lleva el lema de la marca. Privacidad, términos y eliminar datos se renderizan con los campos de legal.ts. Mientras legalReviewed sea false, las páginas muestran que el aviso es un borrador pendiente de revisión. No hay en el código un dictamen que cierre ese borrador (legal.ts, README.md, page.tsx).

**Historia:** Como visitante quiero leer quién opera AgenticOS y cómo pido mis datos para decidir si entro.

**Épicas**

- EP-01 Portada
- EP-02 Aviso en borrador

**Fuera de alcance**

- Dictamen legal
- Publicar la app de Google fuera de modo prueba
- Copiar datos personales del aviso a otros documentos

**Qué falta para arrancar desarrollo**

- **Portada:** decidir si se matizan ruta y asistente.
- **Aviso:** no marcar el borrador como revisado desde aquí.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| legal.ts | Fuente única | Textos de aviso y términos | PM |
| Google OAuth | Requisito de publicación | Páginas públicas que el consentimiento exige | SE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/lib/legal.ts | completa |
| App/web/src/app/page.tsx | completa |
| App/web/README.md | completa |
| App/web/src/app/eliminar-datos/page.tsx | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | PM · PM / Gobierno | ¿La portada debe decir que la ruta y la conexión del asistente están en avance, no listas por completo? | Sí, alinear el texto con Inicio, con la ruta de ejemplo y con el MCP de solo lectura. | Dejar la frase actual puede leerse como una promesa ya cumplida. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿Quién cierra el aviso y en qué fecha deja de mostrarse el banner de borrador? | No cambiar el flag en código hasta una revisión humana fuera de este reporte. | Marcarlo true sin revisión presenta un borrador como definitivo. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Leer portada y bandera legal | PM | F0 | — |  |
| 1.1 | Citar isDraft y el bloque de la portada | PM | F0 | — | 2 |
| 2 | Proponer el ajuste de promesa | PM | F1 | — |  |
| 2.1 | Redactar la alternativa de Q-01 sin publicar el aviso | PM | F1 | — | 2 |
| 3 | Aplicar el texto solo si se aprueba | FE | F2 | — |  |
| 3.1 | Actualizar los párrafos de page.tsx | FE | F2 | — | 2 |
| 4 | Comprobar el banner de borrador | QA | F3 | — |  |
| 4.1 | Abrir privacidad sin sesión y ver el aviso de borrador | QA | F3 | — | 2 |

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
| AC-01 | Dado legalReviewed false, cuando se llama isDraft (legal.ts:50), entonces el aviso se trata como borrador. | Funcional | Propuesto IA |
| AC-02 | Dado un campo legal en null, cuando pendingFields corre (legal.ts:46-47), entonces ese campo se lista como pendiente y no se inventa. | Negativo | Propuesto IA |
| AC-03 | Dado un visitante, cuando abre /privacidad, /terminos o /eliminar-datos, entonces no pasa por el matcher de proxy.ts. | Funcional | Propuesto IA |
| AC-04 | Dado el texto de la portada (page.tsx:23-29), cuando se compara con /ruta y con el MCP, entonces la promesa es más amplia que el comportamiento verificado y queda en Q-01. | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Borrador | isDraft true. | DS-01 | Unitaria | Propuesto IA |
| ESC-02 | AC-02 | Campo vacío | El campo entra a pendingFields. | DS-01 | Unitaria | Propuesto IA |
| ESC-03 | AC-03 | Público | 200 sin sesión en esas rutas. | DS-02 | UI | Propuesto IA |
| ESC-04 | AC-04 | Promesa | La diferencia con la ruta demo queda registrada, no corregida en silencio. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Copia simulada del flag de borrador, sin repetir domicilio ni correos del archivo legal. | 1 | Propuesto IA |
| DS-02 | Visita anónima simulada a portada y a las tres páginas legales. | 4 | Propuesto IA |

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
| T01-test | AC-01 | Assert de isDraft con legalReviewed false. |
| T01-impl | AC-01 | No poner el flag en true desde este trabajo. |
| T02-test | AC-03 | Smoke anónimo de las tres rutas legales. |
| T02-impl | AC-03 | No meterlas al matcher. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Estado legal y portada. | REQ-012 | Hallazgos citados. |
| F1 Contrato | Decisiones de copia y de revisión. | REQ-012 | Preguntas listas para el PO. |
| F2 Construcción | Texto de portada. | REQ-012 | Cambio propuesto sin aprobar. |
| F3 Verificación | Comprobación pública. | REQ-012 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | legalReviewed en false mantiene el aviso como borrador. | App/web/src/lib/legal.ts:31-32 | isDraft es true mientras ese flag no cambie. |
| BR-02 | No se inventan campos legales: null se muestra como pendiente. | App/web/src/lib/legal.ts:4-6 | El comentario prohíbe rellenar sin confirmación. |
| BR-03 | Portada, privacidad, términos, eliminar datos y login son públicas. | App/web/README.md | Google las exige para publicar el acceso. |
| BR-04 | La portada describe la ruta por niveles y la conexión con el asistente como parte del producto. | App/web/src/app/page.tsx:23-29 | Esas frases conviven con pantallas que aún son demo o parciales. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Visitante | Leer portada, aviso, términos y la vía para eliminar datos. | Tomar el borrador como aviso ya revisado. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Transparencia | El banner de borrador permanece mientras legalReviewed sea false (legal.ts:50-51). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | La portada promete una ruta y un asistente conectado que otras pantallas todavía no cumplen del todo. | Ajustar la portada solo cuando Q-01 se responda. | PM |
| Dependencia | La revisión legal no está hecha en el repositorio. | No poner legalReviewed en true desde este expediente. | PM |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-012 | Visitante | EP-01 Portada; EP-02 Aviso en borrador | Portada, aviso y términos |

**Historia:** Como visitante quiero leer quién opera AgenticOS y cómo pido mis datos para decidir si entro.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El visitante abre la portada.
2. Puede leer aviso y términos.
3. Ve el banner de borrador.
4. Puede pasar a entrar.

Flujos alternos y de error:

- Un campo vacío se marca pendiente.
- Eliminar datos explica el correo.
- La portada puede prometer de más hasta Q-01.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | La revisión legal no está hecha en el repositorio. | No poner legalReviewed en true desde este expediente. | PM |
| Bloqueante Q-01 | ¿La portada debe decir que la ruta y la conexión del asistente están en avance, no listas por completo? | Sí, alinear el texto con Inicio, con la ruta de ejemplo y con el MCP de solo lectura. | PO |
| Bloqueante Q-02 | ¿Quién cierra el aviso y en qué fecha deja de mostrarse el banner de borrador? | No cambiar el flag en código hasta una revisión humana fuera de este reporte. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

legalReviewed es false. Los valores concretos viven en legal.ts y no se copian en este reporte.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| / | Sí, en código | Tres pilares y cuatro pasos. |
| /privacidad | Sí, como borrador | Depende de legalReviewed. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- legal.ts es la única fuente de los datos del aviso.
- Este reporte no copia esos valores.
- Las páginas legales no exigen sesión.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| legalReviewed | booleano | Sí | false mantiene el borrador | Por definir | Propuesto IA · BR-01 |
| lastUpdated | fecha | Sí | Fecha visible declarada en legal.ts | Por definir | Propuesto IA · BR-02 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Revisión legal | C | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Registrar la portada pública y que el aviso sigue en borrador. |

