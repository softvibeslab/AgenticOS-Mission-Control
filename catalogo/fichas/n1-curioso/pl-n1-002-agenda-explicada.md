---
id: pl-n1-002
tipo: plantilla
nombre: Mi agenda explicada
nivel: 1
mundo: operacion
problema: Tu agenda vive en tu cabeza; revisas el calendario 20 veces y aun así llegas corriendo.
resultado: Un briefing del día — qué tienes, qué preparar y dónde están tus huecos de trabajo profundo.
tiempo_valor: 5 min de setup → empieza cada día con claridad
apps: [googlecalendar]
herramientas: [GOOGLECALENDAR_EVENTS_LIST]
requisitos: [Google Calendar conectado en tu Muse — o pegar tu agenda]
alternativa_sin_conexion: Escribe tu agenda de hoy (hora — evento) donde dice [AGENDA] y el prompt genera el mismo briefing.
canal: [muse, app]
plan: free_comunidad
mision: m-cur-002
siguiente: wf-n2-005
metricas_exito: [Briefing con huecos de trabajo profundo identificados, Preparaste una reunión con la info del briefing]
version: 1.0.0
estado: publicado
validado_en_vivo: "2026-12-05"
---

# Mi agenda explicada

## Pasos

1. En tu Muse, pega el prompt al empezar el día (ideal: antes del primer café de trabajo).
2. Bloquea en tu calendario el hueco de trabajo profundo que te sugiera.
3. Úsalo 5 días; nota cuántas veces dejaste de abrir el calendario.

## Prompt

```
Lee mi Google Calendar de hoy (solo lectura).
Dame mi briefing del día:
1. AGENDA: cada evento con hora, duración y qué necesito preparar (si el título no lo dice, pregúntame).
2. HUECOS: mis bloques libres de +45 min, marcados como candidatos a trabajo profundo.
3. ALERTA: traslapes, reuniones sin agenda clara o días sobrecargados.
Cierra con: "Si solo logras UNA cosa hoy, que sea: …" (elígela por impacto, no por hora).
No inventes eventos; si el calendario está vacío, dilo.

[Si no hay conexión, usa esta agenda: [AGENDA]]
```

## Cómo lo verifica Hermes

- **Con artefacto**: briefing guardado en tu bóveda.
- **Verificado**: 5 briefings en 5 días + 1 bloque de trabajo profundo agendado de verdad.

## Siguiente paso

→ [wf-n2-005 Agenda inteligente]: Calendar + Tasks con matriz de Eisenhower, el insumo de tu futuro podcast personal.
