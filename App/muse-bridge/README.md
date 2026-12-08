# Muse bridge — prototipo local, NO producción

Este directorio contiene un prototipo de navegador Muse por usuario, sin servicio desplegado ni conexión activa a la app. **No iniciar como servicio público ni añadir `MUSE_BRIDGE_URL`/`MUSE_BRIDGE_TOKEN` a la app todavía.** La interfaz móvil experimental existe en `App/web/src/app/conecta-muse/MuseRemoteLogin.tsx`, pero el servidor la bloquea en producción incluso si se establece `MUSE_REMOTE_LOGIN_ENABLED=true`. Se probó Chrome anónimo, NO el login real de Meta.

## Implementado

- `POST /v1/session` requiere un token interno de al menos 32 caracteres antes de leer el cuerpo. El proxy de AgenticOS deriva `userId` de la sesión, rechaza cuerpos con `userId` y está bloqueado en producción.
- Acciones permitidas: `status`, `screenshot` (PNG base64, máximo 1 MB), `pointer` (coordenadas), `key` (texto acotado) y `press` (Enter/Tab/Backspace/Escape). No hay acción `send` ni rutas configurables por el cliente.
- El proceso exige `MUSE_MEMBER_ID` y acepta solo ese usuario. El Dockerfile ejecuta Chrome como UID 1000 en raíz de solo lectura con `/data` privado (0700) y HOME/cachés temporales. `compose.template.yaml` representa **un miembro por proyecto Compose y volumen**, sin publicar puertos. No usar una instancia/volumen compartidos entre cuentas.
- Perfiles persistentes con nombre `SHA256(userId)`; rechazo de perfiles symlink, límite de sesiones y cierre de contextos al apagar. Navegación restringida a `muse.ai` y dominios de login de Facebook; otras rutas responden 403. La factoría Playwright comprueba `POST /api/auth/check` desde el origen de Muse y no reutiliza Chrome/CDP del operador.

## Comprobar

```sh
cd App/muse-bridge
npm test
```

Para ejecutar manualmente se requiere `npm ci`, Chrome, `MUSE_BRIDGE_TOKEN` aleatorio (mín. 32 caracteres), `MUSE_MEMBER_ID` y `MUSE_PROFILE_ROOT` absoluto nuevo (0700). Sin Docker escucha solo en `127.0.0.1:8789`. Dentro de contenedor escucha en su red interna, sin puerto publicado. La plantilla no está conectada al Docker de la app. **No probar login de usuarios reales ni pedirles credenciales con este prototipo.**

## Bloqueos reales antes de usarlo con personas

1. La imagen y plantilla por cuenta existen; se construyeron en el VPS y se probaron **dos contenedores efímeros** (UID 1000, 401 sin secreto, 200 cuenta propia, 403 cuenta ajena; `loggedIn: false`). Las sesiones y volúmenes sintéticos se eliminaron. Falta el aprovisionador de instancias por cuenta, asignación segura de red/secreto por miembro, límites globales, limpieza/retención y enrutamiento del proxy de la app hacia la instancia correcta.
2. Falta comprobar login real de Meta en Chrome remoto con consentimiento, endurecer y revisar la UI móvil, limitar frecuencia, cerrar por inactividad, eliminar perfiles por solicitud, suprimir captura de datos de login en logs/observabilidad y probar recuperación.
3. Falta un **Hermes por miembro** con modelo y herramientas mínimas, sin privilegios del operador. El gateway de operador corre como root y no se debe usar con objetivos de miembros.
4. Falta integrar `muse_chat` con la instancia exacta del usuario, probar el recorrido completo con dos cuentas reales y revisar términos/privacidad. Hasta entonces el envío sigue deshabilitado en `/api/mcp`.

Este prototipo no prueba que el login normal de Muse en el celular transfiera cookies al servidor: no las transfiere. La futura UI tendría que mostrar el Chrome remoto del usuario y permitirle iniciar sesión allí personalmente.
