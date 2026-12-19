# Plan vigente

Actualizado: 2026-12-19. Fuente: Plan MVP del taller (https://claude.ai/artifact/WzrbCqhLrpEq98mASCAX9r) más el estado del repo.
Los IDs coinciden con `tareas-alianhub.csv`.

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

| ID | Tarea | Dueño | Estimación | Hecho cuando |
|---|---|---|---|---|
| AOS-01 | Decidir fecha, código del taller, canal de Muse y número de asistentes | Dueño | 30 min | Datos anotados en la bitácora |
| AOS-02 | Abrir el login de Google (publicar OAuth o alta de asistentes) y probarlo en el dominio real | Dueño | 15–30 min | Login probado con una cuenta que no es de prueba |
| AOS-03 | Crear el buzón dedicado del taller | Dueño | 15 min | Correo del buzón anotado |
| AOS-04 | Crear perfil Hermes `taller-diagnostico` sin privilegios (solo búsqueda web) con gateway de correo | Operador Hermes | 2 h | Perfil activo y sin terminal, archivos ni MCPs privados |
| AOS-05 | Filtros del puente: asunto `[AgenticOS-DIAG] <código>`, 1 por remitente/día, máx. 64 KB, respuesta en el mismo hilo en < 10 min | Operador Hermes | 2 h | Correo de prueba responde con `[AgenticOS-HUELLA]` |
| AOS-06 | Plan B por fase en la guía de asistentes (pegar `mi_contexto` a mano; Modo A con prompt P2-B) | Equipo | 1 h | Guía publicada con plan B |
| AOS-07 | Revisar y mergear PR #1 (kit del taller) | Dueño | 15 min | PR #1 en `main` |
| AOS-08 | Respaldo antes del evento: backup manual de SQLite, confirmar cron diario y capacidad del contenedor | Operador | 30 min | Backup verificado y anotado |
| AOS-09 | Ensayo general: 3 casos reales y 2–3 teléfonos (iOS y Android), recorrido completo con tiempos por fase | Equipo | 2 h | Tiempos anotados y fallos convertidos en tareas |

## P1 · Mejora la experiencia, si da tiempo

| ID | Tarea | Dueño | Estimación |
|---|---|---|---|
| AOS-10 | Quitar o etiquetar los datos de ejemplo en Mi ruta y Marketplace | Dev | 2 h |
| AOS-11 | Validar el código del taller y mostrar "Taller <código>" en Inicio con los pasos del reto | Dev | 3 h |
| AOS-12 | Página del reto dentro de la app con guía y prompts | Dev | 3 h |
| AOS-13 | Activar UFW o firewall del proveedor (22, 80, 443) y alerta de caída de `/api/health` | Operador | 1 h |
| AOS-14 | Revisar y mergear PRs abiertos #2 (wiki), #3 (domicilio legal) y #4 (base de conocimiento) | Dueño | 1 h |

## P2 · Después del taller

| ID | Tarea | Dueño | Estimación |
|---|---|---|---|
| AOS-15 | Herramientas MCP de diagnóstico (`solicitar_diagnostico`, `estado_diagnostico`, `obtener_huella`, `sugerencias_pendientes`, `registrar_avance`) con cola y worker aislado | Dev | 3–5 días |
| AOS-16 | Mostrar huella y plan en Mi bóveda; alimentar Mi ruta con avance real | Dev | 2 días |
| AOS-17 | Playground: Copiloto conectado a Hermes y Ejecutar con aprobación humana y evidencia | Dev | 1 semana |
| AOS-18 | Portar el avatar 3D (PR #1 de appagenticos) y archivar la copia vieja | Dev | 1 día |
| AOS-19 | Resend para login por correo, dominio `app.agenticos.club`, aprobación legal del aviso, backup externo | Dueño + Dev | 1–2 días |

## Lo que necesitamos del dueño
Fecha y número de asistentes, código del taller, canal de Muse, correo del buzón y quién monta el perfil `taller-diagnostico`.
