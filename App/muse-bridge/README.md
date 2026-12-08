# Muse bridge — prototipo local, NO producción

Este directorio contiene un prototipo de navegador Muse por usuario, sin despliegue ni conexión activa a la app. **No iniciar como servicio público ni añadir `MUSE_BRIDGE_URL`/`MUSE_BRIDGE_TOKEN` a la app todavía.** La interfaz móvil experimental existe en `App/web/src/app/conecta-muse/MuseRemoteLogin.tsx`, pero el servidor la bloquea en producción incluso si se establece el flag `MUSE_REMOTE_LOGIN_ENABLED=true`. El código usa pruebas con un navegador simulado; no se ha verificado login real de Meta en el servidor.

## Implementado

- `POST /v1/session` requiere un token interno de al menos 32 caracteres antes de leer el cuerpo. El proxy de AgenticOS deriva `userId` de la sesión, rechaza cuerpos con `userId` y está bloqueado en producción.
- Acciones permitidas: `status`, `screenshot` (PNG base64, máximo 1 MB), `pointer` (coordenadas), `key` (texto acotado) y `press` (Enter/Tab/Backspace/Escape). No hay acción `send` ni rutas configurables por el cliente.
- Perfiles persistentes con nombre `SHA256(userId)`, máximo cuatro sesiones en memoria; rechazo de perfiles symlink, raíz de perfiles con permisos restringidos, cierre de contextos al apagar. Navegación restringida a `muse.ai` y dominios de login de Facebook; otras rutas responden 403.
- La factoría de Playwright (Chrome instalado en el host) comprueba `POST /api/auth/check` dentro del origen de Muse; no acepta cookies importadas ni reutiliza Chrome/CDP del operador. Los tests usan navegador falso y comprueban dos cuentas, cap de sesiones y arranque simultáneo.

## Comprobar

```sh
cd App/muse-bridge
npm test
```

Para ejecutar manualmente se requiere `npm ci`, Chrome instalado, `MUSE_BRIDGE_TOKEN` aleatorio y `MUSE_PROFILE_ROOT` absoluto nuevo (0700). El servidor escucha solo en `127.0.0.1:8789`; no está integrado con Docker ni con la UI de AgenticOS. **No probar login de usuarios reales ni pedirles credenciales con este prototipo.**

## Bloqueos reales antes de usarlo con personas

1. Los perfiles separados en un mismo proceso **no son aislamiento de seguridad entre tenants**. Hace falta una instancia/usuario del sistema o contenedor aislado por cuenta, y políticas de recursos y red antes de alojar credenciales de Meta.
2. Falta comprobar el login real en Chrome remoto, construir una UI segura desde el celular, limitar frecuencia, cerrar por inactividad, eliminar perfiles por solicitud, suprimir captura de datos de login en logs/observabilidad y probar la recuperación.
3. Falta un **Hermes por miembro** con modelo y herramientas mínimas, sin privilegios del operador. El gateway de operador corre como root y no se debe usar con objetivos de miembros.
4. Falta integrar `muse_chat` con la instancia exacta del usuario, probar el recorrido completo con dos cuentas reales y revisar términos/privacidad. Hasta entonces el envío sigue deshabilitado en `/api/mcp`.

Este prototipo no prueba que el login normal de Muse en el celular transfiera cookies al servidor: no las transfiere. La futura UI tendría que mostrar el Chrome remoto del usuario y permitirle iniciar sesión allí personalmente.
