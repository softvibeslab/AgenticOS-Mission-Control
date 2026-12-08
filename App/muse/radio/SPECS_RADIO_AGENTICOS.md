# SPECs — App Radio AgenticOS

_Especificaciones de implementación. La app hoy vive como Space
(`radio-agenticos`) + operación vía Muse y el conector de Spotify; estas
SPECs describen ese sistema tal como opera y lo que falta para la versión
completa. Convención: cada SPEC trae objetivo, alcance, datos, flujo y
criterios de aceptación._

---

## SPEC-RA-01 · Modelo de datos

**Objetivo**: una sola representación de la estación, compartida por el
Space, la producción y las playlists.

**Entidades**

- `Station` — nombre («Radio AgenticOS»), show de Spotify
  (`6dpnzDyrhPDJGmDU8Q9089`), playlists fuente (2 URLs), idioma `es-419`.
- `Episode` — `id`, `slug`, `title`, `block` (`despertar|mediodia|regreso|
  especial`), `date`, `duration_sec`, `summary`, `spotify_url`,
  `spotify_uri`, `status` (`local|spotify`), `script_path`, `audio_path`.
- `DayPlaylist` — `id`, `date`, `name` («Radio AgenticOS · <fecha>»),
  `spotify_url`, `spotify_uri`, `items[]` ordenados
  (`{type: episode|track, uri, title}`).
- `ProductionItem` — `id`, `kind` (`idea|guion|frase`), `title`, `body`,
  `state` (`idea|en_guion|grabado|al_aire`), `created_at`.
- `FormatDoc` — las 8 secciones, reglas de tono y parrilla (texto curado,
  editable solo por Roger vía Muse).

**Aceptación**: el Space expone estas entidades vía sus acciones
(`getstation`, `addepisode`, `updateepisode`, `deleteepisode`,
`addproductionitem`, `updateproductionitem`, `deleteproductionitem`) sin
duplicar episodios al reimportar (`importcatalog` es idempotente).

## SPEC-RA-02 · Producción de un episodio

**Flujo**

1. Reunir el briefing del bloque: Gmail del día, calendario, estado de
   proyectos, Feed filtrado por utilidad (máx. 2 noticias en la mañana).
2. Escribir el guion con el formato del bloque (SPEC-RA-03) y las reglas de
   tono; guardar en `~/workspace/podcasts/<slug>/script.txt`.
3. Generar el audio: `podcast-helper generate --script <file>
   --speaker "bob marley=<voz>" --speaker "Alex=<voz>"
   --series-id c47186f4-defb-429b-8c45-e03e89548a42 --language es-419
   --minutes <objetivo> --title <título>`.
   La verificación de guion corre a ~180 palabras/min: un episodio de 6 min
   necesita ~1,080 palabras.
4. Portada: la del catálogo por defecto; si se usa imagen propia, convertir a
   JPG ≤ 1 MB antes de subir.
5. Registrar el episodio en la biblioteca del Space (`addepisode`, estado
   `local`).

**Aceptación**: el episodio existe en local con guion y audio; su duración
real queda registrada; ningún pendiente sin salida aparece en el guion de la
mañana.

## SPEC-RA-03 · Formato y tono (motor de guion)

**Alcance**: las reglas que todo guion debe cumplir (detalle en la base de
conocimiento §4–§5).

- Mañana: 8 secciones en orden fijo; máx. 3 pendientes, siempre
  pendiente + acción + fecha; la acción del día es UNA.
- Mediodía/Regreso: estructura libre con «noticias que te sirven» y cierre
  con plan / cierre tranquilo.
- Tono por intensidad aplicado en la escritura: alegre (ágil), neutro
  (parejo), delicado (corto, sereno, sin adjetivos de alarma, voz de Alex).

**Aceptación**: un guion que viole la regla de oro o el orden de secciones
no se graba; se corrige antes.

## SPEC-RA-04 · Publicación en Spotify

**Flujo**

1. `podcast-helper save-to-spotify --slug <slug> --show-id
   6dpnzDyrhPDJGmDU8Q9089 [--image <jpg>]`.
2. Esperar READY: `save-to-spotify --json episodes status <episode_id>
   --wait` (hasta 15 min; típico ~1 min).
3. Actualizar el episodio en la biblioteca: `status=spotify`,
   `spotify_url`.

**Restricciones**: es un guardado personal (Save to Spotify), no RSS; no hay
estadísticas de reproducción; el correo de la cuenta no es visible por el
conector.

**Aceptación**: el episodio abre en Spotify con su título correcto y la
biblioteca del Space muestra el enlace.

## SPEC-RA-05 · Playlist del día

**Flujo**

1. Definir la secuencia COMPLETA antes de crear (no hay reordenamiento
   posterior): apertura → episodio Despertar → 2 canciones → episodio
   Mediodía → 2 canciones → episodio Regreso → cierre.
2. Canciones solo de las playlists fuente de Roger; verificar cada URI con
   el conector antes de armar.
3. Verificar que los 3 episodios estén READY (SPEC-RA-04); si falta alguno,
   esperar — agregar un episodio no-READY devuelve 502 y puede dejar la
   playlist a medias.
4. `spotify-api create-collection --name "Radio AgenticOS · <fecha>"` y
   `add-to-collection` por tandas en orden.
5. Verificar el resultado leyendo la playlist (`experience --id <url>`) y
   registrar el `DayPlaylist` en el Space.

**Aceptación**: la playlist abre en Spotify con el orden exacto definido y
todos sus episodios reproducibles.

## SPEC-RA-06 · El Space «Radio AgenticOS»

**Pantallas/secciones**

- **En el aire**: episodio o emisión más reciente, destacado, con enlace a
  Spotify.
- **Parrilla**: los tres bloques con horario y carácter.
- **Formato**: las 8 secciones y las reglas de tono.
- **Biblioteca**: episodios (SPEC-RA-01) con estado y enlace.
- **Producción**: tablero de `ProductionItem` por estado, editable
  (crear/editar/borrar desde la página).

**Refresco**: acción `refreshepisodes` + botón «Actualizar biblioteca»;
refresco automático diario (~21:51, cron `radio-agenticos-refresh-diario`).

**Aceptación**: tras subir un episodio nuevo y refrescar, la biblioteca lo
muestra con su enlace de Spotify sin duplicados.

## SPEC-RA-07 · Diseño visual (para Stitch / frontend)

- **Concepto**: cabina de radio cálida y nocturna; la estación de Roger.
- **Paleta**: fondo oscuro cálido (carbón/marrón), acentos ámbar y coral,
  texto crema; nada de azules fríos corporativos.
- **Tipografía**: display con carácter (titulares de estación) + sans legible
  para listas.
- **Componentes clave**: tarjeta «En el aire» con onda/ecualizador, tarjetas
  de bloque con horario, lista de emisión del día (episodios y canciones
  distinguibles por icono), biblioteca por fecha, tablero de producción por
  columnas de estado.
- **Idioma de la UI**: español. **Formato**: pensado primero para móvil
  (Roger escucha y revisa desde el teléfono).

Ver `PROMPT_STITCH_RADIO_AGENTICOS.md` para el prompt listo.

## SPEC-RA-08 · Límites y riesgos conocidos

| Riesgo / límite | Mitigación |
|---|---|
| Playlist no editable tras crearla | Secuencia completa y verificada antes de crear (SPEC-RA-05) |
| Episodio no-READY rompe el armado (502) | Espera READY obligatoria antes de agregar |
| Sin estadísticas de escucha (guardado personal) | Aceptado por diseño; si se quiere público, migrar a RSS en fase futura |
| Voces sin etiqueta «mexicana» | Voces latinas fijas aprobadas por Roger; no cambiar sin su orden |
| El generador no mezcla música de fondo | La música vive intercalada en la playlist, no en el audio |
| Producción solo a petición | Sin crons de grabación; el refresco de biblioteca sí es automático |
