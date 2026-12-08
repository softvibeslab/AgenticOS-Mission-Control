---
id: wf-n2-004
tipo: workflow
nombre: CRM de arranque en Google Sheets
nivel: 2
mundo: ventas
problema: Tus prospectos viven en chats, correos y tu memoria; pierdes ventas por no dar seguimiento, no por falta de interés.
resultado: Un CRM simple en Sheets que tu asistente llena desde tus correos — cada lead con estado, próxima acción y fecha.
tiempo_valor: 30 min de setup → nunca más "se me pasó contestarle"
apps: [googlesheets, gmail]
herramientas: [GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND, GOOGLESHEETS_BATCH_GET, GMAIL_FETCH_EMAILS]
requisitos: [Google Sheets y Gmail conectados, 10 minutos para definir tus etapas de venta]
alternativa_sin_conexion: Crea la hoja a mano con las columnas del paso 1 y pega tus últimos correos de prospectos; el prompt te dice qué filas agregar.
canal: [muse, app]
plan: free_comunidad
mision: m-con-005
siguiente: wf-n3-002
metricas_exito: [CRM con ≥10 leads reales y próxima acción fechada, 1 venta o reunión lograda por un seguimiento que antes se te habría pasado]
version: 1.0.0
estado: publicado
---

# CRM de arranque en Google Sheets

No necesitas HubSpot todavía. Necesitas **no perder leads**. Cuando esta hoja se te quede corta (≈50+ leads activos), ese es el momento del CRM de verdad — no antes.

## Pasos

1. Corre el Prompt A una vez: crea tu hoja "CRM AgenticOS" con la estructura.
2. Corre el Prompt B cada 2–3 días: barre tu correo y actualiza la hoja.
3. Cada mañana mira solo la columna "próxima acción" ordenada por fecha.

## Prompt A — crear el CRM (una vez)

```
Crea mi CRM en una hoja de Google Sheets llamada "CRM AgenticOS" con columnas:
Nombre | Negocio | Canal (correo/WA/IG) | Etapa (nuevo→conversando→propuesta→cierre→ganado/perdido)
| Última interacción | Próxima acción | Fecha próxima acción | Valor estimado | Notas
Agrega validación de datos en Etapa y formato condicional: próxima acción vencida en rojo.
```

## Prompt B — alimentar desde el correo (cada 2–3 días)

```
Lee mis correos de los últimos 3 días y detecta PROSPECTOS
(alguien preguntando por mis servicios, precios o disponibilidad).
Para cada uno: ¿ya está en mi hoja "CRM AgenticOS"?
- Si no está: agrégalo con etapa "nuevo" y propón su próxima acción con fecha.
- Si está: actualiza última interacción y propón la siguiente acción.
Repórtame la tabla de cambios ANTES de escribir; yo confirmo con "dale".
Reglas: no inventes datos de contacto; si el correo no deja claro el interés, pregúntame.
```

## Cómo lo verifica Hermes

- **Con artefacto**: la hoja existe con ≥10 leads.
- **Verificado**: 2 semanas de uso y cero próximas acciones vencidas >48 h.

## Siguiente paso

→ [wf-n3-002 Conector WhatsApp + CRM]: los leads de WhatsApp entran y se actualizan solos.
