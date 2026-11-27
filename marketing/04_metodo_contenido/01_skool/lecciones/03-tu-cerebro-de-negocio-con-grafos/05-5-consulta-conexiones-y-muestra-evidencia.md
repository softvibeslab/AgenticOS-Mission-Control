---
curso: "Tu cerebro de negocio con grafos"
curso_id: "6fca683a"
curso_estado: "publicado"
modulo: null
leccion: "5. Consulta conexiones y muestra evidencia"
leccion_id: "a178facd2092446d913c02e778930336"
orden: 5
estado: "publicado"
url: "https://www.skool.com/agenticos/classroom/6fca683a?md=a178facd2092446d913c02e778930336"
tiene_video: false
video_url: null
videos_enlazados: []
recursos: []
acceso_curso:
  privacy: 1
  privacy_interpretacion: "restringido por tier de membresía"
  minTier: 2
  minTier_nombre: "Standard"
  minAccessLevel: null
lockFreeTrial: 0
chars: 2412
---
# 5. Consulta conexiones y muestra evidencia

> Curso: **Tu cerebro de negocio con grafos** · [Ver en Skool](https://www.skool.com/agenticos/classroom/6fca683a?md=a178facd2092446d913c02e778930336)

Objetivo

Contestar una pregunta de varios pasos sin convertir una hipótesis en un hecho.

Explicación para el alumno

Una consulta útil sigue un camino explícito. Partimos de Relay, buscamos los entregables que DEPENDEN_DE él, los proyectos que los INCLUYEN, sus clientes y sus coordinadores. No inferimos responsables por proximidad visual.

Pregunta de prueba

«Si Relay falla, ¿qué entregables dependen de ese servicio, para qué clientes y quién coordina cada proyecto?»

Recorrido manual

1. Busca relaciones DEPENDE_DE con destino N07: R05 y R10.

2. Identifica los entregables N08 y N09.

3. Busca quién los incluye: R03 lleva a Faro y R08 a Eco.

4. Busca sus clientes: R01 lleva a Luma y R06 a Nido.

5. Busca quién coordina cada proyecto: R02 lleva a Ana y R07 a Bruno.

6. Para saber quién mantiene Relay, consulta R11 por separado.

Respuesta esperada

«En el caso hipotético de una interrupción de Relay, la Secuencia de bienvenida de Faro para Luma podría verse afectada; Ana coordina Faro (F1.1, F1.2, F1.3). También podría verse afectado el Recordatorio de citas de Eco para Nido; Bruno coordina Eco (F2.1, F2.2, F2.3). Ana mantiene Relay (F3.1). El riesgo está documentado en F3.2. Las fuentes no confirman una interrupción actual ni permiten estimar su duración o coste».

¿Por qué ayuda el grafo?

El recorrido une dependencias, proyectos, clientes y responsables procedentes de varias fuentes. En documentos convencionales también podrías obtener la respuesta leyendo y contrastando todo. El grafo hace explícitas las conexiones para reutilizarlas en consultas sucesivas; no garantiza ser más rápido o más correcto en cualquier caso.

Límites de recuperación

Una relación ausente puede ser un dato que falta, no una prueba de inexistencia. Una búsqueda puede seleccionar la entidad equivocada, limitar demasiado los saltos o recuperar una versión antigua. Una búsqueda por similitud textual puede ayudar a localizar fragmentos, pero la similitud no demuestra una relación. Conserva las fuentes para revisar detalles que el grafo haya simplificado.

Ejercicio

Responde «¿Quién coordina Eco?» y después «¿Qué coste tendrá una interrupción?». Para la segunda, la respuesta correcta es «no consta en las fuentes». No calcules un coste con cifras inventadas.

Entrega

Dos respuestas con evidencia y una abstención correcta. Registra cuánto tardaste y dónde necesitaste volver a los documentos.
