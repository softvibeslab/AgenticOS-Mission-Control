# Publicar AgenticOS — guía de publicación (Google OAuth + producción)

Fecha: 2026-12-05 · Proyecto Google Cloud: `agenticos-app` (AgenticOS App) · Cuenta: agenticosvibes@gmail.com

Estado actual: la app de Google está en **Prueba** (solo entran los usuarios de prueba). En `localhost:3000` está verificada la redirección a Google (cliente, callback y permisos); el login completo falta que lo pruebes tú con `agenticosvibes@gmail.com`.

## 1. Lo que ya está listo (en código)

| Requisito de Google | Ruta en la app | Archivo |
|---|---|---|
| Página principal pública que explica la app y enlaza privacidad | `/` | `App/web/src/app/page.tsx` |
| Aviso de privacidad (LFPDPPP + Política de Datos de Google / Uso Limitado) | `/privacidad` | `App/web/src/app/privacidad/page.tsx` |
| Términos y condiciones | `/terminos` | `App/web/src/app/terminos/page.tsx` |
| Instrucciones para eliminar datos (también sirve para Meta) | `/eliminar-datos` | `App/web/src/app/eliminar-datos/page.tsx` |
| Logo 120×120 para la pantalla de consentimiento | — | `agenticos-logo-120.png` (este folder) |
| Permisos mínimos: solo `openid email profile` | — | `App/web/src/lib/auth.ts` |
| Tokens de Google guardados cifrados (`encryptOAuthTokens`) | — | `App/web/src/lib/auth.ts` |

Los datos legales que faltan se llenan en **un solo archivo**: `App/web/src/lib/legal.ts`. Mientras falte alguno, o `legalReviewed` sea `false`, las páginas muestran el aviso ámbar “Borrador pendiente de revisión legal” y cada dato faltante como `[Pendiente: …]`. **No publiques con el banner visible.**

## 2. Datos que necesito de ti (bloqueantes)

| Campo en `legal.ts` | Qué es | Ejemplo |
|---|---|---|
| `responsable` | Razón social (o nombre completo, si es persona física) responsable de los datos | “Softvibes, S.A.S. de C.V.” |
| `domicilio` | Domicilio para oír y recibir notificaciones (obligatorio en el aviso) | Calle, número, colonia, CP, ciudad, estado |
| `privacyEmail` | Buzón para solicitudes ARCO | `privacidad@agenticos.club` |
| `appUrl` | Dominio público de la app | `https://app.agenticos.club` |
| `hostingProvider` | Dónde corre la app y su base de datos | “Hetzner (Alemania)”, “Railway (EE. UU.)”… |
| `jurisdictionCity` | Tribunales competentes | “la Ciudad de México” |
| `legalReviewed` | Pasa a `true` cuando Chris revise ambos textos | — |

## 3. Producción (antes de tocar Google)

1. **Hosting con disco persistente.** La app usa SQLite (`.data/agenticos.db`). Necesita un servidor con volumen persistente (VPS, Railway/Fly/Render con volumen). Vercel serverless **no** sirve tal cual (habría que migrar a PostgreSQL primero).
2. **DNS en GoDaddy** (`agenticos.club`): registro `A`/`CNAME` para `app` → el servidor. HTTPS obligatorio.
3. **Variables de entorno de producción** (nunca en git):
   - `BETTER_AUTH_URL=https://app.agenticos.club`
   - `BETTER_AUTH_SECRET=` (nuevo, generado con `openssl rand -base64 32`; no reusar el de desarrollo)
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (los mismos del cliente “AgenticOS Web (dev + prod)”)
   - `RESEND_API_KEY`, `EMAIL_FROM="AgenticOS <acceso@auth.agenticos.club>"` (cuando Resend esté listo)
4. `pnpm install && pnpm db:migrate && pnpm build && pnpm start`.
5. Verifica que `https://app.agenticos.club/`, `/privacidad`, `/terminos` y `/eliminar-datos` abran **sin iniciar sesión**.

## 4. Google Cloud — valores exactos por pantalla

### 4.1 Verificar el dominio (Search Console)
1. https://search.google.com/search-console → Agregar propiedad → **Dominio** → `agenticos.club`.
2. Copia el registro TXT y agrégalo en GoDaddy (DNS de `agenticos.club`, host `@`). No toques el SPF ni el DMARC existentes de ClickFunnels.
3. Hazlo con agenticosvibes@gmail.com (debe ser propietario o editor del proyecto `agenticos-app`).

### 4.2 Información de la marca — https://console.cloud.google.com/auth/branding?project=agenticos-app
| Campo | Valor |
|---|---|
| Nombre de la app | `AgenticOS` (debe coincidir con la portada) |
| Correo de asistencia | agenticosvibes@gmail.com |
| Logotipo | `agenticos-logo-120.png` (opcional; si lo subes, Google pide **verificación de marca**, que tarda unos días hábiles) |
| Página principal | `https://app.agenticos.club/` |
| Política de privacidad | `https://app.agenticos.club/privacidad` |
| Condiciones del servicio | `https://app.agenticos.club/terminos` |
| Dominios autorizados | `agenticos.club` |
| Contacto del desarrollador | agenticosvibes@gmail.com |

### 4.3 Clientes → “AgenticOS Web (dev + prod)”
Agregar (sin quitar los de localhost):
- Origen JavaScript autorizado: `https://app.agenticos.club`
- URI de redireccionamiento autorizado: `https://app.agenticos.club/api/auth/callback/google`

### 4.4 Acceso a los datos
Solo deben aparecer `openid`, `.../auth/userinfo.email` y `.../auth/userinfo.profile` (no sensibles). No agregues otros permisos: cualquier permiso sensible obliga a una verificación completa.

### 4.5 Público → **Publicar app**
- Pasa de “Prueba” a “En producción”.
- Con solo permisos básicos no hace falta la verificación completa de permisos sensibles. Si subiste logo, envía la verificación de marca desde el **Centro de verificación** y espera la aprobación para que se muestre.

## 5. Checklist final

- [ ] `legal.ts` completo y `legalReviewed: true` (sin banner ámbar en `/privacidad` ni `/terminos`).
- [ ] App desplegada con HTTPS en el dominio final; las 4 páginas públicas abren sin sesión.
- [ ] Dominio `agenticos.club` verificado en Search Console.
- [ ] Pantalla de marca con nombre, URLs, dominio autorizado y contacto.
- [ ] Origen + redirección de producción en el cliente OAuth.
- [ ] Login con Google probado en producción con una cuenta que **no** sea usuario de prueba (después de publicar).
- [ ] Resend con `auth.agenticos.club` verificado, para que el enlace por correo funcione en producción.

## 6. Pendientes fuera de Google

- Botón “Eliminar mi cuenta” automático en Perfil (hoy la vía oficial es por correo, como dice `/eliminar-datos`).
- Exportación automática de datos (hoy se pide por correo, sección ARCO).
- Si se agregan analítica o cookies no esenciales, hay que actualizar la sección 10 del aviso.
