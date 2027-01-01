Documentación de producto de AgenticOS. Índice: [Home](Home).

# Decisiones abiertas de alcance del MVP

Lista para el dueño de producto. No cierra ninguna pregunta. Omite domicilios, revisión legal, secretos y hallazgos de seguridad.

Las 27 preguntas del inventario siguen en [preguntas-abiertas.md](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/preguntas-abiertas.md). Aquí solo está el recorte de alcance.

## Bloquean un taller o una cohorte

| ID | Decisión | Pregunta | Nota |
| --- | --- | --- | --- |
| T1 | Catálogo único de niveles | ¿Grados Entender/Aplicar/Orquestar/Departamento de IA, Curioso… o Explorador…? ¿El 4D sustituye la escala numérica? | Hoy conviven tres catálogos. |
| T2 | Taller mínimo | ¿El primer taller lleva portal, diagnóstico guardado, prompt maestro, Plan B y llamada a la comunidad, sin podcast, cerebro visual ni experto? | Así no depende de REQ-016, 017 ni 018. |
| T3 | Contrato del MCP del taller | ¿El MCP de miembros sigue en solo lectura? ¿El taller usa el mismo endpoint o una pieza aparte, sin datos de otros miembros? | El código actual solo lee. |
| T4 | Base de datos del piloto | ¿El diagnóstico, si entra, se guarda en SQLite y PostgreSQL pasa a después? | Cierra el rumbo de REQ-018 para el piloto. |
| T5 | Privacidad del taller | ¿El aviso cubre diagnóstico, cohorte, telemetría y comunidad, y el guion pide cuidar el entrenamiento del asistente? | El detalle legal se revisa fuera de esta wiki. |
| T6 | Higiene pública | ¿El sitio anuncia una fecha vigente? ¿Se publica la KB? | Bloquea la difusión, no el código de la app. |
| T7 | Telemetría mínima | ¿Se aprueban pocos eventos, sin datos personales en claro? | Sirve para medir el piloto. |

## No bloquean el taller; sí el recorte del MVP

| ID | Decisión | Pregunta | Nota |
| --- | --- | --- | --- |
| F1 | Mi ruta y Marketplace | ¿Se quedan en beta con «Datos de ejemplo» o se ocultan? ¿El cobro espera? | Hoy son demo y la insignia ya se pinta. |
| F2 | Estado real de Muse | ¿Inicio, Perfil y el shell leen el vínculo? ¿Se quita la insignia de `/conecta-muse`? | El token ya es real. |
| F3 | Fuera del corte | Podcast, cerebro visual, experto, ejecución, archivos, envío a Hermes, networking, panel de operación, cobro. | Fase posterior, salvo otra decisión. |
| F4 | Sesión y acceso | ¿Se aceptan 14 días, la regla actual de vinculación, el correo transaccional, `/probar-muse` pública y cero caché offline? | Son los valores del código. |
| F5 | Operación del piloto | ¿Hace falta alerta de health, versión en health y CI de pruebas? | Mejora de operación, no de pantallas. |

## Preguntas del inventario que más pesan

- REQ-005 Q-02 y REQ-015 Q-01: nombres de nivel y rúbrica.
- REQ-004 Q-01 y REQ-009 Q-01: estado de Muse.
- REQ-010 Q-01: el MCP de miembros no envía tareas.
- REQ-007 Q-01 y REQ-016 Q-01: no ejecutar flujos en este corte.
- REQ-008 Q-02: Marketplace sin cobro.
- REQ-018 Q-01: SQLite del piloto o migración.

Cuando una decisión se tome, hay que actualizar el REQ, la pantalla y esta lista. Hasta entonces, el código manda sobre la promesa.
