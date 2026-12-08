# AgenticOS by Softvibes — Login, Onboarding y Acceso MCP (OAuth)

Plan y specs · 4 de diciembre de 2026 · Borrador para validar con Roger y Hermes

Módulos: **AUTH-01 Login con Google**, **ONB-01 Onboarding paso a paso**, **MCP-01 Aprovisionamiento OAuth por cuenta**, **MCP-02 Token personal y "Enviar a Muse"**, **MCP-03 CRUD del miembro (Mi acceso MCP)**, **OPS-01 Dashboard de operación de clientes OAuth**.

Pantallas en Stitch: proyecto `projects/3086450746519881447` (ver `entregables/Stitch_App_principal_2026-12-04/STITCH_PROJECT.md`).

---

## 0. Qué encontramos (evidencia)

### 0.1 En el proyecto

- `App/spec.md` y `App/validacionhermes.md` ya definen el principio clave: **el identificador de taller identifica pero no da acceso; el acceso lo da la sesión autenticada o el token OAuth**, que resuelve el `tenant_uuid`. Un `user_id` escrito en un prompt nunca cambia eso.
- Hay **dos MCP distintos**:
  - **Puente de operadores** (existente): `enviar_tarea`, `consultar_tarea`, `obtener_resultado`, `cancelar_tarea`. **No es para usuarios finales** y su OAuth de operador nunca se comparte.
  - **MCP de usuarios** (por construir, SPEC-04): 9 herramientas propuestas (`mi_contexto`, `mi_ruta`, `mi_siguiente_paso`, `mis_casos_de_uso`, `subir_conocimiento`, `registrar_avance`, `estado_procesamiento`, `obtener_skill`, `estado_conexion`). Para el Piloto B bastan 4.
- Hermes recomendó **OAuth Authorization Code + PKCE**, redirect URIs exactas, scopes mínimos, revocación comprobada, y guardar **solo el hash** de los tokens que el servidor compara.
- Modelo de datos ya propuesto: `accounts`, `oauth_identities(issuer, subject, account_id)`, `consents`, `audit_events` con `tenant_id` obligatorio y RLS forzada.
- Estado `estado_conexion`: la app muestra **"Autorizado, sin primera llamada"** hasta que el Muse hace una llamada real; solo entonces **"Conectado"**.
- **No hay** en el proyecto código del servidor MCP ni del flujo de registro de clientes; tampoco hay definición de qué es exactamente el "deeplink de Muse" (solo que Muse puede operar incluso por WhatsApp).

### 0.2 En el servidor (inspección pública de solo lectura, 4-dic-2026)

Solo se hicieron GET a endpoints públicos. **No** se registró ningún cliente, no se inició sesión y no se usaron credenciales.

| Endpoint | Resultado | Lectura |
|---|---|---|
| `GET /health` | 200 `ok` | Servidor arriba |
| `GET /mcp/auth/` | 401 `{"error":"No autorizado"}`, `WWW-Authenticate: Bearer` (sin metadatos) | Superficie con **Bearer estático**; no anuncia OAuth. **Hay que confirmar si es el puente de operadores.** |
| `GET /oauth/mcp` | 401, `WWW-Authenticate: Bearer resource_metadata=".../.well-known/oauth-protected-resource/oauth/mcp"` | Superficie MCP **con OAuth estándar** (spec MCP 2025) |
| `/.well-known/oauth-protected-resource/oauth/mcp` | `resource=https://mcp.agenticvibes.cloud/oauth/mcp`, `authorization_servers=[.../oauth]`, `scopes_supported=["mcp:use"]` | Un solo scope |
| `/oauth/.well-known/oauth-authorization-server` | `issuer=.../oauth`, `authorize`, `token`, **`registration_endpoint=/oauth/register`**, `code_challenge_methods=[S256]`, `grant_types=[authorization_code, refresh_token]`, `token_endpoint_auth_methods=[none]`, `authorization_response_iss_parameter_supported=true` | **Ya soporta registro dinámico de clientes (DCR, RFC 7591)**, PKCE S256 y clientes públicos |
| `GET /oauth/authorize` sin parámetros | 400 `invalid_request` | No se pudo ver con qué identidad autentica al usuario (no se intentó login) |

**Conclusión:** la base OAuth que pide la spec ya existe en `/oauth`. Lo que **falta** para el caso de usuarios: (1) que `/oauth/authorize` autentique con **la misma cuenta Google de la app** y ligue cada cliente o token a `account_id`; (2) scopes por usuario; (3) herramientas tenant-scoped detrás de `/oauth/mcp`; (4) token personal y vinculación con Muse; (5) CRUD y auditoría.

> ⚠️ **Decisión crítica:** la URL que diste, `https://mcp.agenticvibes.cloud/mcp/auth/`, es la superficie de **Bearer estático**. Si ahí vive el puente de operadores, **ningún usuario debe recibir un token para esa ruta**. Este plan apunta a los usuarios a **`/oauth/mcp`** o a una ruta nueva dedicada (Hermes sugirió `/agenticos/mcp`). Hay que confirmarlo revisando el código del servidor antes de implementar.

---

### 0.3 Qué es Muse (resumen; detalle en §5.0)

Muse es el **agente personal de IA de Meta** (app, escritorio y WhatsApp). Se conecta a servicios externos mediante **Connectors**, que pueden ser **servidores MCP con OAuth** revisados por Meta (platform.muse.ai), o mediante **conectores personalizados** que el propio Muse crea. **Ya está disponible en México** (confirmado por Roger) y es el asistente del piloto.

## 1. Workflow propuesto del onboarding

Principios: la cuenta primero, el aprendizaje nunca bloqueado por la conexión, estados honestos y **una sola cuenta AgenticOS** (Google o enlace por correo) que vale igual en la app y en el MCP.

```
[L01 Login] ──Continuar con Google──▶ [Google OIDC] ──▶ callback
        │                                              │
        │                                  ¿cuenta existe? ──sí──▶ [Inicio A01]
        │                                              │no
        ▼                                              ▼
 [O01 Paso a paso Google]                  crea account + tenant + identidad
   (explica antes de salir)                + client MCP pre-aprovisionado (MCP-01)
                                                       ▼
                                        [O02 Permisos y consentimiento]
                                          aviso versionado · redes OPCIONAL
                                                       ▼
                                        [O03 Perfil mínimo]
                                          nombre preferido · zona horaria · taller/alias (opcional)
                                                       ▼
                                        [O04 Conecta tu Muse]  ◀── "Lo hago después" ──▶ checklist en Inicio
                                          A) OAuth automático (recomendado)
                                          B) Token personal + "Enviar a Muse"
                                                       ▼
                                        [O05 Primera prueba]
                                          "Pídele a Muse: dame mi contexto de AgenticOS"
                                          estado_conexion → Conectado
                                                       ▼
                                        [A02 Empieza aquí → Cuéntame tu proyecto …]
```

| Paso | Pantalla | Objetivo | Estados | Puede saltarse |
|---|---|---|---|---|
| 0 | **L01 Iniciar sesión** | *Continuar con Google* o *Recibir enlace por correo*; otros proveedores marcados como "Próximamente" | idle, redirigiendo, enlace enviado, enlace vencido, error del proveedor, cuenta bloqueada | — |
| 1 | **O01 Regístrate con Google, paso a paso** | Explicar los 3 pasos de Google (elegir cuenta → revisar qué se comparte → volver) **antes** de salir, para reducir el abandono | — | Sí (usuarios que regresan van directo) |
| 2 | **O02 Permisos y consentimiento** | Aceptar el aviso de privacidad versionado; el análisis de redes va **separado y opcional** | aceptado, rechazado (no puede continuar), redes sí/no | Redes sí |
| 3 | **O03 Perfil mínimo** | Nombre preferido, zona horaria (es-MX por defecto) y código de taller opcional | guardado, inválido | No (2 campos) |
| 4 | **O04 Conecta tu Muse** | Vincular el asistente al MCP de usuarios | Desconectado → Autorizado, sin primera llamada → Conectado · error · revocado | **Sí**: se guarda como pendiente en el checklist |
| 5 | **O05 Primera prueba** | Confirmar una llamada real (`estado_conexion` o `mi_contexto`) | esperando, recibido, sin respuesta (con ayuda), falló | Sí |
| → | **A02 Empieza aquí** | Sigue el recorrido existente: entrevista → resumen → diagnóstico → 4 casos | — | — |

¿Por qué Muse va **antes** de la entrevista y no al final? Así Muse puede hacer la entrevista ("Cuéntame tu proyecto") con el contexto ya ligado a la cuenta y subir el resumen con `subir_conocimiento`. Si el usuario lo salta, la entrevista funciona igual dentro de la app (Piloto A) y la conexión queda como **"Sincronización pendiente"**.

---

## 2. AUTH-01 · Login con Google

**Alcance:** Google OpenID Connect (Authorization Code + PKCE, del lado del servidor/BFF). Scopes de Google: `openid email profile` **únicamente**. Sin acceso a Gmail, Drive ni Calendar. Esos llegan después, como conexiones separadas y con consentimiento propio.

**Reglas**
- Solo correos con `email_verified=true`.
- Identidad = `(issuer="https://accounts.google.com", subject=sub)`. El correo es atributo, **no** llave: si cambia, no se crea otra cuenta.
- Cuenta nueva: `accounts` + `tenant` (UUID interno, no derivado del correo) + `oauth_identities` + alias de taller asignado en servidor (`ag-<slug>-<####>`, con UNIQUE y reintento).
- Sesión de la app: cookie `HttpOnly; Secure; SameSite=Lax`, rotación al iniciar sesión, expiración por inactividad (propuesta: 14 días deslizable; a confirmar).
- Protección: `state` + `nonce` + PKCE contra Google; validar `iss`, `aud`, `exp` y la firma del ID token.
- Unir cuentas o recuperar acceso solo con identidad verificada, nunca por coincidencia de texto.
- **Enlace mágico por correo** (decidido): un enlace de un solo uso, válido 15 min, que se manda al correo; al abrirlo el correo queda verificado. Mismo tipo de cuenta que con Google.

### 2.1 Proveedores de inicio de sesión

| Proveedor | Fase | Notas |
|---|---|---|
| **Google** (OIDC) | MVP | `openid email profile` |
| **Enlace mágico por correo** | MVP | Necesita proveedor de correo con SPF/DKIM; tope de envíos por correo e IP |
| **Facebook / Meta** | Futuro | Encaja con Muse (Meta). El correo puede venir sin verificar: entonces no se une automáticamente |
| **WhatsApp** | Futuro | Código de un solo uso por WhatsApp (WhatsApp Business API, plantillas de autenticación). El identificador es el número de teléfono |
| **LinkedIn** | Futuro | OIDC "Sign In with LinkedIn" |
| **Apple** | Futuro | Obligatorio si hay app iOS con otros logins sociales; soporta correo de reenvío privado |
| **ChatGPT / OpenAI** | Futuro | **Por verificar** que exista un "Sign in with ChatGPT" público para terceros; si no, el mismo valor se logra conectando ChatGPT como cliente MCP con OAuth |

**Reglas multiproveedor:** una cuenta puede tener varias identidades (`oauth_identities(issuer, subject)`). Dos identidades se **unen automáticamente** solo si ambos proveedores afirman el **mismo correo verificado**; si no, se vinculan desde *Mi cuenta* con sesión activa. Nunca se unen por coincidencia de texto.

**Cuenta de revisión para Meta:** la revisión de Connectors no acepta enlace mágico, SMS ni MFA. Se crea una cuenta de prueba con usuario y contraseña, **habilitada solo para esa cuenta**, con datos ficticios.

**Endpoints (BFF de la app)**

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/auth/google/start?return_to=` | Genera state/nonce/PKCE y redirige a Google |
| GET | `/api/auth/google/callback` | Valida, crea o recupera la cuenta y abre sesión; redirige a onboarding o a Inicio |
| POST | `/api/auth/logout` | Cierra sesión (no revoca tokens MCP) |
| GET | `/api/me` | Perfil, estado del onboarding y rol |

**Aceptación:** login nuevo y recurrente; correo no verificado rechazado; state o nonce alterados → error; dos cuentas Google distintas → dos tenants aislados; cerrar sesión no rompe el acceso MCP ya otorgado (eso se revoca aparte).

---

## 3. ONB-01 · Onboarding

**Persistencia:** `onboarding_state(account_id, paso_actual, pasos_completados[], saltados[], updated_at)`. Se puede retomar en cualquier dispositivo.

**Consentimiento:** `consents(account_id, fuente, alcance, version_aviso, granted_at, revoked_at)`. Las fuentes iniciales son `cuenta` (obligatoria) y `redes_sociales` (opcional). La versión del aviso va en cada registro.

**Checklist en Inicio** mientras quede algo pendiente: "Conecta tu Muse" (pendiente o saltado) y "Haz tu primera prueba".

**Aceptación:** cerrar el navegador a mitad del proceso y volver al mismo paso; rechazar redes no bloquea ni baja el nivel; saltar Muse lleva a Inicio con el pendiente visible.

---

## 4. MCP-01 · Aprovisionamiento del cliente OAuth al registrarse

Lo que pediste: *"que al registrarse en la app se agregue un nuevo cliente OAuth para conectarse al MCP"*.

### 4.1 Modelo propuesto: "cliente por cuenta" + DCR del asistente

| Tipo de cliente | Cuándo se crea | Quién lo crea | Para qué |
|---|---|---|---|
| **Cliente de cuenta** (`kind=account`) | **Al crear la cuenta** (callback de Google) | Backend de la app → AS (servidor a servidor, credencial de servicio **solo en servidor**) | Emitir el **token personal** y los **códigos de vinculación** de ese usuario |
| **Cliente del asistente** (`kind=dcr`) | Cuando Muse se conecta por OAuth | El propio Muse vía `POST /oauth/register` (ya existe) | Flujo estándar MCP con PKCE |

**Regla clave para ambos:** un cliente o token **no da acceso a nada** hasta quedar ligado a `account_id` mediante un login real de esa cuenta:
- Cliente DCR: se liga cuando el usuario autoriza en `/oauth/authorize`, que debe **reutilizar la sesión Google de AgenticOS** (si no hay sesión, envía a L01 y luego regresa). El `sub` del token = `account_id`.
- Cliente de cuenta: se liga al crearlo, porque el backend ya conoce la cuenta autenticada.

### 4.2 Cambios necesarios en el servidor de autorización (`/oauth`)

1. **Federar `/oauth/authorize` con la identidad de la app** (Google). Hoy no sabemos qué login usa: hay que verificarlo en el código.
2. Pantalla de consentimiento de AgenticOS: "*Muse (WhatsApp)* quiere acceder a tu contexto y tu ruta de AgenticOS", con los scopes legibles, **Permitir / Cancelar**.
3. Guardar `account_id` en cada cliente, grant, access token y refresh token.
4. **Scopes por usuario** (fase 2, hoy solo existe `mcp:use`): `perfil:leer`, `contexto:leer`, `ruta:leer`, `conocimiento:escribir`, `avance:escribir`, `trabajos:leer`, `skills:leer`. Mientras tanto, `mcp:use` = solo herramientas de usuario sobre el propio tenant.
5. Revocación (RFC 7009) y validación de revocación **en cada llamada** del resource server.
6. Higiene de DCR: rate-limit por IP, `client_name` saneado, redirect URIs exactas, y purga de clientes DCR **sin ligar** después de 24 h.
7. Audience: los tokens de `/oauth/mcp` no sirven en el puente de operadores, y viceversa.

### 4.3 Datos

```
mcp_clients(id, account_id NULL→NOT NULL al ligar, tenant_id, kind[account|dcr], client_id UNIQUE,
            client_name, redirect_uris[], software_id, created_via, status[pending|active|suspended|revoked],
            created_at, bound_at, last_used_at, revoked_at)
mcp_tokens(id, account_id, tenant_id, client_id, kind[pat|oauth_access|oauth_refresh],
           name, prefix (p.ej. "agos_pat_3f9a"), token_hash (SHA-256/HMAC con pepper), scopes[],
           expires_at, last_used_at, last_used_tool, revoked_at, rotated_from)
mcp_pairing_codes(id, account_id, code_hash, expires_at (10 min), used_at, used_by_client_id)
connection_events(id, account_id, client_id, tipo[authorized|first_call|call|revoked|error], tool, at)
audit_events(id, actor_id, actor_role, account_id, accion, objeto, resultado, at, ip_pais)
```
Todas con `tenant_id` y RLS forzada. Los logs nunca guardan tokens, prompts ni contenido de la bóveda.

---

## 5. MCP-02 · Conectar Muse, token personal y "Enviar a Muse"

### 5.0 Qué es Muse (investigación del 4-dic-2026 en muse.ai y platform.muse.ai)

- **Muse es el agente personal de IA de Meta** ("Your Personal AI Agent from Meta"). Se usa desde la app móvil, en escritorio o **directamente en WhatsApp**. Cada usuario tiene su **Muse Secure VM**: una computadora Linux aislada en la nube, con navegador.
- **Disponibilidad:** la web pública decía "US and Canada, 18+" al revisarla el 4-dic-2026, pero **Roger confirma que Muse ya está disponible en México**. Se asume disponible para el piloto.
- **Integraciones = "Connectors".** Meta publica la **Muse Connector Platform** (platform.muse.ai). Un Connector puede ser una API o un **servidor MCP**. El desarrollador entrega "endpoint, authentication setup, requested scopes, and credentials … such as **OAuth client credentials** or an API key". Meta lo revisa (riesgo, cada herramienta y QA de punta a punta) y, si lo aprueba, aparece en **Muse › Settings › Connectors** y el agente lo puede descubrir.
- **Tokens:** los tokens OAuth de servicios conectados se guardan **en la VM del usuario, no en la infraestructura central de Meta**, y el modelo **nunca ve las credenciales**: usa un token sustituto que se reemplaza al salir la petición. Por eso **no conviene pegar un token en el chat de Muse**.
- **Conectores personalizados:** "Muse can also write its own custom connectors for other services you care about if they have their own APIs or CLIs". Es la vía para conectar AgenticOS **sin esperar la revisión de Meta**.
- **Permisos:** Meta clasifica cada herramienta como **Read**, **Write** o **Sensitive write**. Pide ofrecer una opción **Solo lectura** con OAuth. El usuario aprueba con *Allow once / Always allow / Deny*; las escrituras sensibles se aprueban **siempre**.
- **Cuenta de prueba para la revisión:** "must not depend on SMS or email codes, **magic links**, interactive multifactor authentication". Necesitamos una **cuenta de revisión** con un acceso que no sea enlace mágico ni MFA (ver §2.1).
- **No encontramos** en la documentación pública un esquema de deeplink (`muse://`) ni un número de WhatsApp oficial para iniciar la conexión.

### 5.1 Cómo conectar (en orden de preferencia)

1. **Connector oficial "AgenticOS" en Muse (meta final).** Registramos **un** cliente OAuth para Muse (client_id y secret entregados a Meta en el formulario). El usuario va a *Muse › Settings › Connectors › AgenticOS › Conectar*, llega a nuestro `/oauth/authorize`, inicia sesión con su cuenta AgenticOS (Google o enlace mágico) y autoriza. Queda ligado sin copiar ningún secreto. Necesita la aprobación de Meta.
2. **Conector personalizado (disponible ya, sin revisión de Meta).** Desde AgenticOS, "Enviar a Muse" entrega a Muse las instrucciones para crear su conector hacia `https://mcp.agenticvibes.cloud/oauth/mcp`:
   - **2a, preferida:** Muse hace el flujo OAuth (DCR + PKCE, que nuestro servidor ya soporta) y el usuario autoriza en el navegador de su VM.
   - **2b, respaldo:** **código de vinculación de un solo uso** (10 min) que Muse canjea en `POST /oauth/pair` por su credencial ligada a la cuenta. El token nunca pasa por el chat.
3. **Token personal (PAT)** para clientes MCP que solo aceptan *URL + header* (Claude Desktop, Cursor, n8n, ChatGPT…): `Authorization: Bearer agos_pat_…`. Se copia y pega en ese cliente, **no** en el chat de Muse.

### 5.2 Token personal — decidido: se muestra una vez y se puede regenerar

- Al **crearlo** o **regenerarlo** se muestra completo una sola vez, con **Copiar** y **Mostrar/Ocultar**. Después solo se ve el prefijo (`agos_pat_…3f9a`).
- **Regenerar** crea uno nuevo y revoca el anterior (propuesta: 5 min de gracia para cambiarlo en el cliente). Requiere sesión activa; si la sesión tiene más de 15 min, pide volver a autenticar.
- Se guarda solo el **hash** (HMAC-SHA-256 con *pepper*). Tiene vencimiento (30 o 90 días o 1 año; por defecto 90), alcance visible y se puede **revocar** en cualquier momento.

### 5.3 Botón "Enviar a Muse" (sin deeplink oficial)

Como no hay un esquema público de deeplink, el CTA hace esto:

| Paso | Qué hace la app |
|---|---|
| 1 | Genera un **código de vinculación** (un uso, 10 min) |
| 2 | Arma el **mensaje para Muse**: "Conecta AgenticOS a mi Muse: crea un conector MCP hacia https://mcp.agenticvibes.cloud/oauth/mcp con OAuth; si no puedes, usa el código XXXX-XXXX en https://mcp.agenticvibes.cloud/oauth/pair" |
| 3 | Ofrece **Copiar mensaje**, **Abrir Muse** (`https://muse.ai`) y **Abrir en WhatsApp** (`https://wa.me/?text=…` o el número oficial de Muse cuando exista) |
| 4 | La app espera el **primer llamado real** y cambia el estado a "Conectado" |

Si el Connector oficial queda aprobado, el CTA cambia a "Abrir Muse › Conectores › AgenticOS". El código de vinculación nunca da acceso por sí solo: caduca, se usa una vez y queda ligado a la cuenta que lo generó.

### 5.4 ¿Cómo sabemos a qué cuenta y a qué Muse pertenece la conexión?

- **La identidad la da el token, no Muse.** Cada token (OAuth o PAT) se emite después de que el usuario inicia sesión en AgenticOS, así que el servidor sabe a qué **cuenta** pertenece (`account_id` / `tenant_id` y su alias `ag-<slug>-<####>`). Muse no tiene que enviar ningún ID y, si lo envía en un prompt, **no se usa para autorizar**.
- **Qué registramos del lado de Muse** al vincularse, en `mcp_clients` y `connection_events`:
  - `client_id` (el oficial de Muse o el de su registro DCR);
  - `client_name` y `software_id` del registro;
  - fecha de autorización y del **primer llamado**;
  - huella técnica (user-agent, país de la IP).
  
  Con eso la app muestra "Muse (oficial)" o "Muse – conector personalizado", y cuándo se usó por última vez.
- **ID de usuario de Muse:** la documentación pública **no** indica que Muse envíe un identificador de su usuario en las llamadas a un Connector. Si Meta lo provee al aprobar el Connector, lo guardaremos como **atributo informativo** (`external_subject`), nunca como llave de acceso.
- **Una persona, varias conexiones:** una cuenta AgenticOS puede tener varios clientes (Muse, Claude, ChatGPT…). Cada uno se ve y se revoca por separado en "Mi acceso MCP".

### 5.5 Registrar el ID del usuario que escribe desde Muse (operadores)

**Objetivo:** cada vez que alguien escribe desde Muse, saber **qué usuario de Muse es** y **a qué cuenta AgenticOS corresponde**, sin que ese ID sirva por sí solo para dar acceso.

**A. Captura automática (MCP de usuarios).** En cada llamada que llega desde Muse, el servidor guarda en `muse_identities` y `connection_events`:
- la **cuenta** resuelta por el token (`account_id` y alias `ag-…`), que es la fuente de verdad;
- el **identificador de Muse** que venga en la petición (header, claim del token de Meta o campo `muse_user_ref` que Muse declare en `estado_conexion`);
- canal (`muse_app` / `muse_whatsapp` / desconocido), `client_id`, primera y última vez vistos.

Si el ID de Muse llega sin token válido, **no se responde nada de la bóveda**: se registra como intento `no_vinculado` y Muse recibe la instrucción de conectar la cuenta.

**B. Herramientas nuevas en el MCP de operadores** (solo rol operador o admin; **nunca** visibles para miembros):

| Herramienta | Entrada | Qué hace |
|---|---|---|
| `registrar_usuario_muse` | `muse_user_ref`, `canal`, `correo?`, `telefono_e164?`, `alias_agenticos?`, `evidencia`, `nota?` | Crea o actualiza el registro del usuario de Muse en estado **declarado**. Idempotente por `muse_user_ref` |
| `vincular_usuario_muse` | `muse_identity_id`, `account_id`, `evidencia` | Lo liga a una cuenta. Solo se acepta si hay una **conexión OAuth/PAT real** de esa cuenta desde Muse o un **correo verificado** que coincide. Queda en `audit_events` |
| `consultar_usuario_muse` | `muse_user_ref` o `alias` o `correo` | Devuelve el estado (declarado / vinculado / verificado / rechazado), la cuenta ligada, la primera y la última actividad. **No** devuelve contenido de la bóveda |
| `listar_usuarios_muse` | filtros: `estado`, `sin_vincular`, `desde` | Lista para seguimiento del taller, paginada |

**Datos**
```
muse_identities(id, muse_user_ref UNIQUE, canal, account_id NULL, tenant_id NULL,
                estado[declarado|vinculado|verificado|rechazado], correo_normalizado?,
                telefono_hash?  -- HMAC, nunca el número en claro en logs,
                first_seen_at, last_seen_at, registrado_por[auto|operador:<id>], evidencia_ref)
```

**Reglas**
- El `muse_user_ref` es un **atributo**, no una credencial. Si el ID de Muse no coincide con el dueño del token, gana el token y se marca una alerta para Operación.
- Para unir un ID de Muse con una cuenta hace falta evidencia verificable: una conexión real o un correo verificado. Nunca basta con un texto.
- El teléfono se guarda con HMAC (o cifrado si hace falta recuperarlo para soporte) y entra en la política de borrado.
- **Pendiente:** qué ID expone Muse de verdad. Se confirma registrando los headers y metadatos de la primera conexión del conector personalizado, en un log temporal sin contenido ni tokens.

**En OPS-01** (pantalla OP02) se agrega la pestaña **"Usuarios de Muse"** con estas acciones.

---

## 6. MCP-03 · CRUD del miembro — "Conexiones › Mi acceso MCP"

Pantalla X02. Solo ve **sus** clientes y tokens.

| Acción | Endpoint | Reglas |
|---|---|---|
| Listar | `GET /api/me/mcp/connections` | Clientes DCR + PATs + estado de conexión (último `first_call` / `call`) |
| Crear token | `POST /api/me/mcp/tokens {name, expires_in}` | Devuelve el token **una vez**; máx. 5 activos (propuesta) |
| Renombrar | `PATCH /api/me/mcp/tokens/:id` · `PATCH /api/me/mcp/clients/:id` | Solo `name` |
| Rotar | `POST /api/me/mcp/tokens/:id/rotate` | Nuevo token; el anterior se revoca de inmediato (o con 5 min de gracia, a decidir) |
| Revocar | `DELETE /api/me/mcp/tokens/:id` · `DELETE /api/me/mcp/clients/:id` | Revoca también los tokens y refresh del cliente; falla en la siguiente llamada |
| Código de vinculación | `POST /api/me/mcp/pairing` | Devuelve el código y los deeplinks |
| Comprobar conexión | `GET /api/me/mcp/status` | Lee `connection_events`; nunca afirma "Conectado" sin `first_call` |
| Actividad | `GET /api/me/mcp/clients/:id/events?cursor=` | Fecha, herramienta y resultado, sin contenido |

Mutaciones con `idempotency_key`. Errores tipados: `UNAUTHENTICATED`, `FORBIDDEN`, `VALIDATION_ERROR`, `CONFLICT`, `QUOTA_EXCEEDED`.

---

## 7. OPS-01 · Dashboard de operación de clientes OAuth

Pantalla OP02, en el espacio **Operación**, con rol `operador` o `admin` (navegación separada; los miembros nunca la ven).

**Vistas:** Resumen (conteos reales: cuentas con acceso, clientes activos, sin primera llamada, revocados en 30 días) · **Clientes OAuth** (tabla con búsqueda por correo, cliente o `client_id`, y filtros por estado, tipo, taller y fechas) · Tokens · Auditoría · Exportar CSV (sin secretos).

| Acción admin | Endpoint | Regla |
|---|---|---|
| Listar o buscar | `GET /api/admin/mcp/clients?q=&status=&kind=&taller=&cursor=` | Paginado |
| Ver detalle | `GET /api/admin/mcp/clients/:id` | issuer, subject enmascarado, scopes, grant, tokens activos, eventos |
| Suspender o reactivar | `PATCH /api/admin/mcp/clients/:id {status}` | Motivo obligatorio y auditado |
| Revocar tokens | `POST /api/admin/mcp/clients/:id/revoke-tokens` | Confirmación |
| Eliminar cliente | `DELETE /api/admin/mcp/clients/:id` | Confirmación escrita; elimina de forma lógica y conserva la auditoría |
| Purgar DCR sin ligar | `POST /api/admin/mcp/clients/purge-unbound` | Más de 24 h |
| Auditoría | `GET /api/admin/audit?account=&accion=` | Solo lectura |

**Límites duros:** el operador **no ve tokens en claro ni el contenido de la bóveda**; no puede crear tokens a nombre de un usuario ni usar el puente de operadores desde esta UI. Todas las acciones quedan en `audit_events`.

---

## 8. Plan de implementación por fases

| Fase | Entregable | Depende de | Estimación* |
|---|---|---|---|
| **F0 · Confirmaciones** | Revisar el código del AS y de `/mcp/auth/` vs `/oauth/mcp`; elegir la ruta del MCP de usuarios; confirmar qué es Muse y su deeplink; registrar el cliente Google OAuth (consola) | Acceso al repo del servidor | 4–8 hp |
| **F1 · AUTH-01 + ONB-01** | Login Google, cuentas y tenant, consentimiento, onboarding retomable, checklist | F0 | 16–28 hp |
| **F2 · MCP-01** | Federar `/oauth/authorize` con la sesión de la app, consentimiento, ligar DCR a la cuenta, cliente de cuenta al registrarse, revocación y validación por llamada, purga DCR | F1 | 20–36 hp |
| **F3 · MCP-02** | PAT (hash, prefijo, vencimiento, rotación), códigos de vinculación, `POST /oauth/pair`, adaptador de deeplink | F2 | 12–20 hp |
| **F4 · MCP-03** | UI y API "Mi acceso MCP" | F3 | 10–16 hp |
| **F5 · OPS-01** | Roles, dashboard admin, auditoría, CSV | F2 | 14–24 hp |
| **F6 · Gate** | `estado_conexion` y `first_call`; pruebas A/B (dos usuarios, todas las rutas); token revocado falla; DCR sin ligar no accede; operador sin secretos | F2–F5 | 8–14 hp |

\*Estimaciones propias en horas-persona, para un primer corte; no están validadas con Hermes ni con el squad. Total aproximado: **84–146 hp**. Se superpone con los 40–72 hp que Hermes estimó para "identidad servidor + MCP tenant-scoped" del Piloto B, así que no deben sumarse completos.

**Requieren autorización explícita antes de ejecutar** (según Hermes): cambios al OAuth y la autenticación del servidor, alta del cliente Google, despliegue público y DNS. **No** se hizo ninguno de estos en esta entrega.

---

## 9. Decisiones

**Tomadas (Roger, 4-dic-2026)**

- ✅ **Token personal:** se muestra completo **una sola vez** y se puede **regenerar** (rotar) cuando quieras. Se guarda solo su hash.
- ✅ **Login:** Google **y** enlace mágico por correo desde el inicio. En el futuro: Facebook, WhatsApp, LinkedIn, Apple y ChatGPT (ver §2.1).
- ✅ **Vinculación con Muse:** por MCP con OAuth. Al vincularse se registra a qué cuenta AgenticOS pertenece y desde qué conexión de Muse llega (ver §5.4).
- ✅ **Asistente del piloto: Muse.** Roger confirma que **Muse ya está disponible en México**.
- ✅ **Conector:** primero el **conector personalizado**. El **Connector oficial** queda en backlog con investigación de requisitos (`App/BACKLOG_MUSE_CONNECTOR_OFICIAL.md`).
- ✅ **Operadores:** se agrega la capacidad de **registrar el ID del usuario que escribe desde Muse** (§5.5).
- ✅ **Pantallas de Stitch del 4-dic (Mi ruta, Mi bóveda, Marketplace, Perfil) adoptadas** con tres cambios de producto:
  - **Niveles:** Curioso → Con contexto → Autónomo → Ecosistema. Reemplazan a Explorador/Operador/Delegador/Orquestador; las etiquetas siguen siendo configurables y la rúbrica sigue pendiente.
  - **Navegación móvil de 5 pestañas:** Inicio · Mi ruta · Mi bóveda · Marketplace · Perfil. Conexiones (MCP) vive dentro de Perfil.
  - **Marketplace** de templates e integraciones: lo **Gratis** está activo; lo **Premium** se muestra como **«Próximamente»**, sin cobro en el piloto.
- ✅ **Construcción:** primer corte en `App/web` (Next.js 16 + Better Auth) con login real por Google y enlace mágico. El contenido usa **datos de ejemplo**; ver `App/web/README.md`.
- ⚠️ **Fuera de marca en Stitch:** el design system del proyecto y las 4 pantallas nuevas usan la paleta Material (`#101414`, `#d1ffde`) y un logo que no es el oficial. El código usa solo los tokens del Brand Book; Stitch no se corrigió (decisión de Roger).

**Abiertas**

1. Confirmar en el código qué expone `/mcp/auth/` (prompt para Hermes listo). Si son las herramientas de operadores (`enviar_tarea`…), los miembros solo usan `/oauth/mcp` o `/agenticos/mcp`.
2. Qué identificador concreto entrega Muse en sus llamadas (header, claim o metadato). Se averigua en la primera conexión real del conector personalizado (§5.5).
3. Vigencia por defecto del PAT (propuesta: 90 días) y máximo de tokens activos por cuenta (propuesta: 5).
4. Dominio de la app y de los enlaces universales (`agenticos.club` o `agenticapp.softvibes.cloud`).
5. Scopes finos con opción **Solo lectura** (Meta la pide para Connectors) vs `mcp:use` único en el piloto.
6. Proveedor de correo para el enlace mágico: recomendación en el backlog (**no Gmail**; usar un servicio transaccional con dominio propio).

## 10. Pantallas en Stitch (diseño, no implementación)

| ID | Pantalla | Dispositivo |
|---|---|---|
| L01 | Iniciar sesión con Google | Escritorio y móvil |
| O01 | Regístrate con Google, paso a paso | Escritorio |
| O04 | Conecta tu Muse (OAuth / token / Enviar a Muse) | Escritorio y móvil |
| X02 | Conexiones › Mi acceso MCP (CRUD del miembro) | Escritorio |
| OP02 | Operación › Clientes OAuth del MCP (admin) | Escritorio |

Datos de ejemplo. Los diseños no implican que las integraciones existan.
