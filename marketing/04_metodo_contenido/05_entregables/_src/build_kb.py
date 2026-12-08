# -*- coding: utf-8 -*-
"""Genera BASE_CONOCIMIENTO_AGENTICOS.md: inventario de Skool interconectado con pilares, tópicos, secciones, niveles, buyer personas y escalera."""
import json, os, sys
from pathlib import Path

sys.path.insert(0, os.path.dirname(__file__))
from estrategia import PILARES, BUYER_PERSONAS, ESCALERA, TIPOS, PALABRAS_CLAVE, PLAN_PRUEBAS

BASE = Path(__file__).resolve().parents[2]
inv = json.load(open(BASE / "01_skool/inventario_skool.json"))["cursos"]

# Curso de Skool → (tópicos que alimenta, peldaño de escalera, buyer persona, rol en el embudo, acción recomendada)
MAPA = {
    "Empieza aquí": (["T1.1"], 2, "BP1·BP2", "Onboarding: quiz y «Mi punto de partida» (diagnóstico de nivel)", "Usar el quiz como anzuelo N1→N2 y como pregunta de cualificación (¿tienes empresa?) hacia N4."),
    "Fundamentos de IA": (["T1.1", "T1.2"], 2, "BP1", "Puerta N1: conceptos y guía para elegir agente", "Fuente principal de «IA sin Humo»: cada concepto = 1 reel."),
    "Tu cerebro de negocio con grafos": (["T2.2"], 4, "BP2·BP3", "Curso más completo de N3 (8 lecciones)", "Pieza demostrable: «Pregúntale al Cerebro» con el cerebro 3D; puente hacia el diagnóstico N4."),
    "Aprende a trabajar con tu asistente": (["T1.3", "T2.3"], 2, "BP1", "Práctica N1-N2 con dot (4 lecciones cortas)", "Errores frecuentes → «Dale Contexto»."),
    "Elige tu asistente de IA": (["T1.2"], 2, "BP1", "Comparación de asistentes con la misma misión", "Base de «Misma Tarea, 3 Asistentes»; publicar las 2 lecciones en borrador."),
    "Bóveda de recursos": (["T2.4"], 1, "BP1·BP2", "Plantillas: misión, ficha del negocio, seguimiento, pruebas", "Cada plantilla = 1 anzuelo con palabra clave (SISTEMA / CEREBRO)."),
    "Trabaja con dot": (["T3.1", "T2.4"], 4, "BP1·BP2", "Primera tarea real con un asistente", "Demo corta para «Agente de la Semana» (dot como ejemplo)."),
    "Diseña tu ayudante de IA": (["T3.1", "T3.4"], 5, "BP2", "Ruta del Sprint «Tu primer agente» (DWY)", "Es esqueleto: construirlo en vivo con la cohorte (12-ene) y grabar cada clase como contenido."),
    "Publicidad con IA: Meta y Google Ads": (["T4.1"], 4, "BP2·BP3", "Agentes de ads (investigación, copys, creativos, reportes)", "Es esqueleto: alimentarlo con «Anuncio Desmontado» y el research de la Biblioteca de Anuncios."),
    "Tu segundo cerebro con IA": (["T2.1"], 4, "BP1·BP2", "Segundo cerebro personal → agente", "Es esqueleto: completar con los flujos de «Segundo Cerebro en 60 s»."),
    "Hermes: ayudantes con herramientas": (["T3.2", "T3.3"], 5, "BP2", "Agentes con skills, herramientas y workflows", "Es esqueleto: la bitácora de «Detrás del Agente» se convierte en lecciones."),
    "Tu primera campaña con IA": (["T4.1"], 4, "BP2", "Campaña pequeña revisable", "Vacío: no anunciarlo; la prueba de anuncios de USD 10 puede ser su caso práctico."),
    "Crea contenido con tu avatar": (["T4.2"], 2, "BP1·BP2", "Avatar con permiso, guion, estilo y revisión (7 lecciones, borrador)", "Publicar: es el curso gratis «Avatar IA» que promete la escalera; fuente de «Avatar en Acción»."),
    "Conecta herramientas con MCP": (["T3.3"], 4, "BP2", "Conexiones, permisos y revisión humana", "Vacío: hueco de mercado («MCP para no técnicos»); priorizarlo tras el Sprint."),
    "Aprende a dirigir la IA": (["T1.3"], 2, "BP1", "8 lecciones sólidas: resultado, contexto, instrucciones, formato, ejemplos, iteración, prueba, límites", "Publicar (está en borrador): es la columna de «Prompt Antes/Ahora» y del tripwire."),
    "Prácticas de IA": (["T1.3", "T2.3", "T3.1"], 4, "BP1·BP2", "Prácticas con datos ficticios", "Publicar; sirve de entrega semanal del reto con «trato» (DWY)."),
}

def mil(n):
    return f"{n:,}".replace(",", ".")


TOP = {t["id"]: (p, t) for p in PILARES for t in p["topicos"]}
ESC = {e["peldano"]: e for e in ESCALERA}

L = []
w = L.append
w("# Base de conocimiento e inventario · AgenticOS × Método Definitivo de Contenido\n")
w("Versión 1 · 27-11-2026 · Generado por `05_entregables/_src/build_kb.py` (no editar a mano; editar `estrategia.py` o el `MAPA` del script).\n")
w("Cómo leerlo: cada curso del classroom de Skool está conectado con los **pilares y tópicos** de contenido que alimenta, la **sección** que se publica en redes, el **nivel de conciencia**, la **buyer persona** y el **peldaño de la escalera de valor** donde se vende o se usa.\n")

tot_pub = sum(1 for c in inv for l in c["lecciones"] if l["estado"] == "publicado" and c["estado"] == "publicado")
tot = sum(len(c["lecciones"]) for c in inv)
chars = sum(l["chars"] for c in inv for l in c["lecciones"])
w(f"**Classroom:** {len(inv)} cursos · {tot} lecciones ({tot_pub} publicadas en cursos publicados) · {mil(chars)} caracteres · casi todo es texto (1 video de 48 s).\n")

w("## 1. Mapa de interconexión (curso → contenido → negocio)\n")
w("| Curso (Skool) | Estado | Lecciones (pub./total) | Caracteres | Niveles | Pilar · tópico | Sección en redes | Buyer persona | Peldaño de la escalera | Acción recomendada |")
w("|---|---|---:|---:|---|---|---|---|---|---|")
for c in inv:
    m = MAPA.get(c["titulo"])
    ls = c["lecciones"]
    pub = sum(1 for l in ls if l["estado"] == "publicado")
    ch = sum(l["chars"] for l in ls)
    niv = sorted({l.get("nivel") for l in ls if l.get("nivel") and l.get("nivel") != "—"})
    estado = c["estado"] + (" · esqueleto" if ls and ch / max(len(ls), 1) < 700 else "") + (" · vacío" if not ls else "")
    if m:
        tops = ", ".join(f"{TOP[t][0]['id']} · {t} {TOP[t][1]['nombre']}" for t in m[0])
        secs = ", ".join("«" + TOP[t][1]["seccion"]["nombre"] + "»" for t in m[0])
        e = ESC[m[1]]
        w(f"| [{c['titulo']}]({c['url']}) | {estado} | {pub}/{len(ls)} | {mil(ch)} | {' '.join(niv) or '—'} | {tops} | {secs} | {m[2]} | {m[1]} · {e['nombre']} ({e['modelo']}) | {m[4]} |")
w("")

w("## 2. Lo que el contenido promete y Skool todavía no tiene (brechas)\n")
for c in inv:
    ls = c["lecciones"]; ch = sum(l["chars"] for l in ls)
    if not ls or c["estado"] != "publicado" or ch / max(len(ls), 1) < 700:
        motivo = "vacío" if not ls else ("en borrador" if c["estado"] != "publicado" else "lecciones-esqueleto (< 700 caracteres de media)")
        w(f"- **{c['titulo']}** — {motivo}. {MAPA.get(c['titulo'], (None,)*5)[4] or ''}")
w("\nRegla: **no anunciar en redes un curso vacío o esqueleto como si estuviera terminado.** Las secciones que dependen de esos cursos (Agente de la Semana, Detrás del Agente, Anuncio Desmontado, Segundo Cerebro en 60 s) se alimentan de la práctica real de Softvibes Lab y, a la vez, **producen** el material de esas lecciones (contenido materno → lección).\n")
w("Pendiente técnico: muchas lecciones enlazan al slug viejo `skool.com/emprendedores-con-ia-6640/...`; verificar que redirige a `agenticos`.\n")

w("## 3. Pilares, tópicos y secciones (resumen)\n")
for p in PILARES:
    w(f"### {p['id']} · {p['nombre']} ({p['nivel']} · {p['bp']})\n")
    w(f"{p['objetivo']}  \n**Promesa:** {p['promesa']}  \n**Huecos en anuncios:** {p['huecos_ads']}\n")
    w("| Tópico | Sección principal | Formato · tipo | Periodicidad | Nivel | CTA | Secundarias |")
    w("|---|---|---|---|---|---|---|")
    for t in p["topicos"]:
        s = t["seccion"]
        w(f"| {t['id']} {t['nombre']} | **{s['nombre']}** | {s['formato']} · {s['tipo']} {TIPOS[s['tipo']][0]} | {s['periodicidad']} | {s['nivel']} | {s['cta']} | {'; '.join(x['nombre'] for x in t['secundarias'])} |")
    w("")

w("## 4. Temas por curso (lecciones como fuente de temas)\n")
w("Cada lección es una fuente de al menos un tema. Nivel según el inventario de Skool.\n")
for c in inv:
    if not c["lecciones"]:
        continue
    m = MAPA.get(c["titulo"]); secs = ", ".join(TOP[t][1]["seccion"]["nombre"] for t in m[0]) if m else ""
    w(f"### {c['titulo']} → {secs}\n")
    for l in c["lecciones"]:
        if l["chars"] < 5:
            continue
        rel = os.path.relpath(BASE / "01_skool" / l["archivo"], BASE / "05_entregables") if l.get("archivo") else ""
        w(f"- [{l['titulo']}]({rel}) · {l.get('nivel') or '—'} · {l['estado']} — {l.get('resumen') or ''}")
    w("")

w("## 5. Buyer personas, modelos y escalera\n")
for b in BUYER_PERSONAS:
    w(f"- **{b['id']} · {b['nombre']}** — {b['modelo']} ({b['modelo_nombre']}), {b['niveles']}. Ruta: {b['oferta']}")
w("\n| # | Peldaño | Modelo | Nivel | Precio | Estado |\n|---:|---|---|---|---|---|")
for e in ESCALERA:
    w(f"| {e['peldano']} | {e['nombre']} | {e['modelo']} | {e['nivel']} | {e['precio']} | {e['estado']} |")
w("\n## 6. Palabras clave (anzuelos)\n")
for k in PALABRAS_CLAVE:
    w(f"- **{k['palabra']}** → {k['recurso']} ({k['pilar']}, {k['nivel']})")
w("\n## 7. Plan de pruebas R1-R3\n")
for s in PLAN_PRUEBAS:
    w(f"- **{s['semana']}** ({s['foco']}): {' · '.join(s['secciones'])}")

out = BASE / "05_entregables/BASE_CONOCIMIENTO_AGENTICOS.md"
out.write_text("\n".join(L) + "\n")
print("OK", out)
