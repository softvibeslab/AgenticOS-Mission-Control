# -*- coding: utf-8 -*-
"""Genera DASHBOARD_CONTENIDO.html (autocontenido) desde estrategia.py + investigación."""
import json, os, sys
from pathlib import Path

sys.path.insert(0, os.path.dirname(__file__))
from estrategia import PILARES, BUYER_PERSONAS, ESCALERA, NIVELES, TIPOS, PLAN_PRUEBAS, MARCA, PALABRAS_CLAVE
from parrilla import PARRILLAS
import prompts as P

BASE = Path(__file__).resolve().parents[2]
SRC = Path(__file__).resolve().parent


def num(x):
    try:
        return float(x or 0)
    except Exception:
        return 0.0


def cargar(ruta, clave):
    if not ruta.exists():
        return []
    d = json.load(open(ruta))
    return d if isinstance(d, list) else d.get(clave, [])


ads = cargar(BASE / "03_research_ads/ads_meta.json", "anuncios")
vir = cargar(BASE / "04_research_viral/piezas_virales.json", "piezas")
cre = cargar(BASE / "04_research_viral/creadores.json", "creadores")


def refs_topico(tid):
    a = [x for x in ads if str(x.get("topico", "")).startswith(tid)]
    a = sorted(a, key=lambda x: -num(x.get("dias_activo")))[:3]
    v = [x for x in vir if str(x.get("topico_id", "")) == tid]
    v = sorted(v, key=lambda x: -num(x.get("vistas")))[:4]
    return (
        [{"anunciante": x.get("anunciante"), "dias": x.get("dias_activo"), "gancho": x.get("gancho"), "oferta": x.get("oferta_precio"),
          "formato": x.get("formato"), "url": x.get("ad_url")} for x in a],
        [{"creador": x.get("creador"), "plataforma": x.get("plataforma"), "vistas": x.get("vistas"), "gancho": x.get("gancho"),
          "tipo": x.get("tipo_post"), "url": x.get("url")} for x in v],
    )


data = {"marca": MARCA, "niveles": NIVELES, "personas": BUYER_PERSONAS, "escalera": ESCALERA, "plan": PLAN_PRUEBAS,
        "palabras": PALABRAS_CLAVE, "tipos": [{"cod": k, "nombre": v[0], "que": v[1], "obj": v[2], "fmt": v[3], "prompt": P.prompt_formato(k)} for k, v in TIPOS.items()],
        "maestro": P.prompt_maestro(), "pilares": []}
for p in PILARES:
    pp = {k: p[k] for k in ("id", "nombre", "nivel", "bp", "objetivo", "promesa", "cursos", "huecos_ads", "cta_pilar")}
    pp["prompt"] = P.prompt_pilar(p)
    pp["topicos"] = []
    for t in p["topicos"]:
        ra, rv = refs_topico(t["id"])
        tt = {k: t[k] for k in ("id", "nombre", "desc", "cursos", "nivel", "dolores", "secundarias")}
        tt["seccion"] = dict(t["seccion"]); tt["seccion"]["tipo_nombre"] = TIPOS[t["seccion"]["tipo"]][0]
        tt["prompt"] = P.prompt_topico(p, t); tt["prompt_seccion"] = P.prompt_seccion(p, t)
        tt["ads"], tt["viral"] = ra, rv
        pp["topicos"].append(tt)
    data["pilares"].append(pp)
for b in data["personas"]:
    b["prompt"] = P.prompt_buyer(b)
data["creadores"] = [{"nombre": c.get("nombre"), "seguidores": c.get("seguidores"), "pais": c.get("pais"),
                      "secciones": c.get("secciones_recurrentes"), "relevancia": c.get("relevancia_agenticos"),
                      "urls": c.get("urls")} for c in cre][:24]
data["stats"] = {"ads": len(ads), "viral": len(vir), "creadores": len(cre),
                 "temas": sum(len(t["seccion"]["temas"]) for p in PILARES for t in p["topicos"])}
data["parrillas"] = PARRILLAS
data["prompt_sec"] = {t["seccion"]["nombre"]: P.prompt_seccion(p, t) for p in PILARES for t in p["topicos"]}

# Semilla del estado editable (F4): el mismo DATA que consume el dashboard
semilla = BASE / "06_agente/api/estado_semilla.json"
semilla.parent.mkdir(parents=True, exist_ok=True)
semilla.write_text(json.dumps(data, ensure_ascii=False))

html = (SRC / "dashboard_template.html").read_text()
html = html.replace("/*__DATA__*/", "const DATA = " + json.dumps(data, ensure_ascii=False) + ";")
out = BASE / "05_entregables/DASHBOARD_CONTENIDO.html"
out.write_text(html)
print("OK", out, round(len(html) / 1024), "KB")
