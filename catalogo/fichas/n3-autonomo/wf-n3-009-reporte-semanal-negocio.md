---
id: wf-n3-009
tipo: workflow
nombre: Reporte semanal del negocio
nivel: 3
mundo: operacion
problema: Diriges a ciegas — sabes que "hay movimiento" pero no cuánto vendiste, cuánto te deben ni cómo va el pipeline, hasta que duele.
resultado: Cada viernes a las 5pm, tus números claros en un Doc de 1 página — ventas, cobranza, pipeline y la tendencia — en tu correo.
tiempo_valor: 45 min de setup → decisiones con números, no con sensaciones
apps: [googlesheets, googledocs, gmail]
herramientas: [GOOGLESHEETS_BATCH_GET, GOOGLEDOCS_CREATE_DOCUMENT, GMAIL_CREATE_EMAIL_DRAFT]
requisitos: [CRM (wf-n2-004) y hoja de pagos (wf-n3-005) al día — el reporte es tan bueno como tus datos, Gmail conectado]
alternativa_sin_conexion: Corre el prompt a mano el viernes pegando tus números; mismo reporte, disparado por ti.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-009
siguiente: ec-n4-006
metricas_exito: [4 reportes consecutivos recibidos sin pedirlos, 1 decisión tomada por ver una tendencia a tiempo]
version: 1.0.0
estado: publicado
---

# Reporte semanal del negocio

El hábito que separa a un negocio de un autoempleo con sustos: números cada semana, en el mismo formato, comparados contra la semana anterior.

## Pasos

1. Prerrequisito honesto: CRM y hoja de pagos con datos reales. Basura entra, basura sale.
2. Configura la tarea programada (viernes 17:00) con el prompt de abajo.
3. Léelo el viernes (5 min). Una decisión por semana basada en el reporte — esa es la meta.

## Prompt del agente (tarea programada, viernes 17:00)

```
Eres mi analista de negocio. Cada viernes genera MI REPORTE SEMANAL:
1. Lee mi "CRM AgenticOS" y mi hoja "Pagos pendientes".
2. Calcula la semana: leads nuevos | conversaciones activas | propuestas enviadas |
   cierres (ganados/perdidos) | $ cobrado | $ vencido | valor del pipeline por etapa.
3. COMPARA contra la semana pasada (toma el reporte anterior): flechas ↑↓→ por métrica.
4. SEMÁFORO: 🟢 lo que va bien / 🟡 lo que se está enfriando / 🔴 lo que necesita
   acción mía la próxima semana (máx. 2 rojos, los de verdad).
5. Crea el Doc "Reporte semanal — [FECHA]" en Drive/Reportes y mándamelo
   (borrador de correo con el resumen de 5 líneas + enlace).
Reglas: números solo de las hojas — nada estimado "al ojo"; si un dato falta,
el reporte dice "sin dato", no lo rellena. Formato idéntico cada semana.
```

## Cómo lo verifica Hermes

- **Con artefacto**: Docs de reporte fechados en viernes.
- **Verificado**: 4 semanas consecutivas + comparativas correctas contra la semana previa.

## Siguiente paso

→ [ec-n4-006 Torre de control]: el reporte del negocio + el estado de todos tus agentes en un solo lugar.
