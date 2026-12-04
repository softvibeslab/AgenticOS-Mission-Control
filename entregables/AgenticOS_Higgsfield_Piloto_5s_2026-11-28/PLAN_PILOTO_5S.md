# AgenticOS · Plan de primer video con Higgsfield

Fecha: 28 de noviembre de 2026 · America/Cancun.
Estado actualizado: clip generado con Seedance 2.5 en Higgsfield; una sola generación, 80 créditos. Dos versiones locales verificadas de 5 segundos, 1080×1920, 24 fps y sin audio. Saldo final: 2,228.98 créditos.

Entregas: [video limpio](lucia_clip_02_5s_v01_clean.mp4) · [video con rótulos](lucia_clip_02_5s_v01_texto.mp4). Registro: [EJECUCION_CLIP_02.json](EJECUCION_CLIP_02.json). El resto del documento conserva el plan previo; sus pasos pendientes describen la planificación original.

## Recomendación

Producir primero una toma de 5 segundos del **clip 02: Lucía abrumada ante su laptop**. La imagen corregida ya existe y permite evaluar rostro, manos, cámara y escenario antes de introducir la transformación del clip 05.

Es una prueba útil y una toma reutilizable en el pitch de 60 segundos. No es todavía un anuncio completo ni pretende contar toda la propuesta en cinco segundos.

El documento `01_PROMPT_PARA_CHATGPT.md` del paquete conserva una tarea anterior: generar solamente la imagen del clip 05. Se trata como contexto histórico. El pedido actual del usuario es analizar el paquete y preparar un plan de video de cinco segundos.

## Qué se revisó

- 45 archivos: 24 PNG, 11 Markdown, 7 JSON y 3 TXT.
- Todos los 44 registros del manifiesto tienen tamaño y SHA-256 correctos; no faltan archivos.
- Las 24 imágenes tienen las dimensiones declaradas.
- Referencia D y candidata D son copias binarias idénticas. Las exportaciones de las cuatro candidatas actuales y del clip 02 corresponden exactamente al ajuste LANCZOS de sus originales.
- Se leyeron los documentos, prompts, selección, estado, manifiesto y contexto editorial. Se inspeccionaron las dos referencias principales, las tres hojas de casting y las versiones intermedias del clip 02.
- El pitch del paquete es idéntico al pitch proporcionado en el escritorio.
- No hay video ni audio generado. Solo hay una escena de Lucía preparada como imagen, además del casting.

## Decisiones que deben conservarse

**Identidad:** Lucía D de la tercera tanda, ya elegida por el usuario. Lunar en su mejilla izquierda; no espejar. Mantener rostro, edad aparente, piel, chongo bajo, delantal mostaza, camiseta blanca y arracadas.

**Escenario:** terracota, talavera azul y blanca, ventana a la izquierda, estantes de pan a la derecha. El clip 02 añade lámpara cálida, teléfono iluminado y escritorio desordenado.

**Dispositivos:** la tapa exterior de la laptop es metálica lisa. La pantalla mira hacia Lucía. No dibujar interfaz en la tapa. Papeles sin pseudoescritura.

**Estado de aprobación:** el casting D está aprobado. El fotograma del clip 02 fue corregido y revisado técnicamente; el paquete no registra aprobación explícita del usuario de ese fotograma. Este plan lo propone como base y no cambia ese estado.

**Contexto comercial:** la Lucía panadera es ficticia; no es BP1 ni la diseñadora de los carruseles. Precios, garantía y escasez pendientes no se incorporan al piloto. Los carruseles SISTEMA/CEREBRO son una línea de trabajo aparte.

## Archivos de entrada

Rutas relativas a este plan:

1. Fotograma inicial:
   [lucia_clip_02_problema.png](../AgenticOS_Lucia_ChatGPT_2026-11-28/guiones-video/assets/lucia/tomas/lucia_clip_02_problema.png)
2. Referencia auxiliar de identidad:
   [lucia_referencia.png](../AgenticOS_Lucia_ChatGPT_2026-11-28/guiones-video/assets/lucia/lucia_referencia.png)

El primer archivo determina encuadre, pose, luz y ubicación de los objetos. El segundo orienta la identidad; no debe sustituir el encuadre inicial. No usar candidatas A/B/C ni versiones v1/v2 del clip 02.

![Fotograma propuesto](../AgenticOS_Lucia_ChatGPT_2026-11-28/guiones-video/assets/lucia/tomas/lucia_clip_02_problema.png)

## Configuración verificada en el plugin

| Parámetro | Propuesta |
|---|---|
| Herramienta | Higgsfield, generación desde imagen |
| Modelo | Seedance 2.5 (`seedance_2_5`) |
| Modo | `omni_reference` |
| Duración solicitada | 5 segundos |
| Formato | 9:16 |
| Resolución | 1080p; verificar dimensiones del archivo obtenido |
| Audio generado | Desactivado |
| Bitrate | Standard |
| Cantidad | 1 toma |
| Cámara | Acercamiento muy sutil, casi fija |
| Primer fotograma | Clip 02 final |
| Referencia de identidad | Lucía D |
| Fotograma final | No se aporta: aún no existe una referencia final validada |

El catálogo activo recomienda Seedance 2.5 como modelo general y confirma referencias, 9:16, 5 segundos y 1080p. Se usa generación directa desde imagen; no es necesario inventar un preset ni recurrir a transferencia de movimiento, que requeriría un video conductor.

La cotización del plugin para los parámetros de arriba fue **80 créditos**, consultada el 28-nov-2026. Es una estimación sin envío de trabajo. Se obtuvo sin subir referencias: no valida entradas, plan de cuenta ni disponibilidad de ejecución. Revalidar el costo con los medios confirmados antes del envío. La cotización guardada no se debe ejecutar tal cual, pues carece de las referencias.

La guía pública sitúa Seedance 2.5 en planes Pro/Plus y superiores; la elegibilidad de esta cuenta no se comprobó. No sustituir silenciosamente modelo ni presupuesto si la cuenta lo rechaza.

## Acción de los cinco segundos

| Tiempo objetivo | Acción |
|---|---|
| 0–1.5 s | Mantener la composición inicial. Lucía mira la laptop; respiración y parpadeo naturales. |
| 1.5–3.5 s | Un gesto mínimo de los dedos sobre las sienes. La pantalla del teléfono emite un pulso suave. |
| 3.5–5 s | Exhalación contenida y descenso mínimo de hombros; continúa preocupada. |

La cámara se acerca muy lentamente durante toda la toma. Los tiempos son dirección creativa, no garantías de precisión del generador.

**Ajuste respecto al movimiento original:** se simplifican las dos vibraciones y el movimiento de papeles a un pulso de pantalla, manteniendo los objetos quietos. Esto reduce elementos móviles en el primer ensayo. No hay órbita, transformación ni nodos verdes: esos elementos pertenecen al clip 05.

## Prompt

Usar el contenido de [PROMPT_CLIP_02_EN.txt](PROMPT_CLIP_02_EN.txt).

El prompt presupone que se adjuntaron ambas imágenes con sus roles. No basta con escribir sus rutas locales en un campo de prompt.

## Pasos de ejecución

1. Cargar las dos imágenes en Higgsfield y asignar fotograma inicial / referencia de identidad.
2. Comprobar modelo, parámetros y costo con las referencias efectivamente adjuntas.
3. Enviar una sola generación con el prompt guardado y conservar su identificador.
4. Seguir ese mismo trabajo hasta que termine; no repetir el envío para consultar estado.
5. Inspeccionar reproducción completa y fotogramas al inicio, centro y final.
6. Si falla continuidad, corregir una sola variable. Ante deformación de manos, eliminar el roce y mantener respiración/parpadeo. Ante cambio de cámara excesivo, usar cámara fija. Una nueva toma es otro gasto, no está incluida en los 80 créditos.
7. Descargar la toma aceptada y verificar duración, resolución y orientación antes de editar.

**Acceso a los archivos:** los PNG están en disco local. Los helpers de adjuntos del conector no aceptan una ruta local como si fuera un adjunto de ChatGPT. Al ejecutar, la carga puede hacerse por la interfaz de Higgsfield desde estos archivos; después se usarán los medios confirmados. No se ha iniciado esa carga.

## Revisión de calidad

- Lucía reconocible en toda la toma; lunar en el lado correcto.
- Dedos y manos sin duplicaciones, fusiones ni saltos.
- Laptop, papeles y teléfono sin cambios de forma ni nuevas interfaces.
- Talavera y estantes estables; luz cálida sin parpadeo accidental.
- Una toma continua; sin cortes inventados ni salto a un retrato frontal.
- Cinco segundos comprobados en el archivo. Conformar en edición si el contenedor difiere.
- 9:16 y dimensiones reales verificadas. La fuente 1080×1920 procede de una exportación; no atribuirle detalle nativo inexistente.

## Edición posterior

Conservar un máster limpio y crear una versión con:
- Texto: **Mil herramientas. Cero tiempo.**
- “tiempo” en verde `#2EF59B`, resto blanco; tipografía Inter Tight.
- Rótulo pequeño y legible: **Ejemplo ilustrativo**.
- Voz del pitch, si se incorpora posteriormente: “Tenemos ChatGPT y mil herramientas… y seguimos apagando fuegos.”
- Medir la locución real antes de mezclar. La voz todavía no está seleccionada ni generada.
- Añadir texto en edición. No pedir al modelo que dibuje letras.

Nombres previstos: `lucia_clip_02_5s_v01_clean.mp4` y `lucia_clip_02_5s_v01_texto.mp4`. Son nombres de entregables futuros, no archivos ya creados.

## Continuación del resto del video

| Clip | Siguiente trabajo |
|---|---|
| 2 | Este piloto: animar la escena existente y validar continuidad. |
| 5 | Crear imagen de conocimiento ordenado con ambas referencias; después animar papeles/nodos. |
| 6 | Crear imagen de aprobación en el teléfono; animar con el dedo coherente con el agarre. |
| 8 | Crear imagen del taller y cuaderno; animar asentimiento y escritura discreta. |
| 12 | Crear imagen de cierre tranquilo; animar laptop y café con manos coherentes. |
| 1, 3, 4, 10 | Preparar tomas de Roger y voz; el paquete no contiene sus referencias finales. |
| 7, 11 | Diseñar gráficos y revisar el contenido comercial antes de publicar. |
| 9 | Crear y animar la escena de ciudad/comunidad. |

## Fuentes de ejecución consultadas

- Skill local: `/Users/rogergv/.codex/plugins/cache/openai-curated-remote/app-6a3293e129088191abf0875820e839da/2.2.2/skills/higgsfield/SKILL.md`.
- Catálogo y esquema activos del conector: `models_list` / `models_get`, 28-nov-2026.
- Cotización activa: `estimate_video_cost`, 80 créditos, sin generación.
- [Guía oficial: usar Seedance](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-seedance).
- [Guía oficial: prompts de imagen a video](https://higgsfield.ai/creator-hub/help-center/getting-started/how-do-i-write-a-good-prompt).

