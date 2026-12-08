---
id: wf-n3-001
tipo: workflow
nombre: Digest diario 7am
nivel: 3
mundo: operacion
problema: Empiezas el día abriendo correo, WhatsApp, calendario y pendientes por separado — 40 minutos de ponerte al día antes de trabajar.
resultado: Un solo mensaje cada mañana a las 7:00 con tu día resuelto — correos clave, agenda, pendientes y LA prioridad — sin pedirlo.
tiempo_valor: 20 min de setup → ~45 min/día, todos los días
apps: [gmail, googlecalendar, googletasks, whatsapp]
herramientas: [GMAIL_FETCH_EMAILS, GOOGLECALENDAR_EVENTS_LIST, GOOGLETASKS_LIST_TASKS, TWOCHAT_SEND_MESSAGE]
requisitos: [Gmail + Calendar + Tasks conectados, Un canal de entrega (WhatsApp vía 2Chat o el propio Muse), Haber corrido pl-n1-001 y pl-n1-002 a mano al menos 3 días]
alternativa_sin_conexion: Versión manual: corre pl-n1-001 + pl-n1-002 con un solo prompt combinado cada mañana — mismo resultado, disparado por ti.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-001
siguiente: ec-n4-006
metricas_exito: [Digest recibido 5 días seguidos sin dispararlo tú, Reportas que ya no "revisas todo" al despertar]
version: 1.0.0
estado: publicado
---

# Digest diario 7am

**Tu primer agente de verdad**: el salto del nivel 2 al 3 no es el prompt — es el *trigger*. Esto corre mientras duermes. Es también el hermano del "podcast personal" de la app (SPEC-10): mismo insumo, formato texto primero, audio después.

## Pasos

1. Prerrequisito honesto: si no corriste el resumen de correos (pl-n1-001) a mano unos días, hazlo primero — así sabrás si el digest automático dice la verdad.
2. Configura la tarea programada en tu Muse (cron diario 7:00) con el prompt de abajo.
3. Elige el canal de entrega: mensaje de WhatsApp a ti mismo (2Chat) o nota en tu Muse.
4. Primera semana: compara el digest contra la realidad 5 minutos al día. Si confías en él, deja de verificar — ese es el momento exacto en que subiste de nivel.

## Prompt del agente (tarea programada, diario 7:00)

```
Eres mi agente de arranque del día. Genera mi DIGEST y envíamelo por [CANAL]:
1. 📧 CORREO: lee mis correos de las últimas 24 h → solo los 🔴 urgentes
   (con la acción) y cuántos 🟡 esperan respuesta.
2. 📅 AGENDA: mis eventos de hoy con hora, y mi mejor hueco de +45 min
   para trabajo profundo.
3. ✅ PENDIENTES: mis tareas de Google Tasks con fecha hoy/vencidas (máx. 5).
4. 🎯 LA PRIORIDAD: cruza todo y dime UNA cosa que, si la hago hoy, el día valió.
Formato: máximo 20 líneas, directo, cero relleno.
Reglas: solo lectura en todas las fuentes; el único envío permitido es el digest a MÍ.
Si una fuente falla, repórtalo en el digest ("⚠️ hoy no pude leer el calendario") — nunca inventes su contenido.
```

## Cómo lo verifica Hermes

- **Declarado**: dices que está configurado.
- **Con artefacto**: captura del digest recibido con timestamp de las 7:00.
- **Verificado**: 5 digests en 5 días consecutivos sin intervención tuya. Este artefacto es el que promueve tu nivel a **Autónomo verificado**.

## Siguiente paso

→ [ec-n4-006 Torre de control]: cuando tengas 2–3 agentes corriendo, el digest evoluciona a dashboard semanal de todos tus agentes.
