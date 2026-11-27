#!/usr/bin/env bash
# Regenera Excel, dashboard y base de conocimiento desde estrategia.py
set -euo pipefail
cd "$(dirname "$0")"
python3 build_xlsx.py
python3 build_dashboard.py
python3 build_kb.py
