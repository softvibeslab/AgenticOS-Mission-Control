# Piloto desplegado — actualizado 2026-12-08

## Release vigente: Vínculo Muse (MCP) · 8 dic 2026

Ruta `/opt/agenticos-main/releases/muse-link-20261208`, imagen `agenticos-main:muse-link-20261208`. Añade el vínculo seguro Muse ↔ AgenticOS: tabla aditiva `muse_link` (token personal hasheado SHA-256, consentimiento explícito, revocable), servidor MCP propio en `POST /api/mcp` (tools `mi_contexto`, `mis_workflows`, `enviar_a_hermes`), API `/api/muse/link` y la página `/conecta-muse` funcional con una sola opción segura. El puente a Hermes usa `HERMES_MCP_URL`/`HERMES_MCP_TOKEN` agregados a `/opt/agenticos-main/shared/app.env` (600); la credencial maestra nunca llega al navegador ni al chat.

Comprobaciones: typecheck/lint locales; 15 pruebas Node (context 4, workflows 8, muse 3) aprobadas; prueba HTTP local del endpoint MCP (401 anónimo, initialize, tools/list, tools/call) y `tools/list` real contra el gateway Hermes. Backup de SQLite ejecutado antes de activar. Smoke HTTPS tras el deploy: health 200, `/api/mcp` 401 sin token y 405 en GET, `/conecta-muse` 307 sin sesión, `/api/muse/link` 401 sin sesión, portada 200.

Rollback de código conservando la base (la tabla `muse_link` es aditiva; las variables nuevas en app.env son inocuas para releases anteriores):

```sh
cd /opt/agenticos-main/releases/intro-pausa-20261205
docker compose up -d --no-build --wait
```

Las secciones siguientes son historial de releases anteriores.

# Historial — 2026-12-05

## Release vigente: Playground v1 · 5 dic 2026

Publicado en https://agenticapp.softvibes.cloud/playground (requiere sesión). Release `/opt/agenticos-main/releases/playground-v1-20261205`, imagen `agenticos-main:playground-v1-20261205`. Incluye home con 25 plantillas, editor manual, borradores privados por cuenta, control de versiones y exportación JSON. Copiloto, Hermes, conexiones de apps y ejecución siguen pendientes; Ejecutar permanece deshabilitado.

Comprobaciones: lint y tipos locales; build Linux/Docker; 16 pruebas de datos/API/contexto/PWA aprobadas en la imagen. Respaldo SQLite consistente y restauración con ensayo de la migración aditiva `member_workflows` verificados antes de activar. Smoke HTTPS autenticado con dos cuentas sintéticas: catálogo, plantilla, crear/leer/editar, persistencia, rechazo de acceso cruzado, origen ajeno y versión antigua. Las dos cuentas temporales, sus sesiones y flujos se eliminaron al terminar. Portada/login/health/manifiesto responden 200; Playground sin sesión redirige a login y las APIs privadas rechazan el acceso anónimo.

Evidencia y respaldo previo: `/opt/agenticos-main/deployments/playground-v1-20261205/` (acceso restringido). El cambio reemplaza únicamente el contenedor de esta app, conservando entorno, autenticación, datos y configuración del proxy.

Rollback de código, conservando la base y la tabla aditiva:

```sh
cd /opt/agenticos-main/releases/pwa-brand-20261205
docker compose up -d --no-build --wait
```

No restaurar una base antigua para revertir solo el código: perdería actividad posterior. Las secciones siguientes son historial de releases anteriores.

## Release vigente: instalación discreta · 5 dic 2026

Ruta `/opt/agenticos-main/releases/pwa-subtle-20261205`, imagen `agenticos-main:pwa-subtle-20261205`. Reemplaza la tarjeta flotante por franja superior en flujo durante la primera visita; Perfil mantiene tarjeta condicional cuando no se detecta instalación. Lema actualizado a «Personas + IA, creando juntas». Código en commit `d002894` de appagenticos.

Verificado: tipos/lint/build, siete pruebas Node en Docker y recorrido móvil (franja menor de 56 px, sin superposición, no repetición en segunda carga, Perfil independiente del cierre y ocultamiento tras detección). HTTPS portada/login con nuevo lema y health ok después del despliegue. Sin cambios de datos. Rollback de código desde la release `pwa-20261205`, conservando la base.

Las secciones siguientes son historial de releases anteriores.

## Release vigente: PWA · 5 dic 2026

Ruta: `/opt/agenticos-main/releases/pwa-20261205`; imagen `agenticos-main:pwa-20261205`. Hotfix de instalación, sin cambios de datos ni esquema. Manifiesto, iconos, aviso y guía `/instalar` publicados. Chrome reconoce instalación sin errores; guías iOS/Android/Mac/Windows incluidas. Ver `PWA.md` para pruebas y límites de compatibilidad.

Rollback de código: `docker compose up -d --no-build --wait` desde `/opt/agenticos-main/releases/onboarding-20261205`, conservando el almacenamiento compartido. No restaurar una base antigua. El worker registrado es solo red; no conserva páginas privadas offline.

Las secciones siguientes documentan versiones anteriores.

## Actualización vigente: onboarding (2026-12-05)

- Release activa: `/opt/agenticos-main/releases/onboarding-20261205`; imagen `agenticos-main:onboarding-20261205`.
- Entrada: https://agenticapp.softvibes.cloud/onboarding (requiere sesión).
- Entrevista retomable, borrador y contexto confirmado por cuenta, sin llamadas a IA. Inicio, Mi bóveda y proyecto de Perfil usan datos reales.
- Migración aditiva `member_context`; backup previo y restauración de prueba realizados. Recuentos de cuentas preservados e integrity_check correcto tras actualizar.
- Tipo/lint/build y cinco pruebas Node de datos/API pasan localmente y en la imagen Linux. Prueba de navegador móvil: guardar/salir/retomar, fallo de red/reintento, resumen, confirmación y conflicto al pulsar Atrás.
- Revisión puntual encontró cambio de cuenta en otra pestaña y aviso de conflicto oculto al retroceder: ambos corregidos y con regresiones verificadas antes de activar la imagen.
- Protección adicional: header de cuenta esperado comparado con sesión; NO se utiliza como propietario autorizado. La identidad de escritura siempre procede de la sesión del servidor.
- Smoke público: `/api/health` 200, `/api/context` 401 sin sesión, `/onboarding` 307 sin sesión, privacidad y login 200.
- Para volver al código anterior: ejecutar `docker compose up -d --no-build --wait` desde la release `pilot-20261205`. La tabla aditiva puede conservarse; no restaurar una base antigua que pierda cuentas o contexto nuevos.
- Google login confirmado por Roger antes de esta actualización. No se cambió su configuración ni se aceptaron autorizaciones de contexto por él.
- Aviso de privacidad actualizado para describir las respuestas guardadas; sigue como borrador pendiente de revisión legal. Detalles y pruebas reproducibles en `ONBOARDING.md`.

---
Lo siguiente documenta el despliegue inicial; las funciones de entrevista/contexto indicadas allí como pendientes ya se implementaron en la actualización anterior.

## Dirección y alcance

- https://agenticapp.softvibes.cloud — VPS 2.25.231.154.
- Aviso: https://agenticapp.softvibes.cloud/privacidad (borrador para Chris).
- `agenticos.club` y su DNS NO se cambiaron.
- Solo cambió el bloque `agenticapp.softvibes.cloud` de Caddy. El sitio estático compartido con `app.softvibes.cloud` se conservó intacto.
- Google sigue en modo Prueba. Se añadieron origen HTTPS y `/api/auth/callback/google` del dominio temporal al cliente existente, conservando localhost. Se verificó persistencia reabriendo el cliente.
- No se modificó MCP, Radio ni otros contenedores.

## Operación en el VPS

Directorio de release: `/opt/agenticos-main/releases/pilot-20261205`.

```sh
cd /opt/agenticos-main/releases/pilot-20261205
docker compose ps
docker compose logs --tail 50 web
curl -fsS http://127.0.0.1:18896/api/health
```

El contenedor usa Node 24, usuario `node`, reinicio `unless-stopped`, límites de 1 GB/2 CPU, sin capacidades Linux y puerto publicado solo en loopback. Caddy sirve HTTPS. Los logs Docker rotan en 3 archivos de 10 MB. Caddy omite accesos `/api/auth/*` para no guardar códigos OAuth.

Credenciales: `/opt/agenticos-main/shared/app.env`, permisos 600. No imprimir ni copiar a git. Clave Better Auth distinta de desarrollo. Base: `/opt/agenticos-main/shared/data/agenticos.db`, directorio 700. No se copiaron cuentas ni sesiones de desarrollo.

Resend no configurado: botón de correo deshabilitado en producción; backend no utiliza fallback de correo de desarrollo.

## Respaldos y recuperación

- Sitio anterior: `/opt/agenticos-main/backups/old-site.tar.gz`.
- Caddy anterior: `Caddyfile.before` y `Caddyfile.switch` en ese directorio.
- Bloques específicos anterior/nuevo: `agenticapp.old`, `agenticapp.new`.
- SQLite: `/opt/agenticos-main/backups/database/*.db`.
- `/etc/cron.d/agenticos-main-backup`: diario a las 03:15 **hora del servidor**, retención 7 días. Ejecuta `/opt/agenticos-main/backup.py`.
- El script usa SQLite backup API, integrity_check y restauración a una base temporal. Primera ejecución comprobada antes de abrir tráfico.
- Son respaldos locales: pendiente copia externa y alertas de fallos.

Para revertir la publicación, un operador debe reemplazar **solo** el bloque nuevo por el anterior, comprobando coincidencia única y respaldando primero el Caddyfile vigente. Validar con el mismo entorno del servicio Caddy (contiene variables de otras apps) y recargar con `systemctl reload caddy`. No restaurar a ciegas el archivo completo si hubo cambios posteriores. La carpeta estática original sigue disponible. Después se puede detener `docker compose stop web`, sin borrar el volumen ni la base.

Para restaurar datos: detener únicamente `web`, respaldar la base actual, restaurar una copia comprobada junto con sus permisos/propietario 1000:1000; retirar los archivos WAL/SHM del estado anterior solo con la base detenida. Reiniciar y verificar `/api/health`. No restaurar bases mientras la app escribe.

## Revisión previa y comprobaciones realizadas

Stack: Next.js 16.5, Better Auth 1.7.29, SQLite, Docker/Caddy.

| Área | Evidencia / resultado |
|---|---|
| Seguridad | Búsqueda de patrones de secretos en src/public sin coincidencias; .env.local y .data ignorados; rutas privadas verifican sesión en servidor. Better Auth valida origen y activa rate limit en producción. Peticiones con cookie y origen ajeno a sign-out y sign-in/social rechazadas 403. |
| Base de datos | Migración ejecutada en base nueva separada; backup/restauración temporal e integrity_check correctos. SQLite no usa RLS ni cifrado por campo. |
| Código | typecheck y lint locales correctos; build Linux/Docker correcto. Sin eval ni dangerouslySetInnerHTML detectados. Log de enlaces limitado a desarrollo. |
| Dependencias | pnpm audit --prod: 137 dependencias, 0 vulnerabilidades reportadas. Instalación con lockfile congelado en Linux. Lockfile presente pero el proyecto aún tiene archivos sin commit; no se creó commit. |
| IA | No hay endpoints LLM ni servidor MCP en esta app. Integración Muse pendiente; no se evaluó ni alteró el servidor externo. |
| Despliegue | Contenedor healthy, no root, almacenamiento persistente, secreto nuevo y respaldo anterior. HTTP 308 a HTTPS; certificado aceptado por curl sin -k. Solo un bloque de Caddy modificado, comparación exacta comprobada. |
| Interfaz | Aviso visto en navegador; privacidad y login sin overflow horizontal a 390 px. Login muestra Google habilitado y correo deshabilitado. No es una auditoría completa de accesibilidad. |
| Observabilidad | Healthcheck Docker y endpoint de DB; logs Docker rotados. No hay monitoreo externo, alertas ni rastreo de errores configurados. |

Pruebas públicas: `/`, `/privacidad`, `/terminos`, `/eliminar-datos`, `/login` → 200; `/inicio` sin sesión → 307; `/api/health` → `{"status":"ok"}`. Datos del responsable y banner de borrador comprobados en HTML publicado.

La respuesta de inicio social usa el callback temporal correcto y scopes `email profile openid`; cookies emitidas con Secure y HttpOnly. **El login completo con Google en el dominio temporal aún requiere prueba del usuario**; su prueba anterior fue en localhost.

## Resultado y límites

Desplegado como **piloto con cautela**, no lanzamiento general ni certificación de seguridad. Sin bloqueos críticos detectados en las comprobaciones realizadas. No se hizo pentest ni auditoría completa de toda la infraestructura.

Pendientes de prioridad alta: UFW está inactivo (no se cambiaron reglas globales; revisar firewall del proveedor), backup externo, alertas y procedimiento operativo de solicitudes ARCO. Mejoras: error boundary personalizado, CSP con nonce en vez de unsafe-inline y reducción de dependencias de desarrollo en imagen final.

Antes de lanzamiento general: aprobación legal de Chris, prueba completa de Google, política de retención y proveedores validada, Resend/DNS y funciones reales de onboarding/bóveda/Muse. Google sigue en Testing; no se pulsó Publicar app.
