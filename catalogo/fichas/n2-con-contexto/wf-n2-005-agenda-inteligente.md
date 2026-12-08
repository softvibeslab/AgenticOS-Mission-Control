---
id: wf-n2-005
tipo: workflow
nombre: Agenda inteligente — Calendar + Tasks con Eisenhower
nivel: 2
mundo: operacion
problema: Tienes calendario Y lista de tareas, pero viven separados; el día se te va en reuniones y lo importante nunca encuentra hueco.
resultado: Un plan del día que cruza tu agenda con tus pendientes usando la matriz de Eisenhower — lo importante con cita, no "cuando se pueda".
tiempo_valor: 10 min/día → tus prioridades dejan de ser decorativas
apps: [googlecalendar, googletasks]
herramientas: [GOOGLECALENDAR_EVENTS_LIST, GOOGLETASKS_LIST_TASKS, GOOGLECALENDAR_CREATE_EVENT]
requisitos: [Calendar y Tasks conectados, Tareas capturadas (pl-n1-006)]
alternativa_sin_conexion: Pega tu agenda y tu lista de pendientes; el prompt arma el mismo plan y tú bloqueas los huecos a mano.
canal: [muse, hermes, app]
plan: free_comunidad
mision: m-con-006
siguiente: wf-n3-001
metricas_exito: [Plan diario generado 5 días seguidos, ≥3 bloques de trabajo importante agendados y cumplidos]
version: 1.0.0
estado: publicado
validado_en_vivo: "2026-12-05"
---

# Agenda inteligente

**El insumo directo del podcast personal de la app (SPEC-10)**: mismo cruce de agenda + tareas + prioridades, primero en texto, después en audio.

## Pasos

1. Corre el prompt al inicio del día (o la noche anterior).
2. Aprueba los bloques que propone ANTES de que los cree en tu calendario.
3. Al final del día dile qué se cumplió — la propuesta de mañana mejora con eso.

## Prompt

```
Arma mi PLAN DEL DÍA:
1. Lee mi Calendar de hoy y mis tareas pendientes de Google Tasks.
2. Clasifica mis tareas con la matriz de Eisenhower:
   HAZLO (urgente+importante) / AGÉNDALO (importante) / DELÉGALO / BÓRRALO.
3. Propón bloques concretos en mis huecos libres para los HAZLO y AGÉNDALO
   (time boxing: bloques de 45-90 min, lo importante en mi mejor horario).
4. Dime qué tareas sugieres DELEGAR (a persona o a un agente de este catálogo) y cuáles BORRAR.
5. Muéstrame el plan completo y espera mi OK antes de crear los eventos en Calendar.
Reglas: no muevas ni borres eventos existentes; no crees nada sin mi confirmación.
```

## Cómo lo verifica Hermes

- **Con artefacto**: captura del plan + bloques creados en Calendar.
- **Verificado**: 5 días con plan y ≥60% de bloques importantes cumplidos.

## Siguiente paso

→ [wf-n3-001 Digest diario 7am]: este plan te llega solo cada mañana. Y cuando la app lo soporte, en formato podcast.
