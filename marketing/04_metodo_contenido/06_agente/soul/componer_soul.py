#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compone SOUL.md = SOUL_BASE + estado vivo del proyecto (desde estrategia.py) + las 9 fichas."""
import os, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SRC = AQUI.parents[1] / "05_entregables" / "_src"
sys.path.insert(0, str(SRC))
from estrategia import MARCA, BUYER_PERSONAS, ESCALERA, PALABRAS_CLAVE, PLAN_PRUEBAS  # noqa: E402

L = [(AQUI / "SOUL_BASE.md").read_text()]
L.append("\n## Estado del proyecto (generado; no editar a mano)\n")
L.append(f"- **Marca:** {MARCA['nombre']} · «{MARCA['tagline']}» · {MARCA['canales']}")
L.append(f"- **Fundadores:** {MARCA['fundadores']}")
L.append("- **Buyer personas:** " + " · ".join(
    f"{b['id']} {b['nombre'].split('·')[0].strip()} ({b['modelo']}, {b['niveles']})" for b in BUYER_PERSONAS))
L.append("- **Escalera:** " + " → ".join(
    f"{e['peldano']}. {e['nombre'].split('(')[0].strip()[:38]} [{e['precio']}]" for e in ESCALERA))
L.append("- **Palabras clave:** " + ", ".join(k["palabra"] for k in PALABRAS_CLAVE))
L.append("- **Plan de pruebas vigente:** " + " | ".join(f"{s['semana']}: {s['foco']}" for s in PLAN_PRUEBAS))
L.append("- **[DECIDIR] abiertos:** tripwire ≤ USD 10 · precio del Sprint DWY (300-1.000) · diagnóstico N4 "
         "gratis o acreditable · publicar 3 cursos en borrador · quién da la cara por sección.")

L.append("\n---\n# Fichas de metodología (resumen cargado; el detalle vive en la KB)\n")
for f in sorted((AQUI / "fichas").glob("*.md")):
    L.append("\n<!-- ficha: %s -->\n" % f.name)
    L.append(f.read_text())

out = AQUI / "SOUL.md"
out.write_text("\n".join(L) + "\n")
print("OK", out, f"{out.stat().st_size // 1024} KB")
