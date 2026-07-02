# Setup Status — AgenticOS by Softvibes

Última revisión operativa: 2026-07-02

## Estado ejecutivo

Setup base listo para operar como proyecto:

- Nombre definido: AgenticOS by Softvibes.
- Posicionamiento definido: comunidad-laboratorio de avatares, agentes, automatizaciones y sistemas de negocio con IA.
- Copy base para Skool documentado en `SKOOL_BASE.md` y versión extendida lista para pegar en `SKOOL_ABOUT.md`.
- Assets mínimos especificados en `BRAND_ASSETS.md` y SVG MVP creados en `assets/`.
- Plan y tablero local documentados en `PLAN.md` y `DASHBOARD.md`.
- Perfil Hermes `agenticos-skool` existe y apunta al workspace del proyecto.
- MCP filesystem, Playwright y sequential-thinking configurados en el perfil.
- Telegram está preparado, pero NO se debe iniciar gateway hasta tener un token único de BotFather.

## Nombre / identidad

Nombre operativo aprobado para el MVP:

AgenticOS by Softvibes

Claim principal:

Aquí no vienes a coleccionar prompts. Vienes a crear superpoderes.

Tagline recomendado para el banner:

Menos prompts, más sistemas.

## Archivos creados / base

- `PLAN.md`: plan de proyecto y resultado MVP 30 días.
- `DASHBOARD.md`: sprint board local por fases.
- `PROMPTS.md`: prompts reutilizables del proyecto.
- `TOOLS_SKILLS_MCPS.md`: herramientas, skills y MCPs recomendados.
- `TELEGRAM_SETUP.md`: pasos para conectar el bot de Telegram.
- `BRAND_ASSETS.md`: identidad, paleta, prompts de banner/icono y thumbnails.
- `assets/agenticos-logo.svg` + `assets/png/agenticos-logo.png`: logo mínimo.
- `assets/skool-banner.svg` + `assets/png/skool-banner.png`: banner Skool.
- `assets/avatar-course-cover.svg` + `assets/png/avatar-course-cover.png`: cover curso gratis.
- `assets/agenticos-banner.svg`: banner MVP editable.
- `assets/agenticos-icon.svg`: icono MVP editable.
- `SKOOL_BASE.md`: About, categorías, reglas, cursos y post de bienvenida.
- `SKOOL_ABOUT.md`: versión extendida lista para pegar en Skool.
- `SETUP_CHECKLIST.md`: checklist de setup y pendientes manuales.
- `scripts/set_telegram_token.py`: helper para insertar el token del bot en `.env`.

## Perfil Hermes

Perfil:

`agenticos-skool`

Path:

`/Users/rogergv/.hermes/profiles/agenticos-skool`

Workspace del proyecto:

`/Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool`

Comandos útiles:

```bash
agenticos-skool chat
agenticos-skool gateway status
agenticos-skool config path
agenticos-skool config env-path
```

Estado verificado:

- Perfil existe.
- Alias existe.
- `SOUL.md` existe.
- `.env` existe.
- Config ajustada: `display.language=es`, `display.personality=concise`, `terminal.cwd` al workspace del proyecto.
- Gateway detenido.
- `TELEGRAM_BOT_TOKEN` pendiente.

## Telegram pendiente

Bloqueante real:

Falta crear un bot nuevo en BotFather y pegar su token.

Cuando esté el token:

```bash
python3 /Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool/scripts/set_telegram_token.py 'TOKEN_DE_BOTFATHER'
agenticos-skool gateway start
agenticos-skool gateway status
```

Después, desde Telegram:

1. Abrir chat con el bot.
2. Enviar `/sethome` si se quiere fijar ese chat como home.
3. Confirmar allowlist si el bot no responde.

Nota: actualmente el perfil tiene `platforms.telegram.allowed_users` y `TELEGRAM_ALLOWED_USERS` configurados con Ricardo (`5791501756`) y Vivi (`5089665912`).

## Skool MVP checklist

Para montar en Skool:

1. Crear grupo con nombre `AgenticOS by Softvibes`.
2. Pegar About corto/extendido desde `SKOOL_BASE.md`.
3. Subir banner/icono usando specs de `BRAND_ASSETS.md`.
4. Crear categorías iniciales:
   - Bienvenida / Preséntate
   - Wins y demos
   - SOS técnico
   - Prompts y plantillas
   - Reto Avatar IA
   - Sprint Primer Agente
   - Ofertas y monetización
5. Crear classroom:
   - Ruta 0 — Bienvenida
   - Ruta 1 — Crea tu Avatar IA en 60 minutos
   - Ruta 2 — Fundamentos de IA Agentic
6. Publicar post de bienvenida.
7. Activar ritual semanal:
   - Lunes intención
   - Miércoles desbloqueo técnico
   - Viernes wins/demo

## Próxima acción recomendada

Prioridad 1:

- Banner e icono MVP ya existen en `assets/agenticos-banner.svg` y `assets/agenticos-icon.svg`; revisar/exportar a PNG y subir a Skool si convencen.

Prioridad 2:

Montar el Skool manualmente con `SKOOL_BASE.md`.

Prioridad 3:

Conseguir token único de BotFather y activar Telegram del perfil `agenticos-skool`.
