# REQ-011 · Instalación PWA e intro

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Franja, guía /instalar, manifiesto e /intro implementados |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 4 | 0 de 5 | 9 |

**Qué se va a construir**

La app se puede instalar: manifiesto, iconos, franja en portada, acceso e Inicio, y guía en /instalar. Un cierre oculta la franja; una instalación detectada también oculta la tarjeta de Perfil. Safari no tiene detección universal. /intro compara escenas y no es la bienvenida de cada visita. El service worker no intercepta /api ni guarda páginas privadas (PWA.md, manifest.ts, public/sw.js).

**Historia:** Como miembro quiero instalar AgenticOS en mi dispositivo para abrirla como app, sin quedar una copia privada sin conexión.

**Épicas**

- EP-01 Instalación
- EP-02 Arranque de marca

**Fuera de alcance**

- Modo offline de pantallas privadas
- Caché de /api
- Detección universal en Safari

**Qué falta para arrancar desarrollo**

- **Offline:** mantener páginas privadas fuera del worker.
- **Intro:** no convertir el laboratorio en un paso obligatorio.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| Manifiesto | PWA | standalone y iconos de marca | FE |
| Service worker | Red | Sin Cache Storage de páginas privadas | SE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/PWA.md | completa |
| App/web/src/app/manifest.ts | completa |
| App/web/src/app/instalar/page.tsx | completa |
| App/web/src/app/intro/page.tsx | completa |
| App/web/public/sw.js | completa |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | UX · UX/UI | ¿El laboratorio /intro sigue público como comparación de marca o se retira del piloto? | Dejarlo público y fuera del arranque obligatorio. No es el flujo de instalación. | Hacerlo obligatorio alarga la entrada sin guardar contexto. | PO | — | No | Abierta |
| Q-02 | SE · Seguridad | ¿Se mantiene la prohibición de copiar páginas privadas en el dispositivo? | Sí, como está escrito en PWA.md. | Cachear contexto guardaría datos del miembro fuera de la cuenta. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Leer instalación e intro | FE | F0 | — |  |
| 1.1 | Citar manifiesto, franja y límite de Safari | FE | F0 | — | 2 |
| 1.2 | Separar /intro del flujo de instalar | UX | F0 | 1.1 | 1 |
| 2 | Reafirmar el worker de solo red | SE | F1 | — |  |
| 2.1 | Dejar Q-02 como prohibición propuesta | SE | F1 | — | 1 |
| 3 | Sostener tests/pwa.test.mts | QA | F2 | — |  |
| 3.1 | Correr la suite de PWA | QA | F2 | — | 2 |
| 4 | Revisar franja y guía | QA | F3 | — |  |
| 4.1 | Comprobar cierre, Perfil y ausencia de caché de API | QA | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 1 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 2 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 3 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado el manifiesto, cuando se lee manifest.ts, entonces display es standalone, lang es es-MX y start_url es /inicio. | Funcional | Propuesto IA |
| AC-02 | Dado un cierre de la franja, cuando la persona vuelve, entonces la franja no reaparece y la tarjeta de Perfil sí puede verse (PWA.md). | Funcional | Propuesto IA |
| AC-03 | Dado el service worker descrito en PWA.md, cuando se revisa su alcance, entonces no cachea /api ni páginas privadas. | Negativo | Propuesto IA |
| AC-04 | Dado Safari, cuando no hay señal universal de instalación, entonces la guía no promete esa detección (PWA.md). | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Manifiesto | Campos de instalación esperados. | DS-01 | Unitaria | Propuesto IA |
| ESC-02 | AC-02 | Cierre | Franja oculta y Perfil todavía puede ofrecer instalar. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | Worker | Sin caché de API ni de páginas privadas. | DS-02 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Safari | La guía explica el límite. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Navegador simulado con beforeinstallprompt y otro que solo cierra la franja. | 2 | Propuesto IA |
| DS-02 | Request simulado a /api/health que el worker no debe guardar. | 1 | Propuesto IA |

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
| T01-test | AC-01 | Conservar el caso de manifiesto en tests/pwa.test.mts. |
| T01-impl | AC-01 | No cambiar start_url sin decisión. |
| T02-test | AC-03 | Assert de que el worker no cachea /api. |
| T02-impl | AC-03 | Mantener el alcance descrito en PWA.md. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Comportamiento vigente. | REQ-011 | Hallazgos citados. |
| F1 Contrato | Límite offline. | REQ-011 | Preguntas listas para el PO. |
| F2 Construcción | Regresión de la suite. | REQ-011 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido de franja y guía. | REQ-011 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | La franja sigue en portada, acceso e Inicio hasta la X o una instalación detectada. | App/web/PWA.md | Un cierre no equivale a una instalación. |
| BR-02 | Perfil muestra su tarjeta solo si no se detecta instalación o modo app. | App/web/PWA.md | Es independiente del cierre de la bienvenida. |
| BR-03 | El manifiesto pide standalone, español de México y abre /inicio. | App/web/src/app/manifest.ts:9-13 | El nombre visible es AgenticOS by Softvibes. |
| BR-04 | El worker no debe interceptar /api ni conservar páginas privadas. | App/web/PWA.md | La app requiere internet. |
| BR-05 | Las preferencias de instalación viven en el navegador y no se envían al servidor. | App/web/PWA.md | Borrar datos del sitio las elimina. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Visitante o miembro | Ver la franja, cerrarla y abrir /instalar. | Consultar su contexto sin red ni sin sesión. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Privacidad | Sin Cache Storage de páginas privadas, según PWA.md. |
| NFR-02 | Marca | Lema Personas + IA, creando juntas en portada, login y metadatos (PWA.md). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Safari no permite comprobar desde una pestaña si la app ya está instalada. | No prometer detección absoluta. | FE |
| Dependencia | Un dominio nuevo es otra instalación. | Decirlo en la guía antes de cambiar el host. | IN |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-011 | Miembro | EP-01 Instalación; EP-02 Arranque de marca | Instalación PWA e intro |

**Historia:** Como miembro quiero instalar AgenticOS en mi dispositivo para abrirla como app, sin quedar una copia privada sin conexión.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. La persona ve la franja.
2. Abre /instalar o acepta el aviso nativo.
3. El sistema instala la app.
4. La franja y la tarjeta se ocultan al detectar instalación.

Flujos alternos y de error:

- Cerrar solo oculta la franja.
- Safari sigue la guía manual.
- Sin red no hay contexto.
- /intro no sustituye ese flujo.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | Un dominio nuevo es otra instalación. | Decirlo en la guía antes de cambiar el host. | IN |
| Bloqueante Q-02 | ¿Se mantiene la prohibición de copiar páginas privadas en el dispositivo? | Sí, como está escrito en PWA.md. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

El worker es solo de red. No hay copia offline de páginas privadas.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| Franja de instalación | Sí, en código | Portada, login e Inicio. |
| /instalar | Sí, en código | Guía pública. |
| /intro | Sí, en código | Laboratorio de escenas. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- Preferencias locales, no de cuenta.
- Manifiesto estático.
- Worker de red, no de contenido privado.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| display | texto | Sí | standalone en el manifiesto | Por definir | Propuesto IA · BR-03 |
| preferencia local | navegador | No | Cierre o instalación recordados en el dispositivo | Por definir | Propuesto IA · BR-05 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Frontend | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Describir la instalación que ya existe y el límite de no guardar páginas privadas. |

