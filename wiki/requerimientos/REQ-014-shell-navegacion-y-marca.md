# REQ-014 · Shell, navegación y marca

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Layout con barra y sidebar implementado |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 1 | 0 de 4 | 0 de 4 | 8 |

**Qué se va a construir**

El shell autentica, muestra sidebar en escritorio y barra inferior en móvil con Inicio, Mi ruta, Mi bóveda, Playground, Marketplace y Perfil. El encabezado saluda con el primer nombre de la cuenta y un chip fijo de sincronización pendiente. La marca usa los tokens del Brand Book y prohíbe los colores alternos del export de Stitch (layout.tsx, nav-items.ts, README.md).

**Historia:** Como miembro quiero moverme entre las secciones con la marca de AgenticOS para reconocer en qué parte de mi cuenta estoy.

**Épicas**

- EP-01 Navegación
- EP-02 Identidad visual

**Fuera de alcance**

- Redibujar el isotipo
- Sincronización real en el chip
- Tema claro de producto

**Qué falta para arrancar desarrollo**

- **Chip:** no presentarlo como sincronización hecha.
- **Saludo:** decidir si usa el nombre confirmado.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| nav-items.ts | Lista | Seis destinos del shell | UX |
| globals.css | Tokens | Colores del Brand Book | UX |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/layout.tsx | completa |
| App/web/src/components/shell/nav-items.ts | completa |
| App/web/README.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | UX · UX/UI | ¿El chip de sincronización sigue fijo o pasa a leer el estado del vínculo y de Hermes? | Dejarlo en pendiente de Hermes y no usarlo como estado del token MCP. | Un chip verde prematuro diría que la bóveda ya vive en Hermes. | PO | — | Sí | Abierta |
| Q-02 | UX · UX/UI | ¿El saludo del shell debe usar preferredName cuando exista? | Sí, para no presentar dos nombres. | Dejarlo así confunde a quien confirmó otro nombre. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Leer navegación y chip | UX | F0 | — |  |
| 1.1 | Citar los seis enlaces y el texto fijo | UX | F0 | — | 2 |
| 2 | Proponer un solo criterio de saludo y de chip | UX | F1 | — |  |
| 2.1 | Alinear Q-01 y Q-02 con Inicio | UX | F1 | — | 2 |
| 3 | Unificar el saludo si se aprueba | FE | F2 | — |  |
| 3.1 | Usar preferredName en el shell cuando exista | FE | F2 | — | 2 |
| 4 | Recorrer la barra en ancho móvil y de escritorio | QA | F3 | — |  |
| 4.1 | Comprobar los seis destinos y el chip | QA | F3 | — | 2 |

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
| AC-01 | Dado el shell, cuando se lee nav-items.ts, entonces hay enlaces a inicio, ruta, boveda, playground, marketplace y perfil. | Funcional | Propuesto IA |
| AC-02 | Dado cualquier sesión, cuando se pinta el encabezado, entonces el chip dice sincronización pendiente sin leer muse_link (layout.tsx:24). | Borde | Propuesto IA |
| AC-03 | Dado un nombre de cuenta, cuando el sidebar saluda, entonces usa firstName de la sesión (layout.tsx:10 y 21). | Funcional | Propuesto IA |
| AC-04 | Dado App/web/README.md, cuando se revisan los tokens de marca, entonces los colores ajenos al Brand Book no se adoptan. | Negativo | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Menú | Seis destinos. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Chip | Texto fijo. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | Saludo | Primer nombre de la sesión. | DS-02 | UI | Propuesto IA |
| ESC-04 | AC-04 | Marca | Sin los hex citados como ajenos en README.md. | DS-02 | Unitaria | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Sesión simulada con nombre Nube Ensayo. | 1 | Propuesto IA |
| DS-02 | La misma sesión con preferredName distinto, para ver qué saludo usa cada pantalla. | 1 | Propuesto IA |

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
| T01-test | AC-01 | Assert de los seis href. |
| T01-impl | AC-01 | No quitar Playground de la barra. |
| T02-test | AC-02 | Caracterizar el chip fijo. |
| T02-impl | AC-02 | No ponerlo en verde sin una fuente real. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Shell actual. | REQ-014 | Hallazgos citados. |
| F1 Contrato | Chip y nombre. | REQ-014 | Preguntas listas para el PO. |
| F2 Construcción | Ajuste de saludo. | REQ-014 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido responsive. | REQ-014 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Los seis destinos están fijos en nav-items.ts. | App/web/src/components/shell/nav-items.ts:4-10 | Playground está en la barra. |
| BR-02 | El chip del encabezado dice sincronización pendiente aunque no consulta un conector. | App/web/src/app/(app)/layout.tsx:23-24 | El comentario admite que no hay bóveda de servidor sincronizada. |
| BR-03 | El saludo del escritorio usa el primer nombre de la sesión, no el preferredName. | App/web/src/app/(app)/layout.tsx:21 | Inicio sí puede usar el nombre confirmado. |
| BR-04 | No se usan los colores del export de Stitch que no están en el Brand Book. | App/web/README.md | Verdes y negros de ese export quedan fuera. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Ir a las seis secciones y a su perfil desde el encabezado. | Tomar el chip como una sincronización comprobada. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Navegación | Seis enlaces con destino real, no href # (nav-items.ts). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | El chip fijo contradice un vínculo Muse que sí puede existir. | Alinearlo con la decisión de Inicio y Perfil. | UX |
| Dependencia | La marca depende del Brand Book citado por README, no reimpreso en este reporte. | No introducir colores nuevos en las pantallas de este trabajo. | UX |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-014 | Miembro | EP-01 Navegación; EP-02 Identidad visual | Shell, navegación y marca |

**Historia:** Como miembro quiero moverme entre las secciones con la marca de AgenticOS para reconocer en qué parte de mi cuenta estoy.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. La sesión entra al layout.
2. Se pintan sidebar o barra.
3. El miembro cambia de sección.
4. El perfil sigue a un toque.

Flujos alternos y de error:

- Sin sesión no hay shell.
- El chip no consulta Hermes.
- El saludo puede diferir del de Inicio.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | La marca depende del Brand Book citado por README, no reimpreso en este reporte. | No introducir colores nuevos en las pantallas de este trabajo. | UX |
| Bloqueante Q-01 | ¿El chip de sincronización sigue fijo o pasa a leer el estado del vínculo y de Hermes? | Dejarlo en pendiente de Hermes y no usarlo como estado del token MCP. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

El chip del encabezado dice sincronización pendiente de forma fija.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| Sidebar | Sí, en código | Escritorio. |
| Barra inferior | Sí, en código | Móvil. |
| Chip de sincronización | Sí, texto fijo | layout.tsx:24. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- La navegación no decide autorización.
- Los tokens de color viven en globals.css.
- El isotipo no se redibuja.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| href | ruta | Sí | Destino de cada ítem | Por definir | Propuesto IA · BR-01 |
| firstName | texto | Sí | Saludo del shell | Por definir | Propuesto IA · BR-03 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| UX | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Describir la cáscara de la app y el chip que todavía no mide una sincronización. |

