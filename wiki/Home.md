# Wiki de AgenticOS

Documentación de producto y de la app web **AgenticOS by Softvibes**. Está escrita en español de México para quien llega al repositorio público.

Esta wiki describe lo que el código hace hoy, lo que sigue en demostración y lo que todavía no está construido. El inventario de descubrimiento (preguntas, horas y reportes HTML) vive en las páginas que ya trae el [PR de descubrimiento](README.md). El dashboard interactivo se publica aparte; aquí solo se enlaza como referencia local.

> Repositorio público. Esta wiki omite secretos, datos personales, rutas de servidor y hallazgos de seguridad explotables. Existe un reporte QA interno; aquí solo entra la matriz de casos, ya filtrada.

## Cómo leerla

| Página | Para qué sirve |
| --- | --- |
| [Requerimientos](requerimientos/README.md) | Los 18 REQ con estado real contra el código: listo, demo/stub o pendiente. |
| [Casos de uso](casos-de-uso/README.md) | Visitante, miembro y admin, ligados a REQ, con criterios de aceptación. |
| [Diagramas](diagramas/README.md) | Contexto, componentes, flujos clave y modelo de datos, en Mermaid. |
| [Arquitectura](arquitectura.md) | Stack, rutas y despliegue a alto nivel. |
| [Wireframes y diseños](wireframes.md) | PNG canónicos, tokens y trazabilidad pantalla ↔ REQ. |
| [Plan de pruebas](plan-de-pruebas.md) | Matriz resumida de casos QA. |
| [Base de conocimiento del MVP](kb-mvp.md) | Niveles, modelo 4D, taller de 90 min y alcance propuesto. |
| [Decisiones abiertas](decisiones-abiertas.md) | Lo que el dueño de producto todavía tiene que cerrar. |

## Inventario de descubrimiento (sigue vigente)

- [Índice de requerimientos del descubrimiento](README.md)
- [Contexto del proyecto leído del código](proyecto.md)
- [Preguntas bloqueantes abiertas](preguntas-abiertas.md)
- [Dashboard local](dashboard/index.html) — se abre en el navegador; no es el sitio público.

## Qué es la app, en una frase

AgenticOS es la app web del miembro: entra con Google o con un enlace al correo, confirma una entrevista de contexto, ve ese contexto en Inicio y en Mi bóveda, arma borradores en el Playground y puede crear un acceso MCP de solo lectura. Mi ruta y Marketplace siguen en demostración. El diagnóstico, la ejecución de flujos, la carga de archivos y PostgreSQL con aislamiento por política están nombrados y no construidos.

La app vive en `App/web` (Next.js, React, Better Auth, SQLite, Tailwind). El código de esta documentación se leyó sobre la rama del inventario de descubrimiento, que parte de `main`.

## Estado rápido de los 18 REQ

| Estado | Cantidad | IDs |
| --- | --- | --- |
| Listo en código | 12 | REQ-001 a 004, 006, 007, 009 a 014 |
| Demo o stub | 2 | REQ-005 Mi ruta, REQ-008 Marketplace |
| Pendiente | 4 | REQ-015 a 018 |

Detalle y matices (insignias, textos fijos, alcance parcial de la bóveda) en [Requerimientos](requerimientos/README.md).

## Actores

| Actor | Qué puede hacer hoy |
| --- | --- |
| Visitante | Portada, acceso, páginas de privacidad y términos, solicitud de eliminación de datos, instalar la PWA, intro y la guía pública de Muse. |
| Miembro | Shell con sesión, entrevista, bóveda de contexto, Playground, perfil y vínculo MCP. |
| Cliente MCP | Con un token vigente lee el contexto confirmado y la lista de flujos. No envía tareas. |
| Admin / operador | Publica el contenedor, la base y el proxy. No hay panel de operación en la app. |

## Wiki nativa de GitHub

GitHub crea el repositorio `*.wiki.git` solo después de la primera página hecha en la interfaz. Mientras ese repositorio no exista, las mismas páginas quedan listas para copiar en [github-wiki/](github-wiki/Home.md).
