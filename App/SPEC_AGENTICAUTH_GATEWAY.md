# AgenticAuth Gateway — Branding, Google Sign-In y vinculación App ↔ MCP ↔ Muse

Plan y specs · 5 de diciembre de 2026 · Complemento de `App/SPEC_LOGIN_ONBOARDING_MCP_OAUTH.md`

Este documento cubre la rebanada **gateway** (el servicio `orquestadorgrok-oauth` en hermes-vps) y su integración con la app `App/web`: branding de las páginas OAuth, inicio de sesión con Google, aprovisionamiento automático de usuarios al registrarse en la app, y el cierre del círculo "Approve → token → Enviar a Muse". Los módulos de la app (AUTH-01, ONB-01, MCP-01…03) siguen rigiéndose por la spec maestra; aquí se referencian, no se duplican.

---

## 0. Evidencia (verificada el 5-dic-2026)

### 0.1 Gateway (`/opt/orquestadorgrok-oauth`, puerto 8099, Flask + gunicorn)

- **Las plantillas ya tienen el branding AgenticOS** (`templates/login.html`, `admin.html`, `member.html`, `base.html` + `static/agenticauth.css`). Por eso `agenticauth.softvibes.cloud/oauth/login` se ve bien.
- **Por qué `mcp.agenticvibes.cloud/oauth/*` se ve "horrible":** el bloque de Caddy de ese dominio solo enruta `/oauth/*`, `/.well-known/oauth-*` y `/mcp*`; **no enruta `/static/`**, así que el CSS nunca carga. Es un fix de 4 líneas en el Caddyfile, no de diseño.
- **La única página realmente sin plantilla es el consentimiento** ("Approve MCP access"): es un `render_template_string` inline en `app.py` (≈línea 310), en inglés y sin estilos. La página de token emitido (`issued_token.html`) sí existe como plantilla.
- Modelo de datos actual (SQLite):
  - `users(id, email UNIQUE, password_hash, role[admin|user], active)` — **solo email + contraseña**, sin vínculo con Google.
  - `personal_tokens(token_hash, user_id, scope, created, expires, revoked)` — PATs `pat_…`, 30 días, se crean solo desde el panel admin.
  - `clients`, `tokens` (OAuth con DCR + PKCE S256), `codes`, `client_audit`.
- El proxy `/oauth/mcp` acepta **ambos**: tokens OAuth y PATs (`pat_…`). Audiencia y scope (`mcp:use`) ya se validan.
- **Parche 2026-12-05 ya en producción:** el DCR acepta callbacks loopback RFC 8252 (Claude Code ya puede autenticarse). Respaldo `app.py.bak-20261205`; tests: 20 pasando.
- El check de `Origin` en los POST ya acepta `mcp.agenticvibes.cloud`, `agenticauth.softvibes.cloud` y `auth.softvibes.cloud`.
- Suite de tests existente (`test_oauth.py`, `test_hardening.py`, `test_lifecycle.py`, `test_admin*.py`, `test_visual.py`): cualquier cambio debe mantenerla verde y agregar casos propios.

### 0.2 App (`App/web`, Next.js 16 + Better Auth + better-sqlite3)

- Login real con **Google (OIDC `openid email profile`) + enlace mágico** vía Better Auth (`src/lib/auth.ts`); el usuario queda en la tabla `user` de Better Auth con su `account` de Google (`providerId="google"`, `accountId=sub`).
- `src/app/conecta-muse/` existe como **UI con datos de ejemplo** (pestañas Automática/Token personal, botón wa.me, estado "Autorizado, sin primera llamada", "Comprobar conexión") — exactamente la pantalla O04 de la spec maestra. Nada está cableado al servidor.
- No existe aún ningún puente app → gateway.

### 0.3 Implicación de dominios (decisión necesaria, ver §6)

El `issuer` OAuth está fijado al origen `https://mcp.agenticvibes.cloud` (parámetro `origin` en `create_app`). La cookie de sesión del gateway es por host: una sesión iniciada en `agenticauth.softvibes.cloud` **no vale** en `mcp.agenticvibes.cloud` (dominios registrables distintos). Como el flujo `/oauth/authorize` vive forzosamente en `mcp.agenticvibes.cloud`, **el login de usuarios finales debe ocurrir ahí**; `agenticauth.softvibes.cloud` queda como consola admin (y hay que arreglarle lo mismo de `/static` si se quiere espejo completo).

---

## 1. Flujo objetivo (de punta a punta)

```
[App] Registro con Google (Better Auth)
   └─ hook post-registro ──▶ POST gateway /oauth/provision  (S2S, secreto)
                              crea users(email, google_sub, role=user, active=1)
                              ⇒ visible en agenticauth…/oauth/admin#users

[Cliente MCP] (Muse / Claude / ChatGPT) ──▶ /oauth/mcp → 401 + metadata
   └─ DCR + PKCE ──▶ /oauth/authorize
         sin sesión ──▶ /oauth/login (branding AgenticOS)
            ├─ «Continuar con Google» (nuevo) ──▶ Google OIDC ──▶ match por google_sub/email
            └─ correo + contraseña (existente, queda para admin/cuenta de revisión Meta)
         ──▶ Consentimiento AgenticOS (nueva plantilla, español)
                «Permitir» ──▶ redirect estándar al cliente (code)  ← protocolo, no se toca
                            └─ página puente «Conexión autorizada» con CTA
                               «Volver a AgenticOS → Conecta tu Muse»

[App · Conecta tu Muse]
   ├─ pestaña Token personal: POST /api/me/mcp/token ──▶ gateway emite PAT (se muestra 1 vez)
   ├─ «Enviar a Muse»: copiar mensaje · abrir muse.ai · wa.me (spec maestra §5.3)
   └─ «Comprobar conexión»: GET /api/me/mcp/status ──▶ gateway /oauth/provision/status
        Autorizado, sin primera llamada → Conectado (al registrarse la 1.ª llamada real)
```

Regla heredada de la spec maestra que este plan respeta en todo: **el acceso lo da la sesión o el token, nunca un ID escrito en un prompt**, y el token jamás viaja por el chat de Muse.

---

## 2. GW-00 · Quick wins de infraestructura (hacer primero)

| # | Cambio | Dónde | Detalle |
|---|---|---|---|
| 1 | Servir `/static/*` en `mcp.agenticvibes.cloud` | Caddyfile (hermes-vps) | `handle /static/* { reverse_proxy 127.0.0.1:8099 }` dentro del bloque existente. Con esto `login`, `admin` y `member` ya se ven con el branding actual en ese dominio. |
| 2 | Decidir dominio canónico de usuarios | DNS/Caddy | Recomendado: usuarios finales siempre en `mcp.agenticvibes.cloud` (donde vive el issuer); `agenticauth.softvibes.cloud` solo admin. Redirigir `/oauth/login` de agenticauth → mcp si se quiere una sola puerta (opcional). |
| 3 | Smoke test | — | `curl -I https://mcp.agenticvibes.cloud/static/agenticauth.css` → 200; captura visual de las 3 páginas. |

**Aceptación GW-00:** las páginas `/oauth/login`, `/oauth/admin` y `/oauth/member` en `mcp.agenticvibes.cloud` se ven idénticas a las de `agenticauth.softvibes.cloud`. Riesgo: nulo (solo routing).

## 3. GW-01 · Branding del consentimiento ("Approve MCP access")

Sustituir el `render_template_string` inline por `templates/authorize.html` extendiendo `base.html`:

- **Texto en español**, tono AgenticOS: "**{nombre del cliente}** quiere acceder a tu contexto de AgenticOS" (usar `client_name` saneado del registro DCR; fallback: "Un asistente de IA").
- Mostrar en lenguaje claro: qué permite `mcp:use` ("leer tu contexto y tu ruta; registrar tu avance"), el recurso, y la cuenta con la que estás firmado (`session['user']`), con enlace "¿No eres tú? Cambiar de cuenta" (logout + volver).
- Botones **Permitir** (primario verde) y **Cancelar** (devuelve `access_denied` al cliente, como manda OAuth; hoy no existe botón de cancelar — agregarlo).
- Tras «Permitir», el redirect con `code` al cliente **no cambia** (protocolo). Para el caso humano, ver GW-05.
- Mantener CSRF y `pending_approval` tal cual; solo cambia la capa de presentación.

**Aceptación GW-01:** flujo completo con Claude Code y con el conector de Muse sin regresiones (tests actuales verdes + test nuevo de que `Cancelar` responde `error=access_denied`); captura de pantalla aprobada por Roger.

## 4. GW-02 · "Continuar con Google" en el gateway

**Objetivo:** que el usuario final se autentique en `/oauth/login` con **la misma cuenta Google** de la app, sin contraseña del gateway.

### 4.1 Cambios de datos

```sql
ALTER TABLE users ADD COLUMN google_sub TEXT UNIQUE;   -- sub de Google, llave de identidad
ALTER TABLE users ADD COLUMN created INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN provisioned_via TEXT;      -- 'app' | 'admin' | 'bootstrap'
```
- La identidad es `google_sub`; el correo es atributo (misma regla que AUTH-01 §2 de la spec maestra).
- `password_hash` pasa a ser **opcional en la práctica**: usuarios aprovisionados desde la app reciben un hash aleatorio inservible (no hay login por contraseña para ellos). El login por contraseña se conserva para `admin` y para la **cuenta de revisión de Meta** (spec maestra §2.1).

### 4.2 Flujo OIDC (servidor a servidor, sin JS de Google)

| Endpoint nuevo | Hace |
|---|---|
| `GET /oauth/google/start` | Genera `state` + `nonce` (en sesión) y redirige a `accounts.google.com` con `openid email profile`, `prompt=select_account` |
| `GET /oauth/google/callback` | Valida `state`, canjea el code (secreto del cliente en env del systemd unit), valida `iss/aud/exp/nonce/firma` del ID token, exige `email_verified=true` |

Resolución de cuenta en el callback, en este orden:
1. `users.google_sub == sub` → sesión iniciada.
2. Sin match por sub, `users.email == email` (verificado) y `google_sub IS NULL` → **vincular** (escribir `google_sub`) e iniciar sesión. Cubre a los usuarios ya creados a mano (los 3 actuales).
3. Sin usuario → **403 con página branded**: "Tu cuenta de Google no está registrada en AgenticOS. Regístrate primero en la app" + enlace a la app. **El gateway no auto-crea usuarios** (el alta legítima llega por GW-03); así el panel admin sigue siendo la lista blanca.
4. Si venía de `/oauth/authorize` (`pending_login_query` en sesión), continuar al consentimiento, igual que el login por contraseña hoy.

### 4.3 Google Cloud Console

- Mismo proyecto que la app; **cliente OAuth separado** ("AgenticAuth Gateway", tipo Web) con redirect URI exacta `https://mcp.agenticvibes.cloud/oauth/google/callback`. No reutilizar el client del app para no mezclar redirect URIs ni superficies.
- Credenciales en `Environment=` del unit `orquestadorgrok-oauth.service` (nunca en el repo ni en SQLite).

### 4.4 UI de login

`login.html` gana un botón primario **"Continuar con Google"** arriba del formulario, y el formulario correo/contraseña queda colapsado bajo "Acceso con contraseña (administración)". Mismo layout de dos paneles que hoy.

**Aceptación GW-02:** usuario aprovisionado entra con Google y autoriza un cliente MCP sin tocar contraseña; Google ajeno → 403 branded; `state`/`nonce` alterados → error; admin sigue entrando por contraseña; throttling de login existente intacto; tests nuevos para los 4 caminos de resolución.

## 5. GW-03 · Aprovisionamiento automático desde la app

**Objetivo:** registrarse en la app (Google o enlace mágico) ⇒ aparecer como usuario válido en `…/oauth/admin#users`, ligado a su cuenta Google.

### 5.1 API server-to-server en el gateway

| Endpoint | Auth | Hace |
|---|---|---|
| `POST /oauth/provision/users` | Header `Authorization: Bearer <PROVISION_SECRET>` (env, ≥32 bytes aleatorios) + solo desde la app | Upsert idempotente por `google_sub` (o por `email` si aún no hay Google, caso enlace mágico): crea `users(email, google_sub?, role='user', active=1, provisioned_via='app')`. Responde `{user_id, created|existing}` |
| `POST /oauth/provision/users/<id>/deactivate` | ídem | Baja lógica + revocación de PATs y tokens OAuth del usuario (para "eliminar datos" de la app) |
| `POST /oauth/provision/tokens` | ídem | Emite PAT **a nombre del usuario** `{google_sub|email, ttl_days}` → `{token: "agos_pat_…", expires}`. Se devuelve **una sola vez**; el gateway guarda solo el hash. Máx. 5 activos por usuario (spec maestra §6) |
| `GET /oauth/provision/status?google_sub=` | ídem | `{authorized: bool, first_call_at, last_call_at, clients:[{client_name, created, last_used}]}` para el estado honesto de O04 |

Notas:
- Prefijo del PAT: **cambiar `pat_` → `agos_pat_`** y TTL por defecto **90 días** (decisión tomada en spec maestra §9; hoy son 30). El proxy acepta ambos prefijos durante la transición.
- Rate limit propio del endpoint (p. ej. 60/min) y rechazo si el secreto falta o difiere (401 sin detalle).
- Todo movimiento queda en `client_audit` con `actor='app'`.
- "Primera llamada real": hoy el gateway no registra uso por usuario; agregar `last_used`/`first_call` en `tokens` y `personal_tokens` al validar el Bearer en `/oauth/mcp` (un UPDATE barato) — es lo que alimenta `status` y el paso de "Autorizado, sin primera llamada" a "Conectado".

### 5.2 Hook en la app (Better Auth)

- `databaseHooks.user.create.after` (y vinculación de cuenta Google) en `src/lib/auth.ts` → llama `POST /oauth/provision/users` con `email`, `google_sub` (el `accountId` del provider google si existe) y reintento con backoff (cola simple en SQLite si el gateway no responde; reconciliación con un job `provision:retry`).
- Variables: `AGENTICAUTH_URL`, `AGENTICAUTH_PROVISION_SECRET` (solo servidor).
- Usuarios que entraron **solo con enlace mágico**: se aprovisionan por email con `google_sub NULL`; cuando después entren con Google en la app, un segundo upsert completa el `google_sub`.

**Aceptación GW-03:** registro nuevo en la app (Google) → en <5 s el usuario aparece en el panel admin con su correo; registro repetido es idempotente; dar de baja en la app desactiva y revoca en el gateway; el secreto no está en ningún archivo versionado.

## 6. GW-04 · Cierre del flujo: Approve → App → Token → "Enviar a Muse"

### 6.1 Página puente tras «Permitir» (GW-05 del diagrama)

El redirect OAuth con `code` es del protocolo y va al cliente (Muse/Claude), no se puede sustituir. Lo que sí:

- Cuando el `redirect_uri` es **loopback** (Claude Code) o el flujo fue **iniciado desde la app** (parámetro `return_to` firmado que la app añade al link "Conectar"), tras el redirect se muestra/encadena la página **"Conexión autorizada ✓"** branded con:
  - estado "Autorizado, sin primera llamada" y qué sigue;
  - CTA **"Volver a AgenticOS → Conecta tu Muse"** → `https://<dominio-app>/conecta-muse?status=authorized`.
- La app, al recibir `?status=authorized`, refresca `GET /api/me/mcp/status` y muestra el bloque de estado (ya existe en la UI).

### 6.2 Cableado de `conecta-muse` (hoy es maqueta)

| Pieza de UI (ya diseñada) | Se conecta a |
|---|---|
| Pestaña **Token personal** → "Generar token" | `POST /api/me/mcp/token` (BFF) → gateway `POST /oauth/provision/tokens`. Mostrar completo una vez + Copiar + Mostrar/Ocultar; después solo `agos_pat_…3f9a` |
| **Regenerar** | Mismo endpoint con `rotate=true`: nuevo PAT, el anterior se revoca (gracia 5 min, spec maestra §5.2) |
| **Enviar a Muse** | Sin deeplink oficial de Muse (spec maestra §5.3): armar mensaje "Conecta AgenticOS a mi Muse: crea un conector MCP hacia https://mcp.agenticvibes.cloud/oauth/mcp con OAuth…", botones **Copiar mensaje**, **Abrir Muse** (`https://muse.ai`) y **Abrir en WhatsApp** (`https://wa.me/?text=…`). El token **nunca** va en ese mensaje; la vía automática es OAuth (Muse hace DCR y el usuario autoriza con Google en el gateway, que es GW-02) |
| **Comprobar conexión** | `GET /api/me/mcp/status` (BFF) → gateway `GET /oauth/provision/status`. "Conectado" solo con `first_call_at` real |

Los códigos de vinculación de un solo uso (`/oauth/pair`, spec maestra §5.1-2b) quedan como fase posterior; la UI ya lo anuncia así.

**Aceptación GW-04:** desde la app: generar token → pegarlo en Claude Desktop/Cursor → primera llamada → la app pasa a "Conectado". Vía OAuth: pedir a Muse el conector → autoriza con Google → "Autorizado, sin primera llamada" visible en la app sin tocar nada más.

---

## 7. Seguridad (invariantes que no se negocian)

1. Las superficies de **operadores** (`/mcp` directo con Bearer estático, perfiles Hermes) no se tocan ni se exponen a miembros; los tokens de usuario solo valen para `/oauth/mcp` (audiencia ya validada).
2. El gateway **nunca auto-crea cuentas** por login de Google; el alta viene de la app (lista blanca visible en admin).
3. Tokens: solo hash en disco (ya es así); el PAT completo se muestra una vez; jamás en logs, chat de Muse ni URLs.
4. `PROVISION_SECRET` y el client secret de Google viven en el unit de systemd; rotación documentada.
5. Cada cambio pasa la suite existente (20 tests hoy) + tests nuevos por módulo; respaldo `app.py.bak-<fecha>` y reversión en 1 comando antes de cada deploy (patrón ya usado el 5-dic).
6. Rate limits existentes (login, DCR) se conservan; los endpoints de provisión tienen el suyo.

## 8. Plan por fases

| Fase | Entregable | Depende de | Est. |
|---|---|---|---|
| **G0** | GW-00: Caddy `/static`, decisión de dominio, capturas | — | 1–2 hp |
| **G1** | GW-01: plantilla `authorize.html` branded + botón Cancelar + tests | G0 | 3–5 hp |
| **G2** | GW-02: Google OIDC en gateway (migración `google_sub`, endpoints, UI login, 4 caminos + tests) | cliente OAuth en Google Console | 8–12 hp |
| **G3** | GW-03: API de provisión + hook Better Auth + idempotencia + `agos_pat_`/90 días + `first_call` | G2 | 8–14 hp |
| **G4** | GW-04: BFF `/api/me/mcp/*`, cableado de `conecta-muse`, página puente, estado Conectado | G3 | 6–10 hp |
| **G5** | Gate E2E: alta en app → admin#users → Google login en authorize → aprobar → token → Muse/Claude primera llamada → Conectado; revocado falla; prueba A/B dos cuentas | G1–G4 | 4–6 hp |

Total ≈ **30–49 hp**. Encaja dentro de F2–F4 de la spec maestra (no se suma completo: este plan ES la bajada a tierra de esas fases sobre el gateway existente, en lugar de construir un AS nuevo).

**Requieren tu autorización explícita antes de ejecutar:** alta del cliente OAuth en Google Console, cada deploy al gateway en producción (como el parche del 5-dic), cambios de Caddy/DNS.

## 8.1 Estado de implementación

| Fase | Estado | Detalle |
|---|---|---|
| **G0** | ✅ **En producción (5-dic-2026)** | Caddy ahora sirve `/static/*` en `mcp.agenticvibes.cloud` → login/admin/member se ven con el branding completo. Respaldo: `/etc/caddy/Caddyfile.bak-20261205`. |
| **G1** | ✅ **En producción (5-dic-2026)** | Nueva `templates/authorize.html` (branded, español) + botón **Cancelar** que responde `error=access_denied` al cliente. 32 tests pasando (incluye test nuevo del deny). Respaldos `*-g1`. Fuente: `skool_agency/hermes-mifa/agenticauth-gateway/`. |
| **G2** | ✅ **En producción (5-dic-2026)** | «Continuar con Google» en `/oauth/login`: OIDC code flow servidor a servidor, migración `users.google_sub` (índice único), vinculación por sub→email verificado, Google ajeno → 403 branded (sin auto-alta). Reutiliza el cliente OAuth de la app (env en el VPS, systemd drop-in). 41 tests pasando (9 nuevos en `test_google.py`). Redirect URI `https://mcp.agenticvibes.cloud/oauth/google/callback` añadida al cliente "AgenticOS Web (dev + prod)" (proyecto **AgenticOS App**, cuenta agenticosvibes@gmail.com) el 5-dic y verificada contra Google: flujo completo operativo. |
| G3–G5 | Pendientes | Provisión desde la app, PATs `agos_pat_`, cableado de Conecta tu Muse. |

También en producción desde el 5-dic (previo a este plan): el DCR acepta callbacks loopback RFC 8252, con lo que **Claude Code ya se autentica por OAuth** contra el gateway.

### Diagramas (Archify, HTML interactivos)

En `App/.archify/` (abrir en el navegador):

| Diagrama | Archivo |
|---|---|
| Arquitectura del ecosistema (estado actual) | `.archify/architecture-agenticauth-ecosistema-20261205-074000/agenticauth-ecosistema.html` |
| Secuencia OAuth asistente → MCP (como quedó hoy) | `.archify/sequence-oauth-mcp-20261205-074001/oauth-mcp-flujo.html` |
| Workflow: del registro en la app a Muse conectado (plan G2–G4) | `.archify/workflow-registro-a-muse-20261205-074002/registro-a-muse.html` |

## 9. Decisiones abiertas

1. **Dominio canónico para usuarios** (§0.3): ¿todo el flujo humano en `mcp.agenticvibes.cloud` y agenticauth solo admin, o migrar el issuer a un dominio de marca (`auth.agenticos.club`)? Migrar issuer invalida clientes/refresh existentes de ChatGPT/Meta → recomendado dejar issuer como está en el piloto.
2. ¿El login por contraseña queda visible (colapsado) o solo accesible por URL admin? (Meta exige contraseña para su cuenta de revisión, así que eliminarlo no es opción.)
3. Dominio público de la app para `return_to` y la página puente (pendiente también en spec maestra §9.4).
4. ¿Se portan ya los textos de `member.html`/`issued_token.html` al nuevo prefijo `agos_pat_` en la misma fase G3? (propuesto: sí, es trivial).
