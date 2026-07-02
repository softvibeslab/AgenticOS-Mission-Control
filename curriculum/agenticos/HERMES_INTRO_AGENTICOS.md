# Hermes intro — AgenticOS by SoftvibesLab

## Para qué sirve Hermes en AgenticOS

Hermes es el puente entre “la IA me contestó” y “la IA hizo trabajo real”.

Un chat normal te ayuda a pensar.
Hermes puede usar herramientas: archivos, terminal, navegador, skills, memoria, MCPs, kanban y automatizaciones.

En la metodología Softvibes:

Idea → Prompt → Prototipo → Agente → Sistema → Negocio

Hermes vive principalmente en las fases:

- Prototipo: convertir una idea en entregables.
- Agente: ejecutar workflows con herramientas.
- Sistema: coordinar tareas, memoria, perfiles, automatizaciones y canales.

---

# Mapa simple

## 1. Profile

Un profile es una identidad operativa aislada.

Ejemplo:

- `agenticos-skool`: opera la comunidad, curso, contenido y kanban.
- `rovi-flow-bot`: opera leads, seguimiento y reportes.

Cada profile puede tener:

- Config propia.
- Skills propias.
- Memoria propia.
- Gateway propio.
- Variables `.env` propias.

Comandos útiles:

```bash
hermes profile list
hermes profile show agenticos-skool
hermes -p agenticos-skool
```

En esta máquina también existe alias:

```bash
agenticos-skool
```

---

## 2. Skills

Una skill es conocimiento operativo reutilizable.

No es solo documentación. Es una forma de enseñarle a Hermes cómo hacer un tipo de trabajo con tus reglas.

Ejemplos útiles para AgenticOS:

- `agenticos-skool-operator`: contexto del proyecto.
- `hermes-agent`: cómo configurar y usar Hermes.
- `native-mcp`: cómo conectar MCPs.
- `kanban-worker`: cómo operar tareas del tablero.
- `youtube-content`: convertir transcripts en contenido.
- `humanizer`: pulir tono.

Comandos útiles:

```bash
hermes skills list
hermes skills search mcp
hermes -s agenticos-skool-operator
```

---

## 3. Tools / Toolsets

Los toolsets son grupos de herramientas que Hermes puede usar.

Toolsets clave:

- `file`: leer, escribir y editar archivos.
- `terminal`: correr comandos.
- `browser`: interactuar con páginas web.
- `web`: búsqueda e investigación.
- `kanban`: coordinar tareas multiagente.
- `cronjob`: automatizaciones programadas.
- `messaging`: enviar mensajes por canales conectados.

Comandos útiles:

```bash
hermes tools list
hermes tools
hermes tools enable file
hermes tools enable terminal
```

Nota:
Los cambios de tools normalmente requieren nueva sesión o `/reset`.

---

## 4. MCP

MCP significa Model Context Protocol.

En simple:

MCP es como conectar “apps externas” a tu agente con un estándar común.

Ejemplos:

- Filesystem MCP: archivos.
- Playwright MCP: navegador.
- Google Workspace MCP: Docs, Sheets, Calendar.
- Notion MCP: bases de conocimiento.
- GitHub MCP: issues, repos, PRs.

Comandos útiles:

```bash
hermes mcp list
hermes mcp add NAME --command COMMAND --args ARG1 ARG2
hermes mcp test NAME
hermes mcp configure NAME
```

Regla práctica:

No conectes 20 MCPs desde el día uno. Conecta solo lo que el workflow necesita.

---

## 5. Kanban

El kanban convierte intención en ejecución multiagente.

Sirve para:

- Crear tareas.
- Asignarlas a profiles.
- Dejar handoffs.
- Bloquear cuando falta decisión humana.
- Ver qué está en progreso.

Comandos humanos útiles:

```bash
agenticos-skool kanban list --board agenticos-skool
agenticos-skool kanban stats --board agenticos-skool
agenticos-skool kanban show t_ID --board agenticos-skool
```

Dentro de una tarea, el agente usa herramientas `kanban_*`, no el CLI.

---

# Demo mínima: crear un agente de contenido con Hermes

Objetivo:

Que Hermes tome una idea y la convierta en un paquete de publicación.

Ejemplo de uso en CLI:

```bash
agenticos-skool -s agenticos-skool-operator chat -q "Convierte esta idea en un paquete de publicación: los agentes no son bots, son compañeros de trabajo digitales. Entrega ángulo, hook, guion, prompt visual, caption y CTA."
```

Resultado esperado:

- Ángulo claro.
- Hook.
- Guion corto.
- Prompt visual.
- Caption.
- CTA a curso/comunidad.

Siguiente evolución:

Guardar ese output como archivo, crear una tarea kanban y conectarlo a un ritual semanal.

---

# Checklist para explicar Hermes en clase

- [ ] Hermes no es solo chat: es IA con herramientas.
- [ ] Profile = identidad operativa aislada.
- [ ] Skill = conocimiento/procedimiento reutilizable.
- [ ] Toolset = capacidad concreta.
- [ ] MCP = conexión estándar a apps/herramientas externas.
- [ ] Kanban = coordinación de trabajo multiagente.
- [ ] Cron = automatización programada.
- [ ] Gateway = Hermes en Telegram/WhatsApp/Discord/etc.

---

# Frase para la clase

ChatGPT es una conversación.
Hermes es una estación de trabajo.
Un ecosistema agentic es una operación completa.
