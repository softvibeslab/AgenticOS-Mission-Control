# Requerimientos funcionales — App Radio AgenticOS

_Qué debe hacer la app. Prioridades: **MVP** (primera versión), **F2** (fase
2), **F3** (futuro). Estado al 4 dic 2026: lo que ya opera vía Muse +
Spotify + Space se marca como ✅._

## Actores

- **Roger** — oyente único y dueño de la estación: pide episodios, aprueba
  formatos, escucha las emisiones.
- **Muse (productor)** — junta el contexto, escribe guiones, graba, sube y
  arma las playlists.
- **Hermes / AgenticOS** — fuente de estado de proyectos y tareas (cuando
  aplica al briefing).

## RF-01 · Emisión del día (playlist diaria)

- RF-01.1 (MVP ✅) Cada día con episodios tiene UNA playlist en Spotify
  nombrada «Radio AgenticOS · <fecha>».
- RF-01.2 (MVP ✅) La playlist intercala episodios y canciones: apertura →
  episodio → 2 canciones → episodio → 2 canciones → episodio → cierre.
- RF-01.3 (MVP ✅) Las canciones salen solo de las playlists fuente de Roger
  (111 y 49 rolas); nunca de recomendaciones genéricas sin su visto bueno.
- RF-01.4 (MVP) El orden se define completo ANTES de crear la playlist
  (Spotify no permite reordenar después vía conector).
- RF-01.5 (F2) La app muestra la emisión de hoy en la portada, con botón
  «Escuchar en Spotify».

## RF-02 · Episodios (La Colmena)

- RF-02.1 (MVP ✅) Tres bloques por día: Al Despertar, Al Mediodía, De
  Regreso, cada uno con su carácter (ver base de conocimiento §3).
- RF-02.2 (MVP ✅) El episodio de la mañana sigue las 8 secciones fijas y la
  regla de oro: máximo 3 pendientes nombrados, siempre con salida.
- RF-02.3 (MVP ✅) Voces fijas: bob marley y Alex (IDs en la base de
  conocimiento §6); idioma es-419.
- RF-02.4 (MVP ✅) Todo episodio producido se sube al show «Podcasts
  personales» de la cuenta de Spotify de Roger.
- RF-02.5 (MVP ✅) Los episodios se producen solo a petición de Roger; no hay
  grabación automática programada.
- RF-02.6 (F2) La app lista los episodios por día y bloque, con duración y
  enlace a Spotify.
- RF-02.7 (F3) Episodios especiales a petición (ej.: resumen semanal,
  episodio de un solo tema).

## RF-03 · Guiones y producción

- RF-03.1 (MVP ✅) Cada episodio nace de un briefing con fuentes reales del
  día (Gmail, calendario, proyectos, Feed); nada de datos inventados.
- RF-03.2 (MVP ✅) El guion respeta las reglas de tono por intensidad
  (alegre / neutro / sereno) definidas en la base de conocimiento §5.
- RF-03.3 (MVP ✅) El detalle completo vive en el briefing escrito del chat;
  el audio es la versión radiofónica.
- RF-03.4 (MVP ✅) Tablero de producción en el Space: ideas, guiones y
  frases con estados (idea → en guion → grabado → al aire).
- RF-03.5 (F2) Banco de frases de la mañana reutilizables, curado por Roger.
- RF-03.6 (F2) Plantillas de guion por bloque editables desde la app.

## RF-04 · Biblioteca y archivo

- RF-04.1 (MVP ✅) Biblioteca de episodios con título, fecha, bloque,
  duración, resumen y enlace de Spotify.
- RF-04.2 (MVP ✅) La biblioteca se actualiza sola cada noche y con botón
  manual «Actualizar biblioteca».
- RF-04.3 (MVP ✅) Archivo local por episodio: guion, audio y portada en
  `~/workspace/podcasts/<slug>/`.
- RF-04.4 (F2) Buscador en la biblioteca (por fecha, bloque o palabra del
  resumen).

## RF-05 · La estación (portada)

- RF-05.1 (MVP ✅) Panel «En el aire»: la emisión o episodio más reciente,
  con su enlace.
- RF-05.2 (MVP ✅) Parrilla de bloques con horarios y carácter de cada uno.
- RF-05.3 (MVP ✅) El formato y las reglas de tono visibles en la app (la
  «biblia» de la estación).
- RF-05.4 (F3) Reproductor propio dentro de la app (hoy la escucha es en
  Spotify).

## RF-06 · Integraciones

- RF-06.1 (MVP ✅) Spotify: subir episodios al show, crear playlists, leer
  las playlists fuente y verificar canciones.
- RF-06.2 (MVP ✅) Antes de armar una playlist, verificar que cada episodio
  esté READY en Spotify (si no, esperar; agregar antes da error 502).
- RF-06.3 (MVP ✅) Fuentes del briefing: Gmail, Google Calendar, Feed,
  estado de proyectos (ClickUp/Hermes vía Muse).
- RF-06.4 (F2) Aviso a Roger cuando la emisión del día está lista (enlace en
  el chat, dentro del horario 06:30–21:30).

## RF-07 · Reglas del sistema (no funcionales pero obligatorias)

- RF-07.1 La radio es **privada**: episodios y playlists viven en la cuenta
  personal de Roger; nada se publica como RSS ni se comparte sin su orden.
- RF-07.2 Ningún dato sensible (tokens, contraseñas, códigos) aparece en
  guiones, episodios ni pantallas.
- RF-07.3 Si una fuente del briefing falla (sin correo nuevo, calendario
  vacío), el episodio lo dice en positivo («día libre de juntas») en vez de
  inventar contenido.
- RF-07.4 Toda cifra o fecha que suene en el audio fue verificada ese día en
  su fuente.
