---
id: pl-n2-003
tipo: plantilla
nombre: Generador de propuestas desde minutas
nivel: 2
mundo: ventas
problema: Sales de la reunión con el cliente entusiasmado… y la propuesta te toma 3 días (y a veces el cliente se enfría).
resultado: De notas de reunión a propuesta comercial estructurada — alcance, tiempos, entregables, precio — el mismo día.
tiempo_valor: 10 min por propuesta → antes 2–3 h
apps: [googledocs, googledrive]
herramientas: [GOOGLEDOCS_CREATE_DOCUMENT, GOOGLEDRIVE_CREATE_FOLDER]
requisitos: [Google Docs y Drive conectados, Notas de la reunión (grabadas o a mano), Tu ficha de contexto con tu oferta (pl-n1-005)]
alternativa_sin_conexion: El prompt te da la propuesta en markdown; cópiala a Word/Docs y dale formato.
canal: [muse, app]
plan: free_comunidad
mision: m-con-003
siguiente: wf-n3-007
metricas_exito: [1 propuesta real enviada el mismo día de la reunión, El cliente respondió a la propuesta]
version: 1.0.0
estado: publicado
---

# Generador de propuestas desde minutas

**Template Free·Comunidad del Marketplace.** La regla de oro: la propuesta se envía el mismo día que la reunión, mientras el cliente sigue caliente.

## Pasos

1. Después de la reunión, junta tus notas (o la transcripción si grabaste).
2. Pega el prompt + notas. Revisa el borrador: ajusta precio y alcance — eso es decisión tuya, no de la IA.
3. Pide que lo guarde como Google Doc en la carpeta del cliente y envíalo.

## Prompt

```
Estas son mis notas de la reunión con [CLIENTE]:
[NOTAS O TRANSCRIPCIÓN]
Mi oferta y forma de trabajar están en mi ficha de contexto (apartado 4).

Genera mi PROPUESTA COMERCIAL:
1. CONTEXTO — qué entendí de su situación y qué quiere lograr (en sus palabras).
2. ALCANCE — qué SÍ incluye (viñetas concretas) y qué NO incluye (igual de claro).
3. ENTREGABLES Y TIEMPOS — tabla: entregable | fecha | depende de.
4. INVERSIÓN — estructura de precio con [PRECIO] para que yo lo fije; si en las notas
   mencionamos cifras, úsalas como referencia marcándolas "mencionado en reunión".
5. SIGUIENTE PASO — una sola acción clara con fecha (ej. "confirmar por WhatsApp antes del viernes").
Reglas: usa solo lo que está en las notas y mi ficha; lo que falte va como [PENDIENTE: pregunta].
Crea un Google Doc "Propuesta — [CLIENTE] — [FECHA]" en Drive, carpeta del cliente (créala si no existe).
```

## Cómo lo verifica Hermes

- **Con artefacto**: el Doc de la propuesta existe.
- **Verificado**: propuesta enviada el mismo día (fecha del Doc = fecha de la reunión en tu Calendar).

## Siguiente paso

→ [wf-n3-007 Onboarding de cliente]: cuando digan que sí, la carpeta, el contrato y el kickoff se arman solos.
