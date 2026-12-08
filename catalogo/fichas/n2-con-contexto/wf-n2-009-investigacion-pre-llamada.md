---
id: wf-n2-009
tipo: workflow
nombre: Investigación de cliente antes de la llamada
nivel: 2
mundo: ventas
problema: Entras a llamadas de venta a ciegas; las primeras 15 minutos se van en preguntas que Google ya respondía.
resultado: Un dossier de 1 página por prospecto — quién es, qué hace, señales de necesidad y 3 preguntas poderosas — antes de cada llamada.
tiempo_valor: 10 min por llamada → cierras más porque llegas sabiendo
apps: [tavily, firecrawl, gmail, googlecalendar]
herramientas: [TAVILY_SEARCH, FIRECRAWL_SCRAPE, GMAIL_FETCH_EMAILS, GOOGLECALENDAR_EVENTS_LIST]
requisitos: [Tavily o Firecrawl conectado, La llamada agendada en tu Calendar (con nombre del prospecto)]
alternativa_sin_conexion: Googlea al prospecto 5 min, pega lo que encuentres y el prompt arma el mismo dossier.
canal: [muse, app]
plan: free_comunidad
mision: m-con-009
siguiente: pl-n2-003
metricas_exito: [Dossier generado antes de 3 llamadas reales, 1 cierre donde el dossier marcó la diferencia]
version: 1.0.0
estado: publicado
---

# Investigación de cliente antes de la llamada

## Pasos

1. La noche anterior (o 30 min antes), corre el prompt con el nombre del prospecto.
2. Lee el dossier 5 minutos antes de la llamada — no durante.
3. Abre la llamada con una de las 3 preguntas poderosas. Nota la diferencia.

## Prompt

```
Mañana tengo llamada con [NOMBRE / NEGOCIO] (está en mi Calendar).
Arma su DOSSIER de 1 página:
1. QUIÉN ES — busca en la web su negocio, web, redes; scrapea su sitio si existe.
2. HISTORIAL CONMIGO — busca en mi Gmail correos previos con esta persona/dominio;
   resume qué se ha hablado y qué prometí.
3. SEÑALES — qué indica que necesita lo que vendo (lanzamiento reciente, vacante,
   queja pública, web desactualizada). Cita la fuente de cada señal.
4. 3 PREGUNTAS PODEROSAS — específicas de SU situación, que demuestren que hice la tarea.
5. RIESGO — qué objeción es más probable y cómo la respondo (usa mi oferta de mi ficha de contexto).
Reglas: fuentes en cada afirmación; sin datos suficientes, dilo — un dossier honesto
corto vale más que uno largo inventado.
```

## Cómo lo verifica Hermes

- **Con artefacto**: dossier en tu bóveda antes de la hora de la llamada.
- **Verificado**: 3 llamadas con dossier + resultado registrado en tu CRM (wf-n2-004).

## Siguiente paso

→ [pl-n2-003 Propuestas desde minutas]: si la llamada fue bien, la propuesta sale el mismo día.
