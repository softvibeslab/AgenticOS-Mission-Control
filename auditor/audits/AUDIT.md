# Auditoría profunda — AgenticOS (todo el repo)

*Fecha: 2026-12-09 · Proyecto: `auditor/` · Método: solo evidencia verificada en el repo (hashes, diffs, lectura de archivos). Todo hallazgo incluye su fuente. Lo no verificado se marca **[PENDIENTE]**. Nunca se leyó el contenido de ningún `.env*`.*

---

## 1. Producto

### 1.1 `App/web` — app canónica (publicada)

**Estado:** publicada en `agenticapp.softvibes.cloud` (fuente: historia del deploy; el repo no contiene la URL de producción más allá de `compose.yaml` que binda a `127.0.0.1:18896`).

**Rutas reales (18 `page.tsx`):**
- Públicas: `/`, `/login`, `/intro`, `/instalar`, `/terminos`, `/privacidad`, `/probar-muse`, `/conecta-muse`, `/eliminar-datos`
- Autenticadas (`(app)`): `/inicio`, `/boveda`, `/marketplace`, `/ruta`, `/perfil`, `/onboarding`, `/playground`, `/playground/nuevo`, `/playground/[id]`

**API/MCP:** `api/workflows` (catálogo), `api/mcp` (solo lectura: `mi_contexto`, `mis_workflows`), `api/muse/{link,message,pilot-consent,remote}` (piloto, feature-gated y allowlistado).

**Env vars usadas (solo nombres, sin valores):** `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID/SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, `DATABASE_FILE`, `MUSE_BROKER_URL`, `MUSE_BROKER_TOKEN`, `MUSE_PILOT_USER_ID`, `MUSE_REMOTE_LOGIN_ENABLED`, `NEXT_PUBLIC_MCP_URL`, `NODE_ENV`.

**Hardening en `compose.yaml` (evidencia):** `cap_drop: [ALL]`, `no-new-privileges`, `mem_limit: 1g`, `cpus: 2`, puerto solo loopback, healthcheck en `/api/health`, logs rotados 10 MB ×3. **Buena base; el secreto vive en `env_file` externo al repo (correcto).**

**Tests (11 archivos en `tests/`):** context, muse-link, muse-pilot-consent, muse-pilot-usage, pwa, workflows (+ http/browser).

**Conclusión:** único codebase con runtime de producto. Mantener.

### 1.2 `App/muse-bridge` — prototipo aislado por miembro

**Arquitectura (evidencia en código):** broker HTTP (HMAC por miembro) → contenedor Chrome por miembro → worker Hermes por miembro con MCP `muse_chat` → red-egress restringida por `network-policy.mjs` (incluye corrección de bypass IPv6-mapped).

**Env vars (solo nombres):** `MUSE_BROKER_TOKEN`, `MUSE_PILOT_MEMBER_ID`, `MUSE_MEMBER_ID`, `MUSE_HERMES_TOKEN`, `MUSE_HERMES_IMAGE_ID`, `MUSE_MEMBER_BRIDGE_URL`, `MUSE_BRIDGE_LISTEN_HOST`, `MUSE_BRIDGE_IMAGE_ID`, `MUSE_MEMBER_OPENAI_KEY`, `CHROME_EXECUTABLE`.

**Gates P0 ABIERTOS (no tocar hasta cerrar):**
1. Volúmenes Docker `muse-profile-<digest>` / `hermes-data-<digest>` **sobreviven al disconnect** → definir borrado + política de retención.
2. Task in-flight no tiene fencing/cancelación probada.
3. Egress aún sin revisión final (la policy es defensa en profundidad, no control de red real).
4. Sin login Meta real ni `muse_chat` exitoso con cuenta real (todo lo probado es sintético; el único run de inferencia terminó en `is_error: true`).

**Conclusión:** mantener en `feature/muse-isolated-pilot-hardening`, **no activar**, no mezclar con el resto del producto hasta cerrar gates.

---

## 2. Datos y dashboards (solapamiento RESUELTO: no son lo mismo)

| Candidato | Qué es realmente (evidencia) | Autenticación | Persistencia |
|---|---|---|---|
| `catalogo/dashboard/` | **Editor del catálogo** ("Torre de Control"): CRUD de fichas contra `server.js` local | Admin code + HMAC session (cookie) | `catalogo/catalogo.json` vía API |
| `dashboard/` | **Kanban de acción** ("Mission Control"): metas/tareas/ventas/comunidad/AI ops | **Ninguna** (localStorage + export/import JSON) | Solo navegador |
| `marketing/dashboard/` | **Generador de dashboard de lanzamiento**: `generar_dashboard.py` + `sync_clickup.py` + `plantilla.html` | Ninguno | `clickup_ids.json` |

**El "solapamiento" era de propósito aparente; en realidad son 3 cosas distintas.** La decisión correcta no es "elegir uno" sino: (a) decidir cuál es el panel interno vivo hoy (`dashboard/` por su contenido operativo), (b) mantener `catalogo/dashboard/` como editor del catálogo **tras remediar credenciales** (§4.1), (c) tratar `marketing/dashboard/` como generador de una pieza, no como app.

### ⚠️ 2.1 `catalogo/dashboard` — credenciales committed (hallazgo P0 de esta auditoría)

`catalogo/dashboard/config.json` (y un default inline en `server.js` línea 20) contienen **admin code y session secret en claro, commiteados al repo público de facto** (rama `feature/*` en GitHub). Mitigación actual: el server solo escucha `127.0.0.1`. **No es suficiente**: el valor viaja con el repo y cualquier clon (o fork) lo expone.
**Acción:** rotar ambos valores, cargarlos desde `.env` (a gitignore), y purgar el git history del archivo (o aceptarlo como credencial de juguete y eliminar el login). [PENDIENTE: rotación]

---

## 3. Duplicados de marca — `brand-kit` ×4 (medidos, no supuestos)

**Método:** `diff -rq` entre cada copia y hash MD5 agregado del árbol.

| Par | Diferencia real |
|---|---|
| `brand-kit` vs `brand-kit 2` | Solo `index.html` (v. intermedia: sin "abrir" en tamaño real ni botón de descarga del zip) + 2 scripts `_fuente/` (`kit.cjs`, `export-logos.cjs`) |
| `brand-kit` vs `brand-kit 3` | Solo `index.html` (v. **más antigua**: sin enlaces, sin descarga) |
| `brand-kit` vs `brand-kit 4` | Solo `index.html` (misma variante antigua que 3) |

Los hashes del árbol completo **difieren** (no son copias bit a bit), pero el delta total es 1–3 archivos de ~212. Las PNG/SVG de logos y redes son idénticas en las 4.

**Veredicto:** `brand-kit` (sin sufijo) es la copia **más reciente** (tiene el viewer con "abrir", el botón "Descargar kit completo (.zip)" y el link al README). **Acción:** conservar `brand-kit/`, eliminar `brand-kit 2/3/4` **después** de confirmar que no hay variante única en las 2 scripts `_fuente` de la copia 2 (1 diff pendiente). [PENDIENTE: diff de `kit.cjs`/`export-logos.cjs` completo + decisión]

**Marca fragmentada (sin resover):** `brandbook/` (asset book 8.4 MB), `branding-hub/` (4.1 MB), `assets/` (2.1 MB), `brand-kit/` (11.5 MB). Son 4 superficies de marca coexistiendo; decidir una sola fuente. [PENDIENTE: decisión]

---

## 4. Carpetas sueltas — contenido leído íntegro

| Carpeta | Contenido real (leído) | Veredicto |
|---|---|---|
| `agentlab/` | 1 archivo: `muse/composio.md` = **captura de pantalla textual** de los conectores Composio (Gmail, GitHub, Notion, WhatsApp, 2Chat, etc.) con nombres de cuenta (`rgarciavital`, `jj`, `okl`…). Sin código, sin secretos (solo apodos de cuenta). | Nota de referencia → mover a `wiki/` o `research/`, archivar carpeta. |
| `muse/` | 4 archivos: `mcpsetup.md` (cómo conectar Muse a Hermes), `MENSAJE_SQUAD_KB.md` (prompt para el squad de marketing), `CRUCE_BASES_SQUAD_MARKETING.{md,pdf}` (análisis de bases KB + SoftvibesSites). **Sin código; no colisiona con `App/muse-bridge`** (ese es infraestructura; esta es documentación de estrategia Muse). | Mover a `wiki/` o `App/manuales/`. |
| `scripts/` | 3 scripts: `open_dashboard.sh`, `start_kanban_sprint.sh` (operativos menores), `set_telegram_token.py`. **Verificado: el .py NO contiene token** — recibe el token por argumento y lo escribe en `~/.hermes/profiles/agenticos-skool/.env`. Riesgo: script con path absoluto personal commiteado. | Mover a `App/` o eliminar; opcionalmente parametrizar la ruta. |
| `content/` | 3 archivos: demo de avatar HeyGen (script, SRT, pack). | Contenido de muestra; archivar con `marketing/`. |

---

## 5. Sitio del club

`agenticos-club/site/` = sitio estático publicado en **`agenticos.club`** (evidencia: `og:url` en el HTML; `_respaldo/site-v1-lima-20261127` demuestra que hubo versión anterior). Convive con `App/web` (`agenticapp.softvibes.cloud`) sin que uno reemplace al otro: el club es **comunidad/talleres**, la app es **producto**. `propuestas/` (3 mockups) y `redirect-agenticos-softvibes-art/` son piezas sueltas.
**Veredicto:** mantener ambos; documentar la relación (club = puerta de entrada, app = producto) para que no se duplique el esfuerzo de diseño. [PENDIENTE: confirmar que agenticos.club apunta a este HTML y no a otro hosting]

---

## 6. Peso y contabilidad

- 2.676 archivos en repo (sin `node_modules`/`.next`/`.env`).
- **472 MB** de contenido no-runtime: `marketing/` (277 MB), `entregables/` (195 MB), `brand-kit*` (46 MB), `App/entregables/` (44 MB). Son assets y entregas, no código: **no son "codebase" en sentido de mantener/build**, pero inflan el clon. Opción: Git LFS o sub-repo para los dos grandes. [PENDIENTE: decisión]

---

## 7. Hallazgos de seguridad (resumen)

| # | Severidad | Hallazgo | Fuente | Estado |
|---|---|---|---|---|
| S-1 | **P0** | Admin code + session secret en claro commiteados | `catalogo/dashboard/config.json`, `server.js:20` | **Abrir** → rotar + `.env` + purgar history |
| S-2 | P1 | Tokens MCP de operador expuestos durante conversaciones previas (no en el repo) | historia | **Abrir** → rotar si siguen vigentes |
| S-3 | P2 | `set_telegram_token.py` con path absoluto personal | `scripts/set_telegram_token.py:10` | Abrir → parametrizar o mover |
| S-4 | P3 | Apodos de cuenta en captura Composio | `agentlab/muse/composio.md` | Bajo → archivar |
| — | ok | Ningún `.env*` fue leído por el auditor; escaneo de patrones de secreto en `auditor/`: 0 | este proyecto | Cerrado |

---

## 8. Decisiones con evidencia (cierre de pendientes del inventario)

1. ✅ **Duplicados brand-kit** → canónica = `brand-kit/` (medida, §3). Resto: descartar tras 1 diff pendiente.
2. ✅ **Solapamiento de dashboards** → no son lo mismo (§2): kanban interno = `dashboard/`, editor de catálogo = `catalogo/dashboard/` (tras S-1), marketing = generador puntual.
3. ✅ **Carpetas sueltas** → todo es documentación/contenido, nada es codebase (§4): mover a `wiki/`/`App/` y archivar.
4. ⬜ **Sitio vivo** → coexistencia justificada club↔app (§5); falta confirmar DNS de `agenticos.club`.
5. ⬜ **Marca fragmentada** → abrir decisión (4 superficies, §3).
6. ⬜ **D-01/D-02 del wiki PiAgenticos** (primer caso real + audiencia del Mapa) → sigue abierto; el auditor no lo resuelve.

## 9. No verificado (honestidad)

- [PENDIENTE] DNS/hosting real de `agenticos.club`.
- [PENDIENTE] diff completo de `_fuente/kit.cjs` y `export-logos.cjs` entre `brand-kit` y `brand-kit 2`.
- [PENDIENTE] si `entregables/` y `marketing/` contienen algún activo con PII de clientes (muestra no inspeccionada archivo por archivo).
- [PENDIENTE] rotación de las credenciales de `catalogo/dashboard` (S-1).
- Bash del host estuvo inestable durante la sesión (presupuesto RPC): los hashes y diffs se verificaron en las ventanas donde respondió; cada hallazgo cita su comando.
