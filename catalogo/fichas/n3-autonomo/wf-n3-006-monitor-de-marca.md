---
id: wf-n3-006
tipo: workflow
nombre: Monitor de marca y competencia con alertas
nivel: 3
mundo: ventas
problema: Te enteras tarde de todo — que un competidor bajó precios, que hablan de ti, que salió una tendencia en tu nicho.
resultado: Un vigía que barre la web cada semana y te alerta por WhatsApp solo cuando hay algo que amerita tu atención.
tiempo_valor: 30 min de setup → te enteras antes que nadie, sin doomscrolling
apps: [tavily, whatsapp]
herramientas: [TAVILY_SEARCH, TAVILY_EXTRACT, _2CHAT_MCP_SEND_WHATSAPP_MESSAGE]
requisitos: [Tavily conectado, Auditoría de presencia (wf-n2-006) hecha — define a quién vigilar, Canal de alerta (WhatsApp vía 2Chat o el Muse)]
alternativa_sin_conexion: Versión manual quincenal: corre el prompt a mano con búsqueda web y revisa el reporte — mismo radar, disparado por ti.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-006
siguiente: ec-n4-001
metricas_exito: [4 semanas de reportes sin falsos ruidos (solo alertas que valieron la pena), 1 reacción tuya a tiempo gracias a una alerta]
version: 1.0.0
estado: publicado
validado_en_vivo: "2026-12-05"
---

# Monitor de marca y competencia

La búsqueda está **validada en vivo** (Tavily vía Composio, 5 dic 2026). La regla de oro de un monitor: si todo es alerta, nada es alerta — el agente solo te escribe cuando hay señal real.

## Pasos

1. Define tu lista de vigilancia: tu marca, 3 competidores (de wf-n2-006) y 2 temas de tu nicho.
2. Configura la tarea programada (viernes 8:00) con el prompt de abajo.
3. Mensual: depura la lista. Un competidor que nunca da señal sale; uno nuevo entra.

## Prompt del agente (tarea programada, viernes 8:00)

```
Eres mi vigía de mercado. Cada viernes:
1. Busca en la web novedades de la semana sobre:
   - Mi marca: [TU MARCA] (menciones, reseñas nuevas)
   - Competidores: [LISTA] (precios, lanzamientos, promociones, cambios de web)
   - Temas: [2 TEMAS DE TU NICHO] (tendencias, noticias relevantes)
2. FILTRA con dureza: solo lo accionable o lo que cambia el tablero.
   Lo repetido, viejo o irrelevante no entra al reporte.
3. Si hay algo 🔴 (me mencionan mal, competidor ataca mi segmento, oportunidad
   con fecha límite): envíame alerta por WhatsApp HOY con fuente y sugerencia de reacción.
4. Lo demás va al reporte semanal: 5 puntos máximo, cada uno con fuente y
   "¿y esto qué significa para mí?" en una línea.
Reglas: toda afirmación con URL; semana sin señal = reporte de una línea
("semana tranquila, nada accionable") — eso también es información.
```

## Cómo lo verifica Hermes

- **Con artefacto**: reportes semanales en tu bóveda.
- **Verificado**: 4 viernes consecutivos + al menos 1 alerta que generó acción tuya.

## Siguiente paso

→ [ec-n4-001 Departamento de contenido]: las tendencias que detecta el vigía alimentan directamente tu banco de ideas.
