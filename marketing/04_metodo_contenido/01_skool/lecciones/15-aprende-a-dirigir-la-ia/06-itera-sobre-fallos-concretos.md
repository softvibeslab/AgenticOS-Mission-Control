---
curso: "Aprende a dirigir la IA"
curso_id: "e246da21"
curso_estado: "borrador"
modulo: null
leccion: "Itera sobre fallos concretos"
leccion_id: "67bbbe2eab724f1d96884f3653f2d7d1"
orden: 6
estado: "publicado"
url: "https://www.skool.com/agenticos/classroom/e246da21?md=67bbbe2eab724f1d96884f3653f2d7d1"
tiene_video: false
video_url: null
videos_enlazados: []
recursos: []
acceso_curso:
  privacy: 0
  privacy_interpretacion: "abierto (todos los miembros)"
  minTier: null
  minTier_nombre: null
  minAccessLevel: null
lockFreeTrial: 0
chars: 1859
---
# Itera sobre fallos concretos

> Curso: **Aprende a dirigir la IA** · [Ver en Skool](https://www.skool.com/agenticos/classroom/e246da21?md=67bbbe2eab724f1d96884f3653f2d7d1)

RESULTADO DE APRENDIZAJE

Corregirás un fallo observable cambiando una variable y registrarás el efecto.

CONTENIDO

Una respuesta que no te sirve puede fallar por objetivo ambiguo, contexto incompleto, criterio contradictorio, formato incorrecto o una limitación del modelo. Identifica el fallo antes de reescribir todo.

Cambia una cosa por vez cuando quieras entender qué mejora el resultado. Mantén las mismas entradas de prueba, el mismo modelo y, si están disponibles, los mismos ajustes. Registra fecha y versión del modelo o producto. Aun así, varias ejecuciones pueden producir respuestas diferentes.

Si una tarea combina extracción y redacción, prueba dos pasos: extraer hechos y después redactar desde los hechos revisados. Ese encadenamiento permite detectar errores intermedios, pero también puede propagar un dato incorrecto. Añade un punto de verificación entre pasos.

EJEMPLO

Fallo observado: el resumen añade una fecha de lanzamiento inexistente.

Cambio en versión 2: “Incluye fechas solo si aparecen literalmente en la ficha. Si no aparecen, escribe ‘Fecha pendiente’. Antes del resumen muestra una lista breve de los datos que utilizarás.”

Comprobación: repetir los casos con fecha, sin fecha y con dos fechas contradictorias. En este último, pedir aclaración en lugar de elegir una arbitrariamente.

EJERCICIO

Selecciona un fallo de las lecciones anteriores. Escribe tu hipótesis, realiza un solo cambio y compara ambas versiones en las mismas tres entradas. Si no mejora, registra el resultado sin forzar una conclusión positiva.

EVALUACIÓN SOBRE 10

- Fallo descrito con evidencia: 2 puntos.

- Hipótesis concreta: 2 puntos.

- Un cambio identificable: 2 puntos.

- Comparación en tres entradas iguales: 3 puntos.

- Decisión de conservar o revertir: 1 punto.

ENTREGABLE

Registro: versión, cambio, casos, resultados y decisión.
