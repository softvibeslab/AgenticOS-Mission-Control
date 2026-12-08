---
id: wf-n2-008
tipo: workflow
nombre: Minuta automática — cada reunión deja rastro
nivel: 2
mundo: operacion
problema: Sales de la reunión con todo claro… y a los 3 días nadie recuerda qué se acordó ni quién hacía qué.
resultado: Un Doc ordenado por reunión — acuerdos, responsables, fechas — ligado a tu calendario, en 5 minutos.
tiempo_valor: 5 min por reunión → cero "¿en qué quedamos?"
apps: [googledocs, googlecalendar, googledrive]
herramientas: [GOOGLEDOCS_CREATE_DOCUMENT, GOOGLECALENDAR_EVENTS_LIST, GOOGLEDRIVE_CREATE_FOLDER]
requisitos: [Docs + Calendar conectados, Notas o transcripción de la reunión (vale audio transcrito o apuntes sucios)]
alternativa_sin_conexion: Pega tus notas y el prompt te devuelve la minuta en markdown; la guardas donde quieras.
canal: [muse, app]
plan: free_comunidad
mision: m-con-008
siguiente: pl-n2-003
metricas_exito: [3 reuniones con minuta el mismo día, 1 malentendido evitado por tener el acuerdo por escrito]
version: 1.0.0
estado: publicado
---

# Minuta automática

La hermana operativa del generador de propuestas (pl-n2-003): misma entrada (notas de reunión), distinta salida. Interna: acuerdos. Externa: propuesta.

## Pasos

1. Al salir de la reunión, pega tus notas (sucias está bien — para eso es esto).
2. Revisa la minuta: los responsables y fechas son decisión humana, confírmalos.
3. Compártela con los asistentes ese mismo día. Minuta de hace una semana = papel mojado.

## Prompt

```
Notas de mi reunión "[TÍTULO]" (está en mi Calendar de hoy):
[NOTAS O TRANSCRIPCIÓN]
Genera la MINUTA:
1. CONTEXTO — quiénes, cuándo, para qué (toma fecha y asistentes del evento del Calendar).
2. ACUERDOS — lista numerada, redactados como hechos ("Se aprobó X"), no como temas.
3. ACCIONES — tabla: acción | responsable | fecha límite. Si no quedó claro el
   responsable o la fecha, ponlo en [PENDIENTE DE ASIGNAR] — no lo adivines.
4. TEMAS ABIERTOS — lo que se tocó pero no se decidió.
Crea un Google Doc "Minuta — [TÍTULO] — [FECHA]" en Drive, carpeta "Minutas"
(créala si no existe). Dame el enlace.
Reglas: solo lo que está en las notas; nada de rellenar con suposiciones.
```

## Cómo lo verifica Hermes

- **Con artefacto**: el Doc existe, fechado el día de la reunión.
- **Verificado**: 3 minutas consecutivas + acciones con responsable asignado.

## Siguiente paso

→ [pl-n2-003 Propuestas desde minutas] si la reunión fue con cliente · → [wf-n3-007 Onboarding] si fue un cierre.
