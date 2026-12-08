---
id: wf-n2-002
tipo: workflow
nombre: Inbox cero asistido
nivel: 2
mundo: comunicacion
problema: Tu bandeja tiene 400 correos sin leer y cada respuesta te cuesta 10 minutos de redacción.
resultado: Correos etiquetados por prioridad y borradores listos con tu tono — tú solo revisas y envías.
tiempo_valor: 20 min de setup → ~1 h/día
apps: [gmail]
herramientas: [GMAIL_FETCH_EMAILS, GMAIL_LIST_LABELS, GMAIL_BATCH_MODIFY_MESSAGES, GMAIL_CREATE_EMAIL_DRAFT]
requisitos: [Gmail conectado, Banco de tono (pl-n1-007) hecho, Haber corrido pl-n1-001 al menos 3 días]
alternativa_sin_conexion: Pega los 10 correos que más te pesan y el prompt te devuelve los borradores; los copias tú a Gmail.
canal: [muse, app]
plan: free_comunidad
mision: m-con-001
siguiente: wf-n3-001
metricas_exito: [3 borradores enviados con ≤1 edición tuya, Bandeja bajo 20 sin leer al final de la semana]
version: 1.0.0
estado: publicado
---

# Inbox cero asistido

El paso natural después del resumen diario (pl-n1-001): la IA ya no solo lee — **escribe borradores y organiza**, pero el botón de enviar sigue siendo tuyo.

## Pasos

1. Corre el prompt una vez al día, después de tu bloque de trabajo profundo (no al despertar).
2. Revisa los borradores en Gmail (quedan en Borradores, nunca se envían solos).
3. Ajusta el que no suene a ti y dile al Muse qué cambiaste — así aprende tu tono.

## Prompt

```
Procesa mi bandeja de Gmail (últimas 24 h):
1. ETIQUETA cada correo: crea/usa las etiquetas AG-Urgente, AG-Hoy, AG-Espera
   y aplícalas según prioridad real (cliente > prospecto > admin > promo).
2. Para cada AG-Urgente y AG-Hoy que espere respuesta: crea un BORRADOR
   en Gmail con mi tono (usa mi banco de respuestas). Deja [DATO] donde
   falte información que solo yo sé.
3. Repórtame: cuántos etiquetaste de cada uno, qué borradores creaste
   y cuáles correos necesitan una decisión mía que no puedes redactar.
Reglas: NUNCA envíes — solo borradores. No archives ni borres nada.
```

## Cómo lo verifica Hermes

- **Con artefacto**: captura de etiquetas AG-* aplicadas + borradores creados.
- **Verificado**: 1 semana con bandeja <20 sin leer y ≥3 borradores enviados casi sin editar.

## Siguiente paso

→ [wf-n3-001 Digest diario 7am]: la lectura se vuelve automática; tú solo recibes el reporte.
