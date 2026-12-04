# AgenticOS · Pitch en 12 clips de 5 segundos (9:16 · 60 s)

Fecha: 27-11-2026 · Fuente: elevator pitch de AgenticOS (gancho → problema → solución → vehículo → oferta → cierre).
Formato: Reels, TikTok y Facebook, 1080×1920. Se pueden publicar los 60 s juntos o cortar en 3 piezas de 20 s (clips 1–4, 5–8, 9–12).

---

## 0. Reglas de producción

| Elemento | Regla |
|---|---|
| Marca | Kit de redes: fondo `#070B0B`, verde `#2EF59B`, tipografía Inter Tight. El kit manda sobre la paleta cian de `GUIONES_Y_PROMPTS_AGENTICOS.md` |
| Voz | Máximo 12 palabras por clip; deben caber en 4.5 s y dejar medio segundo para respirar. Léelo en voz alta con cronómetro antes de producir |
| Talking head (TH) | Roger, siempre en el **set S1** (oficina alta con arte) y con el mismo vestuario: camisa negra, lentes de armazón oscuro, reloj plateado y micrófono de solapa. Grabado o avatar, pero el mismo en los 4 clips |
| Protagonista del B-roll | **Lucía**, la misma en los 5 clips de B-roll (ver §2). Primero se aprueba su imagen base y después se generan las demás tomas a partir de ella |
| Gráficos | Clips 7 y 11 en HTML, Canva o After Effects. Nunca con IA, porque deforma el texto |
| Subtítulos | Cinéticos, palabra por palabra, en blanco; la palabra clave de cada clip en verde `#2EF59B` |
| Etiqueta | Las tomas de B-roll llevan «Ejemplo ilustrativo» pequeño en una esquina |
| Logo | «AgenticOS» arriba a la izquierda desde el clip 4; «by Softvibes» en pequeño |

---

## 1. Guion completo

| # | Tiempo | Sección | Tipo | Voz en off | Texto en pantalla (palabra clave en verde) |
|---|---|---|---|---|---|
| 1 | 0–5 s | Gancho | TH | ¿Cuántas pestañas tienes abiertas ahorita? ¿Catorce? ¿Veinte? | ¿Cuántas **pestañas** tienes abiertas? |
| 2 | 5–10 s | Problema | B-roll | Tenemos ChatGPT y mil herramientas… y seguimos apagando fuegos. | Mil herramientas. Cero **tiempo**. |
| 3 | 10–15 s | Problema | TH | O sea, usamos la IA para preguntar… no para que trabaje. | La usamos para **preguntar** |
| 4 | 15–20 s | Solución | TH | Soy Roger, de AgenticOS. Te ayudamos a ponerla a trabajar. | Ponla a **trabajar** · Roger García, cofundador |
| 5 | 20–25 s | Solución | B-roll | Tu conocimiento ordenado en un sistema, y agentes trabajando contigo. | Tu conocimiento → un **sistema** |
| 6 | 25–30 s | Solución | B-roll | Lo importante siempre lo apruebas tú. Y recuperas tu tiempo. | Tú **apruebas** |
| 7 | 30–35 s | Vehículo | Gráfico | Primero te diagnosticamos: ¿en qué nivel de IA estás hoy? | **Diagnóstico** · 1 Entender · 2 Aplicar · 3 Orquestar · 4 Departamento de IA |
| 8 | 35–40 s | Vehículo | B-roll | Después, tu ruta paso a paso, con talleres en vivo. | Tu ruta **paso a paso** |
| 9 | 40–45 s | Vehículo | B-roll | En comunidad: lo que ayuda a una abeja ayuda a la colmena. | Lo que ayuda a una abeja ayuda a la **colmena** 🐝 |
| 10 | 45–50 s | Oferta | TH | Empiezas gratis: taller en vivo el 15 de diciembre. | Taller **GRATIS** · 15 dic · 19:00 CDMX |
| 11 | 50–55 s | Oferta | Gráfico | Fundadores: precio congelado de por vida y catorce días de garantía. | **Fundadores** · precio congelado de por vida · garantía 14 días |
| 12 | 55–60 s | Cierre | B-roll | Más modo flow. Comenta TALLER y te paso el link. | Comenta **TALLER** · agenticos.club |

> **Clip 11 depende de decisiones pendientes** (#2 oferta de fundador y #3 garantía de `marketing/02_estrategias/ESTRATEGIA_MAESTRA.md`). Si no están aprobadas al publicar, usa la variante: voz «Cupo limitado: queremos acompañar a cada persona.» y texto «Cupo **limitado**».
>
> **Después del 15-dic:** clip 10 → «Empieza hoy en nuestra comunidad.» y clip 12 → «Comenta COMUNIDAD y te paso el link.»

---

## 2. Protagonista del B-roll (repetir esta línea, sin cambios, en todos los prompts)

```
Lucía, a Mexican woman in her mid-30s, owner of a small artisan bakery, wavy dark hair in a low bun, mustard-yellow apron over a white t-shirt, small gold hoop earrings
```

Escenario fijo: la trastienda/oficina de su panadería, paredes de terracota, azulejos de talavera, mesa de madera clara, luz cálida.

**Paso 0 completado — casting elegido:** el usuario seleccionó **Lucía D** de la tercera tanda. La imagen base aprobada es [`assets/lucia/lucia_referencia.png`](assets/lucia/lucia_referencia.png), frontal y tranquila, en 1080 × 1920. Usarla como referencia visual de identidad en los clips **2, 5, 6, 8 y 12**. La imagen fija del clip 2 ya está generada para revisión; las demás imágenes y la animación siguen pendientes. Ver las reglas de continuidad en [`assets/lucia/SELECCION.md`](assets/lucia/SELECCION.md).

**Negativo para todas las imágenes:** `text, letters, watermark, logo, distorted hands, extra fingers, UI screenshots, garbled words`

---

## 3. Prompts por clip (en inglés, para imagen → video de 5 s)

### Clip 1 · Gancho (TH)
- **Toma:** plano medio, Roger mira a cámara y levanta la mano como contando pestañas. Corte seco al empezar, sin intro.
- **Dirección:** `Same man as the reference photo, early 40s, dark-rimmed glasses, black button-up shirt, silver watch, lapel mic; standing in a modern high-rise office at golden hour with a large abstract painting behind; asks a question to camera with a playful raised eyebrow, counting on his fingers; medium shot, locked-off camera, 9:16.`
- **Edición:** a los 2 s, superpone una lluvia de pestañas de navegador vacías (gráfico, sin texto legible) que llenan la pantalla.

### Clip 2 · Problema (B-roll)
- **Imagen generada para revisión:** [`assets/lucia/tomas/lucia_clip_02_problema.png`](assets/lucia/tomas/lucia_clip_02_problema.png) · 1080 × 1920 · Lucía D. El portátil mira hacia ella; su pantalla no es visible desde cámara. Papeles sin texto. Video aún pendiente.
- **Imagen:** `[Lucía…], sitting at a light-wood desk in the back office of her bakery, terracotta walls and talavera tiles, a laptop with many open browser tabs (no readable text), sticky notes and receipts everywhere, phone lighting up with notifications, she rubs her temples, warm evening lamp light, photorealistic, 35mm, shallow depth of field, cinematic, 9:16.`
- **Movimiento:** `Slow push-in, phone buzzes twice, papers flutter slightly, she exhales and looks overwhelmed, 5s.`

### Clip 3 · Problema (TH)
- **Toma:** mismo set y vestuario; plano más cerrado que el clip 1 para dar ritmo.
- **Dirección:** `Same man, same office and wardrobe; tighter medium close-up; makes a short ironic pause, then shakes his head gently while saying "not to work"; locked-off camera, 9:16.`

### Clip 4 · Solución (TH)
- **Toma:** vuelve al plano medio; sonrisa y gesto de mano abierta. Lower third «Roger García · cofundador de AgenticOS».
- **Dirección:** `Same man, same office and wardrobe; medium shot; warm confident smile, open-hand gesture toward camera as if inviting; locked-off camera, 9:16.`

### Clip 5 · Solución (B-roll)
- **Imagen:** `Same back office as before, [Lucía…] watching as the scattered receipts and sticky notes on her desk dissolve into floating mint-green glowing nodes (#2EF59B) linked by thin light lines, forming an organized constellation above the desk; warm interior vs cool green glow; photorealistic, no text, 9:16.`
- **Movimiento:** `Papers lift and transform into linked glowing nodes that arrange into neat clusters, camera orbits 20 degrees, Lucía's face lit by the glow, 5s.`

### Clip 6 · Solución (B-roll)
- **Imagen:** `[Lucía…] standing at the bakery counter holding her phone, a small translucent mint-green holographic card with a simple checkmark icon (no text) floating above the screen, two tiny friendly holographic agent icons hovering beside it, fresh bread on the counter, warm daylight, photorealistic, 9:16.`
- **Movimiento:** `She taps the phone with her thumb, the holographic card turns into a checkmark and the agent icons fly off to work; she smiles and relaxes her shoulders; gentle dolly in, 5s.`

### Clip 7 · Vehículo (gráfico, no IA)
- Fondo `#070B0B`. Una escalera de 4 peldaños que se enciende de abajo arriba en verde `#2EF59B`: **1 Entender · 2 Aplicar · 3 Orquestar · 4 Departamento de IA**. Arriba: «Diagnóstico». Un punto pulsante marca «¿Tú dónde estás?» en el peldaño 2. Duración 5 s, Inter Tight.

### Clip 8 · Vehículo (B-roll)
- **Imagen:** `[Lucía…] at her desk in the evening joining a live online workshop on her laptop (screen shows only soft blurred video tiles of people, no readable text), taking notes in a notebook, engaged and smiling, warm lamp light, photorealistic, 9:16.`
- **Movimiento:** `She nods and writes, the laptop glow flickers as tiles change, slow lateral dolly, 5s.`

### Clip 9 · Vehículo (B-roll)
- **Imagen:** `Night aerial view of a Mexican city, dozens of warm-lit windows connected by thin mint-green light lines (#2EF59B) forming a hexagonal honeycomb network across the rooftops, one window in the foreground shows a silhouette of a woman with a bun at a laptop, cinematic, photorealistic, no text, 9:16.`
- **Movimiento:** `A pulse of green light starts at the foreground window and spreads across the honeycomb network, lighting up every connected window, slow pull-back, 5s.`

### Clip 10 · Oferta (TH)
- **Toma:** mismo set y vestuario; Roger señala hacia abajo, donde entra la tarjeta del taller.
- **Dirección:** `Same man, same office and wardrobe; medium shot; energetic, points down toward the lower third of the frame; locked-off camera, 9:16.`
- **Edición:** tarjeta gráfica «Taller GRATIS · 15 dic · 19:00 CDMX» entra desde abajo en verde sobre negro.

### Clip 11 · Oferta (gráfico, no IA)
- Fondo `#070B0B`. Tres líneas que aparecen una por una, al ritmo de la voz: **Fundadores** → «precio congelado de por vida» → «garantía 14 días». Un candado verde que se cierra al final. (Variante si la oferta no está aprobada: «Cupo **limitado**» con un contador visual sin número.)

### Clip 12 · Cierre (B-roll)
- **Imagen:** `[Lucía…] closing her laptop at sunset in the bakery back office, now tidy and calm, a cup of coffee in hand, a soft mint-green holographic checkmark fading into particles, relaxed smile, golden light through the window, photorealistic, 9:16.`
- **Movimiento:** `She closes the laptop and leans back with a calm smile, the checkmark dissolves into particles, slow pull-back, 5s; last 1.5s fades to #070B0B for the end card.`
- **Tarjeta final (último 1.5 s, gráfico):** «Comenta **TALLER**» + «agenticos.club» + logo AgenticOS.

---

## 4. Música (60 s)

```
Confident modern electronic beat with warm synth bass and light percussion, 100 BPM, no vocals, tense minimal start for the first 15 seconds, lifts at 15 seconds when the solution appears, short riser at 44 seconds before the offer, clean ending at 60 seconds.
```

Mezcla: voz por encima de la música, todo a −14 LUFS. **Escúchalo tú:** yo no puedo oír el audio.

---

## 5. Control de calidad

- [ ] Cada voz en off cabe en 4.5 s leída a ritmo natural.
- [ ] Lucía tiene la misma cara, delantal y peinado en los clips 2, 5, 6, 8 y 12.
- [ ] Roger con el mismo set y vestuario en los clips 1, 3, 4 y 10.
- [ ] Ningún texto generado con IA dentro de las imágenes; todo el texto va en edición.
- [ ] Clip 11: la oferta está aprobada por Chris y Roger, o se usa la variante de cupo limitado.
- [ ] «Ejemplo ilustrativo» en el B-roll; «AgenticOS» bien escrito en subtítulos (no «Agénticos»).
- [ ] La palabra clave TALLER responde automáticamente o alguien contesta los comentarios.
