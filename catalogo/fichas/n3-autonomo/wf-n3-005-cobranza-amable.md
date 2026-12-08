---
id: wf-n3-005
tipo: workflow
nombre: Cobranza amable — recordatorios que no incomodan
nivel: 3
mundo: operacion
problema: Te deben dinero y no cobras por pena; cada recordatorio te cuesta un trago amargo y muchos se te olvidan.
resultado: Recordatorios de pago puntuales, con tu tono y escalamiento gradual — la pena la pone el agente, el dinero llega a ti.
tiempo_valor: 30 min de setup → cobras sin incomodarte (ni olvidarte)
apps: [googlesheets, gmail, whatsapp]
herramientas: [GOOGLESHEETS_BATCH_GET, GMAIL_CREATE_EMAIL_DRAFT, _2CHAT_MCP_SEND_WHATSAPP_MESSAGE]
requisitos: [Hoja de pagos pendientes en Sheets (cliente | monto | vencimiento | estado), Gmail y/o 2Chat conectados, Banco de tono (pl-n1-007)]
alternativa_sin_conexion: El prompt genera los 3 mensajes de la escalera para cada deudor; tú los envías con copiar y pegar.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-005
siguiente: ec-n4-004
metricas_exito: [Cero pagos vencidos sin recordatorio >3 días, 1 pago recuperado que ya dabas por perdido]
version: 1.0.0
estado: publicado
---

# Cobranza amable

La escalera de 3 toques: recordatorio suave (día 1 de vencido) → seguimiento claro (día 7) → mensaje directo con fecha límite (día 15). Siempre con tu tono, nunca con amenazas.

## Pasos

1. Crea tu hoja "Pagos pendientes": cliente | concepto | monto | vencimiento | estado | último toque.
2. Configura la tarea programada (diaria, 10:00) con el prompt de abajo.
3. **Modo borrador el primer mes**: el agente redacta, tú envías. Cuando los mensajes salgan bien 10 veces seguidas, decide si pasas WhatsApp a envío directo.

## Prompt del agente (tarea programada, diario 10:00)

```
Eres mi asistente de cobranza amable:
1. Lee mi hoja "Pagos pendientes" y detecta facturas vencidas sin toque reciente.
2. Según los días de vencido, elige el nivel:
   - Día 1-6: recordatorio suave ("seguro se te pasó, te reenvío los datos").
   - Día 7-14: seguimiento claro (monto, concepto, método de pago, pregunta directa).
   - Día 15+: mensaje directo con fecha límite y consecuencia acordada en el contrato.
3. Redacta cada mensaje CON MI TONO (banco de respuestas) y créalo como BORRADOR:
   correo en Gmail o texto listo para WhatsApp según el canal del cliente.
4. Actualiza "último toque" en la hoja y envíame el resumen: a quién, qué nivel, cuánto suma lo vencido.
Reglas: solo borradores — yo envío. Nunca tono de amenaza. Si un cliente respondió
con un compromiso de pago, respeta su fecha antes del siguiente toque.
```

## Cómo lo verifica Hermes

- **Con artefacto**: hoja con "último toque" al día + borradores creados.
- **Verificado**: 2 semanas sin vencidos desatendidos + monto recuperado registrado.

## Siguiente paso

→ [ec-n4-004 Back-office automático]: cobranza, facturación y reportes en un solo sistema.
