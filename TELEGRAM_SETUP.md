# Setup Telegram — perfil agenticos-skool

Perfil creado:

```bash
agenticos-skool chat
agenticos-skool gateway status
```

Cuando tengas el token de BotFather:

```bash
python3 /Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool/scripts/set_telegram_token.py 'TOKEN_DE_BOTFATHER'
agenticos-skool gateway start
agenticos-skool gateway status
```

Si el bot no responde, revisa allowlist:

```bash
agenticos-skool config path
agenticos-skool config env-path
```

Pendiente manual si quieres máxima seguridad:
- `TELEGRAM_ALLOWED_USERS` ya incluye a Ricardo (`5791501756`) y Vivi (`5089665912`).
- `platforms.telegram.allowed_users` en `config.yaml` también incluye ambos IDs.
- poner el chat inicial como home con `/sethome` desde Telegram.
