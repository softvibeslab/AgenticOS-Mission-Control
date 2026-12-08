#!/usr/bin/env bash
# Regenera los entregables y publica el dashboard en https://mktagenticos.softvibes.art
# Requiere el alias SSH `hermes-vps` (VPS 2.25.231.154). La configuración de Caddy
# ya existe en el VPS; este script solo reemplaza el HTML.
set -euo pipefail
cd "$(dirname "$0")"
bash build_all.sh
scp -q ../DASHBOARD_CONTENIDO.html hermes-vps:/srv/mktagenticos/index.html
ssh hermes-vps 'chmod a+r /srv/mktagenticos/index.html'
echo "Publicado: https://mktagenticos.softvibes.art"
