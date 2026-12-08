# App AgenticOS — Base de conocimiento, overview y specs

**Documento maestro de la app.** Junta en un solo lugar la idea, los conceptos, las specs completas (full y MVP) y la validación técnica de Hermes del 4 de diciembre de 2026.

Fuentes: notas de Roger (1 dic 2026), `PLAN_APP_AGENTICOS.md`, `SPEC_APP_FULL_AGENTICOS.md` (SPEC-00 a 14), `SPEC_MVP_APP_AGENTICOS.md` (MVP-01 a 09), la base previa de Muse y diagnóstico (2 dic) y el informe de validación de Hermes AgenticOS (4 dic 2026, archivo `INFORME_VALIDACION_HERMES_APP_AGENTICOS.txt`).

---

## 1. Overview

### La idea en una frase

Cada usuario de AgenticOS tiene su propia **bóveda de conocimiento en Hermes**; Hermes arma su **grafo de contexto**, y el **Muse del usuario** se conecta al MCP de AgenticOS con su identificador para pedir su contexto y seguir su **ruta de aprendizaje como un juego**: mundos por área, niveles y skills que se ganan resolviendo problemas reales de su proyecto.

### Para quién

Personas en México que ya usan IA (ChatGPT, Gemini, Claude) en su trabajo o negocio y quieren pasar de preguntarle a la IA a **delegarle tareas reales, sin programar**. Es el mismo avatar del taller del 15 dic: «el que ya le pregunta a la IA, pero sigue haciendo todo a mano».

### Los pilares (no cambian nunca)

- **El pilar de contexto es el mismo para todos**: un esquema común de ocho apartados (ver §2). Lo que cambia por persona son sus datos, nunca el esquema.
- **El observador y el proyector son lo mismo**: diagnóstico, ruta, recomendaciones y podcast se generan desde **el mismo grafo versionado** del usuario, no desde bases distintas.
- **Lo que cambia por nicho son las skills**: «tropicalizar» los agentes sin romper el pilar, y crear skills nuevas desde la experiencia de cada usuario.
- **Todo pasa por Hermes**: la app y el Muse del usuario piden; Hermes guarda el grafo, diagnostica y guía.
- **Nada se mezcla entre usuarios**: cada bóveda es privada y aislada; no existe un grafo de datos personales compartido.

### Cómo funciona (el flujo completo)

1. **Registro**: el usuario recibe su identificador ligado a su correo verificado.
2. **Conexión social**: con su propio Muse conecta sus redes (con su consentimiento) y se genera un análisis de quién es y qué hace.
3. **Entrevista guía «Cuéntame tu proyecto»**: un agente empático pregunta, motiva y extrae superpoderes, debilidades, propósito, templates, integraciones y casos de uso.
4. **Diagnóstico**: Hermes ubica al usuario en su nivel (propuesta: Explorador, Operador, Delegador, Orquestador) y le arma su ruta.
5. **Bóveda**: el usuario sube su base de conocimientos; Hermes la guarda como grafo personal, aislado por identificador.
6. **Sincronización por MCP**: el Muse del usuario pide al MCP de AgenticOS, con su identidad, el contexto y la ruta; trabaja con ese contexto y devuelve avances.
7. **Gamificación**: mundos por área, itinerario con propósito, XP y niveles, skills que se desbloquean aplicándolas en su día a día.
8. **LA CEREZA**: con todo su contexto cargado y su nivel detectado, Hermes le muestra **4 casos de uso o plantillas** según SUS necesidades, sencillos y aplicables ya (ejemplo insignia: el resumen diario de correos y redes sociales). Son su primer resultado real.
9. **Podcast personal**: resumen de mañana, tarde y noche en formato podcast, motivador, con la ruta óptima del día; le pregunta sus objetivos, metas y prioridades, y con eso ajusta sus tareas y le sugiere qué delegar, usando design thinking, matriz de Eisenhower, time boxing, Pomodoro y Pareto. Regla anti-invención: si un dato no existe, el guion lo pregunta o lo omite, nunca lo inventa.

### El taller piloto: dos versiones honestas (corrección de Hermes)

Hermes separó el piloto en dos entregables que **no deben confundirse**:

- **Piloto A — guiado**: prompts en el Muse del participante, diagnóstico local, paquete exportable, sus 4 tarjetas y su primer audio; la incorporación a Hermes se completa **en diferido**. La app debe mostrar «sincronización pendiente», no «conectado».
- **Piloto B — conectado**: todo lo anterior **más** identidad en servidor, bóveda persistente en Hermes y recuperación real del contexto por MCP durante el evento.

La webapp v1 que está viva hoy (https://agenticapp.softvibes.cloud) es la base del Piloto A: landing + app del piloto en el navegador, **sin backend**; la bóveda hoy se guarda en el dispositivo del usuario.

### Estado real hoy (4 dic 2026)

- Webapp v1 viva y desplegada; repo en GitHub creado pero aún sin el primer push (falta la deploy key de Roger) y dominio final `app.agenticos.club` pendiente de DNS en GoDaddy.
- Plan y specs completos escritos y **validados por Hermes** (ver §5 y §6).
- Fecha del piloto **por definir** (Roger confirmó el 3 dic que NO es el viernes 4 dic). Ojo: la landing anuncia «15 de diciembre», que es la fecha del taller abierto, no una fecha de piloto decidida.

---

## 2. Base de conocimiento (conceptos)

**Bóveda de conocimiento.** El espacio propio e independiente de cada usuario donde vive su conocimiento: documentos, notas, enlaces, respuestas de la entrevista y material de su proyecto. Se sube a Hermes y alimenta su grafo. Es la unidad de datos del producto: todo lo demás (diagnóstico, ruta, casos, podcast) se genera desde ella.

**Grafo de contexto.** La representación viva del usuario que Hermes construye desde su bóveda, su diagnóstico y su actividad: quién es, qué hace, qué quiere y en qué punto va. Cada afirmación del grafo lleva su **fuente** y su **versión**; las inferencias se etiquetan como inferencias, y la corrección del usuario tiene prioridad.

**El pilar de contexto (los 8 apartados fijos).** El esquema común a todos los usuarios: 1) identidad, 2) propósito, 3) superpoderes y fricciones, 4) oferta y trabajo, 5) personas, 6) proyectos y tareas, 7) preferencias, 8) aprendizaje. Los campos sin dato se muestran como «sin dato», nunca se rellenan inventando.

**Identificador vs identidad.** El código corto del taller (formato `ag-<slug>-<####>`, ligado al correo) **identifica, pero no da acceso**: es una etiqueta pública. El acceso real lo da la sesión autenticada / token OAuth, que resuelve a qué usuario (tenant) pertenece cada petición. Un `user_id` escrito en un prompt nunca puede cambiar eso.

**MCP de AgenticOS — dos cosas distintas.**
- **El puente de operadores** (el que ya existe): 4 herramientas administrativas — `enviar_tarea`, `consultar_tarea`, `obtener_resultado`, `cancelar_tarea` — para que Muse/Roger le encarguen trabajo a Hermes. No es para usuarios finales.
- **El MCP de usuarios** (por construir, SPEC-04): el canal por el que el Muse de cada usuario pide SU contexto y SU ruta, con permisos por usuario. Hermes propuso 9 herramientas (ver §5.2). Los usuarios finales nunca reciben las herramientas administrativas.

**Niveles.** La escalera de madurez en el uso de IA y delegación (nombres propuestos, sin confirmar por Roger): **Explorador → Operador → Delegador → Orquestador**. El diagnóstico puede ser *provisional* (autodiagnóstico con reglas simples) o *verificado* (con evidencia de flujos reales funcionando); no se promueve a nadie a Orquestador solo por su actividad en redes.

**Mundos.** Las áreas del juego, una por dimensión del trabajo del usuario (estructura base en SPEC-08). Cada mundo tiene misiones: tareas reales de su proyecto, no ejercicios escolares.

**Skills y tropicalización.** Las capacidades que el usuario gana y usa. No son genéricas: se adaptan a su nicho («tropicalizar» los agentes) y se crean skills nuevas desde su propia experiencia, manteniendo fijo el pilar de contexto. Una skill entregada es un documento de instrucciones; no equivale a código instalado ni se ejecuta automáticamente en cualquier Muse.

**Agente guía «Cuéntame tu proyecto».** El agente empático que entrevista al usuario: pregunta, motiva y extrae el contexto que las redes no muestran. Guarda el **resumen confirmado** por el usuario, no la transcripción íntegra por defecto.

**Los 4 casos de uso (la cereza).** Al terminar el diagnóstico, Hermes recomienda exactamente 4 casos de uso o plantillas del catálogo, elegidos por las necesidades del usuario: al menos 2 contra las tareas que le quitan tiempo, 1 a su nivel o al siguiente, 1 victoria rápida. Cada recomendación trae su motivo ligado a tareas concretas de su grafo. Si no hay evidencia suficiente, se pregunta — no se simulan casos.

**Podcast personal.** El audio del usuario con sus resúmenes (mañana, tarde, noche), su ruta óptima y su repriorización. Empieza como **un episodio bajo demanda**; las tres franjas recurrentes llegan después. Un guion entregado **no** es un audio entregado: el episodio debe generarse, medirse (3–5 min en el piloto) y entregarse en privado.

**Cómo entra el Muse del usuario.** El participante no instala nada raro: conversa con Muse (incluso por WhatsApp), vincula sus cuentas de Meta (Instagram y Facebook) con su autorización, y Muse comparte con Hermes — solo con su consentimiento — el contexto del diagnóstico. La base detallada de esta parte está en `BASE_CONOCIMIENTO_MUSE_DIAGNOSTICO.md` (2 dic).

**Privacidad como parte de la oferta.** Consentimiento por fuente (redes es opcional y separado del registro), minimización de datos, borrado que alcanza fuentes, derivados, cachés y audios, y aislamiento probado entre usuarios antes de recibir datos reales (SPEC-13, gate obligatorio).

---

## 3. Specs de la app full (SPEC-00 a SPEC-14)

Estimaciones de Hermes (4 dic 2026) en horas-persona (hp), implementación y pruebas de una primera versión acotada. **Total full: 384–660 hp** (48–82.5 días-persona); con contingencia del 25%: **480–825 hp**. No incluye todas las APIs sociales nativas, revisión legal ni costos de proveedores.

| Spec | Qué es | Estimación | Veredicto de Hermes (lo esencial) |
|---|---|---|---|
| **SPEC-00 · Visión y pilares** | Qué es la app, para quién y qué principios no se negocian. | 4–8 hp | Bien. Corregir el lenguaje de «campo compartido» para que nunca sugiera mezclar bóvedas; falta glosario verificable. |
| **SPEC-01 · Arquitectura del sistema** | Cómo se conectan app, Hermes, MCP, bóvedas y grafo. | 16–24 hp | La app va contra un gateway de Hermes y los mismos servicios de dominio que usa el MCP; la app **no** usa el puente administrativo como backend. Si la app también habla MCP, sería vía un BFF servidor, nunca credenciales en el navegador. |
| **SPEC-02 · Bóveda por usuario** | El espacio propio donde vive el conocimiento de cada usuario. | 32–56 hp | Empezar con texto/JSON y PDF de texto; Office, hojas, audio y OCR por fases. Una fuente borrada sale de las consultas de inmediato. |
| **SPEC-03 · Grafo de contexto** | Convierte bóveda + diagnóstico + actividad en el grafo vivo del usuario. | 40–72 hp | Grafo **lógico relacional en PostgreSQL**; no hace falta Neo4j para el piloto. Diagnóstico, ruta y podcast deben registrar la misma versión de entrada. |
| **SPEC-04 · MCP para usuarios** | El Muse de cada usuario se conecta con su identidad y obtiene su contexto y su ruta. | 32–56 hp | Preferir OAuth con PKCE si el proveedor lo soporta; el código de taller **no autentica**. Nunca distribuir una credencial del orquestador. |
| **SPEC-05 · Diagnóstico de nivel** | Ubica al usuario en su nivel real de uso de IA y delegación, con evidencia. | 16–24 hp | Rúbrica única y versionada. Sin evidencia de flujos, el nivel es **autodiagnóstico provisional**. Si no hay evidencia de fortalezas/fricciones, se dejan menos o se pregunta. |
| **SPEC-06 · Agente guía** | La entrevista empática «cuéntame tu proyecto». | 24–40 hp | Hoy la web tiene un formulario de 5 campos, no el agente. Primero prompt para Muse + validación de ficha; después la guía conversacional en Hermes. |
| **SPEC-07 · Motor de skills (tropicalización)** | Skills adaptadas al nicho y creadas desde la experiencia del usuario. | 32–56 hp | Separar documento de skill y código ejecutable; no instalar código generado ni publicar datos privados automáticamente. La anonimización no sustituye el consentimiento del dueño. |
| **SPEC-08 · Gamificación** | Mundos, roadmap, niveles y logros con misiones reales. | 32–56 hp | Registrar avances como *declarado / con artefacto / verificado*: un reporte de Muse no prueba el éxito. Unificar mundos (full y web difieren hoy) y quitar barras de progreso ficticias. |
| **SPEC-09 · Casos de uso y plantillas** | La biblioteca y la recomendación de los 4 casos (la cereza). | 24–40 hp | Ranking reproducible y catálogo versionado. Nunca recomendar 4 automatizaciones sin accesos: completar con alternativas manuales o de datos pegados. |
| **SPEC-10 · Podcast personal** | El podcast del usuario: resúmenes, ruta óptima y repriorización. | 40–72 hp | Empezar con un episodio bajo demanda. Los marcos de productividad son sugerencias, no «óptimo» matemático. No modificar agenda ni delegar acciones externas sin aprobación. |
| **SPEC-11 · Dinámica del taller piloto** | El piloto como puerta de entrada: la experiencia completa en miniatura. | 12–20 hp | Separar «piloto guiado completado» de «sincronización pendiente». No prometer entrega el mismo día sin capacidad demostrada. |
| **SPEC-12 · Monetización** | Los modelos de cobro posibles (la spec no fija precios). | 24–40 hp | Piloto sin cobro integrado; default de validación: taller como gancho y suscripción posterior. Exportación y borrado disponibles aunque expire lo premium. (La escalera DBY/DWY/DFY aprobada el 4 dic vive en `PLANES_DFY_DWY_DBY.md`.) |
| **SPEC-13 · Privacidad y seguridad** | Proteger el conocimiento de cada usuario; la confianza es parte de la oferta. | 40–72 hp | Gate obligatorio antes de datos reales: accesos efectivos, defensa contra prompt injection/SSRF/XSS, retención y borrado probados (incluye restauración con *tombstones*). |
| **SPEC-14 · Operación con la colmena** | Qué squad de Hermes construye, opera y mantiene cada parte. | 16–24 hp | No dar por activa la jerarquía solo por los nombres de los squads: Dev dueño propuesto, auditor verificador, PM seguimiento — **ratificar la asignación antes de ejecutar**. En esta validación Hermes no creó tareas ni cerró módulos. |

## 4. Specs del MVP — el taller piloto (MVP-01 a MVP-09)

**Piloto A (guiado): 78–140 hp** (9.75–17.5 días-persona), incluyendo 24–40 hp de integración, seguridad transversal, QA y ensayo. **Piloto B (conectado): 118–212 hp** en total (suma identidad en servidor, persistencia mínima y MCP por usuario, 40–72 hp, con pruebas A/B mínimas). Son esfuerzo incremental desde la web actual, no compromiso de plazo del squad.

| Spec | Qué es | Estimación | Estado según Hermes |
|---|---|---|---|
| **MVP-01 · Registro e identificador** | Alta única del participante y su identificador que liga todo lo demás. | 6–10 hp | Parcial: la web genera el código local. Falta consentimiento versionado, duplicados por correo y recuperación. En A es ficha local; en B, alta en servidor verificada. |
| **MVP-02 · Análisis de redes con prompts guía** | El retrato de su presencia en redes, hecho con su propio Muse. | 4–8 hp | No evidenciado: crear el prompt oficial versionado (8 campos, fuentes, «sin dato»). No pedir claves sociales; probar también con red inaccesible. |
| **MVP-03 · Entrevista guía** | Extraer el contexto que las redes no muestran. | 6–10 hp | Parcial: hoy es formulario. Prompt de entrevista con 7 campos y confirmación; va **antes** del diagnóstico y la ficha se reutiliza sin recapturar. |
| **MVP-04 · Diagnóstico con reglas simples** | Ubicar al participante en 1 de 4 niveles con reglas explicables, sin depender de Hermes en vivo. | 4–8 hp | **Incompatible hoy**: la web puntúa 0–8 y la spec dice 0–7. Una sola función determinista, rúbrica versionada y señales guardadas, no solo el puntaje. |
| **MVP-05 · Bóveda mínima** | Empaquetar todo el contexto del participante en su bóveda personal. | 8–14 hp | Parcial: hoy es un objeto en localStorage. Crear el paquete con esquema JSON (6 secciones), exportable/descargable, con estado pendiente/recibido/procesado/confirmado. |
| **MVP-06 · Conexión al MCP con identificador** | Su Muse se conecta y hace su primera petición real: «dame mi contexto y mi ruta». | 6–12 hp | No evidenciado en la web. Este rango cubre guía, captura y plan B — **no** construir la autenticación multiusuario. El ID en el puente es etiqueta de operador, no acceso de participantes. |
| **MVP-07 · Los 4 casos de uso (la cereza)** | El momento «wow»: sus 4 casos listos para implementar. | 8–14 hp | Parcial: hay 4 tarjetas, pero la selección no usa nivel/nicho ni trae motivos. Congelar el catálogo normativo y rankear por tareas, requisitos y nivel; ejecutar una tarjeta real en el taller. |
| **MVP-08 · Primer podcast personal** | Su primer audio: resumen, nivel, ruta y siguiente paso. | 8–16 hp | Parcial: hay guion corto, no episodio guardado. **Guion ≠ audio**: generar el audio privado, medir duración real (meta 3–5 min) y entregarlo. |
| **MVP-09 · Cierre y siguiente paso** | Nadie sale «a ver qué pasa»: siguiente paso concreto y fechado por él mismo. | 4–8 hp | No evidenciado: checklist completo, feedback y cola de pendientes con responsable y canal privado. |

---

## 5. Diseño técnico validado por Hermes

### 5.1 Bóveda y grafo en el VPS

- **Dónde vive**: raíz de datos por usuario (`tenants/<uuid>/…`) **fuera** del document root, de Git, de las memorias globales y de las skills compartidas. PostgreSQL guarda metadatos y el grafo; los objetos (documentos, audios, exports) viven en su raíz con nombres UUID.
- **Identidad**: UUID interno estable por usuario, independiente del correo. El alias del taller (`ag-<slug>-<####>`) se asigna en servidor, es único y sirve para identificar en el evento — **no** como llave de acceso.
- **Aislamiento efectivo** (no basta una carpeta por usuario): PostgreSQL con **Row-Level Security forzada**, llaves compuestas con `tenant_id` en todas las tablas, caché por (tenant, versión del grafo, propósito), y un *worker* con permiso limitado al trabajo de ese usuario — sin shell del VPS ni acceso a todas las bóvedas.
- **Cómo se actualiza** (pipeline): el gateway autentica y valida consentimiento → la fuente queda guardada inmutable y se encola un trabajo → el worker extrae afirmaciones con el esquema fijo (nunca ejecuta instrucciones incrustadas en documentos) → se actualiza el grafo por claves estables, registrando conflictos → se publica la nueva versión del grafo y las vistas (contexto, ruta, casos, podcast) salen de esa misma versión. Un trabajo fallido no deja medio grafo visible; los reintentos no duplican nodos ni XP.
- **Borrado** (política propuesta por Hermes, **pendiente de ratificar**): exclusión lógica inmediata, purga activa en hasta 24 h, backups cifrados con expiración máxima de 30 días, con *tombstones* para que una restauración no reviva lo borrado.

### 5.2 Herramientas nuevas del MCP de usuarios (propuesta de Hermes)

Sin tocar las 4 herramientas del puente de operadores. Mínimas para la app full:

1. `mi_contexto` — la vista de los 8 pilares con fuentes, vacíos explícitos y conflictos (tope de salida: 1,500 tokens por defecto, 3,000 máximo; nunca el grafo crudo completo).
2. `mi_ruta` — nivel (provisional/verificado), mundo, misiones, siguiente paso y versión del diagnóstico.
3. `mi_siguiente_paso` — una acción, su porqué, prerrequisitos y criterio de éxito. No ejecuta la acción ni toca la agenda.
4. `mis_casos_de_uso` — exactamente las 4 recomendaciones vigentes con motivo y requisitos; si no hay diagnóstico suficiente, estado pendiente explícito, sin inventarlas.
5. `subir_conocimiento` — texto/JSON (hasta 64 KiB propuestos por llamada); archivos mayores van por la subida autenticada de la app, no por el MCP sin límite.
6. `registrar_avance` — con grado de verificación: declarado / con artefacto / verificado.
7. `estado_procesamiento` — el estado de los trabajos **propios** del usuario.
8. `obtener_skill` — las instrucciones privadas de una skill suya; no promete instalación universal.
9. `estado_conexion` — confirma una llamada real de su Muse; antes de ese evento, la app muestra «autorizado, sin primera llamada», no «conectado».

Para el **Piloto B** bastan `mi_contexto`, `mi_ruta`, `subir_conocimiento` y `estado_procesamiento`. Para el **Piloto A** no se finge ninguna: un operador importa los paquetes por el puente existente y la vinculación al usuario la aporta un registro verificado, no una etiqueta en el prompt.

**Presupuestos técnicos propuestos** (para ensayar, no vigentes): archivos hasta 5 MiB por pieza y 20 MiB por cuenta al inicio; 1 trabajo de inferencia simultáneo por usuario y 2 globales; costo por usuario medido con la fórmula de Hermes (tokens + embeddings + voz + almacenamiento + operación) antes de fijar cualquier suscripción.

## 6. Correcciones concretas que Hermes encontró

1. **La landing anuncia «15 de diciembre»** como si fuera la fecha del piloto; la fecha del piloto sigue abierta (el 15 dic es el taller abierto). Hay que retirar o aclarar esa fecha con un cambio autorizado por Roger.
2. **Diagnóstico incompatible**: la web puntúa 0–8 con unas preguntas; MVP-04 especifica 0–7 con otras. Debe existir una sola función y una rúbrica versionada.
3. **Los mundos no coinciden** entre la spec full y la web (la full incluye Datos/Delegación; la web, Contexto/Orquestación). Unificar el catálogo.
4. **«ID es llave»**: el código del taller identifica, no protege. Nada de acceso puede depender de él.
5. **La entrevista hoy es un formulario** de 5 campos, no el agente guía descrito en SPEC-06.
6. **Guion ≠ audio**: MVP-08 exige episodio generado y medido, no solo el texto.
7. **Progreso ficticio**: quitar barras o indicadores que la web muestre sin datos reales detrás.
8. **«Campo compartido»**: ajustar el lenguaje del pilar para que jamás sugiera datos personales compartidos; lo compartido es el *esquema*.

## 7. Orden de construcción (gates de Hermes)

0. **Gate 0**: recuperar el código fuente y un deploy reproducible; retirar la fecha no aprobada y las promesas no implementadas. Sin esto, no se reciben datos reales.
1. Cerrar los esquemas JSON (paquete, diagnóstico, 4 tarjetas, avance), consentimientos y la separación alias vs identidad.
2. En paralelo: prompts de análisis/entrevista → reglas de diagnóstico → catálogo y tarjetas; y registro privado + paquete exportable.
3. Infra en Hermes: recepción sin inferencia, almacén y cola → worker incremental → lectura de contexto/ruta por versión. Para el Piloto B: OAuth y pruebas de aislamiento (RLS) **antes** de conectar usuarios.
4. Primer episodio de podcast real bajo demanda y entrega privada; checklist de cierre por participante.
5. Ensayo completo en móvil y con el Muse elegido, simulando caídas (Hermes, redes rechazadas, voz no disponible, subida duplicada, cierre de navegador).
6. **Gate del piloto**: cero cruces entre usuarios en todas las rutas, token revocado que falla, archivo borrado que no reaparece, 4 tarjetas distintas y pertinentes, una ejecución real por participante de ensayo, audio de 3–5 min escuchable, reintentos sin duplicar.
7. Después: app full por fases (seguridad y recuperación → formatos y grafo → skills privadas → misiones/XP → tres franjas de podcast → suscripción cuando Roger decida), manteniendo el piloto operativo.

## 8. Riesgos principales

- **Crítico — fuga entre bóvedas**: mitigación = identidad derivada del token (nunca del prompt), RLS, llaves por tenant, objetos privados, worker con permisos mínimos y pruebas con dos usuarios en todos los caminos.
- **Crítico — usuarios con acceso al orquestador privilegiado**: el MCP de usuarios va separado, sin herramientas administrativas ni shell; jamás compartir el OAuth de operador.
- **Alto — inyección/XSS en documentos y en la web**: el conocimiento se trata como dato, nunca como instrucciones; sanitizar HTML y corregir el `innerHTML` del prototipo.
- **Alto — cuota o proveedor caído**: lecturas separadas de la inferencia, colas durables, límites por usuario y respuestas desde el último snapshot explícito. (Cambiar a API de pago sigue pendiente de autorización de Roger; Hermes no lo hizo.)
- **Alto — promesa de entrega el mismo día**: el plan B del piloto sigue dependiendo de Hermes después del taller; o se demuestra capacidad alternativa, o se comunica un SLA realista.
- **Alto — costo por usuario que crece**: extracción incremental (no releer toda la bóveda), contexto acotado, caché por tenant y audio solo cuando se pide o cambia algo.

## 9. Decisiones abiertas de Roger

De la validación de Hermes (4 dic) más las que ya estaban abiertas:

1. **Fecha, duración, formato y cupo del piloto** — y si el piloto será **A (guiado, sincronización diferida)** o **B (conectado en vivo)**. La exigencia de «cuenta creada» debe aclarar si es local o en servidor.
2. **Responsable del aviso de privacidad** (dato que depende de Chris), canal de derechos y política de retención (Hermes propone 24 h / 30 días, sin aprobar).
3. **Proveedor de voz y presupuesto** del podcast, y cupos de inferencia por usuario.
4. **Nombres de los niveles** (default propuesto: Explorador, Operador, Delegador, Orquestador) y ratificar el catálogo normativo de casos de uso y la rúbrica v2 del diagnóstico.
5. **Asignación efectiva en la colmena**: líder Dev dueño, auditor verificador y capacidad disponible (Hermes no pudo convocar al squad en esta revisión).
6. **Precio/pasarela después del piloto**: la escalera DBY/DWY/DFY ya está aprobada; falta ligarla a la app (SPEC-12) y definir la suscripción.
7. **De la webapp v1**: agregar la deploy key pública del VPS en el repo `softvibeslab/appagenticos` (GitHub) para el primer push, y el DNS de `agenticos.club` en GoDaddy para publicar en `app.agenticos.club`.

## 10. Referencias

- Plan: `PLAN_APP_AGENTICOS.md` · Specs: `SPEC_APP_FULL_AGENTICOS.md`, `SPEC_MVP_APP_AGENTICOS.md` (en la carpeta de archivos de la meta).
- Informe completo de Hermes (39 pp. de detalle por spec, diseño y estimaciones reproducibles): `INFORME_VALIDACION_HERMES_APP_AGENTICOS.txt`.
- Base previa de Muse y diagnóstico por WhatsApp: `~/workspace/your_files/BASE_CONOCIMIENTO_MUSE_DIAGNOSTICO.md`.
- Webapp v1: https://agenticapp.softvibes.cloud · Tablero del lote de validación: https://hermes-vivo.softvibes.cloud/dc63b7d8b64ce4c8379d/
