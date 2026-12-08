# Plan — Agente AgenticOS en la App (chat central) + Squad de marketing en Hermes

> v1 · 5 dic 2026 · Análisis, diseño, implementación, SPECs y SOULs. Anclado en lo que ya existe: la app Next.js (`App/web/`, rutas `/inicio /ruta /boveda /playground /marketplace /perfil /onboarding`, tabla `member_context` con consentimiento versionado), el puente MCP↔Hermes (`enviar_tarea/consultar_tarea/obtener_resultado/cancelar_tarea`), la arquitectura del ecosistema (`wiki/ARQUITECTURA_ECOSISTEMA.md`: ARQ-01 user_id, bandeja `sugerencias_pendientes`, SSE) y el playbook Softvibes publicado en `softvibeslab/SoftvibesSites` (público: templates por nicho + /chamba).

---

## 1 · Análisis — qué estamos construyendo y por qué

**El problema:** hoy el contexto del usuario entra por una entrevista estática de 5 pasos; el análisis de presencia digital, la estrategia y el contenido viven en el playbook Softvibes pero nadie los ejecuta para el usuario de la app; y la app no tiene una voz que lo guíe.

**La solución (3 piezas que se alimentan entre sí):**

1. **Squad de marketing en Hermes (3 perfiles):** dos consejeros de metodología + un analista-orquestador que genera análisis/estrategia/contenido con solo página + redes + nombre + descripción.
2. **Agente AgenticOS en la app (módulo de chat):** la interfaz conversacional que recoge el input del usuario, le presenta los entregables del squad para **validarlos**, detecta GAPs preguntando, y controla la app (navegación por deeplinks internos).
3. **El ciclo 10/80/10:** 10% input humano (entrevista + URLs) → 80% IA (squad genera) → 10% feedback humano (validación guiada por el agente) → ese feedback es el nuevo 10% de input. Cada vuelta refina el contexto de la bóveda.

**Mapeo a design thinking** (el proceso del agente ES design thinking continuo):

| Fase | En el producto |
|---|---|
| Empatizar | Entrevista conversacional + análisis de huella digital del squad |
| Definir | El analista redacta el problema central (gaps + fugas con evidencia) |
| Idear | Estrategia de marketing + pilares de contenido (consejeros) |
| Prototipar | Landing demo + parrilla + casos del catálogo sugeridos |
| Probar | El usuario valida en el chat; el feedback re-entra como contexto |

**Restricciones heredadas** (de `validacionhermes.md` — respetarlas, no prometer de más):
- Nada de grafo compartido entre usuarios: un contexto versionado por cuenta (`member_context`).
- No marcar nada como "sincronizado/conectado" sin prueba autenticada.
- Interpolación segura (textContent/escape) antes de meter contexto real al DOM — el chat renderiza markdown saneado, nunca HTML crudo del modelo.
- La delegación multi-agente en Hermes tiene presupuesto limitado ("Delegation budget exhausted"): el diseño del squad NO depende de delegación nativa en vivo — ver §3.

## 2 · Arquitectura

```
Usuario ── chat ──► Agente AgenticOS (app)
                      │  lee/escribe member_context + bóveda (API propia)
                      │  navega la app (registro de rutas)
                      ▼
               Orquestador (MCP AgenticOS)
                      │  enviar_tarea(perfil, payload)          [puente Hermes ya existente]
                      ▼
        Hermes VPS ── perfil squad-analista  ◄─ consejero: squad-metodo-softvibes
                      (orquesta y centraliza)  ◄─ consejero: squad-metodo-contenido
                      │
                      ▼ entregables versionados a la bóveda del user_id
        analisis/v1 · estrategia/v1 · pilares/v1 · parrilla/v1 · landing/v1(html)
                      │
                      ▼ sugerencias_pendientes (bandeja) ──► Muse (cuando el usuario la vincule)
```

- **Identidad:** todo viaja con el `user_id` (sub de Google, ARQ-01). El squad jamás ve datos de otro usuario.
- **Entrega:** el analista NO escribe directo en la app; entrega un paquete JSON (contrato §5) que el orquestador guarda en la bóveda. La app lee la bóveda. Muse recibe lo suyo por la bandeja (patrón ya decidido, ARQ-05).
- **Validación humana:** nada de lo generado se marca `validado` hasta que el usuario lo confirme en el chat (regla heredada del playbook: publicar requiere "sí").

## 3 · El squad en Hermes (3 perfiles + el agente de la app)

Los SOULs viven en [`App/hermes/squad/`](hermes/squad/). Resumen:

| Perfil | Rol | Base de conocimiento |
|---|---|---|
| `squad-metodo-softvibes` | Consejero de metodología Softvibes: fugas verificables, benchmark, tiers, QA del playbook | repo público `softvibeslab/SoftvibesSites` (playbook-mvp/: PLAN_TEMPLATES_NICHOS, templates/, skills de /chamba) |
| `squad-metodo-contenido` | Consejero del Método Definitivo Para Crear Contenido: 4×4 pilares/tópicos, 16 secciones, parrilla | `marketing/04_metodo_contenido/` (ya ingerido; fuente original: Notion de LC Solarte) |
| `squad-analista` | **El que ejecuta y orquesta.** Recibe página+redes+nombre+descripción → investiga → consulta a los 2 consejeros → entrega el paquete completo | Los dos anteriores + esquemas (`templates/esquemas/`) |
| `agente-app` (AgenticOS) | La voz de la app: entrevista, validación, GAPs, navegación. NO genera análisis — los pide | Contexto del usuario + catálogo + misiones |

**Cómo "consulta" el analista a los consejeros sin depender de delegación nativa** (que hoy truena por presupuesto): dos modos, en orden de preferencia:
- **Modo A (robusto, v1):** los consejeros no corren en vivo — su conocimiento se compila como **contexto inyectado** al analista (sus SOULs incluyen el digest de su metodología). Un solo turno de Hermes por tarea. Barato y determinista.
- **Modo B (vivo, v2):** el analista llama `enviar_tarea` a los otros perfiles cuando el runtime lo permita (preguntas puntuales: "¿este hallazgo pasa el estándar de evidencia S01-S07?").

El dictamen de validación ya advirtió que el canal del squad no está probado: v1 arranca en Modo A sí o sí.

## 4 · Módulo de chat — diseño

### 4.1 Entrada y botón central
- **Botón central del nav inferior:** circular, elevado sobre la barra (patrón docked-FAB), con la mascota. La barra queda `Inicio · Mi ruta · [🔮 Agente] · Playground · Marketplace`; **Mi bóveda** sale de la barra y se vuelve: card principal en Inicio + sección en Perfil + destino frecuente del agente ("tu bóveda es mi oficina"). Racional: el agente ES la puerta conversacional a la bóveda. (Alternativa conservadora: barra de 6 huecos con FAB al centro y bóveda en la posición 4 — decidir en diseño.)
- **Efecto lámpara mágica:** al tocar, el popup emerge desde el botón con `transform-origin` en el FAB: escala desde 0.1 + leve estiramiento vertical (`scaleY` adelantado 40ms a `scaleX`) + blur que se disipa, 320ms `cubic-bezier(.2,.9,.3,1.2)`; al cerrar, el chat "se absorbe" de vuelta al botón (reversa a 240ms) y la mascota hace un micro-bounce. Respeta `prefers-reduced-motion` (fade simple).

### 4.2 La conversación (UI tipo WhatsApp/Telegram)
- Burbujas propias/del agente, estado del agente en el header (🟢 listo · ✍️ escribiendo · 🔄 "trabajando en tu análisis, ~N min" cuando hay tarea en Hermes), hora, scroll infinito del historial (persistido por cuenta).
- **Adjuntos:** imagen, audio, PDF, docx/xlsx, enlaces (límites: 25 MB por archivo; validación de tipo en servidor; todo entra a la bóveda como material del usuario, con el mismo consentimiento versionado del onboarding).
- **Notas de voz:** grabar, mandar, y el agente transcribe (Whisper en servidor) — responde al texto transcrito y guarda el audio como adjunto.
- **Bubbles de sugerencia (no intrusivas):** máximo 3 chips arriba del input, contextuales a la pantalla desde la que se abrió el agente y al estado del usuario ("Valida tu análisis", "¿Qué es un MCP?", "Mi siguiente misión"). Desaparecen al empezar a escribir.
- **Chips de acción en respuestas:** cuando el agente ofrece llevarte a algún lado, la respuesta trae un botón ("Ir a Mi ruta →"), no un enlace suelto.

### 4.3 Navegación: cómo "controla" la app (la decisión)
Evalué 3 opciones: (a) deeplinks crudos `agenticos://…` en el texto, (b) function-calling libre sobre el router, (c) **protocolo de acciones con registro de rutas (elegida)**:

- El agente responde `{texto, acciones[]}` donde cada acción es `{tipo:"navegar", destino:"ruta.mision", params:{id:"M-CON-1"}}`.
- La app tiene un **registro de destinos** (allowlist): `inicio`, `ruta`, `ruta.mision(id)`, `boveda`, `boveda.doc(id)`, `playground`, `playground.flujo(id)`, `marketplace`, `marketplace.ficha(id)`, `perfil`, `perfil.conexiones`, `onboarding.consulta`, `instalar.muse`, `conecta-muse`. Nada fuera del registro se ejecuta (se muestra como texto plano).
- Ventajas: imposible que el modelo invente rutas o abra URLs externas; testeable; los mismos destinos sirven después para notificaciones push y para el scheme externo `agenticos://` (v2, cuando haya app instalable).

### 4.4 "Cuéntame tu proyecto" → modo consulta
- La entrevista de 5 pasos **se conserva** como vista de consulta/edición del contexto confirmado (`/onboarding` → "Tu contexto", solo lectura + editar campo por campo).
- El botón **"Empezar entrevista" ahora abre el agente** con el flujo `entrevista`: mismas preguntas obligatorias (nombre preferido, zona horaria, proyecto, objetivo, tarea) pero conversacionales, una por mensaje, con el mismo aviso de consentimiento ANTES de persistir (el agente no guarda nada si no hay autorización — mismo contrato de `/api/context`).
- Al terminar la entrevista el agente pide lo que destraba al squad: **página web + redes + descripción corta** → dispara la primera tarea al analista.

### 4.5 SOUL evolutivo por nivel
El SOUL completo está en `hermes/squad/SOUL_AGENTE_APP.md`. La matriz:

| Nivel | Tono | Comportamiento |
|---|---|---|
| N1 Curioso | Muy empático, descriptivo, cero jerga (toda sigla se explica) | Celebra pasos chicos; sugiere UNA cosa a la vez; usa analogías |
| N2 Con contexto | Empático-práctico | Referencia su contexto ("como tu objetivo es X…"); introduce términos con definición |
| N3 Autónomo | Colega directo | Habla de métricas y automatización; propone 2-3 opciones con trade-offs |
| N4 Ecosistema | Socio estratégico | Conciso, números primero; habla de white-label, delegación, escala |

Invariantes en todos los niveles: termina cada intervención con **una pregunta** (iteración y sinergia); aplica 10/80/10 explícitamente ("esto lo generé yo — dime qué ajustar"); nunca inventa datos de la app; nunca pide contraseñas ni datos sensibles (refuerza el aviso que ya muestra la entrevista).

## 5 · Contratos de datos

```jsonc
// Tarea al squad (orquestador → Hermes enviar_tarea, perfil squad-analista)
{ "user_id": "…", "tarea": "analisis_completo",
  "input": { "nombre": "…", "descripcion_corta": "…", "web": "https://…",
             "redes": {"instagram": "…", "facebook": "…", "tiktok": "…", "maps": "…", "linkedin": "…", "youtube": "…"} },
  "nivel_usuario": 1, "idioma": "es" }

// Paquete de entrega (analista → bóveda, un doc por clave, versionados)
{ "analisis/v1":   { /* esquema templates/esquemas/analisis.schema.json: nicho_detectado, avatar_probable, hallazgos[gap_ref], inventario_activos, cifras_reales */ },
  "estrategia/v1": { "posicionamiento": "…", "embudo": [...], "quick_wins": [...], "kpis": [...] },
  "pilares/v1":    { "pilares": [4], "topicos": {"pilar": ["…×4"]} },          // método 4×4
  "parrilla/v1":   { "semanas": [{ "dia": "…", "pilar": "…", "formato": "…", "gancho": "…" }] },
  "estado": "borrador",            // → "validado" solo tras el sí del usuario en el chat
  "fuentes": ["url+fecha de cada cifra"], "pendientes": ["[PENDIENTE] …"] }
```

Reglas del playbook heredadas al squad (no negociables): solo material público · `[PENDIENTE]` en vez de inventar · toda cifra con fuente y fecha · nada se publica ni se envía sin "sí" explícito del usuario.

## 6 · SPECs

- **AGT-01** El agente solo navega destinos del registro (allowlist); acciones fuera del registro se degradan a texto.
- **AGT-02** Todo render del chat es markdown saneado (sin HTML crudo del modelo) — cierra el hallazgo de innerHTML del dictamen.
- **AGT-03** El agente no persiste contexto sin la autorización versionada vigente (mismo contrato `consent_version` de `/api/context`); si no hay consentimiento, conversa pero no guarda y lo dice.
- **AGT-04** Entregables del squad nacen `borrador` y solo el usuario (en el chat o en la bóveda) los pasa a `validado`. El agente nunca auto-valida.
- **AGT-05** El SOUL es evolutivo: el tono se selecciona por `nivel` del usuario en runtime; los invariantes (pregunta final, 10/80/10, no inventar, privacidad) aplican en todos los niveles.
- **AGT-06** Cada intervención del agente termina con exactamente una pregunta clara (salvo despedidas explícitas del usuario).
- **AGT-07** El squad corre con `user_id` y solo lee/escribe la bóveda de ese usuario; las tareas viajan por el puente existente (`enviar_tarea`…) con timeout y estado visible en el chat.
- **AGT-08** v1 del squad = Modo A (conocimiento de consejeros compilado en el analista); el Modo B (delegación viva) se activa solo cuando una prueba E2E lo demuestre estable.
- **AGT-09** Adjuntos: validación de tipo/tamaño en servidor, antivirus-lite (magic bytes), y entran a la bóveda con la misma política de consentimiento; audios se transcriben y el texto es lo que ve el modelo.
- **AGT-10** Las sugerencias (bubbles) son máximo 3, contextuales, descartables, y nunca interrumpen con modales.
- **AGT-11** El botón central y el popup cumplen el brandbook (cristal, verde señal, sin otros colores de luz) y `prefers-reduced-motion`.
- **AGT-12** GAP-detection: el agente pregunta por gaps con base en reglas del catálogo (`gap-001…007`) contra el contexto real; cada gap confirmado se registra con evidencia (qué dijo el usuario) para el motor de misiones.

## 7 · La mascota — 5 propuestas (brandbook: prohibidos robots humanoides y luces de otro color)

Las 5 nacen del lenguaje del brandbook (cristal esmerilado, nodos, anillo-palomita, Verde Agente #2EF59B). Prompt base común: *"dark cinematic 3D render, matte black and frosted glass character, soft emerald neon edge light (#2EF59B), reflective black floor, premium minimal tech, no text, no letters, not humanoid"*.

| # | Nombre | Concepto | Por qué funciona | Riesgo |
|---|---|---|---|---|
| 1 | **Orbe** | Esfera de cristal esmerilado con un anillo orbital verde que se inclina según el estado (escuchando/pensando/celebrando); un solo "ojo" de luz suave | Deriva directa del isotipo; imposible que desentone; anima fácil en Lottie/CSS | El más seguro pero el menos "mascota": menos apego emocional |
| 2 | **Axo** | Ajolote estilizado de cristal oscuro, branquias como 6 líneas de conexión terminadas en nodos verdes que pulsan | Identidad mexicana/LATAM instantánea; el ajolote *regenera* (= tu negocio se regenera con IA); adorable sin ser infantil | Hay que modelarlo bien o se ve juguete; cuidar que no compita con otras marcas con ajolote |
| 3 | **Lumen** | Luciérnaga geométrica: cuerpo de placa de cristal facetada, abdomen = nodo Verde Agente que respira; antenas = dos líneas de conexión | "La que ilumina el camino" encaja con Mi ruta y las misiones; el pulso de luz es el indicador de estado natural | De noche/dark funciona perfecto; en marketing claro pierde fuerza |
| 4 | **Kolibrí** | Colibrí low-poly de cristal ahumado; las alas al batir dibujan estelas-líneas con nodos en las puntas | Mensajero veloz entre mundos (= entre tus apps y agentes); movimiento señorial para el efecto lámpara | El batido de alas es caro de animar bien; quieto pierde identidad |
| 5 | **Djinn** | Wisp/genio abstracto: voluta de luz esmeralda con gradiente a cristal, sin cara salvo dos puntos de luz; literalmente *sale del botón* como humo de lámpara | Refuerza 1:1 el efecto lámpara mágica pedido; "concede deseos" = pide y el agente lo hace; ultraflexible de animar (es un shader) | Abstracto: a algunos usuarios no les dirá nada; cuidar que no parezca fantasma |

**Recomendación:** **Axo** como mascota de marca (apego + identidad LATAM + narrativa de regeneración) con el **efecto Djinn** como animación de apertura (el Axo se materializa desde una voluta de luz verde al abrir el popup). Plan B seguro: Orbe.

Prompts específicos listos para generar en `hermes/squad/SOUL_AGENTE_APP.md` §Mascota (los 5, con variaciones de pose/estado).

## 7b · Prompts para Stitch

**P1 — Menú inferior con FAB central del agente:**
> Mobile app bottom navigation bar for AgenticOS, dark premium system (bg #070B0B, surfaces #111817, glass borders rgba(195,247,230,.16), emerald #2EF59B as the ONLY accent, Inter font, Spanish labels). Five slots: Inicio (home icon), Mi ruta (route icon), CENTER: a raised circular floating action button (64px) docked into a notch of the bar, frosted dark glass with a soft emerald glow ring, containing a cute mascot avatar (small axolotl made of dark frosted glass with glowing emerald gill-lines) — no label under it; then Playground (workflow icon), Marketplace (store icon). Inactive items gray #8E9C98, active item emerald with small dot indicator. Subtle top border on the bar, safe-area padding. 390px width.

**P2 — Popup del chat (vista principal):**
> Full-height chat overlay for a mobile app agent, WhatsApp/Telegram-like but dark premium AgenticOS style (bg #070B0B, bubbles on #111817, emerald #2EF59B accents only, Inter, Spanish). Header: mascot avatar (glass axolotl) with status dot and text "Agente AgenticOS · 🟢 listo", close (chevron-down) button right. Conversation: agent bubbles left (dark glass, 16px radius, thin light border) with timestamps, one agent bubble ends with an inline action chip button "Ir a Mi ruta →" (outlined emerald pill); user bubbles right (slightly lighter surface). One agent message shows a mini progress card: spinner + "Trabajando en tu análisis · ~4 min". Above the input: 3 small dismissible suggestion chips in a horizontal row ("Valida tu análisis", "¿Qué es un MCP?", "Mi siguiente misión") — subtle, low-contrast. Input bar: plus (attach) icon, rounded text field "Escríbele al agente…", microphone icon, emerald send button. 390×844.

**P3 — Estado entrevista (conversación guiada):**
> Same chat overlay, interview mode: agent asks one question per bubble ("¿Cómo te gusta que te llamen?"), below it a soft consent banner card (amber/olive tone, small text "Autorizo guardar estas respuestas…" with a checkbox and link "Leer aviso de privacidad"), progress indicator "Paso 1 de 5" as a thin emerald segmented bar under the header. User reply bubble and the agent's follow-up ending with a question. Keep everything else identical to the main chat. Spanish.

**P4 — Apertura lámpara mágica (3 frames):**
> Three-frame storyboard, same dark AgenticOS mobile screen: (1) bottom nav with the round mascot FAB glowing; (2) a swirling volute of emerald light smoke rising from the FAB, chat panel at 30% scale emerging from it with motion blur; (3) full chat overlay open, mascot settled in the header with a tiny sparkle. Transform origin at the FAB, premium genie-from-lamp feel, emerald light only, no text labels needed.

**P5 — Adjuntos y nota de voz:**
> Same chat overlay: bottom sheet open over the input with attach options in a 2×3 grid of glass tiles (Fotos, Archivo, Audio, Cámara, Enlace, Bóveda) each with icon and Spanish label; in the conversation above, one user bubble shows an attached PDF card (file icon, name, size) and another shows a voice note player (play button, emerald waveform, 0:42) with the agent's reply quoting the transcription in italics. Dark AgenticOS system, emerald only.

## 8 · Fases de implementación

| Fase | Entregable | Depende de |
|---|---|---|
| G0 | Mascota elegida + 4 poses (reposo, escuchando, trabajando, celebrando) + FAB central con efecto lámpara | decisión §7 |
| G1 | Popup de chat UI (burbujas, estado, historial persistido, bubbles de sugerencia) con respuestas aún scripted | — |
| G2 | Agente conversacional real (SOUL_AGENTE_APP) + protocolo de acciones + registro de rutas (AGT-01) | G1 |
| G3 | Entrevista conversacional (reemplaza el CTA; la de 5 pasos queda como consulta) + consentimiento | G2 |
| G4 | Squad v1 en Hermes (Modo A): perfil squad-analista con los 3 SOULs compilados; prueba manual con 1 usuario real (Roger) vía `enviar_tarea` | SOULs |
| G5 | Ciclo completo: entrevista → tarea → paquete en bóveda → validación en chat → GAPs → misión sugerida | G3+G4 |
| G6 | Adjuntos + notas de voz (transcripción) + bandeja a Muse | G5 |

**Prueba de fuego de G4 (antes de tocar la app):** mandarle al analista por `enviar_tarea` el caso de un negocio real ya conocido (p. ej. Cisne Negro: web + IG + Maps + descripción) y comparar su paquete contra el análisis humano del repo. Si el squad no iguala el estándar de evidencia, se ajustan SOULs, no código.
