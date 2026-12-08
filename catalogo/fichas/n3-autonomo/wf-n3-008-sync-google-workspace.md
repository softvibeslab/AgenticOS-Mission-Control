---
id: wf-n3-008
tipo: integracion
nombre: Sincronización automática Google Workspace
nivel: 3
mundo: operacion
problema: Tu Drive es un cajón de sastre, tus adjuntos viven en el correo y agendar algo requiere 4 mensajes de ida y vuelta.
resultado: Drive, Calendar y Gmail conectados a tus agentes — archivos organizados y citas agendadas sin intervención manual.
tiempo_valor: 30 min de setup → el orden deja de depender de tu disciplina
apps: [googledrive, googlecalendar, gmail]
herramientas: [GOOGLEDRIVE_FIND_FILE, GOOGLEDRIVE_CREATE_FOLDER, GOOGLECALENDAR_CREATE_EVENT, GMAIL_FETCH_EMAILS]
requisitos: [Google Workspace conectado vía Composio (OAuth propio, nunca compartir claves), Estructura de carpetas acordada (el agente propone, tú ratificas)]
alternativa_sin_conexion: Rutina manual asistida: 1 vez/semana el prompt te dice exactamente qué archivar dónde y qué citas crear; tú ejecutas en 15 min.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-008
siguiente: ec-n4-006
metricas_exito: [2 semanas sin archivos huérfanos en la raíz del Drive, Cero citas perdidas por falta de registro]
version: 1.0.0
estado: publicado
---

# Sincronización automática Google Workspace

**Integración Premium del Marketplace.** Es el pegamento de tu operación: los demás agentes (onboarding, minutas, propuestas) asumen un Drive ordenado — este agente lo mantiene así.

## Pasos

1. Sesión única de orden: el agente propone tu árbol de carpetas (Clientes / Proyectos / Admin / Archivo); ajústalo y ratifícalo.
2. Configura la tarea programada (diaria, 20:00) con el prompt de abajo.
3. Primera semana en modo reporte (no mueve, solo propone). Después, suéltale el archivado — las citas siempre pasan por tu OK.

## Prompt del agente (tarea programada, diario 20:00)

```
Eres mi ordenador nocturno de Workspace:
1. ADJUNTOS: revisa mis correos del día con adjuntos de clientes/proyectos;
   guárdalos en su carpeta correcta de Drive ("Clientes/[cliente]/04-Material").
   Si no identificas el destino, déjalo en "_Por clasificar" y repórtalo.
2. HUÉRFANOS: archivos sueltos en la raíz de Drive → propón su destino.
3. CITAS: correos del día pidiendo reunión sin evento creado → proponme el
   evento (quién, cuándo según mis huecos, dónde) y créalo SOLO con mi OK.
4. Resumen nocturno: qué archivaste, qué propones mover, qué citas detectaste.
Reglas: nunca borres nada; nunca compartas archivos con externos; las citas
siempre requieren mi confirmación.
```

## Cómo lo verifica Hermes

- **Con artefacto**: resúmenes nocturnos + raíz de Drive limpia.
- **Verificado**: 2 semanas de orden sostenido sin intervención tuya.

## Siguiente paso

→ [ec-n4-006 Torre de control]: todos tus agentes reportan a un solo dashboard semanal.
