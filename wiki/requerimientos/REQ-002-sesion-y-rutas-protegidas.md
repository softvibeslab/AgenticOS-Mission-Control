# REQ-002 · Sesión de servidor y rutas protegidas

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Shell (app) y proxy implementados |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 5 | 0 de 6 | 13 |

**Qué se va a construir**

Las rutas del shell, onboarding, playground y conecta-muse exigen sesión. proxy.ts solo redirige si falta la cookie y no autoriza. requireSession() en el servidor manda a /login si Better Auth no devuelve sesión. Las APIs privadas responden 401 en JSON. Quedan públicas la portada, legales, instalar, intro y probar-muse (App/web/src/proxy.ts, App/web/src/lib/session.ts).

**Historia:** Como miembro quiero que mis pantallas privadas solo abran con mi sesión para que otra persona no vea mi contexto.

**Épicas**

- EP-01 Autorización del shell
- EP-02 APIs con sesión

**Fuera de alcance**

- Autorización por el código de taller
- Organizaciones compartidas
- Row Level Security de PostgreSQL

**Qué falta para arrancar desarrollo**

- **Guía pública:** responder si /probar-muse sigue fuera del matcher.
- **Regresión:** agregar la prueba de cookie inválida que hoy no está en tests/.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| Better Auth getSession | Sesión | Identidad del miembro en el servidor | BE |
| Cookie de sesión | Navegador | Redirección optimista del proxy | SE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/proxy.ts | completa |
| App/web/src/lib/session.ts | completa |
| App/web/src/app/(app)/layout.tsx | completa |
| App/web/src/app/api/context/route.ts | completa |
| App/web/src/app/probar-muse/page.tsx | completa |
| App/web/README.md | completa |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | SE · Seguridad | ¿/probar-muse debe seguir pública o pasar detrás de sesión? | Dejarla pública: el archivo no llama requireSession y se presenta como guía. | Ponerla privada esconde la guía; dejar datos de cuenta ahí filtraría contexto. Hoy no lee la bóveda. | PO | — | Sí | Abierta |
| Q-02 | SE · Seguridad | ¿Se agrega una prueba automática que una cookie inválida no baste para pintar /inicio? | Sí, como regresión de session.ts y del layout. | Sin esa prueba, un cambio futuro puede volver a confiar en la cookie. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Inventariar la frontera de sesión | SE | F0 | — |  |
| 1.1 | Cruzar el matcher de proxy.ts con las páginas públicas | SE | F0 | — | 2 |
| 1.2 | Anotar qué APIs responden 401 en vez de redirigir | BE | F0 | 1.1 | 2 |
| 2 | Cerrar la duda de la guía pública | SE | F1 | — |  |
| 2.1 | Registrar la decisión de Q-01 sobre /probar-muse | PM | F1 | — | 1 |
| 3 | Agregar la regresión de cookie inválida | QA | F2 | — |  |
| 3.1 | Escribir tests/session-proxy.test.mts para matcher y safe redirect | QA | F2 | — | 4 |
| 4 | Repetir el rechazo anónimo ya cubierto en contexto | QA | F3 | — |  |
| 4.1 | Ejecutar tests/context-http.test.mts en base temporal | QA | F3 | — | 2 |
| 4.2 | Comprobar 401 de /api/workflows y /api/muse/link sin sesión | BE | F3 | 4.1 | 2 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 4 | Pendiente | Pendiente | Lista citada de matcher y excepciones. | Pendiente |
| F1 Contrato | 1 | Pendiente | Pendiente | Q-01 respondida en una versión nueva. | Pendiente |
| F2 Construcción | 4 | Pendiente | Pendiente | Prueba prevista en verde sin tocar producción a ciegas. | Pendiente |
| F3 Verificación | 4 | Pendiente | Pendiente | Evidencia de aislamiento anónimo. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un request sin cookie a /inicio, cuando corre proxy.ts:8-13, entonces redirige a /login con next=/inicio. | Negativo | Propuesto IA |
| AC-02 | Dado un layout de app sin sesión de Better Auth, cuando requireSession corre (session.ts:11-14), entonces redirige a /login. | Negativo | Propuesto IA |
| AC-03 | Dado un GET /api/context sin sesión, cuando corre route.ts:11-12, entonces la respuesta es 401 JSON y no un redirect. | Negativo | Propuesto IA |
| AC-04 | Dado un visitante, cuando abre /privacidad, /instalar, /intro o /probar-muse, entonces el matcher de proxy.ts:18 no las intercepta. | Funcional | Propuesto IA |
| AC-05 | Dado un PUT /api/context con X-Context-Account distinto al user id de la sesión, cuando corre route.ts:22, entonces responde 409 y no guarda. | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Sin cookie | Redirect a /login con next interno. | DS-01 | API | Propuesto IA |
| ESC-02 | AC-02 | Cookie inválida | requireSession redirige aunque el proxy haya dejado pasar. | DS-01 | Unitaria | Propuesto IA |
| ESC-03 | AC-03 | API anónima | 401 y Cache-Control private, no-store. | DS-02 | API | Propuesto IA |
| ESC-04 | AC-04 | Rutas públicas | Esas rutas no están en el matcher. | DS-02 | Unitaria | Propuesto IA |
| ESC-05 | AC-05 | Pestaña vieja | 409 sin escritura. | DS-03 | API | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Request simulado sin cookie y request con cookie de sesión inválida hacia /inicio. | 2 | Propuesto IA |
| DS-02 | GET simulado a /api/context y a /intro sin sesión. | 2 | Propuesto IA |
| DS-03 | Dos cuentas simuladas cuenta.a@example.test y cuenta.b@example.test con header de cuenta cruzado. | 2 | Propuesto IA |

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
| T01-test | AC-01 | Redactar el caso sin cookie en tests/session-proxy.test.mts. |
| T01-impl | AC-01 | Conservar el redirect de proxy.ts. |
| T02-test | AC-04 | Assert de que /intro y /probar-muse no entran al matcher. |
| T02-impl | AC-04 | Cambiar el matcher solo si el PO responde Q-01. |
| T03-test | AC-05 | Reusar el caso de cuenta cruzada de tests/context-http.test.mts. |
| T03-impl | AC-05 | Mantener el 409 de route.ts:22. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Mapa de rutas con y sin sesión. | REQ-002 | Lista citada de matcher y excepciones. |
| F1 Contrato | Decisión sobre la guía pública. | REQ-002 | Q-01 respondida en una versión nueva. |
| F2 Construcción | Prueba de proxy y cookie inválida. | REQ-002 | Prueba prevista en verde sin tocar producción a ciegas. |
| F3 Verificación | Suites HTTP ya existentes más un smoke de 401. | REQ-002 | Evidencia de aislamiento anónimo. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | El proxy redirige a /login?next= si no hay cookie y no es la autorización real. | App/web/src/proxy.ts:5-14 | Una cookie inválida todavía debe caer en requireSession. |
| BR-02 | requireSession redirige a /login cuando getSession no devuelve sesión. | App/web/src/lib/session.ts:11-14 | El layout del shell llama requireSession antes de pintar. |
| BR-03 | El matcher cubre inicio, ruta, boveda, marketplace, perfil, conecta-muse, onboarding y playground. | App/web/src/proxy.ts:17-18 | /intro no está en el matcher. |
| BR-04 | GET /api/context sin sesión responde 401 y no redirige. | App/web/src/app/api/context/route.ts:11-12 | El cuerpo avisa que hay que iniciar sesión. |
| BR-05 | La identidad de escritura del contexto sale de la sesión, no del cuerpo. | App/web/src/app/api/context/route.ts:21-22 | X-Context-Account distinto de la sesión responde 409. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro con sesión | Abrir /inicio, /ruta, /boveda, /playground, /marketplace, /perfil, /onboarding y /conecta-muse. | Autorizar una API solo con la cookie vista por el proxy. |
| Visitante | Abrir portada, legales, /instalar, /intro y /probar-muse. | Leer /api/context, /api/workflows o /api/muse/link. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Autorización | Cada página protegida del layout llama requireSession (layout.tsx:9). |
| NFR-02 | Caché | Las respuestas de /api/context llevan Cache-Control private, no-store (context/route.ts:7). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Confiar solo en proxy.ts dejaría pasar una cookie presente pero inválida. | Mantener requireSession y el 401 de cada API. | SE |
| Dependencia | Marketplace y Mi ruta no llaman requireSession en su página; dependen del layout. | No mover esas páginas fuera de (app) sin repetir la verificación. | FE |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-002 | Miembro | EP-01 Autorización del shell; EP-02 APIs con sesión | Sesión de servidor y rutas protegidas |

**Historia:** Como miembro quiero que mis pantallas privadas solo abran con mi sesión para que otra persona no vea mi contexto.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. La persona pide una ruta del shell.
2. El proxy mira la cookie.
3. La página llama requireSession.
4. Better Auth confirma la sesión.
5. La pantalla pinta solo datos de ese user id.

Flujos alternos y de error:

- Sin cookie, redirect a /login.
- Sin sesión real, redirect aunque haya cookie.
- API sin sesión responde 401.
- Header de otra cuenta responde 409.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | Marketplace y Mi ruta no llaman requireSession en su página; dependen del layout. | No mover esas páginas fuera de (app) sin repetir la verificación. | FE |
| Bloqueante Q-01 | ¿/probar-muse debe seguir pública o pasar detrás de sesión? | Dejarla pública: el archivo no llama requireSession y se presenta como guía. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

El layout App/web/src/app/(app)/layout.tsx exige sesión. El proxy solo mira la cookie.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| Shell (app) | Sí, en código | layout.tsx:9 llama requireSession. |
| /login | Sí, en código | Destino del proxy y de requireSession. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- La cookie es una pista; la sesión de servidor es la fuente (session.ts:6).
- Las APIs no usan el redirect del proxy: responden JSON con estado.
- El header de cuenta no sustituye al propietario (context/route.ts:21).

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| cookie de sesión | cookie | No | Presencia usada solo por el proxy | Por definir | Propuesto IA · BR-01 |
| session.user.id | texto | Sí en rutas privadas | Propietario derivado en servidor | Por definir | Propuesto IA · BR-05 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Seguridad | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Separar la redirección optimista de la autorización real. |

