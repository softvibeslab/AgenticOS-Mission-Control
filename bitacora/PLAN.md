# Plan vigente

Actualizado: 2026-12-19. Fuente: Plan MVP del taller (https://claude.ai/artifact/WzrbCqhLrpEq98mASCAX9r) más el estado del repo.
Los IDs coinciden con `tareas-alianhub.csv`. Al cerrar una tarea, cambia Estado a `Hecho` y enlaza la evidencia en la bitácora. Al cerrar una tarea, cambia Estado a `Hecho` y enlaza la evidencia en la bitácora.

## En una frase
La app ya cubre el arranque del taller (instalar, entrar con Google, entrevista con código de taller y vínculo Muse de solo lectura). Lo que falta para el día del taller es sobre todo **operación**: abrir el login de Google, montar el puente por correo hacia Hermes para la huella digital y ensayar de punta a punta en teléfonos reales. Las integraciones (Gmail, IG, FB) y la primera automatización con aprobación se hacen **dentro de Muse**.

## Recorrido del taller y estado

| Fase | Paso del asistente | ¿Funciona hoy? | Qué falta |
|---|---|---|---|
| F0 | Instalar la app (PWA) | Sí | Probar en 2–3 teléfonos reales |
| F0 | Entrar con Google | **En riesgo** | OAuth en modo Testing: publicar o dar de alta asistentes |
| F0 | Entrevista con código de taller | Sí | Definir el código |
| F0 | Vincular Muse | Sí, solo lectura | MCP en Muse es beta: plan B manual |
| F1 | Diagnóstico (8 preguntas en Muse) | Sí, por prompt | — |
| F2 | Huella digital con Hermes | **No montado** | Buzón, perfil Hermes, filtros, ensayo |
| F3 | Plan de acción | Sí, por prompt | — |
| F4 | Integraciones Gmail / IG / FB | Sí, en Muse | Dejarlo claro en la guía |
| F5 | Primera automatización con aprobación | Sí, en Muse | En la app, Ejecutar sigue deshabilitado |

## P0 · Sin esto el taller no funciona

| ID | Tarea | Dueño | Estimación | Estado | Hecho cuando |
|---|---|---|---|---|---|
| AOS-01 | **Decidir fecha, código del taller, canal de Muse y asistentes.** Definir fecha del taller, número de asistentes, código del taller y canal de Muse (WhatsApp, app o muse.ai). Todo lo demás depende de esto. | Dueño | 30 min | Pendiente | Datos anotados en la bitácora |
| AOS-02 | **Abrir el login de Google.** Publicar la app OAuth en Google Cloud (scopes email profile openid) o cargar a los asistentes como usuarios de prueba. Probar login completo en el dominio real. | Dueño | 30 min | Pendiente | Login probado en el dominio real con una cuenta que no es de prueba |
| AOS-03 | **Crear buzón dedicado del taller.** Buzón de correo del taller (no el personal) para el puente Muse → Hermes. | Dueño | 15 min | Pendiente | Correo del buzón anotado en la bitácora |
| AOS-04 | **Perfil Hermes taller-diagnostico sin privilegios.** Copiar squad-analista; gateway de correo al buzón; sin terminal, archivos ni MCPs privados; solo búsqueda web. | Operador Hermes | 2 h | Pendiente | Perfil activo y verificado sin terminal, archivos ni MCPs privados |
| AOS-05 | **Filtros y respuesta del puente de huella digital.** Solo procesar correos que pasen SPF/DKIM/DMARC del proveedor y cuyo remitente esté en la allowlist de asistentes inscritos (rechazar el resto sin invocar Hermes); asunto `[AgenticOS-DIAG] <código>`; 1 diagnóstico por remitente al día; máx. 64 KB; responder solo al remitente en el mismo hilo con [AgenticOS-HUELLA] en menos de 10 min. | Operador Hermes | 2 h | Pendiente | Pruebas anotadas: remitente permitido recibe [AgenticOS-HUELLA] en menos de 10 min; remitente no permitido, From falsificado (falla DKIM/DMARC), segundo envío del día y correo de más de 64 KB son rechazados |
| AOS-06 | **Plan B por fase en la guía de asistentes.** Si el MCP en Muse falla, pegar mi_contexto a mano; si el correo tarda, Modo A con prompt P2-B. | Equipo | 1 h | Pendiente | Guía publicada con plan B por fase |
| AOS-07 | **Mergear PR #1 de Mission-Control (kit del taller).** Revisar y mergear el kit en taller/muse-agentico/ para que la guía publicada y el repo coincidan. | Dueño | 15 min | Pendiente | PR #1 en main |
| AOS-08 | **Respaldo antes del evento.** Backup manual de SQLite, confirmar cron diario y revisar que el contenedor (1 GB / 2 CPU) aguanta el pico de logins. | Operador | 30 min | Pendiente | Backup con integrity_check correcto y restaurado en una base temporal; anotado en la bitácora |
| AOS-09 | **Ensayo general del taller.** 3 casos reales y 2–3 teléfonos iOS/Android: instalar → login → entrevista → conecta-muse → Muse P0–P5 → correo de huella → plan → conector Gmail → tarea con aprobación. Anotar tiempos. | Equipo | 2 h | Pendiente | Tiempos por fase anotados y cada fallo convertido en tarea |

## P1 · Mejora la experiencia, si da tiempo

| ID | Tarea | Dueño | Estimación | Estado | Hecho cuando |
|---|---|---|---|---|---|
| AOS-10 | **Quitar o etiquetar los datos de ejemplo en Mi ruta y Marketplace.** Quitar los datos falsos de sample-data.ts o mostrar 'disponible después del taller' en su lugar. | Dev | 2 h | Pendiente | Mi ruta y Marketplace sin datos falsos en producción |
| AOS-11 | **Validar código del taller y mostrarlo en Inicio.** Validar el código en la entrevista y mostrar `Taller <código>` con los pasos del reto. | Dev | 3 h | Pendiente | Código inválido rechazado y Inicio muestra el taller |
| AOS-12 | **Página del reto dentro de la app.** Página que enlace la guía de asistentes y los prompts. | Dev | 3 h | Pendiente | Página publicada y enlazada desde Inicio |
| AOS-13 | **Firewall y alerta de caída.** Activar UFW o firewall del proveedor: 80 y 443 públicos; 22 solo desde allowlist de IP o VPN administrativa. Alerta simple de caída de /api/health. | Operador | 1 h | Pendiente | Reglas activas; SSH no abierto públicamente y acceso verificado solo desde la allowlist o VPN; alerta probada |
| AOS-14 | **Revisar PRs abiertos #2, #3 y #4.** Wiki y dashboard (#2), domicilio legal (#3), estructura de base de conocimiento (#4). | Dueño | 1 h | Pendiente | Cada PR mergeado o cerrado con motivo |

## P2 · Después del taller

| ID | Tarea | Dueño | Estimación | Estado | Hecho cuando |
|---|---|---|---|---|---|
| AOS-15 | **Herramientas MCP de diagnóstico (Modo C).** solicitar_diagnostico, estado_diagnostico, obtener_huella, sugerencias_pendientes, registrar_avance con cola diagnostico_job y worker aislado hacia Hermes. | Dev | 3–5 días | Pendiente | Herramientas desplegadas con pruebas y worker aislado del gateway del operador |
| AOS-16 | **Huella y plan en Mi bóveda; Mi ruta real.** Mostrar resultados del diagnóstico y avance real. | Dev | 2 días | Pendiente | Bóveda y Mi ruta muestran datos reales de un asistente de prueba |
| AOS-17 | **Playground: Copiloto + Ejecutar con aprobación.** Copiloto conectado a Hermes y Ejecutar con aprobación humana y evidencia. | Dev | 1 semana | Pendiente | Un flujo ejecutado con aprobación y evidencia guardada |
| AOS-18 | **Portar avatar 3D desde appagenticos.** Portar PR #1 de appagenticos a Mission-Control y archivar la copia vieja. | Dev | 1 día | Pendiente | Avatar en Mission-Control y appagenticos archivado |
| AOS-19 | **Lanzamiento general: correo, dominio, legal y backup externo.** Resend para login por correo, DNS app.agenticos.club, aprobación legal del aviso de privacidad, backup externo. | Dueño + Dev | 1–2 días | Pendiente | Login por correo, dominio y backup externo funcionando; aviso aprobado |

## Lo que necesitamos del dueño
Fecha y número de asistentes, código del taller, canal de Muse, correo del buzón y quién monta el perfil `taller-diagnostico`.
