#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Búsqueda híbrida sobre kb.db: FTS5 (BM25) + vectores + expansión de grafo.

Fusión por Reciprocal Rank Fusion (RRF, k=60). Devuelve JSON con citas
estables (cerebro, ruta del doc, ancla) que el servidor puede validar.

Uso:
  python3 buscar.py kb.db "¿cómo estructura MIFA el calentamiento?" [--k 8]
    [--cerebro matias-devia-mifa] [--vector] [--vecinos]
--vector requiere OPENAI_API_KEY (embebe la consulta); sin el flag es solo FTS.
"""
import argparse, json, os, re, sqlite3, struct, sys

DIMS = 1536
RRF_K = 60


def fts(db, q, limite, cerebro):
    # consulta FTS tolerante: términos OR entre comillas
    terminos = re.findall(r"\w{3,}", q.lower(), re.UNICODE)
    if not terminos:
        return []
    expr = " OR ".join(f'"{t}"' for t in terminos[:12])
    sql = """SELECT c.id, bm25(chunks_fts) AS r FROM chunks_fts
             JOIN chunks c ON c.id=chunks_fts.rowid
             WHERE chunks_fts MATCH ? {} ORDER BY r LIMIT ?"""
    filtro = "AND c.cerebro=?" if cerebro else ""
    args = [expr] + ([cerebro] if cerebro else []) + [limite]
    try:
        return [cid for cid, _ in db.execute(sql.format(filtro), args)]
    except sqlite3.OperationalError:
        return []


def vector(db, q, limite, cerebro):
    import urllib.request
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        sys.exit("--vector requiere OPENAI_API_KEY")
    cuerpo = json.dumps({"model": "text-embedding-3-small", "input": q}).encode()
    req = urllib.request.Request("https://api.openai.com/v1/embeddings", data=cuerpo,
                                 headers={"Authorization": f"Bearer {api_key}",
                                          "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        qv = json.load(r)["data"][0]["embedding"]
    try:
        import numpy as np
        filas = db.execute(
            "SELECT e.id, e.v FROM emb e JOIN chunks c ON c.id=e.id" +
            (" WHERE c.cerebro=?" if cerebro else ""),
            ([cerebro] if cerebro else [])).fetchall()
        if not filas:
            return []
        ids = [f[0] for f in filas]
        M = np.frombuffer(b"".join(f[1] for f in filas), dtype=np.float32).reshape(len(filas), DIMS)
        qn = np.array(qv, dtype=np.float32)
        sims = M @ qn / ((np.linalg.norm(M, axis=1) * np.linalg.norm(qn)) + 1e-9)
        orden = sims.argsort()[::-1][:limite]
        return [ids[i] for i in orden]
    except ImportError:
        # sin numpy: producto punto en Python puro (más lento, funciona)
        mejores = []
        for cid, blob in db.execute("SELECT id, v FROM emb"):
            v = struct.unpack(f"{DIMS}f", blob)
            s = sum(a * b for a, b in zip(v, qv))
            mejores.append((s, cid))
        mejores.sort(reverse=True)
        return [cid for _, cid in mejores[:limite]]


def rrf(listas):
    p = {}
    for lista in listas:
        for rango, cid in enumerate(lista):
            p[cid] = p.get(cid, 0) + 1.0 / (RRF_K + rango + 1)
    return [cid for cid, _ in sorted(p.items(), key=lambda kv: -kv[1])]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("db"); ap.add_argument("consulta")
    ap.add_argument("--k", type=int, default=8)
    ap.add_argument("--cerebro")
    ap.add_argument("--vector", action="store_true")
    ap.add_argument("--vecinos", action="store_true", help="añade el chunk siguiente de cada resultado")
    a = ap.parse_args()
    db = sqlite3.connect(f"file:{a.db}?mode=ro", uri=True)
    listas = [fts(db, a.consulta, 60, a.cerebro)]
    if a.vector:
        listas.append(vector(db, a.consulta, 60, a.cerebro))
    ids = rrf(listas)[:a.k]
    out = []
    vistos = set()
    for cid in ids:
        fila = db.execute(
            """SELECT c.id, c.cerebro, c.ancla, c.ts, c.texto, d.ruta, d.titulo, d.url
               FROM chunks c JOIN docs d ON d.id=c.doc_id WHERE c.id=?""", (cid,)).fetchone()
        if not fila or fila[0] in vistos:
            continue
        vistos.add(fila[0])
        item = {"id": fila[0], "cerebro": fila[1], "ancla": fila[2], "timestamp": fila[3],
                "texto": fila[4], "doc": fila[5], "titulo": fila[6], "url": fila[7],
                "cita": f"{fila[5]}#{fila[2]}"}
        if a.vecinos:
            vecino = db.execute(
                """SELECT c2.texto FROM edges e JOIN chunks c2 ON c2.id=e.dst
                   WHERE e.src=? AND e.tipo='seq' LIMIT 1""", (cid,)).fetchone()
            if vecino:
                item["siguiente"] = vecino[0][:600]
        out.append(item)
    print(json.dumps({"consulta": a.consulta, "resultados": out}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
