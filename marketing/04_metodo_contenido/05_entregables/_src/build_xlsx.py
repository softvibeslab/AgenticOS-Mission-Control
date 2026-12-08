# -*- coding: utf-8 -*-
"""Genera MATRIZ_CONTENIDO_AGENTICOS.xlsx a partir de la plantilla de LCSOLARTE (sus 4 hojas tal cual) + hojas de apoyo."""
import copy, json, os, sys
from pathlib import Path
import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

sys.path.insert(0, os.path.dirname(__file__))
from estrategia import PILARES, BUYER_PERSONAS, ESCALERA, NIVELES, TIPOS, PLAN_PRUEBAS, MARCA
import prompts as P

BASE = Path(__file__).resolve().parents[2]          # 04_metodo_contenido
PLANTILLA = BASE / "00_insumos/plantilla_matriz_lcsolarte.xlsx"
SALIDA = BASE / "05_entregables/MATRIZ_CONTENIDO_AGENTICOS.xlsx"

WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(wrap_text=True, vertical="center", horizontal="center")
H = Font(bold=True, color="FFFFFF")
HFILL = PatternFill("solid", fgColor="070B0B")
GFILL = PatternFill("solid", fgColor="2EF59B")
PFILL = ["D9FBEB", "E3F2FD", "FFF4D6", "F3E5F5"]   # un color suave por pilar
thin = Side(style="thin", color="C9D1CE")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)

SECCIONES = [(p, t) for p in PILARES for t in p["topicos"]]


def tiempo_p(s):
    return {"Imagen": "~30 min (investigación 15 + diseño 15)", "Carrusel": "~60 min (investigación 20 + diseño 40)",
            "Reels": "~90 min (guion 20 + grabación/pantalla 30 + edición 40)"}[s["formato"]]


# ---------------------------------------------------------------- hoja 1
def hoja_matriz(wb):
    ws = wb["Matriz Contenido"]
    heads = ["PILAR", "TÓPICO", "NIVEL · BUYER PERSONA", "OBJETIVO DEL PILAR", "PROMESA", "CTA DEL PILAR"]
    for i, h in enumerate(heads, 1):
        c = ws.cell(1, i, h); c.font = H; c.fill = HFILL; c.alignment = CENTER
    for k, p in enumerate(PILARES):
        r0 = 2 + 4 * k
        fill = PatternFill("solid", fgColor=PFILL[k])
        ws.cell(r0, 1, f"{p['id']} · {p['nombre']}")
        ws.cell(r0, 3, f"{p['nivel']}\n{p['bp']}")
        ws.cell(r0, 4, p["objetivo"]); ws.cell(r0, 5, p["promesa"]); ws.cell(r0, 6, p["cta_pilar"])
        for j, t in enumerate(p["topicos"]):
            ws.cell(r0 + j, 2, f"{t['id']} · {t['nombre']}\n({t['nivel']}) {t['desc']}")
        for r in range(r0, r0 + 4):
            ws.row_dimensions[r].height = 62
            for col in range(1, 7):
                c = ws.cell(r, col); c.alignment = WRAP; c.fill = fill; c.border = BOX
        ws.cell(r0, 1).font = Font(bold=True, size=12)
    for col, w in zip("ABCDEF", [22, 46, 20, 40, 34, 22]):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "B2"


# ---------------------------------------------------------------- hoja 2
def hoja_secciones_temas(wb):
    ws = wb["Secciones Temas"]
    for k, p in enumerate(PILARES):
        c0 = 1 + 4 * k
        ws.cell(1, c0, f"PILAR {p['id']} · {p['nombre'].upper()}")
        ws.cell(1, c0).alignment = CENTER; ws.cell(1, c0).font = Font(bold=True, size=12)
        for j, t in enumerate(p["topicos"]):
            col = c0 + j
            s = t["seccion"]
            ws.cell(2, col, f"TÓPICO {t['id']} · {t['nombre']}")
            ws.cell(3, col, f"SECCIÓN: {s['nombre']}\n{s['formato']} · {s['tipo']} · {s['periodicidad']}")
            for i, tema in enumerate(s["temas"]):
                ws.cell(4 + i, col, f"{i + 1}. {tema}")
            ws.cell(26, col, "SECCIONES SECUNDARIAS")
            for i, sec in enumerate(t["secundarias"]):
                ws.cell(27 + i, col, f"{sec['nombre']} ({sec['tipo']}): {sec['desc']}")
            fill = PatternFill("solid", fgColor=PFILL[k])
            for r in list(range(1, 14)) + [26, 27, 28]:
                c = ws.cell(r, col); c.alignment = WRAP if r > 3 else CENTER; c.border = BOX
                if r <= 3 or r == 26: c.fill = fill
            ws.cell(3, col).font = Font(bold=True)
            ws.column_dimensions[get_column_letter(col)].width = 34
    ws.row_dimensions[2].height = 34; ws.row_dimensions[3].height = 48
    for r in range(4, 14): ws.row_dimensions[r].height = 44
    for r in (27, 28): ws.row_dimensions[r].height = 44
    ws.freeze_panes = "A4"


# ---------------------------------------------------------------- hoja 3
def hoja_iteracion(wb):
    ws = wb["Iteración Secciones"]
    for k, (p, t) in enumerate(SECCIONES):
        r = 3 + 3 * k
        s = t["seccion"]
        ws.cell(r, 1, f"{s['nombre']}\n({p['id']} · {t['id']})")
        ws.cell(r, 2, s["formato"])
        ws.cell(r, 3, f"{s['tipo']} {TIPOS[s['tipo']][0]} — {s['plantilla']}")
        for i in range(3):
            ws.cell(r + i, 4, s["temas"][i])
            ws.cell(r + i, 4).alignment = WRAP
        ws.cell(r, 8, "No Empezada")
        for i in range(3):
            ws.row_dimensions[r + i].height = 40
        for col in (1, 3):
            ws.cell(r, col).alignment = WRAP
    for col, w in zip("ABCDEFGH", [26, 12, 60, 46, 6, 12, 14, 16]):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "B3"


# ---------------------------------------------------------------- hoja 4 (se replica el bloque de 5 secciones hacia abajo)
def hoja_seguimiento(wb):
    ws = wb["Seguimiento a Temas"]
    ALTO = 41                        # filas 2..40 = un bloque de 5 secciones
    bandas = (len(SECCIONES) + 4) // 5
    merges = [m for m in ws.merged_cells.ranges if m.min_row >= 2 and m.max_row <= 40]
    dvs = list(ws.data_validations.dataValidation)
    for b in range(1, bandas):
        off = ALTO * b
        for r in range(2, 41):
            ws.row_dimensions[r + off].height = ws.row_dimensions[r].height
            for c in range(2, 31):
                src = ws.cell(r, c); dst = ws.cell(r + off, c)
                if isinstance(src, openpyxl.cell.cell.MergedCell):
                    continue
                dst.value = src.value
                if src.has_style:
                    dst._style = copy.copy(src._style)
        for m in merges:
            ws.merge_cells(start_row=m.min_row + off, start_column=m.min_col, end_row=m.max_row + off, end_column=m.max_col)
        for dv in dvs:
            new = DataValidation(type=dv.type, formula1=dv.formula1, allow_blank=True)
            rngs = []
            for rg in str(dv.sqref).split():
                a, _, z = rg.partition(":")
                def shift(ref):
                    col = "".join(ch for ch in ref if ch.isalpha()); row = int("".join(ch for ch in ref if ch.isdigit()))
                    return f"{col}{row + off}"
                rngs.append(shift(a) + (":" + shift(z) if z else ""))
            new.sqref = openpyxl.worksheet.cell_range.MultiCellRange(" ".join(rngs))
            ws.add_data_validation(new)
    cols = [2, 8, 14, 20, 26]          # B, H, N, T, Z
    for k, (p, t) in enumerate(SECCIONES):
        s = t["seccion"]
        off = ALTO * (k // 5); c = cols[k % 5]
        ws.cell(2 + off, c + 1, f"{s['nombre']} ({p['id']} · {t['id']})")
        ws.cell(3 + off, c + 1, s["periodicidad"])
        ws.cell(4 + off, c + 1, "Media de R1-R3 (llenar tras la prueba)")
        ws.cell(6 + off, c + 1, tiempo_p(s))
        for i, tema in enumerate(s["temas"]):
            ws.cell(8 + off + i, c, tema)
            ws.cell(8 + off + i, c).alignment = WRAP
    for c in range(2, 31):
        letter = get_column_letter(c)
        if ws.column_dimensions[letter].width in (None, 13.0) or True:
            ws.column_dimensions[letter].width = max(ws.column_dimensions[letter].width or 10, 12)


# ---------------------------------------------------------------- hojas de apoyo
def tabla(ws, cabeceras, filas, anchos=None):
    for i, h in enumerate(cabeceras, 1):
        c = ws.cell(1, i, h); c.font = H; c.fill = HFILL; c.alignment = CENTER
    for r, fila in enumerate(filas, 2):
        for i, v in enumerate(fila, 1):
            c = ws.cell(r, i, v); c.alignment = WRAP; c.border = BOX
    if anchos:
        for i, w in enumerate(anchos, 1):
            ws.column_dimensions[get_column_letter(i)].width = w
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(cabeceras))}{len(filas) + 1}"


def hojas_apoyo(wb):
    # Banco de temas
    ws = wb.create_sheet("Banco de Temas")
    filas = []
    for p in PILARES:
        for t in p["topicos"]:
            s = t["seccion"]
            for i, tema in enumerate(s["temas"], 1):
                filas.append([p["id"], p["nombre"], t["id"], t["nombre"], s["nombre"], i, tema, s["nivel"], p["bp"], s["formato"], f"{s['tipo']} {TIPOS[s['tipo']][0]}", s["cta"], "Pendiente"])
    tabla(ws, ["Pilar", "Nombre pilar", "Tópico", "Nombre tópico", "Sección", "#", "Tema", "Nivel", "Buyer persona", "Formato", "Tipo de post", "CTA", "Estado"],
          filas, [6, 22, 7, 24, 22, 4, 60, 9, 18, 10, 26, 40, 11])
    dv = DataValidation(type="list", formula1='"Pendiente,En producción,Publicado,Descartado"', allow_blank=True)
    ws.add_data_validation(dv); dv.add(f"M2:M{len(filas) + 1}")

    # Secciones detalle
    ws = wb.create_sheet("Secciones (detalle)")
    filas = [[p["id"], t["id"], t["seccion"]["nombre"], t["seccion"]["nivel"], p["bp"], t["seccion"]["periodicidad"], t["seccion"]["formato"],
              f"{t['seccion']['tipo']} {TIPOS[t['seccion']['tipo']][0]}", t["seccion"]["plantilla"], t["seccion"]["cta"], t["seccion"]["fuente"],
              "; ".join(f"{x['nombre']} ({x['tipo']})" for x in t["secundarias"])] for p, t in SECCIONES]
    tabla(ws, ["Pilar", "Tópico", "Sección", "Nivel", "Buyer persona", "Periodicidad", "Formato", "Tipo de post", "Plantilla", "CTA", "Fuente de investigación", "Secundarias"],
          filas, [6, 7, 22, 9, 18, 22, 10, 24, 60, 36, 40, 40])

    # Prompts
    ws = wb.create_sheet("Prompts")
    filas = [["0", "Prompt maestro (pegar primero y seguir en la misma conversación)", P.prompt_maestro()]]
    for p in PILARES:
        filas.append([p["id"], f"Pilar · {p['nombre']}", P.prompt_pilar(p)])
        for t in p["topicos"]:
            filas.append([t["id"], f"Tópico · {t['nombre']}", P.prompt_topico(p, t)])
            filas.append([t["id"] + "·S", f"Sección · {t['seccion']['nombre']}", P.prompt_seccion(p, t)])
    for b in BUYER_PERSONAS:
        filas.append([b["id"], f"Buyer persona · {b['nombre']}", P.prompt_buyer(b)])
    for cod in TIPOS:
        filas.append([cod, f"Tipo de post · {TIPOS[cod][0]}", P.prompt_formato(cod)])
    tabla(ws, ["ID", "Para qué", "Prompt (copiar completo)"], filas, [8, 40, 140])
    for r in range(2, len(filas) + 2):
        ws.row_dimensions[r].height = 160

    # Buyer personas
    ws = wb.create_sheet("Buyer Personas")
    filas = [[b["id"], b["nombre"], b["modelo"] + " · " + b["modelo_nombre"], b["niveles"], b["perfil"], "\n".join("• " + x for x in b["dolores"]),
              "\n".join("• " + x for x in b["deseos"]), "\n".join("• " + x for x in b["objeciones"]), b["donde_esta"], ", ".join(b["pilares_clave"]), b["oferta"], b["mensaje"]] for b in BUYER_PERSONAS]
    tabla(ws, ["ID", "Buyer persona", "Modelo", "Niveles", "Perfil", "Dolores", "Deseos", "Objeciones", "Dónde está", "Pilares clave", "Oferta / ruta", "Mensaje central"],
          filas, [6, 26, 24, 10, 40, 44, 40, 34, 26, 10, 44, 36])
    for r in range(2, 5): ws.row_dimensions[r].height = 150

    # Niveles + escalera
    ws = wb.create_sheet("Escalera de Valor")
    filas = [[e["peldano"], e["nombre"], e["modelo"], e["nivel"], e["precio"], e["bp"], e["cta"], e["estado"]] for e in ESCALERA]
    tabla(ws, ["Peldaño", "Producto / experiencia", "Modelo", "Nivel", "Precio", "Buyer persona", "CTA", "Estado"], filas, [8, 60, 8, 9, 30, 14, 34, 28])
    r0 = len(filas) + 4
    ws.cell(r0, 1, "NIVELES DE CONCIENCIA").font = Font(bold=True, size=12)
    cab = ["Nivel", "Nombre", "Quién", "Objetivo del contenido", "Temperatura", "Estado del seguidor", "Métrica", "CTA", "Producto"]
    for i, h in enumerate(cab, 1):
        c = ws.cell(r0 + 1, i, h); c.font = H; c.fill = HFILL
    for j, n in enumerate(NIVELES):
        for i, k in enumerate(["id", "nombre", "quien", "objetivo_contenido", "temperatura", "estado_seguidor", "metrica", "cta", "producto"], 1):
            c = ws.cell(r0 + 2 + j, i, n[k]); c.alignment = WRAP; c.border = BOX

    # Plan de pruebas
    ws = wb.create_sheet("Plan de Pruebas")
    filas = []
    idx = {t["seccion"]["nombre"]: (p, t) for p, t in SECCIONES}
    for sem in PLAN_PRUEBAS:
        for nombre in sem["secciones"]:
            p, t = idx[nombre]; s = t["seccion"]
            filas.append([sem["semana"], sem["foco"], p["id"], nombre, s["formato"], s["temas"][0], s["temas"][1], s["temas"][2], s["cta"]])
    tabla(ws, ["Semana", "Foco", "Pilar", "Sección", "Formato", "R1 (día 1)", "R2 (día 2, misma hora si R1 funcionó)", "R3 (día 3)", "CTA"],
          filas, [20, 24, 6, 24, 10, 42, 42, 42, 36])

    # Tipos de post
    ws = wb.create_sheet("Tipos de Post")
    filas = [[k, v[0], v[1], v[2], v[3]] for k, v in TIPOS.items()]
    tabla(ws, ["Código", "Tipo", "Qué es", "Objetivo", "Formato"], filas, [8, 30, 60, 24, 12])

    # Referencias de anuncios
    ads_p = BASE / "03_research_ads/ads_meta.json"
    if ads_p.exists():
        a = json.load(open(ads_p)); a = a if isinstance(a, list) else a.get("anuncios", [])
        ws = wb.create_sheet("Ads Meta (referencia)")
        filas = [[x.get("pilar"), x.get("topico"), x.get("anunciante"), x.get("dias_activo"), x.get("versiones"), x.get("formato"), x.get("gancho"),
                  x.get("angulo"), x.get("oferta_precio"), x.get("cta"), x.get("destino_tipo"), x.get("nivel_conciencia"), x.get("modelo"), x.get("ad_url")] for x in a]
        tabla(ws, ["Pilar", "Tópico", "Anunciante", "Días activo", "Versiones", "Formato", "Gancho", "Ángulo", "Oferta/precio", "CTA", "Destino", "Nivel", "Modelo", "Enlace"],
              filas, [14, 18, 22, 8, 8, 10, 50, 24, 22, 16, 12, 10, 8, 40])

    # Referencias virales
    vir_p = BASE / "04_research_viral/piezas_virales.json"
    if vir_p.exists():
        v = json.load(open(vir_p)); v = v if isinstance(v, list) else (v.get("piezas") or v.get("items") or [])
        if v:
            keys = list(v[0].keys())
            ws = wb.create_sheet("Viral (referencia)")
            tabla(ws, keys, [[json.dumps(x.get(k), ensure_ascii=False) if isinstance(x.get(k), (list, dict)) else x.get(k) for k in keys] for x in v],
                  [16] * len(keys))


def main():
    wb = openpyxl.load_workbook(PLANTILLA)
    hoja_matriz(wb); hoja_secciones_temas(wb); hoja_iteracion(wb); hoja_seguimiento(wb); hojas_apoyo(wb)
    wb.save(SALIDA)
    print("OK", SALIDA)


if __name__ == "__main__":
    main()
