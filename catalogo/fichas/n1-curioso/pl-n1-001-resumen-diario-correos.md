---
id: pl-n1-001
tipo: plantilla
nombre: Resumen diario de correos
nivel: 1
mundo: comunicacion
problema: Abres el correo 20 veces al día y aun así se te escapan cosas importantes.
resultado: Un resumen de tu bandeja en 3 bloques — urgente, responde hoy, puede esperar — en menos de 2 minutos.
tiempo_valor: 10 min de setup → ahorra ~30 min/día
apps: [gmail]
herramientas: [GMAIL_FETCH_EMAILS]
requisitos: [Cuenta de Gmail conectada en tu Muse (vía Composio) — o pegar correos a mano]
alternativa_sin_conexion: Copia los remitentes y asuntos de tus últimos 15 correos y pégalos donde dice [CORREOS]; el prompt genera el mismo resumen.
canal: [muse, app]
plan: free_comunidad
mision: m-cur-001
siguiente: wf-n2-002
metricas_exito: [Recibiste un resumen con los 3 bloques y al menos 1 acción concreta, Lo usaste 3 días seguidos]
version: 1.0.0
estado: publicado
validado_en_vivo: "2026-12-05"
---

# Resumen diario de correos

**El caso insignia de AgenticOS**: tu primera delegación real. No automatizas nada todavía — le pides a tu asistente que lea por ti.

## Pasos

1. Abre tu Muse (o Claude/ChatGPT si aún no tienes Muse).
2. Si tienes Gmail conectado vía Composio, pega el Prompt A. Si no, usa el Prompt B y pega tus correos.
3. Lee solo el bloque **URGENTE** y actúa. El resto espera a tu bloque de correo del día.
4. Repítelo mañana a la misma hora. Al tercer día ya es hábito.

## Prompt A — con Gmail conectado

```
Lee mis últimos 20 correos de hoy (usa la herramienta de Gmail, solo lectura).
Clasifícalos en 3 bloques:
🔴 URGENTE — necesita acción hoy (di cuál acción exactamente)
🟡 RESPONDE HOY — merece respuesta pero no urge (sugiere 1 línea de respuesta)
⚪ PUEDE ESPERAR — newsletters, notificaciones, FYI (solo cuenta cuántos)
Reglas: no inventes correos; si un correo es ambiguo, ponlo en 🟡 y dime por qué.
Cierra con: "Tu bandeja en una frase: …"
```

## Prompt B — sin conexión (pegar correos)

```
Te pego la lista de mis correos recientes (remitente — asunto — primera línea):
[CORREOS]
Clasifícalos en 3 bloques: 🔴 URGENTE / 🟡 RESPONDE HOY / ⚪ PUEDE ESPERAR,
con la acción concreta para cada 🔴 y una respuesta de 1 línea para cada 🟡.
No inventes nada que no esté en la lista.
```

## Cómo lo verifica Hermes

- **Declarado**: dices que lo corriste.
- **Con artefacto**: subes captura del resumen a tu bóveda.
- **Verificado**: 3 resúmenes en 3 días distintos en tu bóveda.

## Siguiente paso

Cuando esto sea hábito → [wf-n2-002 Inbox cero asistido] (la IA además etiqueta y redacta borradores con tu tono).
