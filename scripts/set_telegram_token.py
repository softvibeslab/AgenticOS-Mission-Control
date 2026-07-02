#!/usr/bin/env python3
from pathlib import Path
import sys

if len(sys.argv) != 2 or ':' not in sys.argv[1]:
    print("Uso: set_telegram_token.py '123456:ABC...'")
    sys.exit(2)

token = sys.argv[1].strip()
env_path = Path('/Users/rogergv/.hermes/profiles/agenticos-skool/.env')
text = env_path.read_text() if env_path.exists() else ''
lines = text.splitlines()
out = []
seen = False
for line in lines:
    if line.startswith('TELEGRAM_BOT_TOKEN='):
        out.append(f'TELEGRAM_BOT_TOKEN={token}')
        seen = True
    else:
        out.append(line)
if not seen:
    out.append(f'TELEGRAM_BOT_TOKEN={token}')
env_path.write_text('\n'.join(out) + '\n')
print('Token configurado en perfil agenticos-skool. Ahora corre: agenticos-skool gateway start')
