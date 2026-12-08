---
id: pl-n1-006
tipo: plantilla
nombre: Vacía tu cabeza — ideas sueltas a Google Tasks
nivel: 1
mundo: operacion
problema: Traes 30 pendientes en la cabeza, en notas sueltas y en chats contigo mismo; nada tiene orden ni fecha.
resultado: Todo capturado en Google Tasks, clasificado en 4 listas y con lo urgente fechado.
tiempo_valor: 10 min → la cabeza despejada
apps: [googletasks]
herramientas: [GOOGLETASKS_INSERT_TASK, GOOGLETASKS_LIST_TASK_LISTS]
requisitos: [Google Tasks conectado en tu Muse — o cualquier lista que uses]
alternativa_sin_conexion: El prompt te devuelve la lista clasificada en texto; cópiala a tu app de tareas favorita.
canal: [muse, app]
plan: free_comunidad
mision: m-cur-006
siguiente: wf-n2-005
metricas_exito: [≥10 pendientes capturados y clasificados, Las 3 tareas urgentes tienen fecha]
version: 1.0.0
estado: publicado
---

# Vacía tu cabeza — ideas sueltas a Google Tasks

## Pasos

1. Pon un timer de 5 minutos y escribe TODO lo que traes pendiente, sin orden ni filtro (brain dump).
2. Pega el prompt con tu lista. Deja que clasifique y cree las tareas.
3. Revisa solo la lista HOY. Las demás ya están guardadas, no en tu cabeza.

## Prompt

```
Este es mi brain dump de pendientes (sin orden):
[TU LISTA]
1. Clasifica cada punto en: HOY / ESTA SEMANA / ALGÚN DÍA / DELEGAR.
2. Reescribe cada tarea empezando con un verbo ("llamar a…", "enviar…").
3. Detecta duplicados y lo que en realidad son proyectos (más de 3 pasos) — sepáralos.
4. Crea las tareas en Google Tasks en esas 4 listas, con fecha para las de HOY y ESTA SEMANA.
5. Dime: ¿qué 3 cosas de ALGÚN DÍA debería borrar sin culpa?
No agregues tareas que yo no mencioné.
```

## Cómo lo verifica Hermes

- **Con artefacto**: captura de tus listas en Tasks.
- **Verificado**: 3 días después, ≥50% de las tareas de HOY completadas.

## Siguiente paso

→ [wf-n2-005 Agenda inteligente]: cruza estas tareas con tu calendario usando la matriz de Eisenhower.
