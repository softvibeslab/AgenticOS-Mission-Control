# AgenticOS by Softvibes — App web

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Better Auth. Interfaz en español (es-MX) con la identidad del **Brand Book v1.0**.

> Estado: **primer corte**. El login (Google y enlace mágico) es real. El contenido de las pantallas son **datos de ejemplo** (`src/lib/sample-data.ts`) hasta conectar el gateway de Hermes y el MCP de usuarios.

## Arranque

```bash
pnpm install
cp .env.example .env.local      # completa BETTER_AUTH_SECRET y, si los tienes, Google y Resend
pnpm db:migrate                 # crea las tablas de sesión en .data/agenticos.db (SQLite local)
pnpm dev                        # http://localhost:3000
```

Otros comandos: `pnpm build`, `pnpm lint`, `pnpm typecheck`.

## Acceso

| Método | Qué hace falta | Sin configurar |
|---|---|---|
| **Google** | `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` (Google Cloud › Credenciales › ID de cliente OAuth "Aplicación web"; URI de redirección `http://localhost:3000/api/auth/callback/google`) | El botón aparece deshabilitado con un aviso |
| **Enlace por correo** | `RESEND_API_KEY` y `EMAIL_FROM` con dominio verificado (SPF/DKIM/DMARC) | Solo en desarrollo: el enlace se imprime en la terminal y en `.data/dev-mail.log`. En producción falla a propósito |

Reglas aplicadas: scopes de Google `openid email profile` (sin Gmail, Drive ni Calendar); enlace de **un solo uso** que vence en **15 min** y se guarda con hash; sesión de 14 días; las cuentas solo se unen automáticamente con el mismo correo verificado; las redirecciones `next` solo aceptan rutas internas.

`src/proxy.ts` hace una redirección optimista si no hay cookie; **la autorización real** la hace cada página con `requireSession()` en el servidor.

## Estructura

```
src/
  app/
    login/                 L01 Iniciar sesión (Google + enlace por correo + "Próximamente")
    conecta-muse/          O04 Conecta tu Muse (UI; códigos de vinculación y tokens pendientes del servidor)
    (app)/                 Shell con sesión: barra inferior (móvil) y sidebar (escritorio)
      inicio/ ruta/ boveda/ marketplace/ perfil/
    api/auth/[...all]/     Better Auth
  components/brand/Logo    Isotipo "Nodo" + logotipo oficial (no redibujar)
  components/ui            Card, Chip, Button, PageHeader, SampleBadge…
  lib/                     auth, sesión, base de datos, correo, datos de ejemplo
```

## Playground

`/playground` permite crear y retomar borradores privados, explorar 25 plantillas del catálogo y editar sus pasos con React Flow. Guarda en SQLite por cuenta con control de versión, deshacer/rehacer, edición por teclado, conexiones validadas y exportación JSON. La navegación incluye Playground en escritorio y móvil; Perfil sigue disponible desde el encabezado.

Las plantillas son puntos de partida que requieren configuración. Hermes, Copiloto, ejecución, conexiones Composio y Skills siguen pendientes. Ningún borrador ejecuta acciones ni activa horarios. Ver [PLAYGROUND.md](PLAYGROUND.md) para alcance, contrato y comprobaciones.

## Marca

Los tokens están en `src/app/globals.css` (`@theme`) y son solo los del Brand Book: `negro #070B0B`, `grafito #111817`, `acero #25302E`, `niebla #8E9C98`, `blanco #F5F7F4`, `verde #2EF59B` (máx. 10%), `menta`, `cristal`, `esmeralda`, `bosque`, más `aviso` y `error` solo para estados con ícono. Fuentes Inter Tight e Inter (OFL, incluidas en `src/fonts`). Íconos de línea 1.75 px (lucide).

No uses los colores del `DESIGN.md` que exporta Stitch (`#101414`, `#d1ffde`…): son variantes Material que no están en la marca.

## Pendiente (siguiente corte)

- Gateway de Hermes: reemplazar `sample-data.ts` por `mi_contexto`, `mi_ruta`, `mis_casos_de_uso`, `subir_conocimiento`.
- MCP-01/02: códigos de vinculación con Muse, token personal (se muestra una vez y se puede regenerar), `estado_conexion`.
- Onboarding O01–O03 y O05, "Mi acceso MCP" (X02) y panel de Operación (OP02).
- Producción: PostgreSQL con RLS en lugar de SQLite, dominio y correo transaccional.

## Páginas públicas y legales

- `/` portada pública, `/privacidad`, `/terminos`, `/eliminar-datos` (no requieren sesión; Google las exige para publicar el login).
- Los datos legales (responsable, domicilio, correo de privacidad, dominio, hosting, jurisdicción) viven en `src/lib/legal.ts`.
  Mientras falte alguno o `legalReviewed` sea `false`, las páginas muestran el aviso "Borrador pendiente de revisión legal".
- Guía completa de publicación: `../entregables/Publicacion_Google_OAuth_2026-12-05/GUIA_PUBLICACION.md`.
