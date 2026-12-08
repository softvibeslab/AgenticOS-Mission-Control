#!/usr/bin/env bash
# Despliega/actualiza el servicio del Estratega (FastAPI :18890) en el VPS.
set -euo pipefail
cd "$(dirname "$0")"
VPS=hermes-vps
DEST=/srv/mktagenticos-agent

# código + SOUL (la versión web, sin el addendum de consola)
rsync -a servidor.py "$VPS:/tmp/mkt_servidor.py"
rsync -a ../soul/SOUL.md "$VPS:/tmp/mkt_SOUL.md"
rsync -a estado_semilla.json "$VPS:/tmp/mkt_semilla.json" 2>/dev/null || true

ssh $VPS 'set -e
id -u mktagenticos >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin -d /srv/mktagenticos-agent mktagenticos
mkdir -p /srv/mktagenticos-agent /etc/mktagenticos
mv /tmp/mkt_servidor.py /srv/mktagenticos-agent/servidor.py
mv /tmp/mkt_SOUL.md /srv/mktagenticos-agent/SOUL.md
[ -f /tmp/mkt_semilla.json ] && mv /tmp/mkt_semilla.json /srv/mktagenticos-agent/estado_semilla.json

# venv del servicio
cd /srv/mktagenticos-agent
[ -d venv ] || python3 -m venv venv
venv/bin/pip -q install "fastapi" "uvicorn" "httpx" "python-multipart" 2>&1 | tail -1 || true

# credencial (solo si no existe aún)
if [ ! -f /etc/mktagenticos/api.env ]; then
  umask 027
  grep "^OPENAI_API_KEY=" /root/.hermes/.env > /etc/mktagenticos/api.env
  chgrp mktagenticos /etc/mktagenticos/api.env && chmod 640 /etc/mktagenticos/api.env
fi

# la KB debe ser legible por el servicio y sin WAL pendiente
/srv/mktagenticos-kb/venv/bin/python - <<PY
import sqlite3
c = sqlite3.connect("/srv/mktagenticos-kb/kb.db")
c.execute("PRAGMA wal_checkpoint(TRUNCATE)"); c.execute("PRAGMA journal_mode=DELETE")
c.close()
PY
chmod -R a+rX /srv/mktagenticos-kb
chown -R mktagenticos:mktagenticos /srv/mktagenticos-agent

cat > /etc/systemd/system/mktagenticos-agent.service <<UNIT
[Unit]
Description=Estratega AgenticOS (chat del dashboard)
After=network-online.target

[Service]
User=mktagenticos
WorkingDirectory=/srv/mktagenticos-agent
EnvironmentFile=/etc/mktagenticos/api.env
ExecStart=/srv/mktagenticos-agent/venv/bin/uvicorn servidor:app --host 127.0.0.1 --port 18890
Restart=on-failure
RestartSec=5
NoNewPrivileges=yes
ProtectSystem=strict
ReadWritePaths=/srv/mktagenticos-agent
ProtectHome=yes
PrivateTmp=yes

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable mktagenticos-agent >/dev/null 2>&1; systemctl restart mktagenticos-agent
sleep 2 && systemctl is-active mktagenticos-agent

# Caddy: handle /api/* dentro del bloque existente (idempotente)
python3 - <<PY
import time
p = "/etc/caddy/Caddyfile"; s = open(p).read()
if "reverse_proxy 127.0.0.1:18890" in s:
    print("caddy: ya parchado"); raise SystemExit
viejo = "    root * /srv/mktagenticos\n    file_server"
nuevo = ("    handle /api/* {\n        reverse_proxy 127.0.0.1:18890\n    }\n"
         "    handle {\n        root * /srv/mktagenticos\n        file_server\n    }")
assert s.count(viejo) == 1, "no encontré el bloque exacto"
open(p + ".bak-" + time.strftime("%Y%m%dT%H%M%SZ", time.gmtime()) + "-mktapi", "w").write(s)
open(p, "w").write(s.replace(viejo, nuevo))
print("caddy: parchado")
PY
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile 2>&1 | tail -1
systemctl reload caddy && systemctl is-active caddy
curl -s 127.0.0.1:18890/api/salud'
echo
echo "OK — público: https://mktagenticos.softvibes.art/api/salud (con Basic Auth)"
