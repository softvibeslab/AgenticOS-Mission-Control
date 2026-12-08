# Prompt para Google Stitch — App Radio AgenticOS

## Cómo usarlo

1. Entra a **stitch.withgoogle.com** con tu cuenta de Google.
2. Elige **App** (mobile) y pega el prompt principal de abajo. La versión en
   inglés suele dar mejores resultados en Stitch; la de español está por si
   la prefieres.
3. Stitch genera las pantallas; para ajustar una en específico, usa los
   prompts de iteración al final (uno por pantalla).
4. Cuando tengas el diseño, exporta a Figma o pásame el enlace y lo
   conectamos con las SPECs (`SPECS_RADIO_AGENTICOS.md`).

---

## Prompt principal (inglés, recomendado)

```
Design a mobile app called "Radio AgenticOS", a personal AI radio station
app in Spanish. The app turns the user's daily briefing into radio shows:
three podcast episodes per day (morning, midday, evening) interleaved with
songs in a daily Spotify playlist.

Visual style: warm radio-studio-at-night look. Dark charcoal-brown
background, amber and coral accents, cream text. Cozy, soulful, premium —
like a late-night radio booth, NOT a cold corporate SaaS. Rounded cards,
soft glows, a subtle audio waveform motif. Spanish UI text throughout.

Screens:

1. HOME — "En el aire" (On air): a big hero card with today's broadcast,
   a waveform visual, episode title "La Colmena al Despertar", duration
   and a prominent "Escuchar en Spotify" button. Below, today's lineup as
   a vertical playlist mixing episode rows (microphone icon) and song
   rows (music note icon) in order. Below that, three program cards with
   times: "La Colmena al Despertar" (morning), "La Colmena al Mediodía",
   "La Colmena de Regreso".

2. BIBLIOTECA (Library): episodes grouped by date, each row with block
   badge (Despertar / Mediodía / Regreso), title, duration, one-line
   summary and a Spotify link icon. A search bar on top.

3. EMISIÓN DEL DÍA (Daily playlist detail): the full ordered tracklist of
   one day — opening song, episodes and songs interleaved, closing song —
   with total duration (~35 min) and an "Abrir en Spotify" button.

4. PRODUCCIÓN (Production board): columns by status (Ideas, En guion,
   Grabado, Al aire) with small cards for script ideas, episode drafts
   and morning phrases.

5. FORMATO (The format): an editorial page explaining the morning show's
   8 fixed sections (Despertador, La frase de la mañana, Respira, Lo bueno
   primero, El menú del día, Noticias que te sirven, Tu plan de acción,
   Grítalo) as an elegant numbered list with short descriptions.

Bottom tab bar: En el aire, Biblioteca, Producción, Formato.
```

## Prompt principal (español)

```
Diseña una app móvil llamada "Radio AgenticOS", una estación de radio
personal con IA, en español. La app convierte el briefing diario del
usuario en programas de radio: tres episodios de podcast al día (mañana,
mediodía y tarde) intercalados con canciones en una playlist diaria de
Spotify.

Estilo visual: cabina de radio cálida por la noche. Fondo oscuro
carbón-marrón, acentos ámbar y coral, texto crema. Acogedor, con alma,
premium — como una cabina de radio nocturna, NO un SaaS corporativo frío.
Tarjetas redondeadas, brillos suaves, motivo sutil de onda de audio. Toda
la interfaz en español.

Pantallas:

1. INICIO — "En el aire": tarjeta principal grande con la emisión de hoy,
   una onda de audio, el título del episodio "La Colmena al Despertar",
   duración y un botón destacado "Escuchar en Spotify". Abajo, la
   alineación de hoy como playlist vertical que mezcla filas de episodios
   (icono de micrófono) y canciones (icono de nota musical) en orden.
   Abajo, tres tarjetas de programa con horario: "La Colmena al
   Despertar", "La Colmena al Mediodía", "La Colmena de Regreso".

2. BIBLIOTECA: episodios agrupados por fecha, cada fila con insignia de
   bloque (Despertar / Mediodía / Regreso), título, duración, resumen de
   una línea e icono de enlace a Spotify. Buscador arriba.

3. EMISIÓN DEL DÍA: la lista completa y ordenada de un día — canción de
   apertura, episodios y canciones intercalados, canción de cierre — con
   duración total (~35 min) y botón "Abrir en Spotify".

4. PRODUCCIÓN: tablero por columnas de estado (Ideas, En guion, Grabado,
   Al aire) con tarjetas pequeñas de ideas, guiones y frases de la mañana.

5. FORMATO: página editorial que explica las 8 secciones fijas del
   programa de la mañana (Despertador, La frase de la mañana, Respira, Lo
   bueno primero, El menú del día, Noticias que te sirven, Tu plan de
   acción, Grítalo) como lista numerada elegante con descripciones cortas.

Barra inferior: En el aire, Biblioteca, Producción, Formato.
```

## Prompts de iteración (para ajustar pantalla por pantalla)

- **Portada más radiofónica**: "Make the home screen feel more like a
  vintage radio tuner: add a frequency dial showing 'LA COLMENA FM', a
  glowing ON AIR sign, and keep the warm amber-on-dark palette."
- **Emisión del día**: "Design the daily playlist screen as a radio show
  rundown sheet: numbered segments, time markers, episodes highlighted in
  amber and songs in soft cream, with a total runtime header."
- **Producción**: "Make the production board look like sticky notes on a
  studio corkboard, keeping the dark warm palette and Spanish labels."
- **Modo claro** (solo si lo quieres): "Create a light version: cream
  background, warm brown text, amber accents, same layout."
