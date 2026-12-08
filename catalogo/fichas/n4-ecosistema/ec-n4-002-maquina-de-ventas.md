---
id: ec-n4-002
tipo: workflow
nombre: Máquina de ventas — de prospección a propuesta, punta a punta
nivel: 4
mundo: ventas
problema: Tienes piezas sueltas (radar, CRM, propuestas) pero el pipeline sigue goteando entre pieza y pieza — y el goteo eres tú.
resultado: Un pipeline continuo donde cada lead fluye solo de etapa en etapa: prospección → enriquecimiento → outreach → conversación → agenda → propuesta. Tú solo cierras.
tiempo_valor: 1 día de setup → pipeline constante; tu rol queda en lo que solo tú puedes hacer, vender cara a cara
apps: [googlemaps, firecrawl, gmail, whatsapp, googlesheets, googlecalendar]
herramientas: [GOOGLE_MAPS_TEXT_SEARCH, FIRECRAWL_SCRAPE, GMAIL_CREATE_EMAIL_DRAFT, _2CHAT_MCP_GET_WHATSAPP_MESSAGES, GOOGLESHEETS_BATCH_GET, GOOGLECALENDAR_CREATE_EVENT]
requisitos: [wf-n3-003 (radar) + wf-n3-002 (WhatsApp+CRM) + wf-n2-004 (CRM) verificados, pl-n2-003 (propuestas) y wf-n2-009 (dossier) en uso, Tu oferta y precios claros en la ficha de contexto]
alternativa_sin_conexion: No aplica — este es el nivel donde las conexiones son el sistema. La versión manual es simplemente el nivel 2-3 de cada pieza.
canal: [muse, hermes, app]
plan: premium
mision: m-eco-002
siguiente: ec-n4-005
metricas_exito: [2 semanas con pipeline fluyendo sin intervención tuya entre etapas, 1 venta cerrada 100% originada por la máquina]
version: 1.0.0
estado: publicado
---

# Máquina de ventas

## El pipeline (cada flecha es un agente, no tú)

```
RADAR (lunes) ──20 prospectos──▶ CRM etapa "nuevo"
ENRIQUECEDOR ──dossier por prospecto A/B──▶ CRM + señal de necesidad
OUTREACH ──borradores personalizados (correo/WA)──▶ TÚ apruebas y envías por lote
REGISTRADOR (diario) ──respuestas de WhatsApp/correo──▶ CRM etapa "conversando"
AGENDADOR ──interesado detectado──▶ propone huecos, crea cita con tu OK
DOSSIER ──noche antes de cada cita──▶ tu preparación lista
TÚ ──la llamada (lo único humano)──▶ cierre o no
PROPUESTAS ──mismo día de la llamada──▶ Doc listo para tu revisión
COBRANZA (si gana) ──▶ onboarding wf-n3-007 + back-office ec-n4-004
```

## Pasos de implementación

1. Audita tus piezas: radar, CRM, registrador de WhatsApp, dossier y propuestas deben estar **verificados** individualmente. La máquina no arregla piezas rotas — las encadena.
2. Define los umbrales de handoff: ¿qué convierte un "nuevo" en "contactar"? (calificación A/B del radar) ¿qué dispara la agenda? (respuesta con interés explícito).
3. Activa la cadena etapa por etapa, una por semana. Semana 1: radar→enriquecedor. Semana 2: + outreach. Así localizas fugas.
4. Tu ritual diario queda en 2 momentos: aprobar outreach (10 min) y tus llamadas.

## Reglas de la máquina

- **Ningún mensaje a un prospecto sale sin tu aprobación** — el outreach masivo automático quema mercados y números de WhatsApp. Lote aprobado ≠ spam automático.
- Cada etapa escribe en el CRM; si una pieza falla, el lead queda marcado "atorado en [etapa]", nunca desaparece en silencio.
- El pipeline se mide en el reporte semanal (wf-n3-009): conversión por etapa, no solo total.

## Cómo lo verifica Hermes

- **Verificado**: trazabilidad completa de ≥5 leads desde "radar" hasta "propuesta/cierre" en el CRM, con artefacto en cada etapa, durante 2 semanas.

## Siguiente paso

→ [ec-n4-005 Fábrica white-label]: una máquina de ventas instalada a un cliente es el servicio más caro de tu catálogo.
