# AgenticOS · Guiones y prompts de video

Basado en el análisis de `AgenticOS-Skool/multimedia/` (6 videos y 12 imágenes; hojas de contacto y transcripciones en `skool_agency/hermes-mifa/agenticvibes-site/video/_analisis/`). **Solo AgenticOS:** sin Sales Academy, sin aisales, sin su app ni sus personajes.

---

## 0. Biblia de marca (para que todo se vea de la misma familia)
| Elemento | Regla |
|---|---|
| Nombre | **AgenticOS** · «by Softvibes» en pequeño |
| Mensaje madre | **Personas e IA trabajando juntas.** No reemplaza personas; les quita lo repetitivo |
| Frase de marca | «Primero la tarea. Después el agente.» |
| Garantía | Los agentes leen y proponen; **lo sensible lo aprueba una persona** |
| CTA comunidad | **agenticos.club** · «Comenta AGENTES» para la guía |
| Paleta video | Fondo `#05070D`, cian `#67E8F9`, interiores cálidos (terracota, madera) con hologramas cian |
| Paleta redes | Lima `#C6FF3D` sobre negro, tipografía condensada bold (Anton o Bebas Neue) y franjas diagonales |
| Talking head | Camisa negra, lentes de armazón oscuro, reloj plateado, micrófono de solapa. Tres sets: oficina alta con cuadro de arte, rooftop con alberca y oficina frente al mar |
| Subtítulos | Reels: cinéticos palabra por palabra (blanco y la palabra clave en lima). Videos largos: lower-third blanco |
| Honestidad | Todo lo que no sea producto real lleva **«Ejemplo ilustrativo»** en una esquina (como en tu video del 28-sep). Nada de UIs generadas con IA que tengan texto: salen deformadas |
| Formatos | Reels y TikTok 9:16 (1080×1920); YouTube o demo 16:9 (1920×1080) |

**Antes de publicar, dos decisiones de marca:**
1. «AgenticOS» también lo usan agenticos.com (EE. UU.) y agenticos.mx (InnovaBlack, México). En redes no es grave; en una solicitud formal o una marca registrada, sí.
2. El sitio para los créditos dice hoy **AgenticVibes**. Si el video de demo (V1) dice AgenticOS, conviene que el sitio también lo diga, por ejemplo «AgenticOS by Softvibes». Dímelo y lo cambio en un paso.

---

## 1. Flujo de producción (el mismo que usaste, ordenado)
1. **Guion:** de esta guía; lee en voz alta y recorta hasta que respire.
2. **Voz:** tu voz real o tu clon de voz (con tu consentimiento). *No puedo evaluar audio: escúchalo tú.*
3. **Talking head:** grabado o avatar sobre los sets del §7.1, con el vestuario fijo.
4. **B-roll:** imagen clave con los prompts del §7.2 → animación con los prompts de movimiento (Kling, Veo, Higgsfield o ComfyUI).
5. **Gráficos ilustrativos:** tarjetas animadas oscuras con cian (estilo «Antes de ejecutar» o «De fuentes dispersas a contexto»), hechas en HTML, Canva o After Effects. Nunca generadas con IA.
6. **Edición:** subtítulos, música, CTA y la etiqueta «Ejemplo ilustrativo» donde corresponda.
7. **Control de calidad:** ver la lista del §8.

---

## 2. V1 · Demo de producto (16:9 · ~100 s) · para la web, YouTube y solicitudes
**Objetivo:** probar que AgenticOS funciona. **Lo central es una grabación real de pantalla.**

| Tiempo | Fuente | Voz (español) | Texto o subtítulo |
|---|---|---|---|
| 0:00–0:06 | B-roll 2 | «Tu empresa ya sabe la respuesta. Nadie la encuentra.» | EN: *Your company already knows the answer.* |
| 0:06–0:18 | Talking head | «Está en PDFs, chats, grabaciones y en la cabeza de dos personas. Cada persona nueva empieza de cero.» | |
| 0:18–0:26 | Talking head | «Soy Roger, desde Cancún. Construí AgenticOS para conectar ese conocimiento con agentes.» | AgenticOS · by Softvibes |
| 0:26–0:42 | **Pantalla** (cerebro 3D, *Play demo*) | «Primero lo convertimos en un cerebro: cada nota sabe con qué se relaciona.» | |
| 0:42–1:12 | **Pantalla** (chat del experto) | «Encima trabaja un agente experto. Le pregunto y responde en segundos, citando cada fuente. Un clic y estoy en la nota original.» | |
| 1:12–1:22 | Gráfico | «Lee y propone. Lo sensible lo apruebas tú.» | Lee → Propone → Tú apruebas |
| 1:22–1:36 | Talking head | «Hoy lo uso todos los días con más de 500 notas. Lo siguiente: los primeros pilotos con PYMEs en México.» | |
| 1:36–1:40 | Gráfico | Logo AgenticOS + sitio + correo | |

**Qué grabar en pantalla:**
- **Cerebro de fondos:** `apps/3d-brain-fondos` → `node serve.mjs` → localhost:4644 → *Play demo*.
- **Chat:** en mifabrain.softvibes.art pregunta sobre **fondos** («¿Qué fondos le sirven a una startup mexicana sin inversionistas?») y haz clic en una cita. No muestres notas del curso MIFA ni la ventana de contraseña.

---

## 3. V2 · Manifiesto «Primero la tarea, después el agente» (9:16 · 55 s)
**Objetivo:** posicionar AgenticOS y llevar a agenticos.club. **Tono:** cercano y seguro, como tu video del 28-sep.

| Tiempo | Fuente | Voz | Texto cinético |
|---|---|---|---|
| 0:00–0:04 | Talking head (rooftop) | «Si diriges una empresa, deja de comprar herramientas de IA.» | **DEJA DE COMPRAR** |
| 0:04–0:12 | B-roll 1 | «Tu equipo ya tiene 14 pestañas abiertas. Otra app no lo arregla.» | 14 PESTAÑAS |
| 0:12–0:22 | Talking head | «Lo que funciona es empezar por la tarea: la que se repite, la que se pierde, la que nadie quiere hacer.» | **PRIMERO LA TAREA** |
| 0:22–0:34 | B-roll 3 + gráfico | «Y a esa tarea le pones un agente, con una función, sus herramientas y reglas claras.» | FUNCIÓN · HERRAMIENTAS · REGLAS |
| 0:34–0:42 | Gráfico «Antes de ejecutar» | «Lo sensible siempre lo aprueba una persona.» | TÚ APRUEBAS |
| 0:42–0:50 | Talking head | «No se trata de reemplazar a nadie. Se trata de que tu equipo deje de cargar con todo.» | **PERSONAS + IA** |
| 0:50–0:55 | Tarjeta lima | «Únete a agenticos.club y aprende a ponerle agentes a tu negocio.» | ÚNETE A AGENTICOS.CLUB → |

---

## 4. V3 · Serie «Un agente para…» (3 reels 9:16 · 30 s c/u)
Estructura fija: **gancho (3 s) → dolor (6 s) → qué hace el agente (12 s, con gráfico ilustrativo) → límite humano (4 s) → CTA (5 s).**

### 4a · Un agente de publicidad
- **Gancho:** «¿Sabes qué anuncio te está quemando dinero hoy?»
- **Dolor:** «Revisar campañas toma horas, y cuando te das cuenta ya gastaste.»
- **Agente:** «Este agente revisa resultados, detecta cambios importantes, te dice qué anuncio necesita atención y te prepara la siguiente prueba.» Gráfico: «De anuncio a nueva prueba», con etiqueta «Ejemplo ilustrativo».
- **Límite:** «Prepara la prueba; publicarla lo decides tú.»
- **CTA:** «Comenta AGENTES y te mando la guía.»

### 4b · Un agente de redes sociales
- **Gancho:** «Tienes 47 comentarios sin responder. ¿Cuál era una venta?»
- **Dolor:** «Los mensajes no paran y tu equipo tiene otras cosas que hacer.»
- **Agente:** «Organiza las conversaciones, prepara respuestas y separa lo que es pregunta frecuente, oportunidad o queja que debe ver una persona.»
- **Límite:** «No le quita lo humano a tu marca; le da tiempo a tu equipo para las conversaciones que importan.»
- **CTA:** «Comenta AGENTES.»

### 4c · Un agente de inteligencia de negocio
- **Gancho:** «¿Qué cambió esta semana en tu negocio? Si tardas más de 10 segundos en saberlo, mira esto.»
- **Dolor:** «La información vive en reportes, hojas de cálculo y cinco plataformas.»
- **Agente:** «Le preguntas en español y te responde con los datos que lo respaldan: qué cambió, dónde te alejas del objetivo y qué necesita atención.» Gráfico: «De fuentes dispersas a contexto».
- **Límite:** «Tú decides; el agente te ahorra la búsqueda.»
- **CTA:** «Únete a agenticos.club.»

---

## 5. V4 · «Un día con tus agentes» (9:16 · 30 s · sin voz, solo música y texto)
Secuela directa de tu video cinematográfico del 02-nov. **Toda la pieza va marcada «Ilustrativo».**

| Tiempo | Plano (prompt §7.2) | Texto en pantalla |
|---|---|---|
| 0:00–0:05 | B4 · café, amanecer | 7:58 · Mientras dormías, tus agentes ordenaron todo |
| 0:05–0:11 | B5 · mensaje al agente | 8:00 · Un mensaje. Ese es tu trabajo operativo |
| 0:11–0:18 | B6 · alerta de stock | 11:47 · Detectó un riesgo. Tú decides con un tap |
| 0:18–0:24 | B7 · cierre de día | 18:00 · Cierras el día con evidencia |
| 0:24–0:30 | B8 · logo hexagonal | AgenticOS · agenticos.club |

---

## 6. V5 · Invitación a la comunidad (9:16 · 25 s · tipográfico lima)
Mismo lenguaje que tus carruseles «Cómo poner la IA en el centro de tu negocio».

| Tiempo | Visual | Voz o texto |
|---|---|---|
| 0:00–0:04 | Negro + lima, tipografía condensada gigante | **CÓMO PONER LA IA EN EL CENTRO DE TU NEGOCIO** |
| 0:04–0:14 | Talking head, cortes rápidos | «En la comunidad aprendes a conectar procesos, datos y agentes, sin humo y paso a paso.» |
| 0:14–0:20 | Tarjetas lima 01 → 03 | 01 Elige la tarea · 02 Define reglas · 03 Pon tu agente |
| 0:20–0:25 | CTA con franjas diagonales | **ÚNETE A AGENTICOS.CLUB →** |

---

## 7. Biblioteca de prompts (en inglés; reemplaza lo que esté entre [ ])

### 7.1 Sets para el talking head (imagen 9:16 o 16:9)
- **S1 · Oficina alta con arte**
  ```
  Photorealistic modern high-rise office at golden hour, floor-to-ceiling windows with a soft-focus city skyline, a large abstract painting with teal, amber and coral strokes on the left wall, warm floor lamp, minimal furniture, empty center for a standing presenter waist-up, 35mm lens, f/2.8, cinematic grade, no text, no logos. [9:16 | 16:9]
  ```
- **S2 · Rooftop en Cancún**
  ```
  Photorealistic rooftop terrace in Cancún at late afternoon, infinity pool, turquoise Caribbean sea and a curved white hotel tower in the soft-focus background, warm sunlight from the right, empty foreground for a presenter waist-up, 35mm, f/2.8, cinematic, no text. [9:16 | 16:9]
  ```
- **S3 · Oficina frente al mar**
  ```
  Photorealistic beachfront office lounge in the Riviera Maya, floor-to-ceiling glass, palm trees and white sand outside, light oak table in the foreground with a smartphone, neutral sofas in the background, soft daylight, 35mm, f/2.8, cinematic, no text. [9:16 | 16:9]
  ```
- **Dirección del presentador:** `Same man as the reference photo [tu foto], early 40s, dark-rimmed glasses, black button-up shirt, silver watch, lapel mic; standing, speaking to camera with open-hand gestures, confident and warm; medium shot, locked-off camera.`

### 7.2 B-roll (imagen clave → movimiento), estilo de tu video del 02-nov
| # | Imagen | Movimiento |
|---|---|---|
| B1 | `Photorealistic Mexican small-business office, terracotta walls, talavera tiles, a stressed owner at a desk with a laptop showing many open browser tabs (no readable text), paper notes everywhere, evening lamp light, 35mm, shallow depth of field, cinematic.` | `Slow push-in, owner rubs temples, papers flutter slightly, 4s.` |
| B2 | `Same office; scattered papers and screens dissolve into floating cyan glowing nodes linked by thin light lines forming a constellation above the desk, warm interior vs cool cyan glow, photorealistic, no text.` | `Documents lift and transform into linked glowing nodes, camera orbits 20°, 5s.` |
| B3 | `Young Mexican entrepreneur at a wooden counter in a colorful café, three small translucent cyan holographic agent figures (simple friendly humanoid icons) float around a phone in her hand, warm daylight, photorealistic, no text.` | `The holographic agents orbit the phone and connect with thin light lines; she smiles; gentle dolly; 4s.` |
| B4 | `Close-up of a coffee cup on a sunny kitchen table at 7am, a phone screen glowing with soft cyan light (no readable text), Mexican home interior, photorealistic.` | `Steam rises; phone screen pulses softly three times; static camera; 4s.` |
| B5 | `Man in a white t-shirt typing a message on his phone in a warm home office, a cyan holographic chat bubble (no text) floating above the phone, photorealistic.` | `The bubble rises and splits into three smaller glowing bubbles flying out of frame; 4s.` |
| B6 | `Small warehouse shelf with a few remaining boxes, a floating cyan holographic gauge showing a low level (no numbers), warm industrial light, photorealistic.` | `The gauge flashes amber then turns cyan as a holographic check mark appears; 4s.` |
| B7 | `Owner closing a laptop at sunset in a terracotta office, a soft cyan holographic panel with a checkmark icon fades out, relaxed smile, photorealistic.` | `Slow pull-back, holographic panel dissolves into particles, 5s.` |
| B8 | `Glowing cyan hexagonal network logo made of thin light lines and nodes, floating in a dark room with a single warm light beam, minimal, cinematic, no text.` | `Hexagon assembles from scattered nodes, rotates 30° and pulses once; 4s; ends near-black.` |

**Negativo para imágenes:** `text, letters, watermark, logo, distorted hands, extra fingers, UI screenshots, garbled words`.

### 7.3 Gráficos ilustrativos (hacerlos en HTML, Canva o AE; no con IA)
- **«Antes de ejecutar»:** tarjeta «Acción solicitada» → flecha → tarjeta «Aprobado por una persona» → «Ahora puede ejecutarse». Fondo `#05070D`, bordes cian y DM Sans.
- **«De fuentes dispersas a contexto»:** 3 tarjetas (Reporte · Hoja de cálculo · Plataforma) que convergen en «Información conectada».
- **«Lee → Propone → Tú apruebas»:** 3 pasos en línea, 6 s.

### 7.4 Música
- **Manifiesto y reels:** `Confident modern electronic beat with warm synth bass and light percussion, 100 BPM, no vocals, punchy start, short riser before the CTA, [duration].`
- **Video sin voz:** `Cinematic hopeful ambient with soft piano and pulsing synth, gentle build from morning calm to evening resolution, 30 seconds, no vocals.`
- **Demo:** `Calm minimal underscore, soft piano and pads, 92 BPM, subtle lift at the product demo, 100 seconds, mixed low under voice.`

### 7.5 Portadas
- **Reel:**
  ```
  9:16 cover, black background with lime #C6FF3D diagonal stripes on the right edge, huge condensed bold white headline "[UN AGENTE PARA PUBLICIDAD]" with key words in lime, small "AgenticOS by Softvibes" top-left, high contrast.
  ```
  Mejor hecha en Canva con tipografía real; la IA deforma el texto.
- **YouTube:** fondo navy, grafo cian a la derecha y «Pregúntale al cerebro de tu empresa» en blanco.

---

## 8. Control de calidad antes de publicar
- [ ] Ninguna pantalla de producto falsa ni texto deformado; lo ilustrativo va rotulado.
- [ ] Sin cifras ni testimonios que no puedas respaldar.
- [ ] Marca consistente: «AgenticOS by Softvibes», CTA a agenticos.club y nada de Sales Academy.
- [ ] Mismo vestuario y set coherente dentro de cada video.
- [ ] Subtítulos sin errores; nombres propios bien escritos (las transcripciones automáticas escriben «Agénticos»).
- [ ] Audio a −14 LUFS con la voz por encima de la música. **Escúchalo tú:** yo no puedo oírlo.
- [ ] La demo (V1) es grabación real; si muestra mifabrain, solo con preguntas sobre fondos.
