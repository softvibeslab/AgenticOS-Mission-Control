# Backlog — Connector oficial de AgenticOS en Muse (Meta) y correo del enlace mágico

Investigación · 4 de diciembre de 2026 · Estado: **BACKLOG** (ahora vamos con el conector personalizado)

Fuentes consultadas (públicas, sin iniciar sesión): `muse.ai`, `muse.ai/business`, `muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse`, `platform.muse.ai`, `platform.muse.ai/docs` (Connector Guidelines) y `platform.muse.ai/terms` (Muse Connector Terms, vigentes desde el 1-dic-2026). El formulario de envío (`/submission`) pide iniciar sesión y **no** se revisó; tampoco las *Muse Connector Policies* completas.

---

## 1. Estrategia por etapas

| Etapa | Qué | Cuándo |
|---|---|---|
| **E1 · Conector personalizado** (ahora) | Cada usuario pide a su Muse que cree el conector hacia `https://mcp.agenticvibes.cloud/oauth/mcp` (OAuth con DCR + PKCE, o código de vinculación). Sin revisión de Meta | Piloto |
| **E2 · Preparar el oficial** | Cumplir la lista de §2 con datos reales del piloto (qué herramientas se usan, errores, tiempos) | Después del piloto |
| **E3 · Enviar a revisión** | Formulario en platform.muse.ai. Meta revisa en 3 etapas: riesgo, herramientas y QA de punta a punta | Cuando E2 esté completo |
| **E4 · Publicado** | Aparece en *Muse › Settings › Connectors* y el agente lo descubre. El CTA de la app cambia a "Abrir Muse › Conectores › AgenticOS" | Si Meta aprueba |

---

## 2. Requisitos del Connector oficial (checklist)

### 2.1 Producto y funcionalidad (Connector Guidelines §1)
- [ ] **Terminar la tarea dentro de Muse**: el conector debe completar lo que empieza (leer contexto, ruta, casos; subir conocimiento; registrar avance), no mandar al usuario a la web.
- [ ] **Aportar más que el navegador**: acceso a la cuenta privada (bóveda, ruta, diagnóstico). Un conector de solo lectura califica si la información es el resultado (p. ej. "mi contexto", "mi siguiente paso").
- [ ] Guardar el progreso cuando haga falta intervención del usuario (login, consentimiento) para que Muse pueda continuar después.
- [ ] Estados honestos: pendiente, confirmado, fallido. No reportar éxito sin confirmarlo; reintentos sin duplicar (idempotency_key, ya está en la spec).

### 2.2 Herramientas y permisos (Guidelines §3)
- [ ] Clasificar **cada herramienta** como **Read**, **Write** o **Sensitive write**. Clasificación propuesta para AgenticOS:

| Herramienta | Clase | Nota |
|---|---|---|
| `mi_contexto`, `mi_ruta`, `mi_siguiente_paso`, `mis_casos_de_uso`, `estado_procesamiento`, `obtener_skill`, `estado_conexion` | **Read** | |
| `subir_conocimiento`, `registrar_avance` | **Write** | No sensibles: no pagan, no envían ni publican nada |
| (futuro) cualquier herramienta que envíe correos, publique en redes o cobre | **Sensitive write** | Meta exige aprobación cada vez |

- [ ] Ofrecer una opción **Solo lectura** con OAuth. Requiere scopes finos (`contexto:leer`, `ruta:leer`… vs `conocimiento:escribir`, `avance:escribir`); hoy solo existe `mcp:use`.
- [ ] Las descripciones de las herramientas deben ser factuales: sin instrucciones ocultas a Muse ni acciones combinadas escondidas.
- [ ] Respetar el alcance aprobado: si cambian los detalles de una escritura, pedir una nueva aprobación.

### 2.3 Confianza, datos y seguridad (Guidelines §4 + Terms)
- [ ] **Aviso de privacidad público** que cumpla las leyes aplicables (en México, la LFPDPPP), consistente con lo que declaremos a Meta. *Pendiente desde antes: responsable del aviso (depende de Chris).*
- [ ] **Minimización:** pedir solo los datos necesarios por herramienta y usarlos solo para el servicio.
- [ ] **Borrado:** eliminar los datos de usuario cuando ya no se necesiten, cuando el usuario revoque el acceso, pida borrado o cierre su cuenta, o cuando dejemos de operar el conector (Terms).
- [ ] **Seguridad:** cifrado en tránsito y en reposo, mínimo privilegio, **aislamiento por usuario** (RLS ya está en la spec). Secretos nunca en prompts, respuestas, URLs, analítica ni logs.
- [ ] **Notificar a Meta de inmediato** cualquier incidente de seguridad con datos de usuario y cooperar en la investigación (Terms).
- [ ] Aceptar que Meta puede **auditar** el cumplimiento hasta 1 vez al año (más si sospecha una violación grave).
- [ ] **Uptime comercialmente razonable**; corregir pronto defectos, endpoints rotos y datos desactualizados.
- [ ] **Indemnización** a Meta por reclamos derivados del conector (revisión legal).
- [ ] **Re-envío a revisión** antes de cambiar el propósito, la funcionalidad principal o el uso de datos.
- [ ] **Marca:** solo podemos decir en texto plano que "funciona con Muse". No podemos implicar alianza ni respaldo de Meta, ni usar el logo de Muse sin permiso.

### 2.4 Formulario de envío (Guidelines §5)
- [ ] **5.1 Descripción:** usuarios objetivo, tareas, en qué mejora al navegador, restricciones de cuenta, plan o región.
- [ ] **5.2 Verificación del negocio:** datos y evidencia de la empresa (Softvibes), con sitio y listado consistentes; activos de marca autorizados; términos y privacidad; contactos de soporte y de seguridad; desarrollador responsable del mantenimiento.
- [ ] **5.3 Cuestionario de tratamiento de datos:** qué se accede y por qué, cómo se protege, con quién se comparte, cuánto se guarda y cómo se borra. Debe coincidir con el aviso de privacidad.
- [ ] **5.4 Credenciales de integración:** endpoint MCP, configuración de autenticación, scopes y **credenciales OAuth del cliente para Muse** (client_id y secret de un cliente dedicado), indicando si son de prueba o de producción. Documentación de cada herramienta: entradas, salidas, clase Read/Write/Sensitive, permisos, efectos, estados, errores y **límites de uso**.
- [ ] **5.5 Cuenta de prueba permanente**, sin SMS, códigos por correo, **enlaces mágicos** ni MFA interactivo, y sin intervención del desarrollador. Debe tener datos para probar **todas** las herramientas y seguir activa mientras el conector exista (Meta hace pruebas automáticas continuas). → Necesitamos un login de **usuario y contraseña habilitado solo para esa cuenta**, con datos ficticios.
- [ ] **5.6** Anotar Read, Write o Sensitive en la documentación (el portal lo pedirá).
- [ ] **5.7** Seguir el estado de la revisión en el portal; Meta no responde mensajes individuales.

### 2.5 Descubrimiento y destacados (Guidelines §7)
- Una vez aprobado: visible en *Settings › Connectors* y para el agente.
- Que lo destaquen es una decisión editorial: cuentan la utilidad, la tasa de tareas terminadas, la confiabilidad y el mantenimiento.

### 2.6 Lo que todavía no sabemos (investigar al abrir la cuenta de desarrollador)
- El contenido completo de las *Muse Connector Policies* y del formulario `/submission`.
- Si Muse envía al conector un **identificador del usuario de Muse** (header o claim) → impacta §5.5 de la spec.
- Tiempos típicos de revisión y si hay entorno de pruebas (sandbox).
- Cobertura por país del directorio de Connectors (la web pública decía EE. UU. y Canadá; Roger confirma que Muse ya está en México).

### 2.7 Estimación preliminar (propia, sin validar)
- Scopes finos y opción de solo lectura: 8–14 hp
- Cuenta de revisión con contraseña aislada: 4–6 hp
- Documentación de las herramientas: 6–10 hp
- Aviso de privacidad y cuestionario de datos: depende de legal
- Respuesta a la revisión: 6–12 hp

**Total técnico: 24–42 hp + legal.**

---

## 3. Correo para el enlace mágico — recomendación

**No recomiendo Gmail** para los enlaces mágicos:
- Una cuenta de Gmail o Workspace no está pensada para correo transaccional automatizado. Tiene límites diarios de envío, y si se superan o hay muchos rebotes la cuenta se bloquea temporalmente: justo lo que no queremos en el login.
- No da manejo de rebotes, quejas ni métricas de entrega, y el remitente sería `@gmail.com`, que no inspira confianza en un enlace de acceso.
- Mezclarías los correos de login con tu buzón personal.

**Recomendado:** un servicio de **correo transaccional** con **dominio propio** (por ejemplo, `acceso@agenticos.club` desde el subdominio `auth.agenticos.club`), con **SPF, DKIM y DMARC** configurados.

| Opción | Por qué | Cuándo |
|---|---|---|
| **Resend** ⭐ recomendado para el piloto | API muy simple, plantillas en React Email, plan gratuito suficiente para un piloto, configuración del dominio guiada | Piloto y primeros meses |
| **Postmark** | Reputación muy alta en correo transaccional (separa transaccional de marketing), entrega muy rápida a Gmail y Outlook | Si aparecen problemas de entrega o al crecer |
| **Amazon SES** | El más barato a gran volumen | Cuando el volumen lo justifique (requiere más configuración y salir del *sandbox*) |

Verificar los precios y límites actuales al contratar; no los incluí porque cambian.

**Alternativa a considerar:** como el plan incluye Google, correo y luego Facebook, Apple, LinkedIn y WhatsApp, un **proveedor de autenticación** (Supabase Auth, Clerk, Auth0 o Better Auth autohospedado) trae enlace mágico y la mayoría de esos proveedores ya resueltos. Seguiría haciendo falta un SMTP transaccional propio (Resend o Postmark) para la marca y la entrega. WhatsApp OTP y "Sign in with ChatGPT" quedarían como integraciones aparte.

**Requisito previo detectado:** según `marketing/.../postulacion_creditos_README.md`, `agenticvibes.cloud` **no tiene registros MX** y aparece como "Parked Domain". Hay que decidir el dominio de envío (sugerencia: `agenticos.club`) y configurar sus DNS.

---

## 4. Tareas de backlog

| ID | Tarea | Prioridad |
|---|---|---|
| BL-MUSE-01 | Abrir la cuenta de desarrollador en platform.muse.ai y leer las *Connector Policies* y el formulario `/submission` | Media |
| BL-MUSE-02 | Scopes finos + opción **Solo lectura** en el servidor OAuth | Media |
| BL-MUSE-03 | Cliente OAuth dedicado a Muse (confidencial, redirect URIs de Meta) | Media |
| BL-MUSE-04 | Cuenta de revisión con contraseña, aislada y con datos ficticios | Media |
| BL-MUSE-05 | Documentación pública de las herramientas MCP (Read/Write/Sensitive, errores, límites) | Media |
| BL-MUSE-06 | Aviso de privacidad + cuestionario de tratamiento de datos (legal) | Alta (también la necesita el piloto) |
| BL-MUSE-07 | Procedimiento para notificar incidentes a Meta | Media |
| BL-MAIL-01 | Elegir el dominio de envío y configurar SPF, DKIM y DMARC | **Alta** (bloquea el enlace mágico) |
| BL-MAIL-02 | Cuenta en Resend (o Postmark) y plantilla de enlace mágico con la marca AgenticOS | **Alta** |
