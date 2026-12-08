---
id: wf-n3-002
tipo: integracion
nombre: Conector WhatsApp Business + CRM
nivel: 3
mundo: ventas
problema: Vendes por WhatsApp pero cada conversación es un universo aparte — sin registro, sin seguimiento, sin saber cuánto dinero hay en tu bandeja.
resultado: Conversaciones sincronizadas, prospectos calificados automáticamente y seguimientos registrados en tu CRM sin que toques nada.
tiempo_valor: 45 min de setup → cada lead de WhatsApp queda registrado y con seguimiento
apps: [2chat, whatsapp, googlesheets]
herramientas: [_2CHAT_MCP_GET_WHATSAPP_MESSAGES, _2CHAT_MCP_GET_WHATSAPP_NUMBERS, GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND, GOOGLESHEETS_BATCH_GET]
requisitos: [2Chat conectado con tu número de WhatsApp Business, CRM de arranque (wf-n2-004) funcionando, Criterios de calificación definidos (3 preguntas)]
alternativa_sin_conexion: Exporta el chat de WhatsApp (sin medios) y pégalo; el prompt extrae los leads y te da las filas para tu CRM.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-002
siguiente: ec-n4-002
metricas_exito: [1 semana sin leads de WhatsApp fuera del CRM, Calificación automática coincide con tu juicio en ≥8 de 10 casos]
version: 1.0.0
estado: publicado
---

# Conector WhatsApp Business + CRM

**Integración Premium del Marketplace.** El agente corre cada tarde: lee las conversaciones nuevas, califica y registra. Tú vendes; él archiva.

## Pasos

1. Define tus 3 criterios de calificación (ej.: ¿preguntó precio? ¿tiene urgencia? ¿es mi cliente tipo?).
2. Configura la tarea programada (diaria, 19:00) con el prompt de abajo.
3. Primera semana: revisa su calificación contra tu olfato. Ajusta los criterios, no el prompt entero.
4. Cuando confíes: solo mira el resumen diario y el CRM.

## Prompt del agente (tarea programada, diario 19:00)

```
Eres mi registrador de ventas de WhatsApp. Cada día:
1. Lee las conversaciones de WhatsApp (2Chat) con actividad en las últimas 24 h.
2. Detecta PROSPECTOS: alguien preguntando por servicios, precios, disponibilidad.
3. CALIFICA cada uno (A/B/C) con mis criterios: [TUS 3 CRITERIOS].
4. Actualiza mi hoja "CRM AgenticOS": nuevos con etapa "nuevo" + calificación;
   existentes con última interacción y nota de 1 línea de qué se habló.
5. Envíame el resumen: nuevos leads, calificación, y los 🔴 que necesitan
   respuesta MÍA hoy (negociación, objeción, cierre).
Reglas: NUNCA respondas a nadie en WhatsApp — solo lees y registras.
No registres conversaciones personales (familia, amigos): si dudas, pregúntame una vez
y recuerda mi respuesta.
```

## Cómo lo verifica Hermes

- **Con artefacto**: filas nuevas en el CRM con origen "WhatsApp".
- **Verificado**: 7 días corriendo solo + comparación calificación automática vs tuya ≥80%.

## Siguiente paso

→ [ec-n4-002 Máquina de ventas]: este conector se vuelve una pieza del pipeline completo, de prospección a propuesta.
