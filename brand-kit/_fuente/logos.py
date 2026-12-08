"""Genera los logos vectoriales de AgenticOS (texto convertido a trazos).

Uso: venv/bin/python logos.py <carpeta_salida>
"""
import sys, os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
FONTS = os.path.join(os.path.dirname(__file__), "fonts")

C = dict(negro="#070B0B", grafito="#111817", blanco="#F5F7F4", verde="#2EF59B", cristal="#C3F7E6",
         esmeralda="#0B7A4B", niebla="#8E9C98", gris_claro="#5E6B67")


class Face:
    def __init__(self, path, wght):
        raw = open(path, "rb").read()
        self.hbface = hb.Face(raw)
        self.hbfont = hb.Font(self.hbface)
        self.hbfont.set_variations({"wght": wght})
        tt = TTFont(path)
        self.tt = instantiateVariableFont(tt, {"wght": wght, **({"opsz": 32} if "opsz" in [a.axisTag for a in tt["fvar"].axes] else {})})
        self.upem = self.tt["head"].unitsPerEm
        self.gs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()

    def run(self, text, size, tracking=0.0):
        """Devuelve [(glyph, x, y)] en px y el avance total. tracking en em."""
        buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
        hb.shape(self.hbfont, buf, {"kern": True, "liga": True})
        s = size / self.upem; x = 0.0; out = []
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            out.append((self.order[info.codepoint], x + pos.x_offset * s, pos.y_offset * s, info.cluster))
            x += pos.x_advance * s + tracking * size
        return out, x - tracking * size

    def path(self, glyphs, size, ox, baseline, only=None):
        s = size / self.upem; pen = SVGPathPen(self.gs)
        for name, x, y, cl in glyphs:
            if only and not only(cl): continue
            tp = TransformPen(pen, (s, 0, 0, -s, ox + x, baseline - y))
            self.gs[name].draw(tp)
        return pen.getCommands()

    def cap_height(self, size):
        return self.tt["OS/2"].sCapHeight * size / self.upem

    def ink_bounds(self, glyphs, size):
        bp = BoundsPen(self.gs); s = size / self.upem
        for name, x, y, cl in glyphs:
            self.gs[name].draw(TransformPen(bp, (s, 0, 0, -s, x, -y)))
        return bp.bounds  # xmin, ymin, xmax, ymax (y hacia abajo, base 0)


DISPLAY = Face(os.path.join(FONTS, "InterTight.ttf"), 800)
TEXTF = Face(os.path.join(FONTS, "Inter.ttf"), 600)

PALETTES = {
    # nombre: (Agentic, OS, descriptor, isotipo)
    "color-sobre-oscuro": (C["blanco"], C["verde"], C["niebla"], "dark"),
    "color-sobre-claro": (C["negro"], C["esmeralda"], C["gris_claro"], "light"),
    "negro": (C["negro"], C["negro"], C["negro"], "mono:" + C["negro"]),
    "blanco": (C["blanco"], C["blanco"], C["blanco"], "mono:" + C["blanco"]),
}


def iso(kind, x, y, s):
    """Isotipo «Nodo»: placa + anillo (la O de OS) + conexión + nodo. Diseñado en 120×120."""
    k = s / 120
    g = f'<g transform="translate({x:.2f} {y:.2f}) scale({k:.5f})">'
    if kind == "dark":
        g += (f'<rect x="3" y="3" width="114" height="114" rx="32" fill="{C["grafito"]}" stroke="{C["verde"]}" stroke-opacity=".4" stroke-width="3"/>'
              f'<circle cx="47" cy="60" r="21" fill="none" stroke="{C["verde"]}" stroke-width="9"/>'
              f'<path d="M68 60H84" stroke="{C["verde"]}" stroke-width="5" stroke-linecap="round"/>'
              f'<circle cx="91" cy="60" r="9" fill="{C["cristal"]}"/>')
    elif kind == "light":
        g += (f'<rect x="3" y="3" width="114" height="114" rx="32" fill="{C["blanco"]}" stroke="{C["esmeralda"]}" stroke-opacity=".4" stroke-width="3"/>'
              f'<circle cx="47" cy="60" r="21" fill="none" stroke="{C["esmeralda"]}" stroke-width="9"/>'
              f'<path d="M68 60H84" stroke="{C["esmeralda"]}" stroke-width="5" stroke-linecap="round"/>'
              f'<circle cx="91" cy="60" r="9" fill="{C["negro"]}"/>')
    else:  # mono: una tinta, sin placa
        col = kind.split(":")[1]
        g += (f'<circle cx="47" cy="60" r="21" fill="none" stroke="{col}" stroke-width="9"/>'
              f'<path d="M68 60H84" stroke="{col}" stroke-width="5" stroke-linecap="round"/>'
              f'<circle cx="91" cy="60" r="9" fill="{col}"/>')
    return g + "</g>"


def wordmark(x, baseline, size, ca, cos):
    glyphs, w = DISPLAY.run("AgenticOS", size, tracking=-0.035)
    split = "AgenticOS".index("O")
    d1 = DISPLAY.path(glyphs, size, x, baseline, only=lambda c: c < split)
    d2 = DISPLAY.path(glyphs, size, x, baseline, only=lambda c: c >= split)
    return f'<path fill="{ca}" d="{d1}"/><path fill="{cos}" d="{d2}"/>', w, DISPLAY.ink_bounds(glyphs, size)


def descriptor(x, baseline, size, col):
    glyphs, w = TEXTF.run("BY SOFTVIBES", size, tracking=0.32)
    return f'<path fill="{col}" d="{TEXTF.path(glyphs, size, x, baseline)}"/>', w


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">'
            f'<title>{title}</title>{body}</svg>\n')


def build(layout, pal):
    ca, cos, cdesc, ikind = PALETTES[pal]
    F = 200  # tamaño de fuente base del logotipo
    cap = DISPLAY.cap_height(F)
    pad = round(cap * 0.5)  # aire alrededor dentro del archivo (el área de protección real = X, ver manual)
    if layout == "isotipo":
        S = 512
        body = iso(ikind if not ikind.startswith("mono") else ikind, 0, 0, S)
        return svg(S, S, body, "AgenticOS — isotipo")
    if layout in ("horizontal", "horizontal-by"):
        isz = cap * 1.62  # el isotipo mide ~1.6 veces la altura de mayúscula
        gap = F * 0.32 * 0.5
        wm_x = pad + isz + gap
        top = pad
        base = top + isz / 2 + cap / 2  # palabra centrada ópticamente con la placa
        body_wm, w, b = wordmark(wm_x, base, F, ca, cos)
        body = iso(ikind, pad, top, isz) + body_wm
        right = wm_x + b[2]
        H = top + isz + pad
        if layout == "horizontal-by":
            ds = F * 0.17
            dbody, dw = descriptor(wm_x + F * 0.02, base + ds * 2.6, ds, cdesc)
            body += dbody
            H = max(H, base + ds * 2.6 + pad)
            right = max(right, wm_x + dw)
        return svg(right + pad, H, body, "AgenticOS by Softvibes — logotipo horizontal")
    if layout in ("vertical", "vertical-by"):
        glyphs, w = DISPLAY.run("AgenticOS", F, tracking=-0.035)
        b = DISPLAY.ink_bounds(glyphs, F)
        inkw = b[2] - b[0]
        isz = cap * 2.4
        W = inkw + pad * 2
        top = pad
        base = top + isz + cap * 0.55 + cap
        x = (W - inkw) / 2 - b[0]
        body_wm, _, _ = wordmark(x, base, F, ca, cos)
        body = iso(ikind, (W - isz) / 2, top, isz) + body_wm
        H = base + pad
        if layout == "vertical-by":
            ds = F * 0.17
            dg, dw = TEXTF.run("BY SOFTVIBES", ds, tracking=0.32)
            dbody, _ = descriptor((W - dw) / 2, base + ds * 2.6, ds, cdesc)
            body += dbody
            H = base + ds * 2.6 + pad
        return svg(W, H, body, "AgenticOS by Softvibes — logotipo vertical")
    if layout in ("logotipo", "logotipo-by"):
        glyphs, w = DISPLAY.run("AgenticOS", F, tracking=-0.035)
        b = DISPLAY.ink_bounds(glyphs, F)
        x = pad - b[0]
        base = pad + cap
        body, _, _ = wordmark(x, base, F, ca, cos)
        W = b[2] - b[0] + pad * 2
        H = base + pad
        if layout == "logotipo-by":
            ds = F * 0.17
            dbody, dw = descriptor(x + F * 0.02, base + ds * 2.6, ds, cdesc)
            body += dbody
            H = base + ds * 2.6 + pad
            W = max(W, x + dw + pad)
        return svg(W, H, body, "AgenticOS — logotipo")


made = []
for layout in ["horizontal", "horizontal-by", "vertical", "vertical-by", "logotipo", "logotipo-by", "isotipo"]:
    for pal in PALETTES:
        name = f"agenticos-{layout}-{pal}.svg"
        open(os.path.join(OUT, name), "w").write(build(layout, pal))
        made.append(name)
print(len(made), "SVG")
