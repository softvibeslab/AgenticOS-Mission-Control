# Prompt para Hermes — Confirmar qué expone /mcp/auth/ (solo lectura)

Copia todo el bloque de abajo y pégalo a Hermes.

```
Hermes, necesito una revisión técnica de SOLO LECTURA del servidor MCP de AgenticOS en mcp.agenticvibes.cloud. No cambies código, configuración, DNS, OAuth ni datos; no registres clientes, no crees ni rotes tokens y no reinicies servicios. No pegues secretos, tokens, client_secret, contraseñas ni contenido de bóvedas en tu respuesta: si aparecen, enmascáralos (por ejemplo, "agos_…9a4f").

Contexto: vamos a conectar el Muse (agente de Meta) de cada miembro a AgenticOS por MCP con OAuth. Desde fuera vimos esto:
- GET /health → 200 "ok".
- GET /mcp/auth/ → 401 {"error":"No autorizado"}, WWW-Authenticate: Bearer (sin resource_metadata).
- GET /oauth/mcp → 401 con resource_metadata=/.well-known/oauth-protected-resource/oauth/mcp.
- Servidor de autorización en /oauth: registration_endpoint /oauth/register (DCR), PKCE S256, authorization_code + refresh_token, token_endpoint_auth_methods=["none"], un solo scope "mcp:use".

Responde con evidencia del código (archivo y línea) a estas preguntas:

1. Rutas: ¿qué archivo y qué función atienden /mcp/auth/, /mcp y /oauth/mcp? ¿Es el mismo servidor MCP con distinto método de auth, o son servidores distintos?
2. Herramientas: lista exacta del tools/list de CADA ruta (nombre + descripción corta). En particular: ¿/mcp/auth/ expone las herramientas de operadores (enviar_tarea, consultar_tarea, obtener_resultado, cancelar_tarea) u otras administrativas?
3. Autenticación de /mcp/auth/: ¿qué Bearer acepta (token estático en variable de entorno, tokens por usuario en BD, tokens OAuth de /oauth)? ¿Cuántos tokens válidos existen y a quién están asignados (sin mostrar su valor)? ¿Caducan? ¿Se pueden revocar?
4. Autenticación de /oauth/mcp: ¿cómo autentica /oauth/authorize al usuario (contraseña, Google, sesión de otra app, sin login)? ¿Hay pantalla de consentimiento? ¿Dónde se guardan clientes DCR, códigos y tokens (tabla o archivo)? ¿Los tokens se guardan en claro o con hash? ¿Hay revocación y validación por llamada?
5. Identidad: ¿el token de /oauth/mcp queda ligado a un usuario o cuenta (sub)? ¿Las herramientas filtran datos por ese usuario o cualquier token ve todo? ¿Existe algún concepto de tenant o account_id?
6. Identificador de Muse: en las peticiones que llegan al MCP, ¿se registra algún header o metadato que identifique al cliente o al usuario de Muse (User-Agent, X-*, client_id, claims)? Muéstrame qué campos se loguean hoy (sin contenido ni tokens).
7. Riesgos: ¿un miembro que obtuviera un token de /mcp/auth/ o de /oauth/mcp podría encargar tareas a la colmena, leer la bóveda de otro usuario o ejecutar comandos? Califica cada riesgo como Crítico, Alto, Medio o Bajo.
8. Recomendación: ¿qué ruta deben usar los miembros (/oauth/mcp, una nueva /agenticos/mcp u otra)? ¿Qué habría que cambiar como mínimo para que sea tenant-scoped, sin tocar las 4 herramientas del puente de operadores?

Formato de respuesta: tabla por ruta (ruta | auth | herramientas | ligado a usuario | riesgo), luego las respuestas 1–8 con archivo:línea, y al final una lista de "no verificado" para lo que no pudiste comprobar. No marques nada como verificado si solo lo infieres.
```
