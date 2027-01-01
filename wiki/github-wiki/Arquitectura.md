Documentación de producto de AgenticOS. Índice: [Home](Home).

# Arquitectura

Vista de alto nivel de la app web. No incluye direcciones de servidor, puertos, rutas de disco ni secretos.

## Stack

| Capa | Qué usa |
| --- | --- |
| Interfaz | Next.js 16 (App Router), React 19, Tailwind CSS 4, Lucide |
| Identidad | Better Auth: Google (solo identidad) y enlace mágico |
| Datos | SQLite (`better-sqlite3`, WAL, llaves foráneas) |
| Flujos | React Flow en el Playground; el JSON se guarda, no se ejecuta |
| PWA | Manifiesto `standalone`; service worker sin caché de lo privado |
| MCP | JSON-RPC sobre `POST /api/mcp`, respuestas JSON, sin stream |

El código está en `App/web`. Node y pnpm son el entorno de desarrollo. Las pruebas Node cubren contexto, flujos, vínculo MCP y PWA.

## Cómo entra una petición

1. El navegador pide una página o una API.
2. `proxy.ts` redirige a login si no hay cookie en las rutas del shell. Esa revisión es optimista.
3. La página llama `requireSession()`. La API privada de la app vuelve a leer la sesión de Better Auth.
4. El MCP no usa esa cookie: `POST /api/mcp` identifica al miembro por el Bearer verificado y lee solo esa cuenta.
5. Guardar contexto y actualizar un flujo comprueban origen y revisión o versión. Crear un flujo y dar de alta o revocar el vínculo MCP comprueban origen y sesión.
6. Páginas y APIs de la app usan el `user.id` de la sesión. El MCP usa el `user.id` dueño del token.

## Rutas de página

| Ruta | Sesión | Rol |
| --- | --- | --- |
| `/` | No | Portada |
| `/login` | No | Google y enlace mágico |
| `/privacidad`, `/terminos`, `/eliminar-datos` | No | Páginas públicas de privacidad y baja |
| `/instalar`, `/intro` | No | PWA e intro |
| `/probar-muse` | No | Guía pública |
| `/inicio` | Sí | Contexto real |
| `/onboarding` | Sí | Entrevista |
| `/boveda` | Sí | Contexto confirmado |
| `/ruta` | Sí | Demo |
| `/playground`, `/playground/nuevo`, `/playground/[id]` | Sí | Borradores |
| `/marketplace` | Sí | Demo |
| `/perfil` | Sí | Cuenta y salida |
| `/conecta-muse` | Sí | Token MCP |

## APIs

| Método y ruta | Sin credencial | Qué hace |
| --- | --- | --- |
| `GET`/`POST /api/auth/[...all]` | Público de Better Auth | Acceso, callback y sesión |
| `GET /api/health` | Público | ok o no disponible |
| `GET`/`PUT /api/context` | 401 | Contexto de la sesión |
| `GET`/`POST /api/workflows` | 401 | Lista o crea borradores |
| `GET`/`PUT /api/workflows/[id]` | 401 | Lee o actualiza un borrador propio |
| `GET`/`POST`/`DELETE /api/muse/link` | 401 | Estado, alta y revocación |
| `POST /api/mcp` | 401 sin Bearer | Lectura JSON-RPC |
| `GET`/`DELETE /api/mcp` | 405 | No hay stream |

## Datos

SQLite guarda:

- Tablas de Better Auth (`user`, `session`, `account`, verificación).
- `member_context`: borrador y confirmado de la entrevista.
- `member_workflows`: borradores del Playground.
- `muse_link`: hash del token, consentimiento y última llamada.

El destino nombrado en comentarios es PostgreSQL con aislamiento por política. El compose del piloto no lo incluye. Ver REQ-018.

## Muse, MCP y Hermes

- **Muse** es el asistente externo que el miembro puede usar como cliente.
- **El MCP de la app** publica `mi_contexto` y `mis_workflows`.
- **Hermes** es la pieza de operación interna. El token del miembro no autoriza tareas hacia ese gateway.

La guía de conexión vive en `/conecta-muse`. El token se muestra una vez, se guarda con hash y se puede revocar.

## Despliegue a alto nivel

El piloto corre como contenedor de la app Next.js, con volumen para la base SQLite, límites de recursos y healthcheck a `/api/health`. Delante hay HTTPS. Los secretos (sesión, Google, correo) se inyectan en el entorno del servidor y no se versionan.

El dashboard de descubrimiento de `wiki/dashboard/` es un conjunto de HTML locales. Su publicación en otro servidor queda fuera de esta wiki.

## Qué no está en esta arquitectura

- Motor de diagnóstico y ruta real.
- Ejecución de flujos o copiloto.
- Carga de archivos a la bóveda.
- PostgreSQL y políticas de fila.
- Panel de operación o de clientes OAuth.
- Cobro del Marketplace.

Diagramas: [diagramas](Diagramas).
