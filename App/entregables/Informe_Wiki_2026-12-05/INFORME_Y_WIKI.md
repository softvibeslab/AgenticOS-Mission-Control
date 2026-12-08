# AgenticOS · Informe y wiki

Corte: 5 de diciembre de 2026 · 11:39 UTC

Piloto operativo · No lanzamiento general

App principal AgenticOS by Softvibes. Radio, el embudo del taller y el servidor externo de Hermes/MCP no forman parte del avance de esta app.

> Informe de corte estático. No es monitoreo en vivo ni está sincronizado automáticamente con ClickUp. Los conteos describen este inventario, no el porcentaje de avance del producto.

## Resumen ejecutivo

### Qué se logró

La app permite entrar con Google, completar una entrevista, guardar un borrador privado, retomarlo y confirmar un contexto que aparece en Inicio, Mi bóveda y Perfil. Está desplegada con HTTPS y almacenamiento persistente.

### Qué falta

Todavía no convierte ese contexto en diagnóstico, ruta personalizada, misión ejecutada ni consulta real de Muse. Mi ruta y Marketplace siguen siendo demostraciones; los documentos legales son borradores.

### Qué sigue

Primero validar el recorrido con el proyecto real de Roger. Después construir una primera misión supervisada: tarea, resultado esperado, evidencia y revisión humana. No hace falta inventar un diagnóstico ni activar un LLM para entregar ese primer valor.

### En paralelo

En paralelo: aprobación legal de Chris, respaldo externo y alertas; respuesta técnica de Hermes para definir la integración Muse. DNS y Resend cuando se recupere acceso a GoDaddy.

### Lo que no se ha medido

No hay métricas verificadas de adopción, usuarios activos, ahorro de tiempo, conversión ni ingresos. No se presentan cifras estimadas como resultados.

## Hitos del desarrollo

### Diseño y especificación

Brand Book, pantallas Stitch y especificación de login/onboarding/MCP. Los diseños no equivalen a funciones implementadas.

Fuente: S4

### Acceso y publicación

Google configurado, app en VPS con HTTPS y páginas públicas. Roger confirmó que pudo iniciar sesión en el dominio temporal.

Fuente: S1

### Contexto real

Entrevista de cinco pasos, autorización de guardado, borrador retomable y resumen confirmado por usuario.

Fuente: S2

### Verificación y correcciones

Pruebas de datos, API y navegador. Se corrigieron el cambio de cuenta en otra pestaña y la recuperación de conflictos.

Fuente: S5

## Inventario de capacidades

Los estados son por capacidad y tienen límites; no representan un porcentaje de avance global.

### F01 · Sistema visual y navegación

Estado: **operativo** · Área: Interfaz

Paleta Brand Book v1.0, isotipo Nodo, interfaz es-MX y navegación Inicio / Mi ruta / Mi bóveda / Marketplace / Perfil.

**Límite:** Las pantallas Stitch con colores fuera de marca no fueron corregidas allí; la marca se aplica en código.

Fuentes: S4, S9

### F02 · Google y sesiones

Estado: **operativo** · Área: Acceso

Better Auth, permisos openid/email/profile, sesiones protegidas y cierre de sesión. Login real confirmado por Roger.

**Límite:** Google continúa en modo Prueba; no se pulsó Publicar app para acceso general.

Fuentes: S1, S6

### F03 · Portada y documentos públicos

Estado: **operativo** · Área: Publicación

Portada, aviso de privacidad, términos e instrucciones de eliminación accesibles sin sesión.

**Límite:** Publicación técnica completa; aprobación legal aún pendiente. No son documentos definitivos.

Fuentes: S1, S7

### F04 · Cuéntame tu proyecto

Estado: **operativo** · Área: Contexto

Cinco pasos, catorce campos, autorización explícita de guardado y revisión final editable.

**Límite:** Es un formulario guiado, no una entrevista conversacional con IA. No guarda automáticamente cada pulsación.

Fuentes: S2, S3

### F05 · Borrador y contexto confirmado

Estado: **operativo** · Área: Contexto

Persistencia SQLite por usuario. Reanudación, control de revisión y separación entre borrador y resumen vigente.

**Límite:** Se conserva el último resumen confirmado; no hay historial completo de versiones ni organizaciones compartidas.

Fuentes: S2, S3

### F06 · Inicio con datos reales

Estado: **operativo** · Área: Miembro

Nombre preferido, proyecto, objetivo, tarea elegida y siguiente paso de entrevista desde datos confirmados.

**Límite:** No genera recomendaciones ni atribuye niveles o avances no verificados.

Fuentes: S2, S10

### F07 · Mi bóveda de contexto

Estado: **operativo** · Área: Miembro

Ocho pilares, fuente Entrevista, versión y fecha de confirmación. Estados vacíos cuando no hay información.

**Límite:** No admite archivos ni otras fuentes; no está sincronizada con Hermes o Muse.

Fuentes: S2, S10

### F08 · Perfil y edición de proyecto

Estado: **operativo** · Área: Miembro

Identidad de cuenta, correo verificado, proyecto confirmado y acceso a editar el contexto.

**Límite:** Algunas preferencias siguen como controles de demostración. Exportación y cancelación se solicitan por correo.

Fuentes: S10

### F09 · VPS y respaldo local

Estado: **operativo** · Área: Operación

Docker sin root, Caddy HTTPS, reinicio automático, SQLite persistente y respaldo diario con prueba de restauración.

**Límite:** Backups en el mismo VPS. Monitoreo externo, alertas y revisión global de firewall pendientes.

Fuentes: S1

### F10 · Pruebas del onboarding

Estado: **operativo** · Área: Calidad

Cinco pruebas Node de datos/API, compilación y recorrido móvil con guardado, reanudación, error de red y conflicto.

**Límite:** No es una auditoría de accesibilidad completa, pentest ni medición de escalabilidad.

Fuentes: S5

### F11 · Mi ruta

Estado: **demostración** · Área: Miembro

Pantalla de niveles y misión basada todavía en sample-data.

**Límite:** No representa el diagnóstico ni el progreso real del miembro.

Fuentes: S11

### F12 · Marketplace

Estado: **demostración** · Área: Miembro

Catálogo visual con datos de ejemplo; elementos premium identificados como Próximamente.

**Límite:** No hay cobro, compra ni activación comercial de productos.

Fuentes: S11

### F13 · Conecta Muse

Estado: **demostración** · Área: Integraciones

Pantalla y guía de conexión; generación de token y comprobación aparecen deshabilitadas.

**Límite:** No se ha confirmado una consulta real ni una conexión por miembro.

Fuentes: S8, S11

### F14 · Acceso por correo

Estado: **pendiente** · Área: Acceso

Código de magic link y Resend preparado; token de un uso y vigencia de 15 minutos.

**Límite:** Resend/DNS no configurados. Botón deshabilitado en producción; solo se probó el flujo local de desarrollo.

Fuentes: S1, S6

### F15 · Diagnóstico y casos personalizados

Estado: **pendiente** · Área: Aprendizaje

Especificados como siguiente capacidad de producto.

**Límite:** No hay rúbrica implementada ni cuatro casos reales generados a partir del contexto.

Fuentes: S4

### F16 · Misiones y evidencia de resultados

Estado: **pendiente** · Área: Aprendizaje

Siguiente entrega recomendada: de una tarea elegida a un resultado revisado.

**Límite:** No hay registro real de ejecución, evidencia o revisión humana de una misión.

Fuentes: S4, S10

### F17 · MCP por miembro y panel de operación

Estado: **pendiente** · Área: Integraciones

Especificación de OAuth, accesos personales, revocación y dashboard administrativo.

**Límite:** No implementado en esta app. Requiere evidencia de identidad y aislamiento del servidor externo.

Fuentes: S4, S8

### F18 · Podcast personalizado

Estado: **pendiente** · Área: Aprendizaje

Previsto en el recorrido de producto.

**Límite:** No hay generación de guion/audio en la app principal. Radio es un proyecto compañero independiente.

Fuentes: S4

## Próximos pasos

Orden recomendado, no calendario comprometido. Solo la asignación de Chris está confirmada en ClickUp; los demás responsables son propuestas o están por confirmar.

### P01 · Validar una entrevista con el proyecto real de Roger

Fase: Ahora · Estado: pendiente

Responsable: Roger · propuesta

Dependencia: Ninguna dependencia técnica nueva

**Entrega:** Entrar, guardar a mitad, retomar y confirmar; comprobar proyecto y tarea en Inicio/Mi bóveda.

**Terminado cuando:** Roger confirma que las preguntas, el resumen y la corrección reflejan su caso real; se registran ajustes de UX sin inventar resultados.

### P02 · Cerrar revisión legal

Fase: Ahora · Estado: requiere decisión

Responsable: Chris · asignado en ClickUp

Dependencia: Revisar la versión actual del aviso, ya ampliada para onboarding

**Entrega:** Correcciones o aprobación explícita de privacidad, términos, retención, proveedores y procedimiento ARCO.

**Terminado cuando:** Aprobación documentada por Chris y cambios aplicados; retirar Borrador solo después.

Tarea: https://app.clickup.com/t/1k5ngnt71ng

### P03 · Respaldos externos, alertas y exposición del VPS

Fase: Ahora · Estado: pendiente

Responsable: Responsable técnico por confirmar

Dependencia: Elegir destino y permisos; revisar firewall del proveedor

**Entrega:** Copia fuera del VPS, restauración comprobada y alerta ante fallo o caída.

**Terminado cuando:** Se recupera una copia externa y llega una alerta de prueba; solo se exponen los puertos necesarios.

### P04 · Obtener el contrato técnico de Hermes/MCP

Fase: Ahora · Estado: requiere decisión

Responsable: Roger + operador Hermes · propuesta

Dependencia: Enviar el prompt de inspección de solo lectura

**Entrega:** Evidencia de rutas, herramientas, identidad de usuario, aislamiento, revocación y almacenamiento de tokens.

**Terminado cuando:** Queda definido qué puede consultar un miembro y cómo se prueba que no ve datos ajenos. Sin registrar clientes ni alterar OAuth durante la inspección.

### P05 · Primera misión supervisada con evidencia

Fase: Después · Estado: pendiente

Responsable: Producto + desarrollo · propuesta

Dependencia: P01; definición de resultado útil y criterio de revisión

**Entrega:** Crear misión desde la tarea elegida, registrar resultado/evidencia y revisión humana; mostrar estados reales en Mi ruta.

**Terminado cuando:** Un miembro termina una tarea, aporta evidencia y recibe una revisión registrada sin métricas ficticias.

### P06 · Diagnóstico y recomendaciones con una rúbrica

Fase: Después · Estado: requiere decisión

Responsable: Producto · por confirmar

Dependencia: Acordar señales, niveles y criterios; separar autodeclaración de evidencia

**Entrega:** Rúbrica versionada y casos pertinentes según contexto suficiente. Si interviene IA: evaluación y control de costo antes de activar.

**Terminado cuando:** Casos de prueba explican el nivel y sus fuentes; ausencia de información se muestra como Sin dato.

### P07 · Conectar Muse mediante acceso por miembro

Fase: Después · Estado: pendiente

Responsable: Integraciones + Hermes · propuesta

Dependencia: P04; autorización explícita del cambio de servidor

**Entrega:** Vinculación, consentimiento, revocación y primera consulta autenticada del contexto correcto.

**Terminado cuando:** Dos cuentas no comparten contexto; revocar impide nuevas llamadas; Conectado solo tras una llamada real.

### P08 · Dominio definitivo y Google para público general

Fase: Antes de abrir · Estado: pendiente

Responsable: Roger · acceso DNS pendiente

Dependencia: GoDaddy, revisión legal y dominio verificable

**Entrega:** DNS/HTTPS para agenticos.club, URLs legales definitivas y configuración de Google revisada.

**Terminado cuando:** Login real con una cuenta fuera de la lista de prueba y sin romper el embudo/sitio anterior.

### P09 · Activar Resend en auth.agenticos.club

Fase: Antes de abrir · Estado: pendiente

Responsable: Roger + desarrollo · propuesta

Dependencia: Sesión en Resend y acceso a DNS

**Entrega:** Dominio verificado, remitente y credencial protegida; registros indicados por Resend sin duplicar el SPF raíz.

**Terminado cuando:** Correo real entregado; enlace de un uso y vencimiento probados en producción.

### P10 · Autogestión de datos y madurez operativa

Fase: Antes de abrir · Estado: pendiente

Responsable: Producto + desarrollo · propuesta

Dependencia: Procedimiento legal y retención aprobados

**Entrega:** Exportación y eliminación verificables, estados de error, monitoreo y revisión de accesibilidad/seguridad.

**Terminado cuando:** Solicitudes atendidas sin afectar otra cuenta; no prometer borrado instantáneo de backups.

### P11 · Fuentes, archivos y PostgreSQL con aislamiento reforzado

Fase: Más adelante · Estado: requiere decisión

Responsable: Arquitectura · por confirmar

Dependencia: Necesidad de escala, validación de archivos y plan de migración

**Entrega:** Ingesta validada y trazabilidad de fuentes; migración PostgreSQL/RLS cuando se apruebe.

**Terminado cuando:** Restauración/rollback ensayados y pruebas de aislamiento; no migrar por moda ni por una cifra de usuarios inventada.

### P12 · Marketplace, podcast y administración completa

Fase: Más adelante · Estado: pendiente

Responsable: Producto · por confirmar

Dependencia: Prioridad validada y recorrido central útil

**Entrega:** Activación real de recursos, generación de audio cuando exista y herramientas operativas por rol.

**Terminado cuando:** Cada estado corresponde a una acción verificable; cobros requieren alcance y autorización separados.

## Wiki

### W01 · Qué es AgenticOS y qué no es

Categoría: Producto

Un centro de mando para convertir trabajo real en flujos supervisados con IA.

Hoy la app resuelve acceso y captura de contexto. El ciclo completo previsto es: entender proyecto → elegir tarea → configurar asistente → probar y revisar → registrar evidencia → decidir siguiente paso.

Radio es un compañero separado. Tener un servidor Hermes o una pantalla Conecta Muse no acredita que la app principal esté integrada con él.

- Interfaz en español de México.
- Marca: Brand Book v1.0, Nodo oficial y verde reservado para señales.
- Datos de ejemplo se identifican; lo desconocido permanece Sin dato.

Fuentes: S4, S9

### W02 · Cómo usar el onboarding

Categoría: Uso

Cinco pasos con guardado explícito y revisión antes de confirmar.

Abre /onboarding después de iniciar sesión. Autoriza únicamente el guardado del contexto y completa perfil, proyecto, trabajo y aprendizaje. Al final revisa los ocho pilares.

Guardar borrador mantiene tus respuestas sin reemplazar el resumen vigente. Guardar y salir vuelve a Inicio. Confirmar y guardar contexto publica la nueva versión en Mi bóveda.

No hay autosave. Cerrar a la fuerza o navegar atrás sin guardar puede perder lo escrito desde el último guardado. No introduzcas contraseñas, datos sensibles ni información personal de terceros.

- Obligatorios: nombre preferido, zona horaria, proyecto, objetivo y tarea.
- El resto es opcional.
- No se aceptan permisos de redes ni se envía contexto a asistentes al confirmar.

Fuentes: S2, S3

### W03 · Los ocho pilares del contexto

Categoría: Datos

Estructura común, contenido propio de cada cuenta.

Con información significa que el pilar contiene una respuesta; no significa que esté completo ni verificado. La fuente actual es la entrevista confirmada por el usuario.

- Identidad: nombre preferido y ocupación.
- Propósito: objetivo del proyecto.
- Superpoderes y fricciones: fortalezas y dificultades.
- Oferta y trabajo: lo que ofrece o realiza.
- Personas: audiencia o roles con los que trabaja.
- Proyectos y tareas: proyecto y tarea elegida.
- Preferencias: herramientas, forma de trabajar y zona horaria.
- Aprendizaje: experiencia con IA y lo que desea aprender.

Fuentes: S3

### W04 · Borrador, confirmación y versiones

Categoría: Datos

Editar no publica; confirmar sí sustituye el contexto vigente.

member_context guarda una fila por usuario. draft_json conserva el borrador; confirmed_json conserva el último resumen confirmado. No hay transcripción ni historial completo de resúmenes anteriores.

revision aumenta con cada guardado y evita que una pestaña antigua sobrescriba una revisión nueva. confirmed_version aumenta al confirmar. consent_version y consent_at registran la autorización del guardado.

El código de taller es opcional y se conserva en el borrador/resumen estructurado; no otorga acceso ni funciona como contraseña.

- Fuente identificada: Cuéntame tu proyecto.
- Fecha de confirmación visible en Mi bóveda.
- El borrado de la cuenta tiene FK con cascada, pero aún no hay un botón de eliminación automática.

Fuentes: S2, S3

### W05 · Acceso e identidad

Categoría: Seguridad

La sesión del servidor decide a qué cuenta pertenecen los datos.

Google se usa para identidad con openid, email y profile; no Gmail, Drive o Calendar. Better Auth administra sesión y cookies seguras en producción. Roger confirmó un login real.

Cada lectura/escritura usa session.user.id. El navegador no envía el propietario como autoridad. X-Context-Account se compara con la sesión para detectar un cambio de cuenta en otra pestaña, no para conceder acceso.

El aislamiento actual se aplica en la app con consultas parametrizadas por usuario. SQLite no tiene RLS; eso está previsto como parte de una futura migración a PostgreSQL.


Fuentes: S3, S6

### W06 · API de contexto y errores

Categoría: Desarrollo

GET y PUT /api/context: privado, no-cache y con validación.

GET devuelve solo el estado del usuario autenticado. PUT valida sesión, origen, cuenta esperada, tipo JSON, tamaño y campos. No se cachean respuestas privadas.

El cuerpo tiene action (draft o confirm), answers, step, revision, consent y noticeVersion. Los textos tienen límites por campo; el flujo limita el cuerpo real a 64 KiB.

- 401: iniciar sesión de nuevo; conservar cambios en pantalla.
- 403: origen no autorizado.
- 409: conflicto de versión o cuenta distinta; copiar cambios y recargar.
- 413: contenido demasiado grande.
- 415: formato no admitido.
- 422: revisar campos o autorización.
- 500: no guardado; conservar respuestas y reintentar.

Fuentes: S3

### W07 · Arquitectura de la app

Categoría: Desarrollo

Next.js + Better Auth + SQLite sobre Docker y Caddy.

El navegador solicita páginas y API de Next.js. Better Auth valida identidad. El repositorio de contexto aplica validación y transacciones SQLite. Inicio, Perfil y Mi bóveda leen el mismo resumen confirmado.

context-schema.ts define campos y reglas compartidas. context-store.ts contiene SQL. member-context.ts mantiene el acceso a la base del lado servidor. migrate.mts agrega las tablas necesarias al iniciar.

Las credenciales no están en el cliente ni en este informe. No incluir valores de secretos al compartir capturas o logs.

- Next.js 16.5 y React 19.3.1.
- Better Auth 1.7.29; better-sqlite3.
- Tailwind v4 y lucide-react.
- Node 24 en Docker; HTTPS con Caddy.
- Resend preparado pero no activo.

Fuentes: S1, S3, S6

### W08 · Operar y recuperar el piloto

Categoría: Operación

Estado de salud, migraciones y respaldos sin perder datos nuevos.

La release documentada es onboarding-20261205. La base está en almacenamiento persistente separado de la imagen. El contenedor reinicia automáticamente y solo publica su puerto en loopback; Caddy termina HTTPS.

Hay copia diaria local de SQLite y prueba de restauración. No es respaldo ante pérdida completa del VPS. Se necesita destino externo y alerta de fallos.

Antes de actualizar: respaldo verificado, pruebas y migración aditiva. Volver a una imagen anterior no implica restaurar una base antigua; hacerlo podría borrar contexto o cuentas nuevos. El procedimiento completo está en DEPLOYMENT.md.


```sh
pnpm typecheck
pnpm lint
pnpm test:context
pnpm build
pnpm test:context:http
```

Fuentes: S1, S5

### W09 · Qué cubren las pruebas

Categoría: Calidad

Evidencia concreta, no una promesa de ausencia total de errores.

Se ejecutaron cuatro pruebas Node de almacenamiento/validación y una prueba HTTP con múltiples escenarios, localmente y en Linux/Docker. El navegador móvil probó guardado, reanudación, error de red y confirmación.

La revisión puntual encontró dos defectos: guardar desde una pestaña de otra cuenta y ocultar la recuperación de conflicto al pulsar Atrás. Se corrigieron y agregaron regresiones antes de activar la versión.

En este corte se volvió a comprobar salud y rutas públicas. No se volvió a ejecutar toda la suite para redactar este informe; los resultados de pruebas corresponden al despliegue documentado.

- Aislamiento entre dos usuarios y rechazo de propietario en payload.
- CSRF, falta de sesión, formato, tamaño y campos inválidos.
- Borrador no modifica confirmado; conflicto no sobrescribe.
- Reabrir DB recupera paso; migración idempotente y borrado en cascada.
- No incluye pentest, pruebas de carga ni certificación WCAG.

Fuentes: S5, S12

### W10 · Privacidad y revisión de Chris

Categoría: Gobernanza

Páginas publicadas no equivale a aprobación legal.

Privacidad, términos y eliminación están accesibles para revisión y conservan el aviso de borrador. El onboarding incluye autorización específica de guardar respuestas, no autorización de redes o envío a IA.

Chris tiene asignada la tarea 1k5ngnt71ng en estado Atención humana, sin fecha comprometida. Su descripción aún menciona onboarding pendiente porque antecede al despliegue; para revisar debe abrir los documentos actuales.

Falta aprobar retención, proveedores, transferencias, procedimiento ARCO y términos. Este dashboard no determina cumplimiento legal ni sustituye asesoría profesional.


Fuentes: S7, S13

### W11 · Hermes, Muse, OAuth y MCP

Categoría: Integraciones

Servidor existente y conexión por miembro son cosas distintas.

MCP es el protocolo para que un asistente consulte herramientas/contexto; OAuth es el mecanismo de autorización previsto para miembros. Muse es el asistente piloto mencionado en la especificación; su conexión no está operativa en esta app.

El prompt para Hermes pide inspección de solo lectura: rutas, herramientas, tokens, identidad, aislamiento y revocación. La ruta prevista para miembros es /oauth/mcp, no el puente de operadores /mcp/auth/.

No usar un token de operadores como atajo para dar acceso a miembros. No mostrar Conectado hasta observar una consulta real correctamente aislada. DCR, PAT y códigos de vinculación requieren definición y autorización del trabajo correspondiente.


Fuentes: S4, S8

### W12 · Dominio, Google y correo

Categoría: Operación

El piloto funciona en un dominio temporal; la apertura general sigue pendiente.

La app está en agenticapp.softvibes.cloud. agenticos.club sigue en el alojamiento anterior: no se modificó su DNS ni se sustituyó el formulario del taller.

El cliente Google conserva localhost y añade origen/callback del dominio temporal. Testing no es producción general. Verificación de dominio y aprobación/configuración de Google deben revisarse con las URLs definitivas.

Resend necesita dominio de envío, DNS y credencial protegida. La propuesta es auth.agenticos.club. No añadir un segundo SPF al dominio raíz ni alterar los registros existentes sin revisar su función.


Fuentes: S1, S6

### W13 · Dónde cambiar cada cosa

Categoría: Desarrollo

Mapa de archivos para continuar sin adivinar implementaciones.

La app vive en App/web. Los cambios de interfaz no deben introducir la paleta Material de Stitch ni la paleta anterior violeta/cian. Usa componentes y tokens actuales.

- Marca: src/app/globals.css y src/components/brand/Logo.tsx.
- Acceso: src/lib/auth.ts, session.ts y src/proxy.ts.
- Entrevista: src/app/(app)/onboarding/OnboardingForm.tsx.
- Contrato y datos: context-schema.ts, context-store.ts y member-context.ts.
- API: src/app/api/context/route.ts.
- Vistas reales: (app)/inicio, (app)/boveda y (app)/perfil.
- Despliegue: Dockerfile, compose.yaml y scripts/migrate.mts.
- Pruebas: tests/context.test.mts, context-http.test.mts y context-browser.mjs.

Fuentes: S2, S3, S9, S10

## Evidencias y límites de verificación

- **Salud del contenedor: Verificado en este corte.** agenticos-main:onboarding-20261205 · running · healthy [S12]
- **Páginas públicas: 200.** /, /login, /privacidad, /terminos y /eliminar-datos [S12]
- **Base accesible por la app: 200.** /api/health; no se descargaron datos personales [S12]
- **API sin sesión: 401 esperado.** /api/context no expone contexto anónimo [S12]
- **Onboarding sin sesión: 307 esperado.** Redirige al acceso; no es un error del despliegue [S12]
- **Login con Google: Confirmado por Roger.** Login real en dominio temporal antes de actualizar onboarding [S1]
- **Pruebas del desarrollo: 5 pruebas Node + recorrido UI.** Aprobadas en el despliegue; no ejecutadas de nuevo en este informe [S5]
- **Revisión legal: Pendiente.** Chris asignado; Atención humana; no hay aprobación registrada en esta conversación [S13]

## Riesgos y decisiones

### No abrir como producto completo

Google está en Testing, documentos en borrador y el ciclo de misión/asistente todavía no está implementado.

**Acción:** Mantener piloto; separar publicación técnica de lanzamiento general.

### Recuperación limitada al mismo servidor

Los respaldos locales no cubren pérdida del VPS; no hay alertas externas configuradas.

**Acción:** Definir copia externa y probar recuperación antes de ampliar usuarios.

### Revisión de seguridad aún parcial

Pruebas de aislamiento aprobadas no equivalen a pentest. UFW estaba inactivo en la inspección de despliegue; no se inspeccionó el firewall del proveedor en este corte.

**Acción:** Revisar exposición sin aplicar reglas globales que afecten otras apps.

### Datos sin guardado automático

El usuario debe guardar antes de salir. No hay historial completo de versiones ni exportación automática.

**Acción:** Explicar el comportamiento y validar la experiencia con usuarios del piloto.

### Integración de miembros no acreditada

La existencia de herramientas de operador no demuestra acceso MCP aislado para cada miembro.

**Acción:** Obtener evidencia de Hermes antes de vincular asistentes.

## Fuentes

Las rutas son referencias dentro del repositorio, no enlaces a archivos públicos. La especificación describe intención, no acredita implementación.

### S1 · Despliegue y operación

`App/web/DEPLOYMENT.md`

La actualización vigente al inicio prevalece sobre la sección histórica del despliegue inicial.

### S2 · Onboarding implementado

`App/web/ONBOARDING.md`

Alcance, límites, guardado y pruebas reproducibles.

### S3 · Contrato y persistencia de contexto

`App/web/src/lib/context-schema.ts · context-store.ts · src/app/api/context/route.ts`

Código vigente: 14 campos, 5 pasos, 8 pilares, sesión, validación y revisión.

### S4 · Especificación y visión de producto

`App/SPEC_LOGIN_ONBOARDING_MCP_OAUTH.md · App/entregables/AgenticOS_Stitch_Design_Package_2026-12-04/docs/PRODUCT_BRIEF.md`

Describe intención y backlog; no usar como prueba de implementación.

### S5 · Pruebas y evidencia de despliegue

`App/web/tests/context.test.mts · context-http.test.mts · context-browser.mjs · ONBOARDING.md`

Resultados ejecutados durante el desarrollo/despliegue de esta conversación. No es cobertura total del sistema.

### S6 · Configuración de acceso

`App/web/src/lib/auth.ts · auth-config.ts · email.ts · package.json`

Google, sesiones y Resend preparado; no se incluyen secretos.

### S7 · Documentos legales del piloto

`App/web/src/app/privacidad/page.tsx · terminos/page.tsx · eliminar-datos/page.tsx`

Borradores públicos; consentimiento de contexto no sustituye revisión jurídica.

https://agenticapp.softvibes.cloud/privacidad

### S8 · Definición técnica pendiente de Hermes

`App/PROMPT_HERMES_CONFIRMAR_MCP_AUTH.md · App/BACKLOG_MUSE_CONNECTOR_OFICIAL.md`

No hay respuesta confirmada de Hermes en esta conversación; no se modificó su servidor.

### S9 · Marca oficial

`App/entregables/Stitch_App_principal_2026-12-04/brand/BRAND_LOCK.md`

Brand Book v1.0; Nodo oficial; tonos pendientes en ámbar.

### S10 · Vistas conectadas a contexto real

`App/web/src/app/(app)/inicio/page.tsx · boveda/page.tsx · perfil/page.tsx`

Contexto confirmado o estados vacíos; fuente por cuenta.

### S11 · Demostraciones e integración pendiente

`App/web/src/app/(app)/ruta/page.tsx · marketplace/page.tsx · src/app/conecta-muse/ConectaMuse.tsx`

Imports de sample-data y controles de conexión deshabilitados inspeccionados en este corte.

### S12 · Comprobación de disponibilidad

`Consulta HTTP y docker inspect · 2026-12-05T11:39:35Z`

Solo estado y códigos HTTP; no se leyeron respuestas privadas ni secretos.

### S13 · Tarea de aprobación legal

`ClickUp · 1k5ngnt71ng`

Consultada por MCP: Chris asignado, Atención humana, sin fecha. La descripción antecede al onboarding: revisar los documentos publicados actuales.

https://app.clickup.com/t/1k5ngnt71ng
