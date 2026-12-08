---
id: wf-n3-003
tipo: workflow
nombre: Radar de clientes — prospección semanal por zona
nivel: 3
mundo: ventas
problema: Prospectas solo cuando no tienes clientes; tu pipeline es una montaña rusa.
resultado: Cada lunes amaneces con 20 prospectos calificados de tu zona — con ficha, señal de necesidad y gancho de contacto.
tiempo_valor: 1 h de setup → 20 prospectos/semana sin mover un dedo
apps: [googlemaps, firecrawl, googlesheets]
herramientas: [GOOGLE_MAPS_TEXT_SEARCH, GOOGLE_MAPS_GET_PLACE_DETAILS, FIRECRAWL_SCRAPE, GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND]
requisitos: [Google Maps + Firecrawl + Sheets conectados, Tu cliente ideal definido (giro + zona), CRM de arranque (wf-n2-004)]
alternativa_sin_conexion: Busca en Google Maps tu giro+zona, copia 10 negocios con su web y reseñas, pégalos; el prompt arma las mismas fichas.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-003
siguiente: ec-n4-002
metricas_exito: [20 prospectos nuevos en el CRM cada lunes por 3 semanas, ≥2 conversaciones iniciadas por semana desde el radar]
version: 1.0.0
estado: publicado
validado_en_vivo: "2026-12-05"
---

# Radar de clientes

El mismo playbook de prospección de Softvibes, empaquetado: Maps encuentra, Firecrawl investiga, Sheets registra. **Herramientas validadas en vivo** (búsqueda real de negocios por zona vía Composio el 5 dic 2026).

## Pasos

1. Define tu búsqueda: giro + zona (ej. "dentistas en Playa del Carmen").
2. Configura la tarea programada (semanal, lunes 6:00) con el prompt de abajo.
3. Cada lunes: revisa las fichas, elige tus 5 favoritas y contacta ESA semana (el radar sin outreach es un museo).

## Prompt del agente (tarea programada, lunes 6:00)

```
Eres mi radar de prospección. Cada lunes:
1. Busca en Google Maps: [GIRO] en [ZONA]. Toma 20 negocios con detalles
   (nombre, dirección, web, teléfono, rating, # reseñas).
2. FILTRA: descarta los que ya están en mi "CRM AgenticOS" (revisa la hoja).
3. Para los 10 mejores: scrapea su web (si tienen) y detecta SEÑALES de necesidad
   de mi servicio [TU SERVICIO]: web caída/vieja, sin WhatsApp visible, pocas
   reseñas, sin redes ligadas — lo que aplique a mi oferta.
4. Registra en el CRM: etapa "nuevo", origen "radar", y una FICHA por prospecto:
   quién es | señal detectada | gancho de contacto sugerido en 1 línea (mi tono).
5. Envíame el top 5 de la semana con su gancho, ordenado por probabilidad.
Reglas: no contactes a nadie; los datos sin verificar se marcan "por confirmar".
```

## Cómo lo verifica Hermes

- **Con artefacto**: filas con origen "radar" fechadas en lunes.
- **Verificado**: 3 lunes consecutivos + conversaciones iniciadas registradas.

## Siguiente paso

→ [ec-n4-002 Máquina de ventas]: el radar alimenta el pipeline completo con outreach asistido y agenda.
