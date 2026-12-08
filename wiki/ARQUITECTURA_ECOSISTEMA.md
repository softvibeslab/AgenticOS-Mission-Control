# Arquitectura del ecosistema AgenticOS — App · Hermes · Muse · Composio

> Wiki interna Softvibes · v1 · 5 dic 2026
> Diagramas interactivos (archify): [ecosistema-agenticos.html](diagramas/ecosistema-agenticos.html) · [catalogo-dataflow.html](diagramas/catalogo-dataflow.html)

## 1 · Principio rector

Un solo usuario, una sola identidad, un solo cerebro — tres superficies (App, Muse, Hermes) que se reparten el trabajo según lo que cada una hace mejor. Hermes es la guía y el interlocutor; Muse es la mano rápida con 53 conectores; la App es la ruta y el tablero.

## 2 · Identidad única (el cimiento)

- **Fuente de verdad:** Google OAuth. El `sub` de Google es el **`user_id` canónico** en todo el ecosistema (estable, no cambia aunque cambie el email).
- **Tabla de identidades** (en el VPS): `user_id (google_sub)` · email · `muse_link_token` · `composio_entity_id` (= user_id) · fecha de consentimiento · nivel verificado.
- **Vinculación con Muse:** al instalar el MCP de AgenticOS en Muse, el usuario pega un **código de vinculación** de un solo uso (lo genera la App tras login con Google). El MCP lo canjea y desde entonces cada sesión MCP de ese Muse viaja con el `user_id`. Así resolvemos que «Muse me envíe el id del usuario» sin depender de que Muse exponga identidad propia.
- **Primer contacto = nacimiento del cerebro:** la primera llamada MCP con un `user_id` nuevo crea su bóveda/grafo (namespace aislado por usuario).

## 3 · MCP AgenticOS (el conmutador)

Servidor MCP (HTTP streamable + bearer token) en el VPS. Tools v1:

| Tool | Para qué |
|---|---|
| `diagnostico_nivel` | aplica la rúbrica 0–7 y devuelve nivel provisional |
| `mis_casos_de_uso` | ranking de 4 tarjetas (reglas de gaps × grafo del usuario) |
| `boveda_guardar` / `boveda_buscar` | memoria del usuario (grafo) |
| `catalogo_ficha` / `catalogo_buscar` | lee catalogo.json |
| `workflow_ejecutar` / `workflow_estado` | manda un workflow al runner de Hermes |
| `mision_actualizar` | reporta avance de misión a la App |
| `sugerencias_pendientes` | **bandeja de salida** → bidireccionalidad |

**Bidireccional sin trucos:** MCP es petición-respuesta; el «push» hacia Muse se modela como *bandeja*: Hermes deposita ideas/resultados (`sugerencias_pendientes`) y Muse las recoge al inicio de cada conversación o con un workflow programado de Muse. En la App sí hay push real (SSE/WebSocket).

## 4 · Ruteo de integraciones — Muse vs Composio

| Caso | Camino | Por qué |
|---|---|---|
| Leer/responder Gmail, IG, FB, Calendar en conversación | **Muse nativo** | ya conectado, UX de 2 clics |
| Workflow programado (digest 7am, cobranza, radar) | **Composio vía Hermes** | corre sin que el usuario abra nada |
| Apps que Muse no tiene (2Chat, Firecrawl, Maps…) | **Composio** | catálogo de 1,000+ apps |
| Acción puntual pedida desde la App | **Composio vía Hermes** | la App no guarda tokens de apps |

Regla práctica: *lo conversacional vive en Muse; lo autónomo vive en Hermes+Composio*. Hermes decide el camino y lo explica al usuario («esto te conviene conectarlo en Muse, esto acá»).

- **Composio multiusuario:** cada usuario registra su **API key de Composio** (Ajustes → Avanzado → Composio, cifrada en reposo) y sus connected accounts se crean con `entity_id = user_id`. Cero mezcla de credenciales entre usuarios.

## 5 · Privacidad y cumplimiento (México)

- **Aviso de privacidad** (LFPDPPP) en App y en el flujo de vinculación del MCP: qué datos, para qué, con quién (Composio/Google como encargados), derechos **ARCO** y revocación.
- **Consentimiento por canal/app:** panel Conexiones con conceder/revocar granular; revocar borra tokens (Composio `delete connected account`) y marca el grafo.
- **Minimización:** la bóveda guarda resúmenes y hechos, no buzones completos; logs de ejecución truncan payloads; retención definida (90 días logs).
- **Human-in-the-loop:** nada se publica/envía a terceros sin aprobación explícita (SPEC heredado del catálogo y del Playground PG-03).
- **Cifrado:** API keys y tokens cifrados en reposo (libsodium/age) y TLS en tránsito; respaldo cifrado del grafo por usuario.

## 6 · Escalabilidad

- MCP y runner **stateless** detrás de nginx; estado en disco/DB por `user_id` (fácil de shardear).
- Cola de ejecuciones (una por usuario, con límites por plan Free/Premium) — evita que un workflow pesado bloquee a otros.
- Perfiles Hermes: pool de workers con el perfil cargado por contexto de usuario (no un proceso por usuario).
- catalogo.json versionado: las superficies cachean con ETag; el dashboard sigue siendo la torre de control editorial.

## 7 · SPECs de arquitectura

- **ARQ-01** `user_id = google_sub` en todas las superficies; prohibido crear ids paralelos.
- **ARQ-02** Vinculación Muse↔MCP por código de un solo uso con expiración (10 min).
- **ARQ-03** Toda tool MCP exige bearer + `user_id` resuelto; sin token ⇒ solo `catalogo_buscar` (público).
- **ARQ-04** `entity_id` de Composio = `user_id`; API key por usuario, cifrada, nunca en logs.
- **ARQ-05** Bidireccionalidad Muse = patrón bandeja (`sugerencias_pendientes`); App = SSE.
- **ARQ-06** Acciones hacia terceros pasan por nodo de aprobación salvo opt-in explícito por flujo.
- **ARQ-07** Borrado de cuenta = borrar grafo + revocar todas las connected accounts + log de auditoría.

## 8 · Roadmap sugerido

1. **M1 — Identidad:** login Google en App + tabla identidades + código de vinculación (semana 1).
2. **M2 — MCP v1:** tools de bóveda + catálogo + diagnóstico, desplegado en VPS (semanas 1-2).
3. **M3 — Composio por usuario:** Ajustes → Avanzado, entity por user, primer workflow real E2E (semana 3).
4. **M4 — Bandeja bidireccional + Flow Scout** (semana 4).
5. **M5 — Cumplimiento:** aviso de privacidad, panel de consentimientos, borrado (paralelo, antes del lanzamiento público).
