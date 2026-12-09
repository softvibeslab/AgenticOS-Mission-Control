# Muse bridge — prototipo local, NO producción

Este directorio contiene un prototipo de navegador Muse por usuario, sin servicio desplegado ni conexión activa a la app. **No iniciar como servicio público ni añadir `MUSE_BROKER_URL`/`MUSE_BROKER_TOKEN` a la app todavía.** La interfaz móvil experimental existe en `App/web/src/app/conecta-muse/MuseRemoteLogin.tsx`, pero el servidor la bloquea en producción incluso si se establece `MUSE_REMOTE_LOGIN_ENABLED=true`. Se probó Chrome anónimo, NO el login real de Meta.

## Implementado

- `POST /v1/session` requiere un token interno de al menos 32 caracteres antes de leer el cuerpo. El proxy de AgenticOS deriva `userId` de la sesión, rechaza cuerpos con `userId` y está bloqueado en producción.
- Para el login solo se permiten `status`, `screenshot` (PNG base64, máx. 1 MB), `pointer`, `key` y `press`. Hay un canal **separado** `POST /v1/hermes` con `MUSE_HERMES_TOKEN` distinto, que usa el mismo navegador y solo acepta prompts acotados tras comprobar login real. El adaptador MCP `muse-hermes-tool.mjs` expone únicamente `muse_chat` y rechaza URLs de otros miembros. El broker reserva `/v1/task` para la sesión autenticada del miembro: comprueba login y eventos de la herramienta antes de responder; el navegador público no puede elegir `userId` ni invocar `/v1/hermes`.
- El proceso exige `MUSE_MEMBER_ID` y acepta solo ese usuario. El Dockerfile ejecuta Chrome como UID 1000 en raíz de solo lectura con `/data` privado (0700) y HOME/cachés temporales. `compose.template.yaml` representa **un miembro por proyecto Compose y volumen**, sin publicar puertos. No usar una instancia/volumen compartidos entre cuentas.
- Perfiles persistentes con nombre `SHA256(userId)`; rechazo de perfiles symlink, límite de sesiones y cierre de contextos al apagar. Navegación restringida a `muse.ai` y dominios de login de Facebook; otras rutas responden 403. La factoría Playwright comprueba `POST /api/auth/check` desde el origen de Muse y no reutiliza Chrome/CDP del operador.

## Comprobar

```sh
cd App/muse-bridge
npm test
```

Para ejecutar manualmente se requiere `npm ci`, Chrome, `MUSE_BRIDGE_TOKEN` aleatorio (mín. 32 caracteres), `MUSE_MEMBER_ID` y `MUSE_PROFILE_ROOT` absoluto nuevo (0700). Sin Docker escucha solo en `127.0.0.1:8789`. Dentro de contenedor escucha en su red interna, sin puerto publicado. La plantilla no está conectada al Docker de la app. **No probar login de usuarios reales ni pedirles credenciales con este prototipo.**

## Bloqueos reales antes de usarlo con personas

1. El broker de aprovisionamiento existe bajo `broker/`, firma identidad de sesión, reserva capacidad, crea contenedores por cuenta y enruta solo dentro de una red Docker dedicada. Smoke efímero en VPS con dos cuentas sintéticas (200/200, `loggedIn=false`); se eliminaron contenedores, volúmenes y red de prueba. Falta desplegarlo con red y secreto privados, revisar Docker socket/egress, recuperación de instancias tras caída, límites globales y retención de perfiles antes de usarlo con cuentas reales.
2. Falta comprobar login real de Meta en Chrome remoto con consentimiento, endurecer y revisar la UI móvil, limitar frecuencia, cerrar por inactividad, eliminar perfiles por solicitud, suprimir captura de datos de login en logs/observabilidad y probar recuperación.
3. El worker Hermes aislado está construido en imagen de prueba y el adaptador MCP pasó `hermes mcp test muse` dentro de ella: solo `muse_chat`. Una inferencia sintética autorizada con OpenAI llamó a `muse_chat` pero devolvió `is_error:true` por falta de login Meta. Los tests exigen que el ejecutor NO marque éxito en ese caso. No se reutilizó OAuth, perfil ni herramientas del Hermes operador.
4. El despachador App → broker → worker está escrito y bloqueado en producción. Falta probar respuesta real con login de Meta, dos cuentas reales, revisión de privacidad, límites de gasto/retención y reconciliación segura del broker Docker antes de desplegar. `enviar_a_hermes` del MCP público sigue deshabilitado.

Este prototipo no prueba que el login normal de Muse en el celular transfiera cookies al servidor: no las transfiere. La futura UI tendría que mostrar el Chrome remoto del usuario y permitirle iniciar sesión allí personalmente.
