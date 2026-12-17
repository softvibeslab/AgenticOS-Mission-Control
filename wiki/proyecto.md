# AgenticOS by Softvibes

Contexto leído del repositorio el 2026-12-17. Todo lo que sigue es inventario, no una aprobación. Lo que no está en un archivo leído queda como pregunta abierta en el requerimiento correspondiente.

## Qué es, según el código y los documentos

AgenticOS es la app web del miembro: entra con Google o con un enlace, guarda una entrevista, ve ese contexto en Inicio y en Mi bóveda, dibuja borradores en el Playground y puede crear un token de solo lectura para un cliente MCP. La ruta, el marketplace y varios textos de estado siguen en demostración o fijos. El diagnóstico, la ejecución de flujos, la carga de archivos y PostgreSQL con aislamiento por política están nombrados y no construidos.

La app vive en `App/web` (Next.js 16, React 19, Better Auth, SQLite, Tailwind 4). El piloto documentado en `App/web/DEPLOYMENT.md` corre en contenedor detrás de HTTPS. `App/spec.md` conserva la visión y correcciones del 4 de diciembre de 2026; varias frases de ese archivo ya no describen el código del 5 al 8 de diciembre. Esas diferencias están en las preguntas, no resueltas aquí.

## Glosario

| Término | En este repositorio |
|---|---|
| Miembro | Persona con sesión. El propietario de cada fila es `user.id` de Better Auth. |
| Contexto confirmado | Respuestas de la entrevista que el miembro confirmó. El borrador no las reemplaza. |
| Pilares | Ocho grupos fijos de `App/web/src/lib/context-schema.ts`. |
| Bóveda, hoy | La pantalla que muestra ese contexto. No es todavía un almacén de archivos. |
| Borrador de flujo | JSON del Playground. Guardarlo no lo ejecuta. |
| Token MCP | Secreto de un solo uso en claro, guardado solo como hash, para leer contexto y flujos. |
| Código de taller | Identificador mencionado en la visión. No autoriza rutas ni APIs. |
| Datos de ejemplo | Constantes de `sample-data.ts`. Quien las pinte debe marcarlas; Mi ruta y Marketplace todavía no lo hacen. |

## Actores

| Actor | Qué hace en el código |
|---|---|
| Visitante | Ve portada, aviso, términos, eliminar datos, instalar, intro y la guía pública de Muse. |
| Miembro | Usa el shell, la entrevista, la bóveda de contexto, el playground y el vínculo MCP. |
| Cliente MCP | Con el Bearer vigente llama `mi_contexto` y `mis_workflows`. No envía tareas. |
| Operador | Publica el contenedor, la base y el proxy. Sus secretos no están en el repositorio. |
| PO | Todavía no está nombrado en el producto. Este expediente no lo sustituye. |

## Rutas

| Ruta | Sesión | Estado en código |
|---|---|---|
| `/` | No | Portada pública. |
| `/login` | No | Google y enlace mágico. |
| `/privacidad`, `/terminos`, `/eliminar-datos` | No | Legales en borrador mientras `legalReviewed` es false. |
| `/instalar` | No | Guía de instalación. |
| `/intro` | No | Laboratorio de escenas de arranque. |
| `/probar-muse` | No | Guía pública. La conexión individual sigue en preparación, según su propio texto. |
| `/inicio` | Sí | Contexto real. Estado de Muse escrito fijo. |
| `/onboarding` | Sí | Entrevista de cinco pasos. |
| `/boveda` | Sí | Contexto confirmado. Archivos: próximamente. |
| `/ruta` | Sí | Demostración de `sample-data.ts`. |
| `/playground`, `/playground/nuevo`, `/playground/[id]` | Sí | Borradores reales. Ejecutar deshabilitado. |
| `/marketplace` | Sí | Cuatro fichas fijas. Sin cobro. |
| `/perfil` | Sí | Cuenta real. Notificaciones e idioma apuntan a `#`. |
| `/conecta-muse` | Sí | Token real de solo lectura. Sigue la insignia de ejemplo. |

El matcher de `App/web/src/proxy.ts` cubre el shell, onboarding, playground y conecta-muse. La autorización la repite `requireSession()` o cada API.

## APIs

| Método y ruta | Sin sesión | Qué hace |
|---|---|---|
| `GET` y `POST /api/auth/[...all]` | Público de Better Auth | Acceso, callback y sesión. |
| `GET /api/health` | Público | `ok` si lee `user`; si no, 503. |
| `GET` y `PUT /api/context` | 401 | Lee o guarda el contexto del usuario de la sesión. |
| `GET` y `POST /api/workflows` | 401 | Lista o crea borradores. |
| `GET` y `PUT /api/workflows/[id]` | 401 | Lee o actualiza un borrador propio. |
| `GET`, `POST` y `DELETE /api/muse/link` | 401 | Estado, alta y revocación del token. |
| `POST /api/mcp` | 401 sin Bearer | JSON-RPC de solo lectura. |
| `GET` y `DELETE /api/mcp` | 405 | No hay stream. |

## Arquitectura leída

El navegador habla con Next.js. Better Auth abre la sesión (14 días propuestos, enlace de 15 minutos hasheado, Google solo con identidad). Las páginas del shell leen en el servidor. Las escrituras comprueban el origen y un header de cuenta que no sustituye a la sesión.

SQLite (`better-sqlite3`, WAL, llaves foráneas) guarda la sesión de Better Auth y las tablas aditivas `member_context`, `member_workflows` y `muse_link`, cada una con `user_id` y borrado en cascada. No hay políticas de fila. `db.ts` nombra PostgreSQL con RLS como destino y el compose no lo incluye.

El contenedor (`App/web/Dockerfile`, `App/web/compose.yaml`) migra, arranca como `node`, publica el puerto en loopback y limita memoria y CPU. El healthcheck pega a `/api/health`. TLS y el dominio del piloto los describe `DEPLOYMENT.md`; este expediente no los cambia.

El service worker (`App/web/public/sw.js`) deja pasar las peticiones de red y no guarda `/api` ni páginas. El manifiesto instala en modo `standalone` y abre `/inicio`.

## Contradicciones que quedan abiertas

- `DEPLOYMENT.md` nombra la herramienta `enviar_a_hermes`. `App/web/src/app/api/mcp/route.ts` solo publica `mi_contexto` y `mis_workflows`.
- Inicio, Perfil y el shell dicen que Muse o la sincronización están pendientes, sin leer `muse_link`.
- `sample-data.ts` pide la insignia «Datos de ejemplo». Mi ruta y Marketplace no la muestran.
- `App/spec.md` y `sample-data.ts` no usan la misma escalera de niveles ni el mismo puntaje.
- `db.ts` anuncia PostgreSQL con RLS. El runtime es SQLite.
- `App/spec.md` describe la web del 4 de diciembre sin esta base. El código posterior ya tiene sesión, contexto y token.

## Cómo leer el resto

El índice está en `wiki/README.md`. Cada requerimiento tiene página Markdown y reporte HTML de siete pestañas. El dashboard está en `wiki/dashboard/index.html` y se abre en el navegador sin servidor. Las horas son propuesta de trabajo asistido por IA para cerrar huecos y verificar, no un presupuesto aprobado.
