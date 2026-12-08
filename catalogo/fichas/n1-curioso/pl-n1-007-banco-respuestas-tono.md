---
id: pl-n1-007
tipo: plantilla
nombre: Banco de respuestas con tu tono
nivel: 1
mundo: comunicacion
problema: Respondes las mismas 10 preguntas cada semana (precio, horarios, cómo trabajar contigo) y cada vez las redactas desde cero.
resultado: Tus 10 respuestas tipo, escritas con TU voz, listas para copiar o para que tu asistente las use.
tiempo_valor: 20 min una vez → cada respuesta futura en 10 segundos
apps: []
requisitos: [5–10 ejemplos de mensajes que TÚ hayas escrito (para extraer tu tono)]
canal: [muse, app]
plan: free_comunidad
mision: m-cur-007
siguiente: wf-n2-002
metricas_exito: [Banco con ≥8 respuestas que suenan a ti, Usaste 3 esta semana sin editarlas casi nada]
version: 1.0.0
estado: publicado
---

# Banco de respuestas con tu tono

La base de todo lo que viene después: si la IA no suena a ti, no vas a delegarle nada. Este es el músculo de "tono" que usan el inbox cero (n2) y el conector de WhatsApp (n3).

## Pasos

1. Copia 5–10 mensajes REALES tuyos (WhatsApp o correo) donde tú suenes a ti.
2. Lista las 10 preguntas que más te repiten tus clientes.
3. Pega el prompt. Revisa cada respuesta: si alguna "no suena a ti", dilo y pide ajuste.
4. Guarda el banco en tu ficha de contexto (apartado 7, preferencias).

## Prompt

```
PASO 1 — Aprende mi tono con estos mensajes reales míos:
[TUS MENSAJES]
Descríbeme mi tono en 4 rasgos (ej. directo, cálido, con humor, sin tecnicismos).

PASO 2 — Estas son las 10 preguntas que más me repiten:
[TUS PREGUNTAS]
Escribe mi respuesta tipo para cada una, CON MI TONO, de 2–4 líneas,
lista para WhatsApp. Donde falte un dato (precio, horario), deja [DATO]
para que yo lo complete — no lo inventes.

PASO 3 — Dame el banco final en una tabla: pregunta → respuesta.
```

## Cómo lo verifica Hermes

- **Con artefacto**: el banco en tu bóveda.
- **Verificado**: usaste ≥3 respuestas en conversaciones reales.

## Siguiente paso

→ [wf-n2-002 Inbox cero asistido]: tu asistente redacta borradores de correo con este mismo tono.
