"""Genera dashboard_lanzamiento.html (autocontenido) a partir de:
- ../TAREAS_LANZAMIENTO.md (tareas y subtareas)
- ../03_redes_y_contenido/publicaciones/CALENDARIO.md + estado.json (contenido publicado)
Uso: python3 generar_dashboard.py"""
import json, re, pathlib, datetime as dt, html
B = pathlib.Path(__file__).resolve().parent
M = B.parent
MESES = {"nov": (2026, 11), "dic": (2026, 12), "ene": (2027, 1)}

def fecha(s):
    f = re.findall(r"(\d{1,2})-(nov|dic|ene)", s)
    if not f: return None
    d, m = f[-1]; y, mm = MESES[m]
    return f"{y}-{mm:02d}-{int(d):02d}"

# ---- tareas ----
areas, area, done = [], None, []
for ln in (M / "TAREAS_LANZAMIENTO.md").read_text(encoding="utf-8").splitlines():
    if ln.startswith("## "):
        t = ln[3:].strip()
        area = None if "Hechas" in t else {"nombre": re.sub(r"^\d+\.\s*", "", t), "tareas": []}
        if area: areas.append(area)
        enhechas = "Hechas" in t
        continue
    m = re.match(r"- \*\*(.+?)\*\* \((.+?)\)(.*)", ln)
    if m and area:
        quien, _, cuando = m.group(2).partition(" · ")
        ref = re.findall(r"`([^`]+)`", m.group(3))
        area["tareas"].append({"t": m.group(1), "q": quien, "c": cuando, "f": fecha(cuando), "ref": ref[0] if ref else "", "sub": []})
    elif re.match(r"\s{2,}- ", ln) and area and area["tareas"]:
        area["tareas"][-1]["sub"].append(ln.strip()[2:])
    elif ln.startswith("- ") and not area:
        done.append(ln[2:])

# ---- contenido ----
cal = []
cm = (M / "03_redes_y_contenido/publicaciones/CALENDARIO.md")
estado = {}
try: estado = json.loads((cm.parent / "estado.json").read_text())
except Exception: pass
if cm.exists():
    for ln in cm.read_text(encoding="utf-8").splitlines():
        r = [c.strip() for c in ln.strip("|").split("|")]
        if len(r) == 6 and re.match(r"^[A-Z]", r[0]) and r[0] != "ID":
            e = estado.get(r[0], {})
            link = (e.get("ig") or {}).get("permalink") or ""
            cal.append({"id": r[0], "f": r[1], "h": r[2], "fmt": r[3], "pilar": r[4], "red": r[5], "pub": bool(e), "link": link})

DATA = {"areas": areas, "hechas": done, "cal": cal, "generado": dt.datetime.now().strftime("%d-%b-%Y %H:%M")}
tpl = (B / "plantilla.html").read_text(encoding="utf-8")
out = B / "dashboard_lanzamiento.html"
out.write_text(tpl.replace("/*__DATA__*/null", json.dumps(DATA, ensure_ascii=False)), encoding="utf-8")
print("ok", out, sum(len(a["tareas"]) for a in areas), "tareas,", len(cal), "piezas")
