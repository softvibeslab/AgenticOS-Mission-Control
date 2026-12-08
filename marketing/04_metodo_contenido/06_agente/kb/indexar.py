#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Indexador de la KB del agente estratega (SPEC-01 · D5).

Construye kb.db (SQLite) con tres capas:
  - chunks + FTS5 (BM25, unicode sin acentos) — búsqueda de texto
  - edges (secuencia y enlaces entre documentos) — expansión de grafo
  - embeddings (text-embedding-3-small, 1536 dims) — búsqueda semántica
    · con sqlite-vec si está instalado; si no, BLOBs float32 (búsqueda numpy)

Fuentes por cerebro (subdirectorios del corpus):
  <cerebro>/05_dataset/chunks.jsonl  → preferente (ya normalizado)
  <cerebro>/04_kb/**/*.md            → troceado por encabezados (~1600 chars)
Cualquier otro subdirectorio con .md (p. ej. proyecto/) se indexa como md.

Incremental por sha del chunk: re-ejecutar solo agrega lo nuevo.
Uso:
  python3 indexar.py kb.db /ruta/al/corpus [--solo cerebro1,cerebro2] [--embed] [--rebuild]
Para --embed se necesita OPENAI_API_KEY en el entorno.
"""
import argparse, hashlib, json, os, re, sqlite3, struct, sys, time, unicodedata
import urllib.request

EXCLUIR_DIRS = {"01_raw", "02_transcripts", "03_frames", "_secrets", "_inbox", "_logs",
                "node_modules", ".git", "__pycache__", "07_videos", "05_dataset"}
MODELO_EMB = "text-embedding-3-small"
DIMS = 1536
MAX_CHUNK = 1600
MIN_CHUNK = 60


def sha(t):
    return hashlib.sha256(t.encode()).hexdigest()[:24]


def slug(t):
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:60] or "s"


def abrir(db_path):
    db = sqlite3.connect(db_path)
    db.executescript("""
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS docs(
      id INTEGER PRIMARY KEY, cerebro TEXT, ruta TEXT UNIQUE, titulo TEXT, url TEXT, fecha TEXT);
    CREATE TABLE IF NOT EXISTS chunks(
      id INTEGER PRIMARY KEY, doc_id INT, cerebro TEXT, ancla TEXT, ts TEXT,
      texto TEXT, sha TEXT UNIQUE, orden INT);
    CREATE VIRTUAL TABLE IF NOT EXISTS chunks_fts USING fts5(
      texto, content='chunks', content_rowid='id', tokenize='unicode61 remove_diacritics 2');
    CREATE TABLE IF NOT EXISTS edges(src INT, dst INT, tipo TEXT, PRIMARY KEY(src,dst,tipo));
    CREATE TABLE IF NOT EXISTS emb(id INTEGER PRIMARY KEY, v BLOB);
    CREATE INDEX IF NOT EXISTS idx_chunks_doc ON chunks(doc_id, orden);
    """)
    return db


def doc_id(db, cerebro, ruta, titulo, url=None, fecha=None):
    cur = db.execute("SELECT id FROM docs WHERE ruta=?", (ruta,))
    r = cur.fetchone()
    if r:
        return r[0]
    cur = db.execute("INSERT INTO docs(cerebro,ruta,titulo,url,fecha) VALUES(?,?,?,?,?)",
                     (cerebro, ruta, titulo, url, fecha))
    return cur.lastrowid


def alta_chunk(db, did, cerebro, ancla, ts, texto, orden):
    s = sha(f"{did}|{ancla}|{texto}")
    cur = db.execute("SELECT id FROM chunks WHERE sha=?", (s,))
    r = cur.fetchone()
    if r:
        return r[0], False
    cur = db.execute(
        "INSERT INTO chunks(doc_id,cerebro,ancla,ts,texto,sha,orden) VALUES(?,?,?,?,?,?,?)",
        (did, cerebro, ancla, ts, texto, s, orden))
    cid = cur.lastrowid
    db.execute("INSERT INTO chunks_fts(rowid,texto) VALUES(?,?)", (cid, texto))
    return cid, True


ENC_NAV = re.compile(r"^#{1,3} (relacionad|fuentes?$|ver tambi|índice|indice|navegaci)", re.I)


def es_navegacion(enc, cuerpo):
    """Secciones de puros enlaces (Relacionado, Fuentes…) no aportan a la búsqueda."""
    if ENC_NAV.match(enc or ""):
        return True
    lineas = [l for l in cuerpo.splitlines() if l.strip()]
    con_enlace = sum(1 for l in lineas if re.match(r"\s*[-*] *\[", l))
    return len(lineas) >= 2 and con_enlace / len(lineas) > 0.6


def trocear_md(texto):
    """Divide por encabezados; secciones largas se cortan por párrafos a ~MAX_CHUNK."""
    partes = re.split(r"(?m)^(#{1,3} .+)$", texto)
    secciones, encabezado = [], ""
    for p in partes:
        if re.match(r"^#{1,3} ", p or ""):
            encabezado = p.strip()
        elif p and p.strip():
            secciones.append((encabezado, p.strip()))
    out = []
    for enc, cuerpo in secciones or [("", texto)]:
        acumulado = enc + "\n" if enc else ""
        for parr in re.split(r"\n\n+", cuerpo):
            if len(acumulado) + len(parr) > MAX_CHUNK and len(acumulado) > MIN_CHUNK:
                out.append((enc, acumulado.strip()))
                acumulado = (enc + "\n" if enc else "") + parr + "\n\n"
            else:
                acumulado += parr + "\n\n"
        if len(acumulado.strip()) >= MIN_CHUNK:
            out.append((enc, acumulado.strip()))
    return out


def ingerir_jsonl(db, cerebro, ruta_jsonl, base_corpus):
    n = 0
    docs_orden = {}
    with open(ruta_jsonl, encoding="utf-8") as f:
        for linea in f:
            linea = linea.strip()
            if not linea:
                continue
            try:
                d = json.loads(linea)
            except json.JSONDecodeError:
                continue
            texto = (d.get("texto") or "").strip()
            if len(texto) < MIN_CHUNK:
                continue
            fuente = d.get("fuente_id") or d.get("doc") or "dataset"
            ruta = f"{cerebro}/dataset/{slug(str(fuente))}"
            did = doc_id(db, cerebro, ruta, d.get("titulo") or str(fuente),
                         d.get("url"), d.get("fecha"))
            orden = docs_orden.get(did, 0)
            _, nuevo = alta_chunk(db, did, cerebro, d.get("id") or f"{fuente}#{orden}",
                                  d.get("timestamp"), texto[:MAX_CHUNK * 2], orden)
            docs_orden[did] = orden + 1
            n += nuevo
    return n


def ingerir_md(db, cerebro, raiz, base_corpus):
    n = 0
    enlaces = []  # (doc_id, nombre_destino)
    for dirpath, dirnames, filenames in os.walk(raiz):
        dirnames[:] = [d for d in dirnames if d not in EXCLUIR_DIRS and not d.startswith(".")]
        for fn in sorted(filenames):
            if not fn.endswith(".md"):
                continue
            p = os.path.join(dirpath, fn)
            try:
                texto = open(p, encoding="utf-8", errors="replace").read()
            except OSError:
                continue
            if len(texto.strip()) < MIN_CHUNK:
                continue
            rel = os.path.relpath(p, base_corpus)
            m = re.search(r"(?m)^# (.+)$", texto)
            did = doc_id(db, cerebro, rel, (m.group(1).strip() if m else fn[:-3]))
            for orden, (enc, cuerpo) in enumerate(trocear_md(texto)):
                if es_navegacion(enc, cuerpo):
                    continue
                _, nuevo = alta_chunk(db, did, cerebro, slug(enc) or f"p{orden}", None, cuerpo, orden)
                n += nuevo
            for destino in re.findall(r"\[\[([^\]|#]+)", texto):
                enlaces.append((did, slug(destino)))
            for destino in re.findall(r"\]\(([^)#\s]+\.md)", texto):
                enlaces.append((did, slug(os.path.basename(destino)[:-3])))
    # aristas de enlace doc→doc (por nombre de archivo/título)
    nombres = {}
    for i, ruta, titulo in db.execute("SELECT id,ruta,titulo FROM docs WHERE cerebro=?", (cerebro,)):
        nombres.setdefault(slug(os.path.basename(ruta).replace(".md", "")), i)
        nombres.setdefault(slug(titulo or ""), i)
    for src, destino in enlaces:
        dst = nombres.get(destino)
        if dst and dst != src:
            db.execute("INSERT OR IGNORE INTO edges VALUES(?,?,?)", (src, dst, "link"))
    return n


def aristas_secuencia(db):
    db.execute("DELETE FROM edges WHERE tipo='seq'")
    db.execute("""
      INSERT OR IGNORE INTO edges
      SELECT a.id, b.id, 'seq' FROM chunks a JOIN chunks b
        ON a.doc_id=b.doc_id AND b.orden=a.orden+1""")


def embed_lote(textos, api_key):
    cuerpo = json.dumps({"model": MODELO_EMB, "input": [t[:8000] for t in textos]}).encode()
    req = urllib.request.Request(
        "https://api.openai.com/v1/embeddings", data=cuerpo,
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"})
    for intento in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                datos = json.load(r)["data"]
            return [d["embedding"] for d in sorted(datos, key=lambda d: d["index"])]
        except Exception as e:
            if intento == 3:
                raise
            time.sleep(2 ** intento * 3)


def embeber(db):
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        sys.exit("--embed requiere OPENAI_API_KEY en el entorno")
    pendientes = db.execute(
        "SELECT c.id, c.texto FROM chunks c LEFT JOIN emb e ON e.id=c.id WHERE e.id IS NULL").fetchall()
    print(f"embeddings pendientes: {len(pendientes)}")
    for i in range(0, len(pendientes), 96):
        lote = pendientes[i:i + 96]
        vecs = embed_lote([t for _, t in lote], api_key)
        for (cid, _), v in zip(lote, vecs):
            db.execute("INSERT OR REPLACE INTO emb VALUES(?,?)",
                       (cid, struct.pack(f"{DIMS}f", *v)))
        db.commit()
        print(f"  {min(i + 96, len(pendientes))}/{len(pendientes)}", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("db"); ap.add_argument("corpus")
    ap.add_argument("--solo", help="lista de cerebros separados por coma")
    ap.add_argument("--embed", action="store_true")
    ap.add_argument("--rebuild", action="store_true")
    a = ap.parse_args()
    if a.rebuild and os.path.exists(a.db):
        os.remove(a.db)
    db = abrir(a.db)
    solo = set(a.solo.split(",")) if a.solo else None
    total = 0
    for cerebro in sorted(os.listdir(a.corpus)):
        raiz = os.path.join(a.corpus, cerebro)
        if not os.path.isdir(raiz) or cerebro.startswith((".", "_")):
            continue
        if solo and cerebro not in solo:
            continue
        n = 0
        jsonl = os.path.join(raiz, "05_dataset", "chunks.jsonl")
        if os.path.exists(jsonl):
            n += ingerir_jsonl(db, cerebro, jsonl, a.corpus)
        subdirs = [d for d in ("04_kb", "_brain-notes")
                   if os.path.isdir(os.path.join(raiz, d))]
        if subdirs:
            for d in subdirs:
                n += ingerir_md(db, cerebro, os.path.join(raiz, d), a.corpus)
        else:
            n += ingerir_md(db, cerebro, raiz, a.corpus)
        db.commit()
        total += n
        print(f"{cerebro}: +{n} chunks")
    aristas_secuencia(db)
    db.commit()
    if a.embed:
        embeber(db)
    c = db.execute("SELECT COUNT(*) FROM chunks").fetchone()[0]
    d = db.execute("SELECT COUNT(*) FROM docs").fetchone()[0]
    e = db.execute("SELECT COUNT(*) FROM edges").fetchone()[0]
    v = db.execute("SELECT COUNT(*) FROM emb").fetchone()[0]
    print(f"OK {a.db}: {d} docs · {c} chunks (+{total} nuevos) · {e} aristas · {v} embeddings")


if __name__ == "__main__":
    main()
