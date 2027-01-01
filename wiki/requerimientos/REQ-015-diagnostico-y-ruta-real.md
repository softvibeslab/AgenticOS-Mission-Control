# REQ-015 · Diagnóstico y ruta con evidencia

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | No hay motor de diagnóstico en el código |
| Estado en código | Pendiente |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 4 | 11 |

**Qué se va a construir**

No existe una función que calcule nivel, misiones ni siguiente paso desde el contexto confirmado. Inicio dice que el diagnóstico no está generado y que guardar contexto no verifica un nivel. Mi ruta muestra constantes. App/spec.md documenta un choque entre un puntaje de la web y la rúbrica del MVP, y nombres de niveles distintos. Este requerimiento no elige una rúbrica: la deja abierta.

**Historia:** Como miembro quiero un nivel explicado con mi propia evidencia para saber cuál es mi siguiente paso real.

**Épicas**

- EP-01 Rúbrica única
- EP-02 Ruta sin datos ficticios

**Fuera de alcance**

- Promover a un nivel alto solo por actividad en redes
- Barras de sample-data como avance real
- Ejecutar la misión desde el botón actual

**Qué falta para arrancar desarrollo**

- **Rúbrica:** hace falta una sola escala antes de escribir código.
- **Evidencia:** definir qué cuenta como nivel verificado.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| Contexto confirmado | Entrada posible | Todavía no alimenta un diagnóstico | DA |
| sample-data.levels | Fixture a retirar | Dejar de presentarlo como avance | FE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/inicio/page.tsx | completa |
| App/web/src/app/(app)/perfil/page.tsx | parcial |
| App/web/src/app/(app)/ruta/page.tsx | completa |
| App/web/src/lib/sample-data.ts | parcial |
| App/spec.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | PM · PM / Gobierno | ¿Qué nombres de nivel y qué puntaje máximo quedan vigentes? | No implementar hasta publicar una rúbrica versionada. Mientras, Perfil sigue en sin diagnóstico. | Elegir uno en el código contradice la otra fuente. | PO | — | Sí | Abierta |
| Q-02 | DA · Data | ¿Qué evidencia mínima sube un nivel y cuál solo lo deja provisional? | Sin flujos ejecutados, no hay nivel verificado. | Subir de nivel por la entrevista sola contradice inicio/page.tsx:50. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Juntar las fuentes en conflicto | DA | F0 | — |  |
| 1.1 | Citar Inicio, Perfil, sample-data y App/spec.md | PM | F0 | — | 3 |
| 2 | Esperar la rúbrica | PM | F1 | — |  |
| 2.1 | No escribir un calculador antes de Q-01 | PM | F1 | — | 2 |
| 3 | Dejar el hueco cubierto por pruebas de ausencia | DA | F2 | — |  |
| 3.1 | Agregar tests/diagnostico-ausente.test.mts | QA | F2 | — | 3 |
| 4 | Comprobar que confirmar contexto no cambia el chip | QA | F3 | — |  |
| 4.1 | Recorrer entrevista simulada y abrir Perfil | FE | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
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
| AC-01 | Dado el código actual de /ruta, cuando se busca un cálculo de nivel, entonces no existe: los números salen de sample-data.ts. | Negativo | Propuesto IA |
| AC-02 | Dado un contexto recién confirmado, cuando se abre Perfil, entonces el nivel sigue en sin diagnóstico (perfil/page.tsx:54). | Negativo | Propuesto IA |
| AC-03 | Dado que App/spec.md y sample-data.ts nominan niveles distintos, cuando se documenta el requerimiento, entonces no se elige uno. | Borde | Propuesto IA |
| AC-04 | Dado que perfil/page.tsx no calcula un nivel, cuando alguien pida un diagnóstico, entonces la respuesta prevista es no calcularlo. | Funcional | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Ausencia | No hay módulo de diagnóstico en src/lib. | DS-01 | Unitaria | Propuesto IA |
| ESC-02 | AC-02 | Perfil | Chip sin diagnóstico después de confirmar contexto. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | Catálogo | La prueba no afirma un nombre de nivel oficial. | DS-02 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Sin rúbrica | No se escribe un nivel. | DS-02 | Unitaria | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Contexto simulado completo que no debe producir un nivel. | 1 | Propuesto IA |
| DS-02 | Lista simulada de nombres en conflicto, sin marcar uno como ganador. | 2 | Propuesto IA |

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
| T01-test | AC-01 | Fallar si aparece un cálculo de nivel no citado. |
| T01-impl | AC-01 | No agregar el cálculo en este corte. |
| T02-test | AC-02 | El chip de perfil permanece sin diagnóstico. |
| T02-impl | AC-02 | No leer sample-data.member.level. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Conflicto documentado. | REQ-015 | Hallazgos citados. |
| F1 Contrato | Decisión de rúbrica. | REQ-015 | Preguntas listas para el PO. |
| F2 Construcción | Prueba de ausencia. | REQ-015 | Cambio propuesto sin aprobar. |
| F3 Verificación | Recorrido que no inventa nivel. | REQ-015 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Guardar contexto no completa una misión ni verifica un nivel. | App/web/src/app/(app)/inicio/page.tsx:50 | El texto de Inicio lo dice. |
| BR-02 | Perfil muestra Nivel: sin diagnóstico. | App/web/src/app/(app)/perfil/page.tsx:54 | No hay cifra. |
| BR-03 | La ruta visible no lee el contexto del miembro. | App/web/src/app/(app)/ruta/page.tsx:4 | Importa sample-data. |
| BR-04 | App/spec.md registra puntajes y catálogos de niveles que no coinciden. | App/spec.md | El informe pide una sola función y una rúbrica versionada. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Ver hoy la demostración marcada como tal cuando Q de REQ-005 se resuelva. | Recibir un nivel verificado que el código no calcula. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Explicabilidad | Sin rúbrica versionada no se publica un nivel numérico. |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | Elegir en silencio entre los dos catálogos de App/spec.md y de sample-data.ts. | Q-01 bloquea la implementación. | PM |
| Dependencia | No hay evidencia de flujos ejecutados que pueda subir de nivel. | Un nivel sin evidencia se etiqueta provisional o no se muestra. | DA |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-015 | Miembro | EP-01 Rúbrica única; EP-02 Ruta sin datos ficticios | Diagnóstico y ruta con evidencia |

**Historia:** Como miembro quiero un nivel explicado con mi propia evidencia para saber cuál es mi siguiente paso real.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro confirma su entrevista.
2. Ningún módulo calcula nivel.
3. Perfil dice sin diagnóstico.
4. Mi ruta, si sigue en demo, no es su evidencia.

Flujos alternos y de error:

- Sin rúbrica no hay número.
- Dos catálogos siguen abiertos.
- No se escribe XP.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | No hay evidencia de flujos ejecutados que pueda subir de nivel. | Un nivel sin evidencia se etiqueta provisional o no se muestra. | DA |
| Bloqueante Q-01 | ¿Qué nombres de nivel y qué puntaje máximo quedan vigentes? | No implementar hasta publicar una rúbrica versionada. Mientras, Perfil sigue en sin diagnóstico. | PO |
| Bloqueante Q-02 | ¿Qué evidencia mínima sube un nivel y cuál solo lo deja provisional? | Sin flujos ejecutados, no hay nivel verificado. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Inicio lo declara no generado. Mi ruta es fixture. App/spec.md trae otra rúbrica.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /ruta | Solo demostración | No es el diagnóstico. |
| Chip de nivel en Perfil | Sí, en código | Texto fijo sin diagnóstico. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- No hay tabla de misiones.
- No hay rúbrica en código.
- La ruta real no se construye hasta cerrar las preguntas.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| nivel | no existe | No | No hay columna de nivel en member_context | Por definir | Propuesto IA · BR-02 |
| rubrica | pendiente | Sí para construir | Versión que el PO todavía no fija | Por definir | Propuesto IA · BR-04 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Data | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Nombrar el diagnóstico como pendiente y no elegir una rúbrica que las fuentes contradicen. |

