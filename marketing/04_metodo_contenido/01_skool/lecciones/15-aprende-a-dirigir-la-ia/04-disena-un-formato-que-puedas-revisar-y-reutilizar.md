---
curso: "Aprende a dirigir la IA"
curso_id: "e246da21"
curso_estado: "borrador"
modulo: null
leccion: "Diseña un formato que puedas revisar y reutilizar"
leccion_id: "809f894a8d814940abdc5b0ca943a7f2"
orden: 4
estado: "publicado"
url: "https://www.skool.com/agenticos/classroom/e246da21?md=809f894a8d814940abdc5b0ca943a7f2"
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
chars: 1970
---
# Diseña un formato que puedas revisar y reutilizar

> Curso: **Aprende a dirigir la IA** · [Ver en Skool](https://www.skool.com/agenticos/classroom/e246da21?md=809f894a8d814940abdc5b0ca943a7f2)

RESULTADO DE APRENDIZAJE

Definirás una salida consistente con campos, valores permitidos y tratamiento de datos ausentes.

CONTENIDO

El formato depende del uso. Para leer una recomendación puede bastar una lista. Para comparar diez consultas convienen campos fijos. Para integrar una respuesta en software necesitarás además validación técnica; solicitar JSON por escrito no garantiza que siempre sea válido.

Define nombres de campos, tipos o unidades, valores permitidos y límites de longitud. Decide cómo representar un dato ausente. Mantén separada la respuesta de las notas de revisión. Si otro sistema consume la salida, comprueba también que no haya texto fuera del formato solicitado.

EJEMPLO LISTO PARA USAR

“Clasifica el siguiente mensaje ficticio y devuelve exactamente estos cuatro campos, uno por línea:

Categoría: INFORMACIÓN | DEMOSTRACIÓN | SOPORTE | INCIERTO

Evidencia: una cita exacta del mensaje, de hasta 15 palabras, o No disponible

Dato pendiente: una pregunta necesaria, o Ninguno

Acción propuesta: un paso para revisión humana, de hasta 20 palabras

Mensaje: ‘Me interesa ver cómo funciona antes de decidir. ¿Podemos organizar una demostración?’

No añadas introducción ni despedida.”

UNA SALIDA VÁLIDA PARA ESTE CASO

Categoría: DEMOSTRACIÓN

Evidencia: “¿Podemos organizar una demostración?”

Dato pendiente: ¿Qué horario te viene bien?

Acción propuesta: Revisar disponibilidad antes de proponer una cita.

EJERCICIO

Diseña cuatro campos para tu tarea. Prueba tres entradas, incluida una sin información suficiente. Comprueba que todas tienen los mismos campos y que ningún valor está fuera de las opciones permitidas.

EVALUACIÓN SOBRE 10

- Campos definidos: 2 puntos.

- Opciones o tipos especificados: 2 puntos.

- Datos ausentes representados de forma consistente: 2 puntos.

- Tres salidas con estructura válida: 3 puntos.

- Formato elegido por su uso: 1 punto.

ENTREGABLE

Plantilla de salida y tres respuestas verificadas.
