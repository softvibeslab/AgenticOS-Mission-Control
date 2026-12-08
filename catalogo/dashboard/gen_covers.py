#!/usr/bin/env python3
"""Genera las portadas por mundo (SVG 1280x720) con el lenguaje del brandbook:
negro sistema, retícula acero, placas de cristal, línea de conexión verde que
termina en nodo, piso de luz. Sin texto (regla del brandbook)."""
import os

OUT = os.path.join(os.path.dirname(__file__), 'public', 'covers')
os.makedirs(OUT, exist_ok=True)

HEAD = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
<defs>
  <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
    <path d="M56 0H0V56" fill="none" stroke="#25302E" stroke-width="1" opacity="0.55"/>
  </pattern>
  <radialGradient id="floor" cx="50%" cy="100%" r="75%">
    <stop offset="0%" stop-color="#2EF59B" stop-opacity="0.22"/>
    <stop offset="45%" stop-color="#2EF59B" stop-opacity="0.07"/>
    <stop offset="100%" stop-color="#2EF59B" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#18201E"/>
    <stop offset="100%" stop-color="#0C1210"/>
  </linearGradient>
  <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="6" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="softglow" x="-80%" y="-80%" width="260%" height="260%">
    <feGaussianBlur stdDeviation="12" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<rect width="1280" height="720" fill="#070B0B"/>
<rect width="1280" height="720" fill="url(#grid)"/>
<rect width="1280" height="720" fill="url(#floor)"/>
'''
TAIL = '</svg>'

V = '#2EF59B'      # verde agente
C = 'rgba(195,247,230,0.35)'  # cristal borde
N = '#8E9C98'      # niebla

def plate(x, y, w, h, r=22, glowing=False):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="url(#plate)" stroke="{C}" stroke-width="1.5"/>'
    if glowing:
        s += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="none" stroke="{V}" stroke-width="1.5" opacity="0.55" filter="url(#glow)"/>'
    return s

def node(x, y, r=7):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{V}" filter="url(#softglow)"/>'

def line(d):
    return f'<path d="{d}" fill="none" stroke="{V}" stroke-width="3" stroke-linecap="round" filter="url(#glow)"/>'

def ring_check(cx, cy, r=46):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{V}" stroke-width="6" filter="url(#glow)"/>'
            f'<path d="M{cx-r*0.42} {cy} l{r*0.3} {r*0.3} l{r*0.55} {-r*0.6}" fill="none" stroke="{V}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>')

def bars(x, y, w=120, rows=3, gap=22):
    out = ''
    for i in range(rows):
        wi = w if i % 2 == 0 else w * 0.62
        out += f'<rect x="{x}" y="{y+i*gap}" width="{wi}" height="9" rx="4.5" fill="{N}" opacity="0.75"/>'
    return out

M = {}

# contexto — tarjeta con grafo saliendo de ella
M['contexto'] = (
    plate(430, 220, 300, 200, glowing=True)
    + f'<rect x="465" y="258" width="64" height="64" rx="12" fill="#25302E" stroke="{C}"/>'
    + bars(555, 270, 130)
    + line('M730 320 C 820 320 820 230 900 230') + node(900, 230)
    + line('M730 350 C 830 350 830 440 910 440') + node(910, 440)
    + line('M900 230 C 960 230 980 300 1030 330') + node(1030, 330, 6)
    + line('M910 440 C 970 440 985 380 1030 340')
    + plate(860, 195, 80, 70, 16) + plate(870, 405, 80, 70, 16)
)

# comunicacion — tres placas convergen en una bandeja
M['comunicacion'] = (
    plate(330, 150, 180, 110, 18) + bars(360, 185, 90, 2)
    + plate(330, 310, 180, 110, 18) + bars(360, 345, 90, 2)
    + plate(330, 470, 180, 110, 18) + bars(360, 505, 90, 2)
    + line('M510 205 C 620 205 640 330 760 345')
    + line('M510 365 C 600 365 640 350 760 355')
    + line('M510 525 C 620 525 640 380 760 365')
    + node(762, 355, 8)
    + plate(770, 250, 300, 210, 26, glowing=True)
    + f'<path d="M810 330 h220 v90 a14 14 0 0 1 -14 14 h-192 a14 14 0 0 1 -14 -14 z" fill="#0C1210" stroke="{C}" stroke-width="1.5"/>'
    + f'<path d="M810 330 l110 62 l110 -62" fill="none" stroke="{V}" stroke-width="3" stroke-linecap="round" filter="url(#glow)"/>'
)

# contenido — placas apiladas saliendo de un portal
M['contenido'] = (
    f'<rect x="840" y="140" width="280" height="420" rx="18" fill="#0A0F0E" stroke="{V}" stroke-width="3" filter="url(#glow)" opacity="0.9"/>'
    + f'<rect x="868" y="168" width="224" height="392" rx="12" fill="#070B0B" stroke="{C}" stroke-width="1"/>'
    + plate(610, 330, 240, 150, 20) + bars(645, 370, 120)
    + plate(480, 280, 240, 150, 20, glowing=True) + bars(515, 320, 120)
    + plate(350, 230, 240, 150, 20) + bars(385, 270, 120)
    + line('M850 400 C 900 400 920 380 960 360') + node(960, 360)
)

# ventas — embudo de placas que termina en palomita
M['ventas'] = (
    plate(360, 150, 250, 92, 18) + bars(395, 178, 130, 2)
    + plate(405, 290, 200, 86, 18) + bars(440, 316, 100, 2)
    + plate(450, 424, 150, 80, 18) + bars(485, 450, 70, 2)
    + line('M610 196 C 740 196 760 290 790 330')
    + line('M605 333 C 700 333 740 335 788 342')
    + line('M600 464 C 720 464 760 400 790 355')
    + node(792, 344, 8)
    + plate(800, 260, 220, 180, 24, glowing=True)
    + ring_check(910, 350, 52)
)

# operacion — engranes/placas en cadena con palomita final
M['operacion'] = (
    plate(330, 290, 190, 130, 20) + f'<circle cx="425" cy="355" r="34" fill="none" stroke="{N}" stroke-width="7" opacity="0.8"/><circle cx="425" cy="355" r="10" fill="{N}" opacity="0.8"/>'
    + line('M520 355 H 590') + node(592, 355, 6)
    + plate(600, 290, 190, 130, 20, glowing=True) + f'<rect x="648" y="326" width="94" height="14" rx="7" fill="{V}" opacity="0.85"/><rect x="648" y="352" width="60" height="14" rx="7" fill="{N}" opacity="0.7"/><rect x="648" y="378" width="76" height="14" rx="7" fill="{N}" opacity="0.5"/>'
    + line('M790 355 H 860') + node(862, 355, 6)
    + plate(870, 290, 190, 130, 20) + ring_check(965, 355, 38)
)

# aprendizaje — escalera de placas que sube al anillo
M['aprendizaje'] = (
    plate(330, 470, 200, 110, 18)
    + plate(560, 370, 200, 110, 18)
    + plate(790, 270, 200, 110, 18, glowing=True)
    + line('M530 520 C 580 520 560 430 610 425') + node(612, 425, 6)
    + line('M760 420 C 810 420 790 330 840 325') + node(842, 325, 6)
    + line('M990 320 C 1040 320 1030 240 1070 220')
    + ring_check(1080, 185, 44)
    + bars(362, 505, 100, 2) + bars(592, 405, 100, 2) + bars(822, 305, 100, 2)
)

for mundo, body in M.items():
    with open(os.path.join(OUT, f'{mundo}.svg'), 'w') as fh:
        fh.write(HEAD + body + TAIL)
    print('ok', mundo)
