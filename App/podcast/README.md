# Mesa de voces · Podcasts de AgenticOS

Biblioteca editorial local de Roger. `voces.json` es la lista de voces autorizadas, no una copia de toda la cuenta de ElevenLabs. Daniela está excluida. Los podcasts y las muestras anteriores se conservan; las audiciones no cuentan como episodios. Nunca copiar credenciales aquí.

| Voz | Cuándo considerarla |
|---|---|
| Regina | Bienvenida y comunidad; preguntas cotidianas o práctica ligera. |
| Lucía | Exploración creativa, curiosidad y conversación. |
| Chris | Tecnología, ideas y demostraciones con un ejemplo. |
| Jorge | Explicación pausada, tutoriales y aprendizaje guiado. |
| Antonio | Escucha, pausas y reflexión; acento latinoamericano, no específicamente mexicano. |

## Antes de cada episodio

1. Leer el brief y elegir su enfoque principal: `tecnologia`, `creatividad`, `practica`, `comunidad` o `reflexion`. Usar la hora prevista **del público**, no la del servidor. Si el horario importa y no está definido, preguntar o hacer explícito el supuesto.
2. Consultar la rotación. No repetir ninguna voz del episodio inmediatamente anterior. Con cinco voces, cada bloque de diez episodios usa las diez duplas posibles; no se restringe por género. Entre duplas disponibles se prioriza el enfoque, luego la franja (mañana 06–11, tarde 12–18, noche 19–05) y el contraste de ritmo como desempate. La afinidad es una pauta editorial, no una predicción de audiencia. Los ritmos provienen de la muestra breve del casting.
3. Presentar el reparto y un motivo concreto. Dar a cada participante una primera línea con su nombre real de catálogo, dicha por esa misma voz. El generador añade ambas presentaciones, así que no duplicarlas en el guion.

## Uso desde la raíz del proyecto

```sh
python3 App/podcast/podcast.py plan --tema 'cómo conectar dos ideas' --enfoque creatividad --hora 9
```

`plan` no llama a ElevenLabs, no cuesta créditos y no reserva una dupla. Para producir, preparar un JSON con un arreglo de textos alternos (quien conduce habla primero), por ejemplo `["¿Qué dos ideas conectarías hoy?", "Una nota de mi cuaderno y algo que sé explicar."]`. Luego:

```sh
python3 App/podcast/podcast.py producir --tema 'cómo conectar dos ideas' --enfoque creatividad --hora 9 --guion guion.json --salida episodio.mp3
```

`producir` usa créditos de ElevenLabs. Requiere Python 3, FFmpeg y la clave en el llavero de la Mac (`AgenticOS-ElevenLabs` / `AgenticOS`) o en `ELEVENLABS_API_KEY`. No sobrescribe MP3. Recalcula el reparto al iniciar, sintetiza cada turno y verifica que el MP3 se decodifique completo. Solo entonces agrega una fila a `historial.jsonl`, que nace con el primer episodio real. Conservar el historial junto al catálogo si se mueve el flujo a otra máquina. No se programa ni publica el audio automáticamente.

## Dirección de voz

`plan --guion ...` calcula una partitura sin gastar créditos. Cada turno puede ser texto o un objeto con `texto`, `intencion`, `intensidad` (1–5) y una nota editorial `sentimiento`. Ejemplo: `{"texto":"Te escucho.","intencion":"acompanar","intensidad":4,"sentimiento":"empatía sin lástima"}`. Para texto sin anotar se usan pistas simples de puntuación y del turno anterior: son sugerencias, no un clasificador semántico. Revisar el subtexto en contexto, en particular humor, negación y ambigüedad. La nota `sentimiento` explica la decisión al editor; no se lee en voz alta. Con guion, el casting contempla la afinidad de las intenciones de cada rol además del tema, hora y rotación. En producción v2 la intención e intensidad modulan estabilidad, velocidad, exageración de estilo y pausa tras el turno; la similitud se conserva. Estos perfiles son experimentales, no una calibración definitiva de las voces. La audición v3 es una comparación experimental, no el modo predeterminado.
