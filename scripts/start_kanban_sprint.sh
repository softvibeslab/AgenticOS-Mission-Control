#!/usr/bin/env bash
set -euo pipefail
BOARD=agenticos-skool
PROFILE=agenticos-skool

# Reasigna tareas manuales al agente cuando ya quieras que el dispatcher las tome.
for id in $(agenticos-skool kanban --board "$BOARD" list | awk '/t_/ {print $2}'); do
  agenticos-skool kanban --board "$BOARD" reassign "$id" "$PROFILE" --reclaim >/dev/null 2>&1 || true
  agenticos-skool kanban --board "$BOARD" promote "$id" >/dev/null 2>&1 || true
done

agenticos-skool kanban --board "$BOARD" list
