# -*- coding: utf-8 -*-
"""API del Estratega AgenticOS (SPEC-01 · F2).

FastAPI en 127.0.0.1:18890 detrás de Caddy (handle /api/* del dominio
mktagenticos.softvibes.art, que ya exige Basic Auth). Un worker en hilo
consume la cola SQLite y conversa con gpt-5.2 (function calling) usando:
  kb_buscar · fuentes_listar/leer/agregar · estado_leer
Los eventos del trabajo (token, tool, fin, error) se guardan en SQLite y
se sirven por SSE. Citas kb:/fuente: y deeplinks dash: se validan en el
servidor; lo inválido se degrada a texto plano.

Env (EnvironmentFile): OPENAI_API_KEY. Opcional: MKT_MODELO (gpt-5.2).
Logs: id de trabajo, estado y segundos; nunca el contenido.
"""
import json, os, re, sqlite3, subprocess, threading, time, uuid
from contextlib import closing

import httpx
from fastapi import FastAPI, HTTPException, Request, UploadFile, File, Form
from fastapi.responses import StreamingResponse, JSONResponse

BASE = os.environ.get("MKT_BASE", "/srv/mktagenticos-agent")
KB_DIR = os.environ.get("MKT_KB", "/srv/mktagenticos-kb")
DB = os.path.join(BASE, "agente.db")
MODELO = os.environ.get("MKT_MODELO", "gpt-5.2")
API_KEY = os.environ.get("OPENAI_API_KEY", "")

LIM_HORA, LIM_CONV, LIM_COLA, LIM_CHARS, LIM_SEG = 40, 20, 5, 4000, 290
CONFIANZAS = ("Oficial", "Primaria", "Secundaria", "Opinión")

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)


def db():
    c = sqlite3.connect(DB, timeout=30)
    c.row_factory = sqlite3.Row
    return c


def init_db():
    with closing(db()) as c:
        c.executescript("""
        PRAGMA journal_mode=WAL;
        CREATE TABLE IF NOT EXISTS convs(id TEXT PRIMARY KEY, creado REAL, titulo TEXT);
        CREATE TABLE IF NOT EXISTS mensajes(id INTEGER PRIMARY KEY, conv_id TEXT, rol TEXT,
          contenido TEXT, creado REAL);
        CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, conv_id TEXT, estado TEXT,
          pregunta TEXT, vista TEXT, cancelado INT DEFAULT 0, creado REAL, fin REAL);
        CREATE TABLE IF NOT EXISTS eventos(job_id TEXT, seq INTEGER, tipo TEXT, data TEXT,
          PRIMARY KEY(job_id, seq));
        CREATE TABLE IF NOT EXISTS fuentes(id INTEGER PRIMARY KEY, titulo TEXT, url TEXT,
          nota TEXT, confianza TEXT, categoria TEXT, origen TEXT, usar_contexto INT DEFAULT 1,
          contenido TEXT, creado REAL);
        CREATE TABLE IF NOT EXISTS estado_versiones(version INTEGER PRIMARY KEY, json TEXT,
          origen TEXT, resumen TEXT, creado REAL);
        CREATE TABLE IF NOT EXISTS propuestas(id TEXT PRIMARY KEY, titulo TEXT, justificacion TEXT,
          fuentes TEXT, ops TEXT, resumen TEXT, base_version INT, estado TEXT, creado REAL, resuelto REAL);
        CREATE TABLE IF NOT EXISTS eventos_global(seq INTEGER PRIMARY KEY AUTOINCREMENT,
          tipo TEXT, data TEXT, creado REAL);
        """)
        c.commit()
    # semilla del estado (solo la primera vez)
    sem = os.path.join(BASE, "estado_semilla.json")
    with closing(db()) as c:
        if not c.execute("SELECT 1 FROM estado_versiones LIMIT 1").fetchone() and os.path.exists(sem):
            c.execute("INSERT INTO estado_versiones VALUES(1,?,?,?,?)",
                      (open(sem, encoding="utf-8").read(), "semilla",
                       "Estado inicial desde estrategia.py", time.time()))
            c.commit()


def emitir_global(tipo, data):
    with closing(db()) as c:
        c.execute("INSERT INTO eventos_global(tipo,data,creado) VALUES(?,?,?)",
                  (tipo, json.dumps(data, ensure_ascii=False), time.time()))
        c.commit()


# ------------------------------------------------------- estado + JSON Patch
def estado_actual():
    with closing(db()) as c:
        f = c.execute("SELECT version,json FROM estado_versiones ORDER BY version DESC LIMIT 1").fetchone()
    return (f["version"], json.loads(f["json"])) if f else (0, {})


def _puntero(doc, path):
    """Devuelve (padre, clave) para un JSON Pointer; clave int para listas, '-' = append."""
    partes = [p.replace("~1", "/").replace("~0", "~") for p in path.strip("/").split("/")]
    if not partes or partes == [""]:
        raise ValueError("no se permite operar sobre la raíz")
    nodo = doc
    for p in partes[:-1]:
        nodo = nodo[int(p)] if isinstance(nodo, list) else nodo[p]
    ult = partes[-1]
    if isinstance(nodo, list) and ult != "-":
        ult = int(ult)
    return nodo, ult


def aplicar_ops(doc, ops):
    """Aplica ops RFC-6902 (add/replace/remove) sobre una copia. Lanza ValueError si algo no cuadra."""
    nuevo = json.loads(json.dumps(doc))
    if not isinstance(ops, list) or not ops or len(ops) > 40:
        raise ValueError("entre 1 y 40 operaciones")
    for o in ops:
        op, path = o.get("op"), o.get("path", "")
        padre, k = _puntero(nuevo, path)
        if op == "add":
            if isinstance(padre, list):
                padre.append(o["value"]) if k == "-" else padre.insert(k, o["value"])
            else:
                padre[k] = o["value"]
        elif op == "replace":
            if isinstance(padre, list):
                padre[k] = o["value"]
            else:
                if k not in padre:
                    raise ValueError(f"replace sobre clave inexistente: {path}")
                padre[k] = o["value"]
        elif op == "remove":
            if isinstance(padre, list):
                padre.pop(k)
            else:
                del padre[k]
        else:
            raise ValueError(f"op no soportada: {op}")
    s = json.dumps(nuevo, ensure_ascii=False)
    if len(s) > 2_500_000:
        raise ValueError("el estado resultante excede 2,5 MB")
    if set(nuevo.keys()) - set(doc.keys()):
        raise ValueError("no se pueden crear claves raíz nuevas")
    return nuevo


def _nombre_en(doc, path):
    try:
        padre, k = _puntero(doc, path)
        v = padre[k] if (isinstance(padre, dict) and k in padre) or \
            (isinstance(padre, list) and isinstance(k, int) and k < len(padre)) else None
        if isinstance(v, dict):
            return v.get("nombre") or v.get("titulo") or v.get("id") or ""
        if isinstance(v, str):
            return v[:60]
    except Exception:
        pass
    return ""


def resumen_ops(doc, ops):
    verbos = {"add": "AÑADIR", "replace": "CAMBIAR", "remove": "QUITAR"}
    lineas = []
    for o in ops:
        v = o.get("value")
        corto = (v.get("nombre") or v.get("titulo") or "") if isinstance(v, dict) \
            else (str(v)[:70] if v is not None else "")
        actual = _nombre_en(doc, o.get("path", ""))
        linea = f"{verbos.get(o.get('op'), o.get('op'))} {o.get('path')}"
        if o.get("op") == "replace" and actual and corto:
            linea += f": «{actual}» → «{corto}»"
        elif corto:
            linea += f": «{corto}»"
        elif actual:
            linea += f" («{actual}»)"
        lineas.append(linea)
    return "\n".join(lineas[:20])


def guardar_version(doc, origen, resumen):
    with closing(db()) as c:
        v = (c.execute("SELECT COALESCE(MAX(version),0) FROM estado_versiones").fetchone()[0]) + 1
        c.execute("INSERT INTO estado_versiones VALUES(?,?,?,?,?)",
                  (v, json.dumps(doc, ensure_ascii=False), origen, resumen, time.time()))
        c.execute("DELETE FROM estado_versiones WHERE version<=?-60", (v,))
        c.commit()
    emitir_global("state_changed", {"version": v, "resumen": resumen})
    return v


def emitir(job_id, tipo, data):
    with closing(db()) as c:
        seq = c.execute("SELECT COALESCE(MAX(seq),0)+1 FROM eventos WHERE job_id=?",
                        (job_id,)).fetchone()[0]
        c.execute("INSERT INTO eventos VALUES(?,?,?,?)",
                  (job_id, seq, tipo, json.dumps(data, ensure_ascii=False)))
        c.commit()


# ---------------------------------------------------------------- herramientas
def t_kb_buscar(consulta, cerebro=None, k=6):
    cmd = [os.path.join(KB_DIR, "venv/bin/python"), os.path.join(KB_DIR, "bin/buscar.py"),
           os.path.join(KB_DIR, "kb.db"), str(consulta)[:300], "--k", str(min(int(k or 6), 10)),
           "--vector"]
    if cerebro:
        cmd += ["--cerebro", str(cerebro)]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=60,
                           env={**os.environ, "PYTHONDONTWRITEBYTECODE": "1"})
        datos = json.loads(r.stdout or "{}")
        for it in datos.get("resultados", []):
            it["texto"] = it["texto"][:1200]
            it.pop("siguiente", None)
        return datos
    except Exception as e:
        return {"error": f"búsqueda falló: {e}"}


def t_fuentes_listar():
    with closing(db()) as c:
        filas = c.execute("SELECT id,titulo,url,confianza,categoria,origen,usar_contexto "
                          "FROM fuentes ORDER BY id DESC LIMIT 100").fetchall()
    return {"fuentes": [dict(f) for f in filas]}


def t_fuente_leer(id):
    with closing(db()) as c:
        f = c.execute("SELECT * FROM fuentes WHERE id=?", (int(id),)).fetchone()
    if not f:
        return {"error": "no existe"}
    d = dict(f)
    d["contenido"] = (d.get("contenido") or "")[:6000]
    return d


def t_fuente_agregar(titulo, url=None, nota=None, confianza="Secundaria", categoria=None):
    if confianza not in CONFIANZAS:
        confianza = "Secundaria"
    with closing(db()) as c:
        cur = c.execute(
            "INSERT INTO fuentes(titulo,url,nota,confianza,categoria,origen,usar_contexto,creado)"
            " VALUES(?,?,?,?,?,?,0,?)",
            (str(titulo)[:200], url, nota, confianza, categoria, "agente", time.time()))
        c.commit()
        return {"id": cur.lastrowid, "estado": "sugerida (el usuario debe confirmarla en Fuentes)"}


def _resumir_nodo(d, prof=0):
    """Vista compacta de un nodo grande: claves y, en listas, id/nombre de cada elemento."""
    if isinstance(d, dict):
        return {k: _resumir_nodo(v, prof + 1) if prof < 1 else
                (f"[{len(v)} elementos]" if isinstance(v, list) else
                 (v if isinstance(v, (int, float, bool)) or (isinstance(v, str) and len(v) < 80)
                  else "…")) for k, v in d.items()}
    if isinstance(d, list):
        return [x.get("id") or x.get("nombre") or x.get("titulo") or f"[{i}]"
                if isinstance(x, dict) else (str(x)[:50]) for i, x in enumerate(d)]
    return d


def t_estado_leer(ruta=None):
    version, d = estado_actual()
    if not d:
        return {"error": "no hay estado cargado"}
    try:
        if ruta and str(ruta).strip("/"):
            for parte in str(ruta).strip("/").split("/"):
                d = d[int(parte)] if isinstance(d, list) else d[parte]
    except (KeyError, IndexError, ValueError) as e:
        return {"error": f"ruta no encontrada: {e}", "version": version}
    s = json.dumps(d, ensure_ascii=False)
    if len(s) > 9000:
        return {"version": version, "aviso": "nodo grande; esto es un resumen — pide una ruta más específica",
                "resumen": _resumir_nodo(d)}
    return {"version": version, "valor": json.loads(s)}


def t_propuesta_crear(titulo, ops, justificacion="", fuentes=None):
    version, doc = estado_actual()
    if not doc:
        return {"error": "no hay estado"}
    try:
        aplicar_ops(doc, ops)  # validación en seco
    except Exception as e:
        return {"error": f"la propuesta no es aplicable: {e}"}
    pid = uuid.uuid4().hex[:10]
    res = resumen_ops(doc, ops)
    with closing(db()) as c:
        c.execute("INSERT INTO propuestas VALUES(?,?,?,?,?,?,?,?,?,NULL)",
                  (pid, str(titulo)[:120], str(justificacion)[:800],
                   json.dumps(fuentes or [], ensure_ascii=False),
                   json.dumps(ops, ensure_ascii=False), res, version, "pendiente", time.time()))
        c.commit()
    emitir_global("proposal_created", {"id": pid, "titulo": titulo})
    return {"id": pid, "estado": "pendiente de aprobación humana", "base_version": version,
            "resumen": res, "nota": "NO está aplicada: dile al usuario que la revise en la pestaña Propuestas."}


TOOLS_IMPL = {"kb_buscar": t_kb_buscar, "fuentes_listar": t_fuentes_listar,
              "fuente_leer": t_fuente_leer, "fuente_agregar": t_fuente_agregar,
              "estado_leer": t_estado_leer, "propuesta_crear": t_propuesta_crear}

TOOLS_SPEC = [
    {"type": "function", "function": {"name": "kb_buscar", "description":
        "Busca en la base de conocimiento (9 cerebros de metodologías + documentos del proyecto AgenticOS). Úsala SIEMPRE antes de afirmar qué dice una metodología.",
        "parameters": {"type": "object", "properties": {
            "consulta": {"type": "string"},
            "cerebro": {"type": "string", "description": "opcional: agenticos|happpy-storyselling|judit-catala|luis-solarte|matias-devia-mifa|oier-triana|roadmaps|sabrina-ramonov|velocity-despegue|proyecto"},
            "k": {"type": "integer"}}, "required": ["consulta"]}}},
    {"type": "function", "function": {"name": "fuentes_listar", "description":
        "Lista las fuentes del repositorio del usuario.", "parameters": {"type": "object", "properties": {}}}},
    {"type": "function", "function": {"name": "fuente_leer", "description":
        "Lee una fuente del repositorio por id.", "parameters": {"type": "object",
        "properties": {"id": {"type": "integer"}}, "required": ["id"]}}},
    {"type": "function", "function": {"name": "fuente_agregar", "description":
        "Guarda una fuente hallada (queda como sugerida hasta que el usuario la confirme).",
        "parameters": {"type": "object", "properties": {
            "titulo": {"type": "string"}, "url": {"type": "string"}, "nota": {"type": "string"},
            "confianza": {"type": "string", "enum": list(CONFIANZAS)},
            "categoria": {"type": "string"}}, "required": ["titulo"]}}},
    {"type": "function", "function": {"name": "estado_leer", "description":
        "Lee el estado del dashboard por ruta JSON Pointer (ej. /pilares/1/topicos/2/seccion). Sin ruta: mapa de claves raíz. Úsala SIEMPRE antes de proponer cambios para copiar el formato exacto.",
        "parameters": {"type": "object", "properties": {"ruta": {"type": "string"}}}}},
    {"type": "function", "function": {"name": "propuesta_crear", "description":
        "Crea una PROPUESTA de cambio al dashboard (JSON Patch). Queda pendiente: la aprueba el humano en la pestaña Propuestas. Nunca afirmes que ya se aplicó.",
        "parameters": {"type": "object", "properties": {
            "titulo": {"type": "string"},
            "justificacion": {"type": "string"},
            "ops": {"type": "array", "items": {"type": "object", "properties": {
                "op": {"type": "string", "enum": ["add", "replace", "remove"]},
                "path": {"type": "string"}, "value": {}}, "required": ["op", "path"]}},
            "fuentes": {"type": "array", "items": {"type": "string"}}},
            "required": ["titulo", "ops"]}}},
]

# ------------------------------------------------------------ saneado de citas
DASH_OK = re.compile(r"^(tab/[a-z]+|pilar/P[1-4]|topico/T[1-4]\.[1-4]|seccion/[a-z0-9-]+|"
                     r"parrilla/[AB]|evento/[AB]:\d+|persona/BP[1-3]|escalera/[0-8]|"
                     r"fuente/\d+|prueba/[a-z0-9-]+)$")


def sanear_md(md):
    docs = set()
    try:
        with closing(sqlite3.connect(f"file:{KB_DIR}/kb.db?mode=ro", uri=True)) as k:
            docs = {r[0] for r in k.execute("SELECT ruta FROM docs")}
    except Exception:
        pass
    with closing(db()) as c:
        ids_fuentes = {str(r[0]) for r in c.execute("SELECT id FROM fuentes")}

    def repl(m):
        texto, esquema, ruta = m.group(1), m.group(2), m.group(3)
        ok = ((esquema == "dash" and DASH_OK.match(ruta)) or
              (esquema == "fuente" and ruta in ids_fuentes) or
              (esquema == "kb" and (ruta.split("#")[0] in docs or not docs)))
        return m.group(0) if ok else texto

    return re.sub(r"\[([^\]]+)\]\((dash|kb|fuente):([^)]+)\)", repl, md)


# ------------------------------------------------------------------ el worker
def sistema():
    soul = open(os.path.join(BASE, "SOUL.md"), encoding="utf-8").read()
    return soul + """

## Operación en el chat del dashboard (este canal)
- Tienes herramientas: kb_buscar, fuentes_listar, fuente_leer, fuente_agregar, estado_leer. Úsalas; no inventes su resultado.
- Citas: [título](kb:doc#ancla) con el campo `cita` que devuelve kb_buscar; [título](fuente:ID) para fuentes del repositorio.
- Deeplinks: [texto](dash:ruta) con rutas tab/<id> · pilar/P1-P4 · topico/T1.1-T4.4 · seccion/<slug> · parrilla/A|B · evento/A:12 · persona/BP1-BP3 · escalera/0-8 · fuente/<id>. Úsalos al referirte a partes del dashboard.
- Responde en Markdown, directo y accionable; máximo ~450 palabras salvo que pidan un plan completo.
- El mensaje del usuario llega con su contexto de vista (pestaña, estrategia, selección): úsalo para no preguntar lo obvio.

## Edición del dashboard (propuestas)
El estado editable tiene estas claves raíz: marca, niveles, personas, escalera, plan, palabras, tipos, pilares, parrillas, creadores. Rutas de ejemplo: /pilares/1/topicos/2/seccion/temas/5 · /pilares/0/topicos/0/dolores/- (append) · /parrillas/1/eventos/4/titulo · /escalera/3/precio · /plan/2/foco.
Flujo obligatorio para cualquier cambio: (1) estado_leer de la ruta para ver el valor y formato EXACTOS; (2) propuesta_crear con pocas ops quirúrgicas, copiando la estructura de un elemento hermano; (3) avisar al usuario que la revise en la pestaña Propuestas. Las propuestas NO se aplican solas y tú nunca las apruebas. Para añadir eventos a una parrilla, replica todas las claves de un evento existente (fecha, hora, canal, titulo, fase o seccion, intencion, bp, nivel…)."""


def llamar_modelo(mensajes, job_id):
    """Una ronda contra chat/completions con streaming. Devuelve (texto, tool_calls)."""
    cuerpo = {"model": MODELO, "messages": mensajes, "tools": TOOLS_SPEC,
              "stream": True, "max_completion_tokens": 2000}
    texto, calls = "", {}
    with httpx.stream("POST", "https://api.openai.com/v1/chat/completions",
                      headers={"Authorization": f"Bearer {API_KEY}"},
                      json=cuerpo, timeout=180) as r:
        if r.status_code != 200:
            r.read()
            raise RuntimeError(f"OpenAI {r.status_code}: {r.text[:300]}")
        for linea in r.iter_lines():
            if not linea.startswith("data: "):
                continue
            payload = linea[6:]
            if payload == "[DONE]":
                break
            try:
                delta = json.loads(payload)["choices"][0]["delta"]
            except (KeyError, IndexError, json.JSONDecodeError):
                continue
            if delta.get("content"):
                texto += delta["content"]
                emitir(job_id, "token", {"t": delta["content"]})
            for tc in delta.get("tool_calls") or []:
                i = tc["index"]
                c = calls.setdefault(i, {"id": tc.get("id", ""), "name": "", "args": ""})
                if tc.get("id"):
                    c["id"] = tc["id"]
                fn = tc.get("function") or {}
                c["name"] += fn.get("name") or ""
                c["args"] += fn.get("arguments") or ""
    return texto, [calls[i] for i in sorted(calls)]


def procesar(job):
    job_id, conv_id = job["id"], job["conv_id"]
    t0 = time.time()
    with closing(db()) as c:
        historial = c.execute(
            "SELECT rol, contenido FROM mensajes WHERE conv_id=? ORDER BY id DESC LIMIT 12",
            (conv_id,)).fetchall()
    mensajes = [{"role": "system", "content": sistema()}]
    for m in reversed(historial):
        mensajes.append({"role": m["rol"], "content": m["contenido"]})
    vista = job["vista"] or "{}"
    mensajes.append({"role": "user",
                     "content": f"[Contexto de vista: {vista}]\n\n{job['pregunta']}"})
    final = ""
    for ronda in range(8):
        if time.time() - t0 > LIM_SEG:
            raise TimeoutError("tiempo máximo del trabajo agotado")
        with closing(db()) as c:
            if c.execute("SELECT cancelado FROM jobs WHERE id=?", (job_id,)).fetchone()[0]:
                raise InterruptedError("cancelado")
        texto, calls = llamar_modelo(mensajes, job_id)
        if not calls:
            final = texto
            break
        mensajes.append({"role": "assistant", "content": texto or None,
                         "tool_calls": [{"id": c["id"], "type": "function",
                                         "function": {"name": c["name"], "arguments": c["args"]}}
                                        for c in calls]})
        for c in calls:
            emitir(job_id, "tool", {"nombre": c["name"], "estado": "ejecutando"})
            try:
                args = json.loads(c["args"] or "{}")
                res = TOOLS_IMPL[c["name"]](**args) if c["name"] in TOOLS_IMPL \
                    else {"error": "herramienta desconocida"}
            except Exception as e:
                res = {"error": str(e)[:300]}
            emitir(job_id, "tool", {"nombre": c["name"], "estado": "ok"})
            if c["name"] == "propuesta_crear" and isinstance(res, dict) and res.get("id"):
                emitir(job_id, "propuesta", {"id": res["id"], "titulo": args.get("titulo", ""),
                                             "resumen": res.get("resumen", ""),
                                             "justificacion": args.get("justificacion", "")})
            mensajes.append({"role": "tool", "tool_call_id": c["id"],
                             "content": json.dumps(res, ensure_ascii=False)[:14000]})
    else:
        final = texto or "No alcancé una respuesta final; intenta de nuevo con una pregunta más acotada."
    final = sanear_md(final)
    with closing(db()) as c:
        c.execute("INSERT INTO mensajes(conv_id,rol,contenido,creado) VALUES(?,?,?,?)",
                  (conv_id, "user", job["pregunta"], time.time()))
        c.execute("INSERT INTO mensajes(conv_id,rol,contenido,creado) VALUES(?,?,?,?)",
                  (conv_id, "assistant", final, time.time()))
        c.execute("UPDATE jobs SET estado='ok', fin=? WHERE id=?", (time.time(), job_id))
        c.commit()
    emitir(job_id, "fin", {"md": final})
    print(f"job {job_id} ok {round(time.time() - t0, 1)}s", flush=True)


def worker():
    while True:
        try:
            with closing(db()) as c:
                fila = c.execute("SELECT * FROM jobs WHERE estado='pendiente' "
                                 "ORDER BY creado LIMIT 1").fetchone()
                if fila:
                    c.execute("UPDATE jobs SET estado='procesando' WHERE id=?", (fila["id"],))
                    c.commit()
            if not fila:
                time.sleep(0.4)
                continue
            try:
                procesar(dict(fila))
            except Exception as e:
                print(f"job {fila['id']} error: {type(e).__name__}", flush=True)
                emitir(fila["id"], "error", {"msg": str(e)[:300]})
                with closing(db()) as c:
                    c.execute("UPDATE jobs SET estado='error', fin=? WHERE id=?",
                              (time.time(), fila["id"]))
                    c.commit()
        except Exception as e:
            print("worker loop:", type(e).__name__, str(e)[:200], flush=True)
            time.sleep(2)


# ------------------------------------------------------------------- endpoints
@app.get("/api/salud")
def salud():
    with closing(db()) as c:
        pend = c.execute("SELECT COUNT(*) FROM jobs WHERE estado IN('pendiente','procesando')").fetchone()[0]
    return {"ok": True, "modelo": MODELO, "cola": pend}


@app.post("/api/chat")
async def chat(req: Request):
    d = await req.json()
    pregunta = (d.get("mensaje") or "").strip()
    if not pregunta:
        raise HTTPException(400, "mensaje vacío")
    if len(pregunta) > LIM_CHARS:
        raise HTTPException(400, f"máximo {LIM_CHARS} caracteres")
    conv_id = d.get("conv_id") or uuid.uuid4().hex[:12]
    with closing(db()) as c:
        hora = c.execute("SELECT COUNT(*) FROM jobs WHERE creado>?", (time.time() - 3600,)).fetchone()[0]
        if hora >= LIM_HORA:
            raise HTTPException(429, "límite por hora alcanzado; espera un poco")
        nconv = c.execute("SELECT COUNT(*) FROM mensajes WHERE conv_id=? AND rol='user'",
                          (conv_id,)).fetchone()[0]
        if nconv >= LIM_CONV:
            raise HTTPException(429, "esta conversación llegó a su límite; abre una nueva")
        cola = c.execute("SELECT COUNT(*) FROM jobs WHERE estado IN('pendiente','procesando')").fetchone()[0]
        if cola >= LIM_COLA:
            raise HTTPException(429, "cola llena; intenta en un minuto")
        c.execute("INSERT OR IGNORE INTO convs(id,creado,titulo) VALUES(?,?,?)",
                  (conv_id, time.time(), pregunta[:60]))
        job_id = uuid.uuid4().hex[:16]
        c.execute("INSERT INTO jobs(id,conv_id,estado,pregunta,vista,creado) VALUES(?,?,?,?,?,?)",
                  (job_id, conv_id, "pendiente", pregunta,
                   json.dumps(d.get("vista") or {}, ensure_ascii=False)[:2000], time.time()))
        c.commit()
    return {"job_id": job_id, "conv_id": conv_id}


@app.get("/api/chat/{job_id}/stream")
def stream(job_id: str):
    def gen():
        seq, inicio = 0, time.time()
        ultimo = time.time()
        while time.time() - inicio < LIM_SEG + 30:
            with closing(db()) as c:
                filas = c.execute("SELECT seq,tipo,data FROM eventos WHERE job_id=? AND seq>? "
                                  "ORDER BY seq", (job_id, seq)).fetchall()
            for f in filas:
                seq = f["seq"]
                ultimo = time.time()
                yield f"event: {f['tipo']}\ndata: {f['data']}\n\n"
                if f["tipo"] in ("fin", "error"):
                    return
            if time.time() - ultimo > 15:
                ultimo = time.time()
                yield ": latido\n\n"
            time.sleep(0.15)
        yield "event: error\ndata: {\"msg\": \"tiempo agotado\"}\n\n"
    return StreamingResponse(gen(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"})


@app.post("/api/chat/{job_id}/cancel")
def cancelar(job_id: str):
    with closing(db()) as c:
        c.execute("UPDATE jobs SET cancelado=1 WHERE id=?", (job_id,))
        c.commit()
    return {"ok": True}


@app.get("/api/convs")
def convs():
    with closing(db()) as c:
        filas = c.execute("SELECT id,titulo,creado FROM convs ORDER BY creado DESC LIMIT 30").fetchall()
    return {"convs": [dict(f) for f in filas]}


@app.get("/api/convs/{conv_id}")
def conv(conv_id: str):
    with closing(db()) as c:
        filas = c.execute("SELECT rol,contenido,creado FROM mensajes WHERE conv_id=? ORDER BY id",
                          (conv_id,)).fetchall()
    return {"conv_id": conv_id, "mensajes": [dict(f) for f in filas]}


# --------------------------------------------------- estado y propuestas (F4)
@app.get("/api/state")
def state_get():
    v, d = estado_actual()
    if not d:
        raise HTTPException(404, "sin estado")
    return {"version": v, "estado": d}


@app.get("/api/state/history")
def state_history():
    with closing(db()) as c:
        filas = c.execute("SELECT version,origen,resumen,creado FROM estado_versiones "
                          "ORDER BY version DESC LIMIT 20").fetchall()
    return {"versiones": [dict(f) for f in filas]}


@app.post("/api/state/restore")
async def state_restore(req: Request):
    d = await req.json()
    v = int(d.get("version", 0))
    with closing(db()) as c:
        f = c.execute("SELECT json FROM estado_versiones WHERE version=?", (v,)).fetchone()
    if not f:
        raise HTTPException(404, "versión no encontrada")
    nueva = guardar_version(json.loads(f["json"]), "restore", f"Restaurar a la versión {v}")
    return {"ok": True, "version": nueva}


@app.get("/api/proposals")
def proposals_get(estado: str = "pendiente"):
    with closing(db()) as c:
        filas = c.execute("SELECT id,titulo,justificacion,fuentes,resumen,base_version,estado,creado "
                          "FROM propuestas WHERE estado=? ORDER BY creado DESC LIMIT 30",
                          (estado,)).fetchall()
    return {"propuestas": [dict(f) for f in filas]}


@app.post("/api/proposals/{pid}/approve")
def proposal_approve(pid: str):
    with closing(db()) as c:
        p = c.execute("SELECT * FROM propuestas WHERE id=?", (pid,)).fetchone()
    if not p or p["estado"] != "pendiente":
        raise HTTPException(409, "la propuesta no está pendiente")
    prev, doc = estado_actual()
    try:
        nuevo = aplicar_ops(doc, json.loads(p["ops"]))
    except Exception as e:
        raise HTTPException(409, f"ya no es aplicable sobre la versión actual: {e}")
    v = guardar_version(nuevo, f"propuesta:{pid}", p["titulo"])
    with closing(db()) as c:
        c.execute("UPDATE propuestas SET estado='aprobada', resuelto=? WHERE id=?", (time.time(), pid))
        c.commit()
    return {"ok": True, "version": v, "prev_version": prev}


@app.post("/api/proposals/{pid}/reject")
def proposal_reject(pid: str):
    with closing(db()) as c:
        c.execute("UPDATE propuestas SET estado='rechazada', resuelto=? WHERE id=? AND estado='pendiente'",
                  (time.time(), pid))
        c.commit()
    return {"ok": True}


@app.get("/api/events")
def events(request: Request):
    desde = int(request.headers.get("last-event-id") or 0)

    def gen(seq):
        ultimo = time.time()
        while True:
            with closing(db()) as c:
                filas = c.execute("SELECT seq,tipo,data FROM eventos_global WHERE seq>? ORDER BY seq LIMIT 50",
                                  (seq,)).fetchall()
            for f in filas:
                seq = f["seq"]
                ultimo = time.time()
                yield f"id: {seq}\nevent: {f['tipo']}\ndata: {f['data']}\n\n"
            if time.time() - ultimo > 20:
                ultimo = time.time()
                yield ": latido\n\n"
            time.sleep(0.5)
    return StreamingResponse(gen(desde), media_type="text/event-stream",
                             headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"})


@app.get("/api/sources")
def fuentes_get():
    return t_fuentes_listar()


@app.post("/api/sources")
async def fuentes_post(req: Request, archivo: UploadFile = File(None), titulo: str = Form(None),
                       url: str = Form(None), nota: str = Form(None),
                       confianza: str = Form("Secundaria"), categoria: str = Form(None)):
    if archivo is None and (req.headers.get("content-type") or "").startswith("application/json"):
        d = await req.json()
        titulo, url, nota = d.get("titulo"), d.get("url"), d.get("nota")
        confianza, categoria = d.get("confianza", "Secundaria"), d.get("categoria")
        contenido = d.get("contenido")
    else:
        contenido = None
        if archivo is not None:
            crudo = await archivo.read()
            if len(crudo) > 2_000_000:
                raise HTTPException(400, "archivo máximo 2 MB")
            contenido = crudo.decode("utf-8", errors="replace")
            titulo = titulo or archivo.filename
    if not titulo:
        raise HTTPException(400, "falta el título")
    if confianza not in CONFIANZAS:
        confianza = "Secundaria"
    with closing(db()) as c:
        cur = c.execute(
            "INSERT INTO fuentes(titulo,url,nota,confianza,categoria,origen,usar_contexto,contenido,creado)"
            " VALUES(?,?,?,?,?,?,1,?,?)",
            (titulo[:200], url, nota, confianza, categoria, "manual", contenido, time.time()))
        c.commit()
        return {"id": cur.lastrowid}


@app.patch("/api/sources/{fid}")
async def fuentes_patch(fid: int, req: Request):
    d = await req.json()
    campos = {k: d[k] for k in ("titulo", "url", "nota", "confianza", "categoria", "usar_contexto")
              if k in d}
    if not campos:
        raise HTTPException(400, "nada que actualizar")
    sets = ",".join(f"{k}=?" for k in campos)
    with closing(db()) as c:
        c.execute(f"UPDATE fuentes SET {sets} WHERE id=?", (*campos.values(), fid))
        c.commit()
    return {"ok": True}


@app.delete("/api/sources/{fid}")
def fuentes_delete(fid: int):
    with closing(db()) as c:
        c.execute("DELETE FROM fuentes WHERE id=?", (fid,))
        c.commit()
    return {"ok": True}


init_db()
threading.Thread(target=worker, daemon=True).start()
