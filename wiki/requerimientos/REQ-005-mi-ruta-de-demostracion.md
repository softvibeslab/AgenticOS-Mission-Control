# REQ-005 · Mi ruta con datos de ejemplo

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Pantalla /ruta implementada como demostración |
| Estado en código | Demo o stub |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 2 | 0 de 4 | 0 de 5 | 11 |

**Qué se va a construir**

Mi ruta pinta cuatro niveles (Curioso, Con contexto, Autónomo, Ecosistema), barras y una misión activa tomados de sample-data.ts, incluido un miembro de ejemplo. No lee member_context ni un diagnóstico. El botón Continuar mi misión no navega. Inicio dice que la ruta personalizada no está disponible. App/spec.md además propone otros nombres de nivel y un puntaje distinto.

**Historia:** Como miembro quiero que Mi ruta refleje mi avance real para no seguir una misión de ejemplo.

**Épicas**

- EP-01 Ruta demostrada
- EP-02 Ruta futura por evidencia

**Fuera de alcance**

- XP persistente
- Verificación de misiones
- Reemplazo silencioso del catálogo de niveles

**Qué falta para arrancar desarrollo**

- **Insignia:** decidir el texto que evita leer la demo como avance propio.
- **Catálogo:** no unificar niveles hasta Q-02.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| sample-data.ts | Fixture de UI | Ninguno hasta sustituir la fuente | FE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/app/(app)/ruta/page.tsx | completa |
| App/web/src/lib/sample-data.ts | completa |
| App/web/src/app/(app)/inicio/page.tsx | parcial |
| App/spec.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | UX · UX/UI | ¿Mi ruta lleva ya la insignia Datos de ejemplo y un texto de que no es tu avance? | Sí, antes de seguir el piloto. No cambiar todavía los números. | Sin insignia, el miembro puede creer que ya completó misiones. | PO | — | Sí | Abierta |
| Q-02 | PM · PM / Gobierno | ¿Los niveles oficiales son Curioso/Con contexto/Autónomo/Ecosistema o Explorador/Operador/Delegador/Orquestador? | No implementar la ruta real hasta elegir un catálogo. La demo conserva las etiquetas de sample-data.ts. | Elegir en silencio deja dos productos distintos. | PO | — | Sí | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Marcar la demostración | FE | F0 | — |  |
| 1.1 | Inventariar campos de sample-data usados por ruta/page.tsx | FE | F0 | — | 2 |
| 1.2 | Comparar nombres con App/spec.md sección de niveles | PM | F0 | 1.1 | 2 |
| 2 | Proponer la insignia y el texto | UX | F1 | — |  |
| 2.1 | Redactar la aclaración sin presentar la misión como propia | UX | F1 | — | 2 |
| 3 | Aplicar la insignia si el PO la aprueba | FE | F2 | — |  |
| 3.1 | Montar SampleBadge en /ruta | FE | F2 | — | 2 |
| 4 | Probar que no hay avance personal | QA | F3 | — |  |
| 4.1 | Recorrer dos cuentas simuladas y el botón sin destino | QA | F3 | — | 3 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 4 | Pendiente | Pendiente | Hallazgos citados. | Pendiente |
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
| AC-01 | Dado cualquier miembro, cuando abre /ruta, entonces los niveles salen de sample-data.ts:10 y no de su member_context. | Funcional | Propuesto IA |
| AC-02 | Dado el botón Continuar mi misión (ruta/page.tsx:64), cuando se inspecciona, entonces no cambia de ruta ni escribe avance. | Negativo | Propuesto IA |
| AC-03 | Dado el comentario de sample-data.ts:3, cuando se compara con ruta/page.tsx, entonces falta SampleBadge en esa página. | Borde | Propuesto IA |
| AC-04 | Dado que ruta/page.tsx solo lee sample-data.ts, cuando se recarga /ruta, entonces el avance mostrado no cambia por acciones del miembro. | Negativo | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Dos cuentas | Ambas ven el mismo nivel de ejemplo. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Botón | No hay navegación ni POST. | DS-01 | UI | Propuesto IA |
| ESC-03 | AC-03 | Insignia | Hoy la insignia no está; la prueba falla hasta agregarla. | DS-02 | UI | Propuesto IA |
| ESC-04 | AC-04 | Persistencia | Recargar no altera los conteos fijos. | DS-02 | UI | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Dos sesiones simuladas miembro.a@example.test y miembro.b@example.test. | 2 | Propuesto IA |
| DS-02 | Fixture de niveles de sample-data.ts usado solo como expectativa de demostración. | 4 | Propuesto IA |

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
| T01-test | AC-01 | Assert de que la página no llama memberContext. |
| T01-impl | AC-01 | Seguir importando solo sample-data hasta la ruta real. |
| T02-test | AC-03 | Buscar SampleBadge en el render de /ruta. |
| T02-impl | AC-03 | Agregarlo cuando Q-01 se responda a favor. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | La pantalla es demostración. | REQ-005 | Hallazgos citados. |
| F1 Contrato | Insignia y catálogo de niveles. | REQ-005 | Preguntas listas para el PO. |
| F2 Construcción | Cambio mínimo de honestidad. | REQ-005 | Cambio propuesto sin aprobar. |
| F3 Verificación | Prueba de dos cuentas. | REQ-005 | Verificación con datos simulados. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | levels, member y activeMission son constantes de ejemplo, no del usuario. | App/web/src/lib/sample-data.ts:10-36 | El nivel mostrado es Con contexto para todas las cuentas. |
| BR-02 | La página no importa requireSession; la sesión la exige el layout. | App/web/src/app/(app)/ruta/page.tsx:1-4 | Fuera del layout quedaría pública con datos de ejemplo. |
| BR-03 | El botón Continuar mi misión no tiene destino. | App/web/src/app/(app)/ruta/page.tsx:64 | Es un Button, no un enlace. |
| BR-04 | El archivo de ejemplo advierte que quien lo pinte debe mostrar la insignia Datos de ejemplo. | App/web/src/lib/sample-data.ts:1-4 | ruta/page.tsx no renderiza SampleBadge. |
| BR-05 | Inicio declara que la ruta personalizada todavía no está disponible. | App/web/src/app/(app)/inicio/page.tsx:26 | La contradicción con /ruta queda abierta en Q-01. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Ver la demostración dentro de su sesión. | Registrar avance real desde esta pantalla. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Honestidad | Toda vista que use sample-data.ts debe identificarse como ejemplo, según el comentario del propio archivo. |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | La demostración puede leerse como avance personal. | Mostrar SampleBadge y no guardar esos números. | UX |
| Dependencia | App/spec.md trae otra escalera de niveles y otro puntaje. | No elegir catálogo hasta Q-02. | PM |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-005 | Miembro | EP-01 Ruta demostrada; EP-02 Ruta futura por evidencia | Mi ruta con datos de ejemplo |

**Historia:** Como miembro quiero que Mi ruta refleje mi avance real para no seguir una misión de ejemplo.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. El miembro abre /ruta con sesión.
2. La página lee constantes.
3. Pinta nivel, misión y mundos.
4. El botón no continúa un flujo.

Flujos alternos y de error:

- Sin sesión, el layout redirige.
- No hay guardado.
- Los conteos no dependen de la entrevista.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | App/spec.md trae otra escalera de niveles y otro puntaje. | No elegir catálogo hasta Q-02. | PM |
| Bloqueante Q-01 | ¿Mi ruta lleva ya la insignia Datos de ejemplo y un texto de que no es tu avance? | Sí, antes de seguir el piloto. No cambiar todavía los números. | PO |
| Bloqueante Q-02 | ¿Los niveles oficiales son Curioso/Con contexto/Autónomo/Ecosistema o Explorador/Operador/Delegador/Orquestador? | No implementar la ruta real hasta elegir un catálogo. La demo conserva las etiquetas de sample-data.ts. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

Los niveles y la misión salen de sample-data.ts. La página no muestra SampleBadge.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /ruta | Sí, como demostración | Sin SampleBadge pese a sample-data.ts:3. |
| Misión activa | Solo en el fixture | activeMission no tiene API. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- No hay lectura de diagnóstico.
- No hay escritura.
- El catálogo visual y el de App/spec.md están en conflicto.

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| levels[].done | entero | Sí en el fixture | Conteo fijo de misiones de ejemplo | Por definir | Propuesto IA · BR-01 |
| activeMission.title | texto | Sí en el fixture | Misión que ven todas las cuentas | Por definir | Propuesto IA · BR-01 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| UX | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Separar la demostración de una ruta personal que el código no calcula. |

