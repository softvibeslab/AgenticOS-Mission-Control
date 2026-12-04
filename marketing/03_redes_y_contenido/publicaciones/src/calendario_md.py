"""Genera ../CALENDARIO.md a partir de ../calendario.py (la fuente única)."""
import json, pathlib, datetime as dt
ROOT = pathlib.Path(__file__).resolve().parent.parent
import runpy; cal = runpy.run_path(str(ROOT / "calendario.py"))["PIEZAS"]
DIAS = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]
L = ["# Calendario de contenido · AgenticOS (IG + FB)", "",
     "Generado desde `calendario.py` con `python3 src/calendario_md.py`. Horas en CDMX. **No editar a mano: edita `calendario.py`.**", "",
     "Publicación: `python3 src/publicar.py <ID>` (ya) · `--programar-fb` (programa el feed en Facebook) · `--pendientes` (publica en IG lo que ya tocó) · `--estado`.", "",
     "| ID | Fecha | Hora | Formato | Pilar | Redes |", "|---|---|---|---|---|---|"]
for p in cal:
    f = dt.date.fromisoformat(p["fecha"])
    L.append(f"| {p['id']} | {DIAS[f.weekday()]} {f.day}-{['', 'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][f.month]} | {p['hora']} | {p['formato']} | {p['pilar']} | {' + '.join(r.upper() for r in p['redes'])} |")
L.append("")
for p in cal:
    L += [f"## {p['id']} · {p['formato']} · {p['fecha']} {p['hora']}", ""]
    if p.get("pendiente"): L += [f"> ⚠️ Pendiente: {p['pendiente']}", ""]
    L += [f"**Fuente:** {p.get('fuente', '—')} · **Pilar:** {p['pilar']}" + (" · 📌 **Fijar**" if p.get("fijar") else ""), ""]
    if p["archivos"]: L += ["Archivos: " + " · ".join(f"`{a}`" for a in p["archivos"]), ""]
    L += ["```", p["copy"], "```", ""]
    if p.get("primer_comentario"): L += ["Primer comentario (FB):", "```", p["primer_comentario"], "```", ""]
(ROOT / "CALENDARIO.md").write_text("\n".join(L), encoding="utf-8")
print("ok CALENDARIO.md", len(cal), "piezas")
