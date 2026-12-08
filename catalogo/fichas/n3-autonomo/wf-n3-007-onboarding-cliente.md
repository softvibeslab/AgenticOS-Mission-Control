---
id: wf-n3-007
tipo: workflow
nombre: Onboarding de cliente nuevo en 5 minutos
nivel: 3
mundo: operacion
problema: Cada "¡sí, trabajemos juntos!" te cuesta 3 horas de papeleo — carpeta, contrato, kickoff, bienvenida — y a veces el arranque se enfría ahí.
resultado: Del "sí" al proyecto andando en 5 minutos — carpeta creada, contrato en borrador, kickoff agendado, bienvenida enviada.
tiempo_valor: 1 h de setup → 3 h ahorradas por cliente + arranque profesional
apps: [googledrive, googledocs, googlecalendar, gmail]
herramientas: [GOOGLEDRIVE_CREATE_FOLDER, GOOGLEDOCS_CREATE_DOCUMENT, GOOGLECALENDAR_CREATE_EVENT, GMAIL_CREATE_EMAIL_DRAFT]
requisitos: [Google Workspace conectado (Drive/Docs/Calendar/Gmail), Tu plantilla de contrato o alcance base, Propuesta aceptada (idealmente de pl-n2-003)]
alternativa_sin_conexion: El prompt te da el checklist + textos listos (contrato base, correo de bienvenida); tú creas carpeta y evento a mano en 20 min.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-007
siguiente: ec-n4-004
metricas_exito: [1 cliente real onboardeado en <10 min, El cliente comentó lo profesional del arranque]
version: 1.0.0
estado: publicado
---

# Onboarding de cliente nuevo

La primera impresión post-venta define la relación. Este flujo convierte tu momento más caótico (¡dijo que sí! ¿ahora qué?) en tu momento más profesional.

## Pasos

1. Prepara una vez: tu plantilla de contrato/alcance y tu correo de bienvenida tipo (con tu tono).
2. Cuando un cliente acepte, dispara el prompt con sus datos.
3. Revisa el contrato borrador (SIEMPRE — es documento legal) y el correo antes de enviar.

## Prompt (se dispara cuando dices "cliente nuevo: …")

```
CLIENTE NUEVO: [NOMBRE] — [PROYECTO] — arranca [FECHA].
Su propuesta aceptada: [ENLACE AL DOC de pl-n2-003, si existe]
Ejecuta mi onboarding:
1. DRIVE: crea la carpeta "Clientes/[AÑO] [NOMBRE]" con subcarpetas:
   01-Contrato, 02-Entregables, 03-Minutas, 04-Material del cliente.
2. CONTRATO: crea un Doc desde mi plantilla, rellena nombre, alcance (de la
   propuesta), fechas y monto. Lo que no sepas queda [POR CONFIRMAR]. Guárdalo en 01.
3. KICKOFF: crea el evento en Calendar ([FECHA+3 días], 45 min) con agenda
   en la descripción: expectativas, accesos, calendario de entregas, canal de comunicación.
4. BIENVENIDA: borrador de correo con mi tono: qué sigue, fecha de kickoff,
   qué necesito de él (lista de accesos/material), y el tono de "estás en buenas manos".
5. CRM: actualiza su etapa a "ganado" en mi hoja.
Repórtame todo con enlaces. Reglas: el contrato y el correo son BORRADORES — yo reviso y envío.
```

## Cómo lo verifica Hermes

- **Con artefacto**: carpeta + contrato + evento + borrador existen con timestamps del mismo momento.
- **Verificado**: cliente real onboardeado y kickoff realizado.

## Siguiente paso

→ [ec-n4-004 Back-office automático]: el ciclo completo — onboarding, facturación, cobranza y reporte.
