---
id: wf-n2-006
tipo: workflow
nombre: Asistente de análisis de presencia digital
nivel: 2
mundo: ventas
problema: No sabes cómo te ve un cliente que te googlea — ni cómo te comparas contra tu competencia.
resultado: Auditoría de tu presencia (web, Google, redes) vs 3 competidores + 5 mejoras priorizadas por impacto.
tiempo_valor: 20 min → una consultoría que te cobrarían $5,000 MXN
apps: [firecrawl, serpapi, googlemaps]
herramientas: [FIRECRAWL_SCRAPE, SERPAPI_SEARCH, GOOGLE_MAPS_TEXT_SEARCH]
requisitos: [Firecrawl + SerpApi + Google Maps conectados, Informe de competencia (pl-n1-003) como insumo ideal]
alternativa_sin_conexion: Pega el texto de tu web, tu ficha de Google y tus 3 últimos posts, más lo mismo de un competidor; el prompt hace la misma auditoría.
canal: [muse, app]
plan: free_comunidad
mision: m-con-004
siguiente: wf-n3-006
metricas_exito: [Auditoría con calificación por canal y fuentes, 1 de las 5 mejoras implementada en 7 días]
version: 1.0.0
estado: publicado
---

# Asistente de análisis de presencia digital

**Template Free·Comunidad del Marketplace** (el primero de la lista de destacados). Mismo playbook que usa Softvibes con sus prospectos — ahora para que te lo apliques a ti.

## Pasos

1. Ten a la mano: tu web (o red principal), tu nombre de negocio y tu zona.
2. Corre el prompt. Tarda unos minutos: está scrapeando y buscando de verdad.
3. De las 5 mejoras, agenda la #1 esta semana. Una auditoría sin acción es solo un susto.

## Prompt

```
Mi negocio: [NOMBRE] — [NICHO] en [CIUDAD]. Mi web/red principal: [URL]
Hazme la AUDITORÍA DE PRESENCIA DIGITAL:
1. YO: scrapea mi web (Firecrawl), busca mi negocio en Google (SerpApi) y mi ficha
   en Google Maps. ¿Qué ve un cliente que me busca? ¿Qué falta, qué confunde?
2. ELLOS: haz lo mismo con mis 3 competidores [si ya tengo el informe pl-n1-003, úsalo].
3. TABLA comparativa: web clara | aparece en Google | ficha de Maps completa |
   reseñas | llamado a la acción | propuesta de valor visible — yo vs los 3.
4. CALIFICACIÓN por canal (0-10) con el porqué.
5. TOP 5 MEJORAS priorizadas por impacto/esfuerzo, cada una con el primer paso concreto.
Reglas: cada afirmación con su fuente (URL); lo que no encuentres se reporta como
"no encontrado", que ya es un hallazgo — no lo rellenes.
```

## Cómo lo verifica Hermes

- **Con artefacto**: auditoría en tu bóveda.
- **Verificado**: mejora #1 implementada (nueva captura que lo demuestre).

## Siguiente paso

→ [wf-n3-006 Monitor de marca]: esta auditoría se repite sola cada semana y te alerta si algo cambia.
