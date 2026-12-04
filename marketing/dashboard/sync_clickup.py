"""Carga TAREAS_LANZAMIENTO.md en la lista «Taller 15-dic · Ciclo 1» de ClickUp (vía Composio).
Idempotente: no crea una tarea si ya existe otra con el mismo nombre en la lista.
Uso: python3 sync_clickup.py"""
import json, re, subprocess, pathlib, datetime as dt
B = pathlib.Path(__file__).resolve().parent
LIST = "1800640000001227"
ROGER, CHRIS = 252188791, 61641898
COMPOSIO = str(pathlib.Path.home() / ".local/bin/composio")
MESES = {"nov": (2026, 11), "dic": (2026, 12), "ene": (2027, 1)}
URG = {"Aviso de privacidad con responsable y domicilio", "Firmar la oferta de fundador", "Probar el píxel con un registro real",
       "Método de pago en Meta Ads", "Vestir Instagram y Facebook", "Respuestas automáticas en Business Suite", "Configurar el grupo «AgenticOS Core»"}

def api(method, path, body=None):
    cmd = [COMPOSIO, "proxy", "https://api.clickup.com/api/v2" + path, "-t", "clickup", "-X", method]
    if body is not None:
        cmd += ["-H", "content-type: application/json", "-d", "-"]
    r = subprocess.run(cmd, input=json.dumps(body, ensure_ascii=False) if body is not None else None, capture_output=True, text=True, cwd="/tmp")
    out = json.loads(r.stdout or "{}")
    return out.get("data", out)

def due(s):
    f = re.findall(r"(\d{1,2})-(nov|dic|ene)", s)
    if not f: return None
    d, m = f[-1]; y, mm = MESES[m]
    return int(dt.datetime(y, mm, int(d), 18, 0, tzinfo=dt.timezone(dt.timedelta(hours=-6))).timestamp() * 1000)

def quien(q):
    return {"R": [ROGER], "C": [CHRIS], "R+C": [ROGER, CHRIS]}.get(q.strip(), [ROGER])

# parsear
tareas, area, hechas = [], None, []
for ln in (B.parent / "TAREAS_LANZAMIENTO.md").read_text(encoding="utf-8").splitlines():
    if ln.startswith("## "):
        t = ln[3:]; area = None if "Hechas" in t else re.sub(r"^\d+\.\s*", "", t).strip(); continue
    m = re.match(r"- \*\*(.+?)\*\* \((.+?)\)(.*)", ln)
    if m and area:
        q, _, c = m.group(2).partition(" · ")
        tareas.append({"name": m.group(1), "q": q, "c": c, "area": area, "ref": " ".join(re.findall(r"`([^`]+)`", m.group(3))), "sub": []})
    elif re.match(r"\s{2,}- ", ln) and area and tareas:
        tareas[-1]["sub"].append(ln.strip()[2:])
    elif ln.startswith("- ") and area is None and "Hechas" not in ln:
        hechas.append(ln[2:])

existentes = {t["name"]: t["id"] for t in api("GET", f"/list/{LIST}/task?subtasks=true&include_closed=true").get("tasks", [])}
ids = {}
def crear(body, parent=None):
    if body["name"] in existentes and not parent:
        return existentes[body["name"]]
    if parent: body["parent"] = parent
    r = api("POST", f"/list/{LIST}/task", body)
    return r.get("id")

PRIV = "Datos del responsable para el aviso de privacidad (nombre/razón social + domicilio)"
for t in tareas:
    d = due(t["c"])
    if t["name"].startswith("Aviso de privacidad"):  # ya existe en ClickUp con Chris; solo agrega la subtarea de Roger
        pid = existentes.get(PRIV)
        if pid and "Roger: actualizar /privacidad/ y desplegar (respaldar registros.csv antes)" not in existentes:
            crear({"name": "Roger: actualizar /privacidad/ y desplegar (respaldar registros.csv antes)", "assignees": [ROGER], **({"due_date": d, "due_date_time": True} if d else {})}, parent=pid)
        ids[t["name"]] = pid; continue
    body = {"name": t["name"], "assignees": quien(t["q"]), "tags": [t["area"].lower()],
            "priority": 1 if t["name"] in URG else 3,
            "description": f"Área: {t['area']} · Responsable: {t['q']} · Cuándo: {t['c']}\n" + (f"Referencia: {t['ref']}\n" if t["ref"] else "") + "Fuente: AgenticOS-Skool/marketing/TAREAS_LANZAMIENTO.md"}
    if d: body.update(due_date=d, due_date_time=True)
    nuevo = t["name"] not in existentes
    pid = crear(body); ids[t["name"]] = pid
    if nuevo:
        for s in t["sub"]:
            sb = {"name": s[:250], "assignees": body["assignees"]}
            if d: sb.update(due_date=d, due_date_time=True)
            crear(sb, parent=pid)
    print("✓" if nuevo else "=", t["name"], pid)
for h in hechas:
    pid = crear({"name": h, "status": "complete", "assignees": [ROGER], "tags": ["hecho"]}); print("✓ hecha", h, pid)
(B / "clickup_ids.json").write_text(json.dumps(ids, ensure_ascii=False, indent=1), encoding="utf-8")
