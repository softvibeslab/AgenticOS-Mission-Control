---
id: gap-007
tipo: gap
nombre: La IA no te conoce — repites tu contexto en cada chat
nivel: 1
mundo: contexto
problema: Cada conversación con la IA empieza de cero; recibes respuestas de enciclopedia porque eres un extraño para tu propio asistente.
resultado: Al cerrar el gap — la IA responde como asistente que te conoce: tu negocio, tu tono, tus prioridades. Es EL gap raíz; cerrado, todas las demás fichas rinden el doble.
tiempo_valor: "El multiplicador de todo lo demás"
apps: []
requisitos: []
canal: [hermes, app]
plan: free_comunidad
regla_deteccion: >
  Señales: diagnóstico pregunta 1 = no (la IA no conoce su contexto) — es el gap
  por defecto de todo Curioso. También aplica en niveles superiores si la ficha
  de contexto tiene >3 apartados "sin dato" o lleva >3 meses sin actualizar.
cierra_con: [pl-n1-005, pl-n1-007]
metricas_exito: [Ficha de contexto con los 8 apartados, Diferencia notada en 3 conversaciones con contexto vs sin]
version: 1.0.0
estado: publicado
---

# Gap: la IA no te conoce

## Por qué duele

El 90% se queda en el nivel 1 exactamente por esto (la base de la pirámide): usan IA genérica para problemas específicos. La brecha no se cierra con mejores prompts — se cierra con contexto.

## La escalera que lo cierra

1. **[pl-n1-005 Tu ficha de contexto]** — los 8 apartados del pilar, 30 minutos, una vez.
2. **[pl-n1-007 Banco de respuestas con tu tono]** — que además de conocerte, suene a ti.
3. Después: tu bóveda en Hermes (cuando actives la app) convierte la ficha en grafo vivo.

**Primera victoria sugerida**: pl-n1-005 hoy. Es el prerrequisito silencioso de medio catálogo — por eso el diagnóstico de la app lo recomienda primero a casi todos.
