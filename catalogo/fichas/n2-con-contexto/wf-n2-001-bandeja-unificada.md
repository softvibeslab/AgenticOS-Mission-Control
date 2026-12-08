---
id: wf-n2-001
tipo: workflow
nombre: Bandeja unificada — correo, WhatsApp e Instagram en un solo lugar
nivel: 2
mundo: comunicacion
problema: Te escriben por correo, WhatsApp e Instagram; saltas entre apps todo el día y siempre se te pasa alguien.
resultado: Un solo resumen con TODO lo que te escribieron, quién espera respuesta y los borradores listos con tu tono.
tiempo_valor: 30 min de setup → ~1 h/día recuperada
apps: [gmail, whatsapp, 2chat]
herramientas: [GMAIL_FETCH_EMAILS, TWOCHAT_GET_MESSAGES, TWOCHAT_LIST_CONVERSATIONS]
requisitos: [Gmail conectado, WhatsApp Business o 2Chat conectado, Banco de tono (pl-n1-007) hecho]
alternativa_sin_conexion: Pega los últimos mensajes de cada canal (puedes exportar el chat de WhatsApp) y el prompt arma la misma bandeja unificada.
canal: [muse, app]
plan: free_comunidad
mision: m-con-002
siguiente: wf-n3-001
metricas_exito: [Una bandeja unificada generada con los 3 canales, Nadie sin responder >24 h durante 1 semana]
version: 1.0.0
estado: publicado
---

# Bandeja unificada

**La misión activa del nivel "Con contexto" en la app.** Es el salto de "la IA me responde" a "la IA vigila mis canales por mí" — todavía con tu aprobación en cada envío.

## Pasos

1. Verifica tus conexiones: Gmail ✅ y WhatsApp/2Chat ✅ (Instagram entra vía 2Chat si tienes la bandeja conectada; si no, pega los DMs a mano — cuenta igual para la misión).
2. Corre el prompt una vez al día (sugerido: 12:00, después de tu bloque de trabajo profundo).
3. Aprueba o edita los borradores — tú envías, la IA no envía nada sola en este nivel.
4. Cuando lleves 5 días seguidos, estás listo para automatizarlo (nivel 3).

## Prompt

```
Arma mi BANDEJA UNIFICADA de hoy:
1. Lee mis últimos 20 correos de Gmail y las conversaciones recientes de WhatsApp (2Chat).
   [Si me falta algún canal, te pego los mensajes aquí: [MENSAJES]]
2. Júntalo todo en UNA tabla: canal | quién | qué quiere | urgencia (🔴🟡⚪) | espera respuesta (sí/no).
3. Para cada 🔴 y 🟡 que espere respuesta: redacta un borrador CON MI TONO
   (está en mi banco de respuestas / ficha de contexto). Deja [DATO] donde falte información.
4. ALERTA ESPECIAL: clientes o prospectos sin respuesta desde hace +24 h.
Reglas: solo lectura — NO envíes nada; yo apruebo cada mensaje. No inventes mensajes ni remitentes.
```

## Cómo lo verifica Hermes

- **Con artefacto**: captura de la bandeja unificada en tu bóveda.
- **Verificado**: 5 bandejas en 5 días + cero conversaciones de clientes sin respuesta >24 h esa semana.

## Siguiente paso

→ [wf-n3-001 Digest diario 7am]: esta misma bandeja te llega sola cada mañana, sin pedirla.
→ Si vendes por WhatsApp: [wf-n3-002 Conector WhatsApp + CRM].
