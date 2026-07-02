# Setup checklist — AgenticOS by Softvibes

## Estado actual
- [x] Nombre del proyecto definido: AgenticOS by Softvibes.
- [x] Tagline definido: De idea a agente. De agente a negocio.
- [x] Claim definido: Menos prompts, más sistemas.
- [x] Perfil Hermes `agenticos-skool` existe.
- [x] Alias CLI `agenticos-skool` existe.
- [x] SOUL.md del perfil existe.
- [x] Workspace base creado: /Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool.
- [x] Plan de proyecto creado.
- [x] Dashboard base creado.
- [x] Prompts base creados.
- [x] Herramientas/skills/MCPs recomendados documentados.
- [x] Script para instalar token Telegram creado.
- [x] Skool base documentado.
- [x] Assets mínimos especificados.
- [x] Assets SVG/PNG mínimos creados: logo, banner Skool y cover curso.
- [x] Assets SVG MVP creados: `assets/agenticos-icon.svg` y `assets/agenticos-banner.svg`.
- [x] Configuración Hermes ajustada a español, personalidad concise y cwd del proyecto.

## Pendiente manual
- [ ] Crear bot único en BotFather.
- [ ] Ejecutar: `python3 /Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool/scripts/set_telegram_token.py 'TOKEN_DE_BOTFATHER'`.
- [ ] Iniciar gateway: `agenticos-skool gateway start`.
- [ ] Verificar gateway: `agenticos-skool gateway status`.
- [ ] Desde Telegram, mandar `/sethome` si se quiere fijar canal home.
- [ ] Crear comunidad Skool o editar la existente con el copy de `SKOOL_BASE.md` / `SKOOL_ABOUT.md`.
- [ ] Revisar/subir PNGs listos desde `assets/png/agenticos-logo.png`, `assets/png/skool-banner.png` y `assets/png/avatar-course-cover.png`.

## Verificación del perfil Hermes
Comandos:

```bash
agenticos-skool profile show agenticos-skool
agenticos-skool config path
agenticos-skool config env-path
agenticos-skool gateway status
```

Resultado esperado antes del token:
- Perfil existe.
- `.env` existe.
- `SOUL.md` existe.
- Gateway detenido.
- `TELEGRAM_BOT_TOKEN` vacío.

Resultado esperado después del token:
- Gateway corriendo.
- Telegram responde al usuario permitido.

## Archivos clave
- PLAN.md — norte del proyecto.
- DASHBOARD.md — tablero operativo de sprints.
- PROMPTS.md — prompts base.
- TOOLS_SKILLS_MCPS.md — stack recomendado.
- TELEGRAM_SETUP.md — instrucciones Telegram.
- BRAND_ASSETS.md — nombre, voz, paleta y prompts visuales.
- SKOOL_BASE.md — copy y estructura Skool.
