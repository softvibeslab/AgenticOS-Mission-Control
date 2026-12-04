"""Publica las piezas de calendario.py en Instagram (vía Composio) y Facebook (Graph API con el token de la página).

Uso (desde cualquier carpeta):
  python3 publicar.py I04                 publica YA la pieza I04 en sus redes (feed + historias)
  python3 publicar.py I04 --red fb        solo en Facebook
  python3 publicar.py --programar-fb      deja PROGRAMADO en Facebook todo el feed futuro (FB sí permite programar)
  python3 publicar.py --pendientes        publica lo que ya tocó y falta (feed de IG + historias de IG y FB)
  python3 publicar.py --estado            muestra qué está publicado / programado
  --dry-run                               no publica nada; solo muestra lo que haría

Instagram no permite programar por API: --pendientes está pensado para correr cada 15 min (launchd).
El estado vive en estado.json (no publica dos veces lo mismo)."""
import json, re, subprocess, sys, time, pathlib, datetime as dt, urllib.request, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent          # publicaciones/
CAL = ROOT / "calendario.py"; EST = ROOT / "estado.json"; JPG = ROOT / "_jpg"
COMPOSIO = str(pathlib.Path.home() / ".local/bin/composio")
IG_USER = "29508133412150019"; PAGE = "1439401989260206"; GRAPH = "https://graph.facebook.com/v21.0"
CDMX = dt.timezone(dt.timedelta(hours=-6))
HORA_HISTORIAS = "09:00"
DRY = "--dry-run" in sys.argv


def log(*a): print(dt.datetime.now(CDMX).strftime("%m-%d %H:%M"), *a, flush=True)


# ── utilidades ──
def expandir(p):
    m = re.search(r"\{(\d+)\.\.(\d+)\}", p)
    if not m: return [p]
    a, b = int(m.group(1)), int(m.group(2))
    return [p[:m.start()] + str(i) + p[m.end():] for i in range(a, b + 1)]


def archivos(pieza):
    fs = [f for p in pieza["archivos"] for f in expandir(p)]
    hist = [f for f in fs if "historia" in f]
    return [f for f in fs if f not in hist], hist


def a_jpg(rel):
    """Instagram exige JPEG y rutas dentro de la carpeta de trabajo: convierte a publicaciones/_jpg/."""
    src = (ROOT / rel).resolve()
    if src.suffix.lower() in (".mp4", ".mov"):
        return src
    JPG.mkdir(exist_ok=True)
    dst = JPG / (src.parent.name + "__" + src.stem + ".jpg")
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "92", str(src), "--out", str(dst)],
                       check=True, stdout=subprocess.DEVNULL)
    return dst


def cuando(pieza, hora=None):
    h = (hora or pieza["hora"]).split("/")[0].strip()
    return dt.datetime.fromisoformat(f"{pieza['fecha']}T{h}:00").replace(tzinfo=CDMX)


def copy_fb(pieza):
    c = pieza["copy"]
    url = pieza.get("enlace_fb") or "https://agenticos.club"
    c = re.sub(r"\(link en bio\)", f"({url})", c)
    c = re.sub(r"link en (la )?bio", url, c)
    return c


def estado():
    return json.loads(EST.read_text()) if EST.exists() else {}


def guardar(st): EST.write_text(json.dumps(st, ensure_ascii=False, indent=1))


def marcar(st, pid, clave, valor):
    st.setdefault(pid, {})[clave] = valor; guardar(st)


# ── Composio (Instagram) ──
def cx(slug, data, intentos=3):
    if DRY:
        log("  [dry]", slug, {k: v for k, v in data.items() if k != "caption"}); return {"id": "DRY"}
    tmp = ROOT / ".req.json"; tmp.write_text(json.dumps(data, ensure_ascii=False))
    for n in range(intentos):
        r = subprocess.run([COMPOSIO, "execute", slug, "-d", "@.req.json"], cwd=ROOT, capture_output=True, text=True)
        try:
            out = json.loads(r.stdout)
        except Exception:
            out = {"successful": False, "error": (r.stdout + r.stderr)[-800:]}
        if out.get("successful"):
            tmp.unlink(missing_ok=True); return out["data"]
        log("  ⚠", slug, str(out.get("error"))[:300]); time.sleep(20 * (n + 1))
    raise RuntimeError(f"{slug} falló: {out.get('error')}")


def ig_esperar(cid, max_s=300):
    if DRY: return
    t0 = time.time()
    while time.time() - t0 < max_s:
        d = cx("INSTAGRAM_GET_IG_MEDIA", {"ig_media_id": cid, "fields": "id,status_code"})
        s = d.get("status_code")
        if s in (None, "FINISHED", "PUBLISHED"): return
        if s == "ERROR": raise RuntimeError(f"contenedor {cid} en ERROR")
        time.sleep(10)
    raise RuntimeError(f"contenedor {cid} no terminó en {max_s}s")


def ig_publicar(cid):
    ig_esperar(cid)
    d = cx("INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH", {"ig_user_id": IG_USER, "creation_id": cid})
    if DRY: return {"id": "DRY", "permalink": ""}
    m = cx("INSTAGRAM_GET_IG_MEDIA", {"ig_media_id": d["id"], "fields": "id,permalink"})
    return {"id": d["id"], "permalink": m.get("permalink", "")}


def ig_feed(pieza, feed):
    cap = pieza["copy"]
    rel = lambda p: str(p.relative_to(ROOT))
    if len(feed) == 1 and feed[0].endswith(".mp4"):
        d = cx("INSTAGRAM_POST_IG_USER_MEDIA", {"ig_user_id": IG_USER, "media_type": "REELS", "video_file": rel(a_jpg(feed[0])),
                                                "caption": cap, "share_to_feed": True, "thumb_offset": 0})
    elif len(feed) == 1:
        d = cx("INSTAGRAM_POST_IG_USER_MEDIA", {"ig_user_id": IG_USER, "image_file": rel(a_jpg(feed[0])), "caption": cap})
    else:
        d = cx("INSTAGRAM_CREATE_CAROUSEL_CONTAINER", {"ig_user_id": IG_USER, "caption": cap,
                                                       "child_image_files": [rel(a_jpg(f)) for f in feed]})
    return ig_publicar(d["id"])


def ig_historia(f):
    d = cx("INSTAGRAM_POST_IG_USER_MEDIA", {"ig_user_id": IG_USER, "media_type": "STORIES",
                                            "image_file": str(a_jpg(f).relative_to(ROOT))})
    return ig_publicar(d["id"])


# ── Graph API directa (Facebook) ──
_TOKEN = None


def token():
    global _TOKEN
    if _TOKEN: return _TOKEN
    r = subprocess.run([COMPOSIO, "proxy", f"{GRAPH}/me/accounts?fields=id,access_token", "--toolkit", "facebook"],
                       capture_output=True, text=True, cwd=pathlib.Path.home())
    d = json.loads(r.stdout)
    def find(o):
        if isinstance(o, dict):
            if o.get("id") == PAGE and "access_token" in o: return o["access_token"]
            for v in o.values():
                t = find(v)
                if t: return t
        if isinstance(o, list):
            for v in o:
                t = find(v)
                if t: return t
    _TOKEN = find(d)
    if not _TOKEN: raise RuntimeError("No obtuve el token de la página (¿conexión de Facebook en Composio activa?)")
    return _TOKEN


def graph(path, campos, archivo=None, host="graph.facebook.com"):
    if DRY:
        log("  [dry] FB", path, {k: v for k, v in campos.items() if k not in ("message", "description")}, archivo or ""); return {"id": "DRY"}
    cmd = ["curl", "-sS", "-X", "POST", f"https://{host}/v21.0/{path}", "--form-string", f"access_token={token()}"]
    for k, v in campos.items():
        cmd += ["--form-string", f"{k}={v if isinstance(v, str) else json.dumps(v)}"]
    if archivo:
        cmd += ["-F", f"source=@{archivo}"]
    out = json.loads(subprocess.run(cmd, capture_output=True, text=True, check=True).stdout)
    if "error" in out: raise RuntimeError(f"Graph {path}: {out['error'].get('message')}")
    return out


def fb_feed(pieza, feed, programar_en=None):
    msg = copy_fb(pieza)
    prog = {"published": "false", "scheduled_publish_time": str(int(programar_en.timestamp()))} if programar_en else {}
    if not feed:
        return graph(f"{PAGE}/feed", {"message": msg, **prog})
    if len(feed) == 1 and feed[0].endswith(".mp4"):
        return graph(f"{PAGE}/videos", {"description": msg, **prog}, archivo=str(a_jpg(feed[0])), host="graph-video.facebook.com")
    if len(feed) == 1:
        return graph(f"{PAGE}/photos", {"message": msg, **prog}, archivo=str(a_jpg(feed[0])))
    ids = []
    for f in feed:
        extra = {"temporary": "true"} if programar_en else {}
        ids.append(graph(f"{PAGE}/photos", {"published": "false", **extra}, archivo=str(a_jpg(f)))["id"])
    campos = {"message": msg, **prog}
    for i, x in enumerate(ids):
        campos[f"attached_media[{i}]"] = json.dumps({"media_fbid": x})
    return graph(f"{PAGE}/feed", campos)


def fb_historia(f):
    ph = graph(f"{PAGE}/photos", {"published": "false"}, archivo=str(a_jpg(f)))
    return graph(f"{PAGE}/photo_stories", {"photo_id": ph["id"]})


def comentar(p, post_id, st):
    """Primer comentario con el enlace (en FB, el enlace dentro del post reduce el alcance)."""
    txt = p.get("primer_comentario")
    if not txt or st.get(p["id"], {}).get("fb_com"): return
    log(p["id"], "→ FB primer comentario"); r = graph(f"{post_id}/comments", {"message": txt})
    if not DRY: marcar(st, p["id"], "fb_com", r.get("id"))


# ── comandos ──
def publicar_pieza(p, redes, st, solo_feed=False, solo_hist=False):
    feed, hist = archivos(p)
    if "ig" in redes and "ig" in p["redes"]:
        if not solo_hist and (feed) and not st.get(p["id"], {}).get("ig"):
            log(p["id"], "→ IG feed"); r = ig_feed(p, feed); marcar(st, p["id"], "ig", r) if not DRY else None; log("  ✓", r.get("permalink"))
        if not solo_feed:
            for f in hist:
                k = "ig_h:" + f
                if not st.get(p["id"], {}).get(k):
                    log(p["id"], "→ IG historia", f); r = ig_historia(f); marcar(st, p["id"], k, r["id"]) if not DRY else None
    if "fb" in redes and "fb" in p["redes"]:
        if not solo_hist and not st.get(p["id"], {}).get("fb") and (feed or p["formato"].startswith("post de texto")):
            log(p["id"], "→ FB feed"); r = fb_feed(p, feed); pid_fb = r.get("post_id") or r.get("id")
            if not DRY: marcar(st, p["id"], "fb", {"id": pid_fb})
            comentar(p, pid_fb, st)
        if not solo_feed:
            for f in hist:
                k = "fb_h:" + f
                if not st.get(p["id"], {}).get(k):
                    log(p["id"], "→ FB historia", f); r = fb_historia(f); marcar(st, p["id"], k, r.get("post_id") or r.get("id", "")) if not DRY else None


def horas_historias(p, hist):
    hs = [h.strip() for h in p["hora"].split("/")]
    if len(hs) == len(hist) and len(hs) > 1: return dict(zip(hist, hs))
    return {f: (p["hora"] if p["id"].startswith("I09") else HORA_HISTORIAS) for f in hist}


def main():
    import runpy; cal = runpy.run_path(str(CAL))["PIEZAS"]; st = estado(); args = [a for a in sys.argv[1:] if not a.startswith("--")]
    redes = ["ig", "fb"]
    if "--red" in sys.argv: redes = [sys.argv[sys.argv.index("--red") + 1]]; args = [a for a in args if a not in ("ig", "fb")]
    ahora = dt.datetime.now(CDMX)

    if "--estado" in sys.argv:
        for p in cal:
            s = st.get(p["id"], {}); feed, hist = archivos(p)
            ig = "✓" if s.get("ig") else "·"; fb = "✓" if s.get("fb") else ("⏰" if s.get("fb_prog") else "·")
            h = sum(1 for k in s if k.startswith(("ig_h:", "fb_h:")))
            print(f"{p['id']:4} {p['fecha']} {p['hora']:20} IG {ig}  FB {fb}  historias {h}/{len(hist) * 2:<3} {p['formato']}")
        return

    if "--programar-fb" in sys.argv:
        for p in cal:
            feed, _ = archivos(p); t = cuando(p)
            if "fb" not in p["redes"] or st.get(p["id"], {}).get("fb") or st.get(p["id"], {}).get("fb_prog"): continue
            if not feed and not p["formato"].startswith("post de texto"): continue
            if t < ahora + dt.timedelta(minutes=15): log(p["id"], "ya pasó su hora: usa --pendientes"); continue
            log(p["id"], "→ FB programado", t.isoformat()); r = fb_feed(p, feed, programar_en=t)
            if not DRY: marcar(st, p["id"], "fb_prog", {"id": r.get("post_id") or r.get("id"), "para": t.isoformat()})
        return

    if "--pendientes" in sys.argv:
        for p in cal:
            if p.get("estado") == "publicado": continue
            feed, hist = archivos(p)
            try:
                if cuando(p) <= ahora + dt.timedelta(minutes=-5) and st.get(p["id"], {}).get("fb_prog"):
                    comentar(p, st[p["id"]]["fb_prog"]["id"], st)
                if cuando(p) <= ahora:
                    s = st.get(p["id"], {})
                    rr = ["ig"] + ([] if s.get("fb_prog") else ["fb"])
                    publicar_pieza(p, rr, st, solo_feed=True)
                for f, h in horas_historias(p, hist).items():
                    if cuando(p, h) <= ahora:
                        st_p = st.get(p["id"], {})
                        if not st_p.get("ig_h:" + f) or not st_p.get("fb_h:" + f):
                            q = dict(p, archivos=[f]); publicar_pieza(q, ["ig", "fb"], st, solo_hist=True)
            except Exception as e:
                log("✗", p["id"], e)
        return

    for pid in args:
        p = next(x for x in cal if x["id"] == pid)
        publicar_pieza(p, redes, st)


if __name__ == "__main__":
    main()
