---
id: ec-n4-003
tipo: workflow
nombre: Soporte 24/7 con tu conocimiento y escalamiento humano
nivel: 4
mundo: comunicacion
problema: Tus clientes preguntan a las 11pm y en domingo; o contestas tú a deshoras, o pierdes la venta/confianza.
resultado: Un agente que responde por WhatsApp con TU conocimiento (tu bóveda, no genérico), resuelve lo frecuente y te escala solo lo que de verdad te necesita.
tiempo_valor: 1 día de setup → disponibilidad 24/7 sin quemarte
apps: [2chat, whatsapp]
herramientas: [_2CHAT_MCP_GET_WHATSAPP_MESSAGES, _2CHAT_MCP_SEND_WHATSAPP_MESSAGE]
requisitos: [2Chat con número de WhatsApp Business DEDICADO al soporte (no tu número personal), Bóveda de conocimiento en Hermes con tus FAQs/procesos/políticas, Banco de respuestas (pl-n1-007) como semilla, 2 semanas de modo supervisado ANTES de soltar]
alternativa_sin_conexion: Autorespuesta de WhatsApp Business con tus 10 FAQs del banco de respuestas — cubre el 60% a costo cero.
canal: [hermes, app]
plan: premium
mision: m-eco-003
siguiente: ec-n4-005
metricas_exito: [≥70% de consultas resueltas sin escalarte tras calibración, Cero respuestas inventadas detectadas en auditoría semanal]
version: 1.0.0
estado: publicado
---

# Soporte 24/7 con escalamiento humano

**El único flujo del catálogo donde un agente responde directo a terceros** — por eso sus reglas son las más estrictas y el periodo supervisado es obligatorio, no sugerido.

## Arquitectura

```
Cliente escribe (cualquier hora) ──▶ AGENTE lee
  ├─ ¿Está en mi bóveda? (FAQ, política, proceso, precio público)
  │     SÍ ──▶ responde con MI conocimiento + registra en bitácora
  │     NO ──▶ "Déjame confirmarlo con [TU NOMBRE], te respondo mañana a primera hora"
  │              + te ESCALA con contexto y borrador de respuesta
  └─ ¿Es sensible? (queja, cancelación, negociación, urgencia médica/legal)
        ──▶ escala SIEMPRE, sin intentar resolver
```

## Pasos de implementación

1. Alimenta la bóveda: FAQs, políticas, precios públicos, procesos de entrega. **El agente solo puede decir lo que está ahí.**
2. **Modo supervisado (2 semanas)**: el agente redacta, tú apruebas cada envío. Audita: ¿qué inventó? ¿qué escaló de más/de menos?
3. Suelta por categorías: primero horarios y FAQs; precios después; nunca negociaciones.
4. Auditoría semanal permanente: lee 10 conversaciones al azar. El día que detectes una respuesta inventada, el agente vuelve a supervisado.

## Reglas duras

- Si no está en la bóveda, **no se responde** — se escala. "No sé, lo confirmo" es una respuesta profesional; inventar precios no.
- El agente se presenta como asistente, nunca se hace pasar por ti.
- Quejas y cancelaciones son SIEMPRE humanas.
- Bitácora completa de cada conversación en tu bóveda (es tu material de mejora y tu respaldo).

## Cómo lo verifica Hermes

- **Verificado**: 2 semanas post-supervisión con ≥70% resolución, bitácora completa y auditoría sin invenciones.

## Siguiente paso

→ [ec-n4-005 Fábrica white-label]: el soporte 24/7 instalado con la bóveda DEL CLIENTE es tu producto recurrente más defendible.
