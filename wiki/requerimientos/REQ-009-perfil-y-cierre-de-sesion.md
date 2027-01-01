# REQ-009 · Perfil, privacidad y cierre de sesión

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Pantalla /perfil implementada |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 4 | 10 |

**Qué se va a construir**

Perfil muestra nombre, correo, verificación, proyecto y objetivo confirmados, y el chip Nivel: sin diagnóstico. Enlaza a Conecta tu Muse con el texto fijo Desconectado, a legales y a eliminar datos. Preferencias de notificaciones e idioma no tienen destino. El cierre de sesión existe en SignOutButton. No hay botón que borre la cuenta (perfil/page.tsx, eliminar-datos/page.tsx).

**Historia:** Como miembro quiero ver mi cuenta y salir de ella para controlar el acceso a mi contexto.

**Épicas**

- EP-01 Cuenta visible
- EP-02 Salida y derechos

**Fuera de alcance**

- Preferencias de notificación operativas
- Cambio de idioma
- Borrado automático con un botón

**Qué falta para arrancar desarrollo**

- **Chip MCP:** alinearlo con el estado real del vínculo.
- **Borrado:** no prometer botón hasta definir el proceso.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| Better Auth | Sesión | Cierre de sesión | SE |
| Páginas legales | Enlace | ARCO y eliminación por correo | PM |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/perfil/page.tsx | completa |
| App/web/src/app/eliminar-datos/page.tsx | completa |
| App/web/src/app/(app)/perfil/SignOutButton.tsx | completa |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | FE · Frontend | ¿Perfil deja de decir Desconectado fijo y usa el mismo estado que /conecta-muse? | Sí, junto con la decisión de Inicio. | El texto fijo contradice un token vigente. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿El borrado del piloto sigue siendo solo por correo? | Sí, hasta definir plazos y qué copias alcanza. | Un botón sin proceso puede prometer un borrado que la base y los respaldos no cumplen. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Inventariar enlaces vivos y muertos | FE | F0 | — |  |
| 1.1 | Separar href reales de los href # | FE | F0 | — | 2 |
| 2 | Cerrar estado MCP y vía de borrado | PM | F1 | — |  |
| 2.1 | Alinear Q-01 con REQ-004 y Q-02 con legales | PM | F1 | — | 2 |
| 3 | Leer el estado del vínculo si se aprueba | FE | F2 | — |  |
| 3.1 | Sustituir el chip fijo | FE | F2 | — | 3 |
| 4 | Probar perfil y el texto de eliminación | QA | F3 | — |  |
| 4.1 | Recorrer con y sin contexto, y abrir /eliminar-datos | QA | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 2 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
| F1 Contrato | 2 | Pendiente | Pendiente | Preguntas listas para el PO. | Pendiente |
| F2 Construcción | 3 | Pendiente | Pendiente | Cambio propuesto sin aprobar. | Pendiente |
| F3 Verificación | 3 | Pendiente | Pendiente | Verificación con datos simulados. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un contexto confirmado, cuando se abre /perfil, entonces el proyecto es context.projectName (perfil/page.tsx:53). | Funcional | Propuesto IA |
| AC-02 | Dado cualquier cuenta, cuando se lee el chip de nivel, entonces dice sin diagnóstico (perfil/page.tsx:54). | Negativo | Propuesto IA |
| AC-03 | Dado el enlace Eliminar mi cuenta, cuando se sigue, entonces llega a /eliminar-datos y el texto dice que el botón aún se prepara (eliminar-datos/page.tsx:36). | Borde | Propuesto IA |
| AC-04 | Dado Preferencias de notificaciones, cuando se inspecciona el href, entonces es # (perfil/page.tsx:20). | Negativo | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Proyecto | Nombre confirmado o el vacío declarado. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Nivel | Chip sin diagnóstico. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | Borrado | La vía oficial descrita es el correo, no un botón de perfil. | DS-02 | UI | Propuesto IA |
| ESC-04 | AC-04 | Preferencias | href #. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Cuenta simulada con y sin proyecto confirmado. Correo persona.ensayo@example.test. | 2 | Propuesto IA |
| DS-02 | Recorrido simulado de enlaces de perfil hacia # y hacia /eliminar-datos. | 2 | Propuesto IA |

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
| T01-test | AC-02 | Assert del chip sin diagnóstico. |
| T01-impl | AC-02 | No leer el nivel de sample-data.ts. |
| T02-test | AC-04 | Assert de href # en notificaciones e idioma. |
| T02-impl | AC-04 | No inventar pantallas hasta que existan. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Mapa del perfil. | REQ-009 | Hallazgos citados. |
| F1 Contrato | Decisiones de estado y borrado. | REQ-009 | Preguntas listas para el PO. |
| F2 Construcción | Chip de conexión. | REQ-009 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido de cuenta. | REQ-009 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | El proyecto y el objetivo salen del contexto confirmado, o se dice que no hay. | App/web/src/app/(app)/perfil/page.tsx:53-62 | Sin contexto: Sin proyecto confirmado. |
| BR-02 | El nivel se muestra como sin diagnóstico. | App/web/src/app/(app)/perfil/page.tsx:54 | No lee sample-data.member.level. |
| BR-03 | Notificaciones e idioma apuntan a #. | App/web/src/app/(app)/perfil/page.tsx:20-21 | No hay pantalla detrás. |
| BR-04 | Eliminar mi cuenta enlaza a /eliminar-datos, que pide un correo y avisa que el botón está en preparación. | App/web/src/app/eliminar-datos/page.tsx:27-37 | No hay API de borrado inmediato en el perfil. |
| BR-05 | El renglón de MCP dice Desconectado de forma fija. | App/web/src/app/(app)/perfil/page.tsx:19 | No lee museLinks.status. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Ver su perfil, abrir legales y cerrar sesión. | Borrar la cuenta desde un botón que la página todavía no tiene. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Veracidad | No se muestra un nivel numérico (perfil/page.tsx:54). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | El chip Desconectado puede ser falso si ya hay token. | Misma decisión que Inicio: leer el estado real. | FE |
| Dependencia | El borrado depende del correo de privacidad definido en legal.ts y de un proceso humano. | No prometer borrado instantáneo. | PM |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-009 | Miembro | EP-01 Cuenta visible; EP-02 Salida y derechos | Perfil, privacidad y cierre de sesión |

**Historia:** Como miembro quiero ver mi cuenta y salir de ella para controlar el acceso a mi contexto.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /perfil.
2. Ve identidad y proyecto confirmado.
3. Puede ir a legales o a Muse.
4. Puede cerrar sesión.

Flujos alternos y de error:

- Sin proyecto, el vacío se declara.
- Notificaciones no llevan a una pantalla.
- Borrar cuenta pide correo, no un botón.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | El borrado depende del correo de privacidad definido en legal.ts y de un proceso humano. | No prometer borrado instantáneo. | PM |
| Bloqueante Q-01 | ¿Perfil deja de decir Desconectado fijo y usa el mismo estado que /conecta-muse? | Sí, junto con la decisión de Inicio. | PO |
| Bloqueante Q-02 | ¿El borrado del piloto sigue siendo solo por correo? | Sí, hasta definir plazos y qué copias alcanza. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Notificaciones e idioma apuntan a #. El borrado de cuenta es por correo, no por botón.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /perfil | Sí, en código | sample={false} en el encabezado. |
| /eliminar-datos | Sí, en código | Proceso por correo. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- La página es de servidor.
- No diagnostica.
- SignOutButton es el cierre; no se reimplementa aquí el detalle del cliente.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| user.email | texto | Sí | Correo de la sesión, no un dato tecleado en el perfil | Por definir | Propuesto IA · BR-01 |
| projectName | texto | No | Proyecto confirmado | Por definir | Propuesto IA · BR-01 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Frontend | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Describir la cuenta que el miembro ya puede ver y lo que el perfil solo anuncia. |

