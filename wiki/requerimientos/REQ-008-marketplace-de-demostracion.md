# REQ-008 · Marketplace de demostración

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Pantalla /marketplace con fixture |
| Estado en código | Demo o stub |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 4 | 9 |

**Qué se va a construir**

Marketplace filtra y busca cuatro fichas de sample-data.ts: dos templates de comunidad y dos integraciones Premium. Explorar Premium solo muestra que no hay cobro ni planes en el piloto. Usar template no crea un borrador. La página es cliente y no marca Datos de ejemplo, aunque el fixture lo pide (marketplace/page.tsx, sample-data.ts).

**Historia:** Como miembro quiero entender qué hay en el marketplace sin que una ficha de ejemplo cobre o instale una integración.

**Épicas**

- EP-01 Catálogo demostrado
- EP-02 Monetización futura

**Fuera de alcance**

- Cobro
- Instalación de integraciones
- Recomendación de cuatro casos según el contexto

**Qué falta para arrancar desarrollo**

- **Insignia:** marcar la pantalla como ejemplo.
- **Cobro:** no abrir pasarela sin una decisión de suscripción.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| sample-data.marketplace | Fixture | Ninguno en este corte | FE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/marketplace/page.tsx | completa |
| App/web/src/lib/sample-data.ts | completa |
| App/spec.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | UX · UX/UI | ¿Marketplace muestra Datos de ejemplo hasta que el catálogo deje de ser fijo? | Sí. | Sin insignia parece una tienda operable. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿Premium sigue sin cobro hasta una decisión de suscripción? | Sí. No agregar pasarela en este corte. | Cobrar ahora no tiene plan, precio ni proveedor en el código. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Describir el fixture | FE | F0 | — |  |
| 1.1 | Citar las cuatro fichas y los botones sin efecto | FE | F0 | — | 2 |
| 2 | Separar tienda de recomendación personal | PM | F1 | — |  |
| 2.1 | Registrar que no son los cuatro casos del grafo | PM | F1 | — | 2 |
| 3 | Marcar la demostración si se aprueba | FE | F2 | — |  |
| 3.1 | Agregar SampleBadge | UX | F2 | — | 2 |
| 4 | Probar filtros y ausencia de cobro | QA | F3 | — |  |
| 4.1 | Recorrer Premium, vacío y Usar template | QA | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 2 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 2 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 2 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 3 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado el filtro Premium, cuando se aplica en marketplace/page.tsx:20, entonces solo quedan fichas con plan Premium. | Funcional | Propuesto IA |
| AC-02 | Dado Explorar en una ficha Premium, cuando se abre el aviso, entonces dice que no hay cobro ni planes (marketplace/page.tsx:89). | Negativo | Propuesto IA |
| AC-03 | Dado Usar template, cuando se inspecciona el botón (marketplace/page.tsx:94), entonces no crea un borrador ni llama a /api/workflows. | Negativo | Propuesto IA |
| AC-04 | Dado un texto que no está en las cuatro fichas, cuando se busca, entonces aparece Sin resultados (marketplace/page.tsx:59-62). | Borde | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Filtro | Solo Premium. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Cobro | Aviso de piloto sin planes. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | Template | Sin POST. | DS-02 | UI | Propuesto IA |
| ESC-04 | AC-04 | Vacío | Estado sin resultados. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Las cuatro fichas fijas del fixture, tratadas como demostración. | 4 | Propuesto IA |
| DS-02 | Búsqueda simulada zzz-sin-ficha y clic en Usar template. | 2 | Propuesto IA |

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
| T01-test | AC-02 | Assert del texto sin cobro. |
| T01-impl | AC-02 | No agregar un checkout. |
| T02-test | AC-03 | Assert de que Usar template no llama a la API. |
| T02-impl | AC-03 | Dejar el botón sin alta hasta un diseño. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Catálogo fijo. | REQ-008 | Hallazgos citados. |
| F1 Contrato | Frontera con cobro y con la cereza. | REQ-008 | Preguntas listas para el PO. |
| F2 Construcción | Insignia propuesta. | REQ-008 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido de filtros. | REQ-008 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | El catálogo visible es el arreglo marketplace de cuatro elementos. | App/web/src/lib/sample-data.ts:67-72 | No hay alta ni baja desde la UI. |
| BR-02 | Premium no abre un plan: el texto dice que no hay cobro ni planes activos. | App/web/src/app/(app)/marketplace/page.tsx:89 | Explorar muestra ese aviso. |
| BR-03 | Usar template no tiene manejador de navegación ni de alta. | App/web/src/app/(app)/marketplace/page.tsx:94 | El botón no crea un workflow. |
| BR-04 | La búsqueda es local sobre título y descripción. | App/web/src/app/(app)/marketplace/page.tsx:15-23 | Sin coincidencias hay estado vacío. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Buscar y filtrar las fichas de ejemplo. | Comprar Premium ni instalar un conector. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Honestidad | El aviso de Premium niega cobro en el piloto (marketplace/page.tsx:89). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | La página no muestra SampleBadge aunque usa sample-data.ts. | Agregar la insignia si el PO confirma Q-01. | UX |
| Dependencia | App/spec.md habla de cuatro casos elegidos por el grafo; esta pantalla no los calcula. | No presentar estas fichas como la cereza personal. | PM |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-008 | Miembro | EP-01 Catálogo demostrado; EP-02 Monetización futura | Marketplace de demostración |

**Historia:** Como miembro quiero entender qué hay en el marketplace sin que una ficha de ejemplo cobre o instale una integración.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /marketplace.
2. Filtra o busca.
3. Ve las fichas del fixture.

Flujos alternos y de error:

- Premium explica que no hay cobro.
- Usar template no crea nada.
- Sin coincidencias hay vacío.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | App/spec.md habla de cuatro casos elegidos por el grafo; esta pantalla no los calcula. | No presentar estas fichas como la cereza personal. | PM |
| Bloqueante Q-01 | ¿Marketplace muestra Datos de ejemplo hasta que el catálogo deje de ser fijo? | Sí. | PO |
| Bloqueante Q-02 | ¿Premium sigue sin cobro hasta una decisión de suscripción? | Sí. No agregar pasarela en este corte. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Cuatro fichas fijas. Premium no cobra. Usar template no abre un flujo.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /marketplace | Sí, como demostración | Sin SampleBadge. |
| Aviso Premium | Sí, en código | Niega cobro y planes. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- No hay API de catálogo.
- No hay precio en el código de la página.
- No hay enlace con el playground.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| plan | texto | Sí en el fixture | Gratis · Comunidad o Premium | Por definir | Propuesto IA · BR-02 |
| kind | texto | Sí en el fixture | Template o Integración | Por definir | Propuesto IA · BR-01 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Frontend | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Dejar claro que el marketplace visible es una demostración. |

