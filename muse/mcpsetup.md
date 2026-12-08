
1. Usar un puente MCP local (Muse-Chat-MCP)

Si quieres que Hermes envíe prompts o archivos a Muse como una herramienta (muse_chat):
• Instala un servidor puente: Proyectos comunitarios como Muse-Chat-MCP envuelven tu sesión de Muse como un servidor MCP local (stdio).
• Conéctalo a Hermes: Ejecuta el comando para registrarlo en ~/.hermes/config.yaml:bash
hermes mcp add muse --command node --args /ruta/absoluta/a/Muse-Chat-MCP/muse-server.mjs
Usa el código con precaución.
• Recarga Hermes: Ejecuta hermes mcp test muse en tu terminal o /reload-mcp dentro de una sesión activa.

2. Usar Muse como proveedor de modelo en Hermes (Proxy OpenAI-compatible)

Si tu objetivo es que Hermes use el modelo de Muse/Meta AI como su motor de razonamiento en lugar de llamarlo como herramienta:
• Levanta un proxy compatible con OpenAI: Herramientas como MetaAI-Free-Hermes-Agent o el modo proxy de Muse-Chat-MCP exponen un endpoint local (ej. http://127.0.0.1:8787/v1).
• Configura custom_providers en ~/.hermes/config.yaml: Agrega el base_url de ese proxy y selecciona el modelo por defecto en Hermes.

Cómo conectar cualquier otro Remote MCP Server a Hermes

Si ya tienes un endpoint HTTP remoto (por ejemplo, un servidor propio, Cloudflare Worker o un gateway como Composio/Arcade) y quieres agregarlo a Hermes como cliente:
1. Por terminal (recomendado):bash
hermes mcp add nombre-servidor --url https://tu-servidor-mcp.com --auth oauth
Usa el código con precaución.
(Si usa Bearer Token en lugar de OAuth, omite --auth oauth y Hermes te pedirá el token para guardarlo en ~/.hermes/.env).
