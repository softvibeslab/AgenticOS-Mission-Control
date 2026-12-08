# Plan — Módulo Playground (Flujos de trabajo · Conexiones · Skills)

**Publicado — 5 dic 2026:** P1 implementado (home, catálogo y borradores por cuenta) y editor manual de P2 implementado (canvas, configuración, conexiones, deshacer/rehacer, persistencia y exportación). Disponible en https://agenticapp.softvibes.cloud/playground. El Copiloto y P3–P5 siguen pendientes; los borradores no ejecutan acciones. Alcance y pruebas: [web/PLAYGROUND.md](web/PLAYGROUND.md).

**Visión:** un nuevo módulo de la App AgenticOS donde el usuario describe, arma, prueba y supervisa automatizaciones — UX tipo Zapier/n8n pero guiado por su nivel de conciencia de IA y con el branding AgenticOS. Es el puente entre el Marketplace (fichas wf-*) y la ejecución real en Hermes.

Referencias analizadas: `App/inspiration/playground/` (10 pantallas de OpenHuman: home de flujos, modal crear, editor React Flow con Copiloto/Manual, paleta de nodos, plantillas Programado/Activado/Bajo demanda, Conexiones) + contenido funcional aportado por Roger (5 dic 2026).

---

## 1 · Estructura del módulo (3 pestañas)

### 1.1 Flujos de trabajo
- Hero: «Pon el trabajo rutinario en piloto automático» + CTAs **Nuevo flujo** / **Explorar flujos**.
- Tres promesas: *Descríbelo con palabras* (el constructor redacta el flujo) · *Ejecuta según un horario* (temporizador, evento o botón) · *Mantén a los humanos al tanto* (aprobación de pasos sensibles).
- Lista de flujos guardados (habilitar/ejecutar/supervisar + ejecuciones recientes).
- **Empezar desde una plantilla**: las plantillas son las fichas `wf-*`/`ec-*` del catálogo — `catalogo.json` es la fuente; cada ficha wf- exporta un `workflow.json` precargado. Badges: Programado / Activado / Bajo demanda.
- **Descubrimientos (Flow Scout)**: sugerencias de Hermes según el grafo del usuario y sus integraciones (equivalente a «Ideas» de Muse). Vacío ⇒ botón «Ejecutar Descubrir».

### 1.2 Editor (el playground)
- Canvas **React Flow** con retícula del brandbook, zoom, undo/redo.
- Panel derecho con dos modos:
  - **Copiloto:** chat «Pide un cambio…» — describe en lenguaje natural y el generador propone/actualiza el grafo (diff visual antes de aplicar).
  - **Manual:** paleta de nodos — *Disparadores* (manual, horario/cron, evento de app, webhook); *Acciones* (Agente, Acción de app vía Composio, Herramienta, Solicitud HTTP, Código, Subflujo, Memoria/Bóveda); *Lógica* (Condición, Selector, Combinar, Dividir, Transformar, Analizador de salida, Deduplicación, Bucle); *Humano* (Aprobación — pasos sensibles pausan y notifican).
- Barra superior: nombre, Guardar, **Ejecutar** (verde), estado de la última ejecución.
- Panel Ejecuciones: timeline por nodo con entrada/salida y logs (JetBrains Mono).

### 1.3 Conexiones
- Hero: «Todo lo que usas, en un solo lugar» + CTAs **Conectar un canal** / **Conectar apps** / **Explorar habilidades**.
- **Conectar apps = Composio OAuth en la nube:** el usuario inicia sesión con su cuenta y Composio gestiona los tokens; sin claves de API de cada app. Requisito: **API key de Composio por usuario** en *Ajustes → Avanzado → Composio* (cifrada en reposo). `entity_id` de Composio = `user_id` de AgenticOS ⇒ las conexiones quedan aisladas por usuario.
- **Conectar un canal:** canales conversacionales (WhatsApp, Telegram, Slack) que hablan con Hermes.
- Control: conceder/revocar por app, ver alcance, última actividad; «Nada se ejecuta sin tu permiso».
- **Habilidades (Skills):** paquetes SKILL.md (markdown, scripts, referencias, plantillas, prompts estilo Hermes). Subpestañas *Instaladas* / *Registro* / *Runner*; instalar desde URL o crear nueva; tabla Nombre·Formato·Alcance·Versión.

## 2 · Modelo de datos

```jsonc
// workflow.json (contrato Playground ↔ Hermes)
{
  "id": "wf-usr-0001", "owner": "user_id", "nombre": "...",
  "origen_ficha": "wf-n3-001",            // si nació de una plantilla del catálogo
  "trigger": {"tipo": "cron|evento|manual|webhook", "config": {}},
  "nodes": [{"id":"n1","tipo":"accion_app","app":"gmail","tool":"GMAIL_FETCH_EMAILS","params":{}},
             {"id":"n2","tipo":"agente","prompt":"...","modelo":"hermes"},
             {"id":"n3","tipo":"aprobacion","canal":"whatsapp"}],
  "edges": [{"from":"n1","to":"n2"},{"from":"n2","to":"n3","cond":"true"}],
  "estado": "borrador|activo|pausado", "version": 1
}
```

Ejecución: la App NO ejecuta — manda el workflow al **runner de Hermes** (VPS) vía MCP AgenticOS; Hermes resuelve cada nodo (Composio para acciones de app, su propio LLM para nodos agente, pausa en nodos de aprobación) y reporta eventos de ejecución que la App muestra en vivo.

## 3 · Guía por nivel de conciencia

| Nivel | Qué ve en el Playground |
|---|---|
| N1 Curioso | Solo plantillas «Bajo demanda» de 1-2 nodos + Copiloto; el canvas se explica solo |
| N2 Con contexto | Plantillas con contexto de su bóveda; nodos Memoria habilitados |
| N3 Autónomo | Disparadores por horario/evento; aprobaciones humanas obligatorias en pasos que publican/envían |
| N4 Ecosistema | Subflujos, multiagente, webhooks; puede publicar sus flujos como plantillas white-label |

## 4 · SPECs

- **PG-01** El Playground consume plantillas desde `catalogo.json` (tipo wf-/ec- con campo nuevo `workflow_json`); una sola fuente de verdad.
- **PG-02** Toda acción de app corre con las credenciales Composio del usuario (`entity_id = user_id`); nunca con una key global.
- **PG-03** Nodo Aprobación obligatorio en flujos que envían a terceros (regla heredada del catálogo N3).
- **PG-04** Flow Scout: sugerencias = reglas de detección de los 7 gaps evaluadas contra el grafo del usuario; cada sugerencia enlaza la escalera `cierra_con`.
- **PG-05** Ejecuciones auditables: log por nodo con timestamp, entrada/salida truncada y costo.
- **PG-06** El Copiloto propone cambios como diff del grafo; nunca aplica sin confirmación.
- **PG-07** UI 100 % brandbook: retícula, placas de cristal, verde solo señal; nodos con iconografía Lucide del brandbook.

## 5 · Prompts para Stitch

**Home Flujos:**
> Dark automation hub for AgenticOS (bg #070B0B, accents only emerald #2EF59B, Inter Tight headers, Spanish copy). Header icon in a rounded dark-green tile, eyebrow "FLUJOS DE TRABAJO", H1 "Pon el trabajo rutinario en piloto automático", paragraph, two buttons: emerald "✨ Nuevo flujo de trabajo", outline "Explorar flujos". Section "LO QUE PUEDES AUTOMATIZAR": 3 outlined cards with icon tiles. Below, "Empezar desde una plantilla": 2-col grid of template cards each with a status chip (Programado/Activado/Bajo demanda with small emerald dot), bold title, gray description, link "Usar plantilla". Minimal, glass borders rgba(195,247,230,.16), radius 16.

**Editor:**
> Node-based workflow editor, dark (#070B0B) with subtle dot grid canvas. Left sidebar: Charla, Flujos de trabajo (active), Conexiones; section EJECUCIONES. Center canvas: 3 connected nodes in vertical chain — trigger node with emerald lightning icon "Disparador · En gmail · new_message", condition node "¿Necesita respuesta?" with true/false pills, action node "Ejecuta acción de app"; nodes are dark glass cards with 1px light border and emerald connection lines ending in dots. Top right: Guardar (outline), Ejecutar (emerald, play icon). Right panel with tabs Copiloto | Manual; Copiloto shows a chat input "Pide un cambio…". Spanish. No blue, no purple — emerald only.

**Conexiones:**
> Connections page, same AgenticOS dark system. Eyebrow "CONEXIONES", H1 "Todo lo que usas, en un solo lugar", paragraph, buttons "🔌 Conectar un canal" (emerald), "🧩 Conectar apps", "✨ Explorar habilidades". Grid of connected-app rows: app icon in glass tile, name, status pill "Conectado" with emerald dot, toggle, "Revocar" link. Banner card: "Cada usuario usa su propia API key de Composio — Ajustes → Avanzado → Composio". Spanish.

## 6 · Stack y fases

Stack: React + React Flow + Zustand; estilos con los tokens del brandbook; backend: endpoints del MCP AgenticOS + runner Hermes (cola + estado por ejecución en el VPS).

| Fase | Entregable |
|---|---|
| P0 | Spec UI en Stitch + validación con Roger |
| P1 | Home Flujos + plantillas desde catalogo.json (solo lectura) |
| P2 | Editor canvas + Copiloto (generar grafo desde texto) |
| P3 | Runner Hermes + ejecuciones en vivo + aprobaciones |
| P4 | Conexiones Composio por usuario (OAuth + API key en Ajustes) |
| P5 | Flow Scout (gaps → sugerencias) + Skills |
