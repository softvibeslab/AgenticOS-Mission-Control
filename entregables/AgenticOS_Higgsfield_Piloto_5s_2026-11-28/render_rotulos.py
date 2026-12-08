from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
base = Path(__file__).parent
fonts = Path("/Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool/brand-kit/_fuente/fonts")
def font(name, size, weight):
    f = ImageFont.truetype(str(fonts / name), size)
    f.set_variation_by_axes([weight])
    return f
canvas = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
draw = ImageDraw.Draw(canvas)
title = font("InterTight.ttf", 80, 900)
label = font("Inter.ttf", 28, 600)
white = (255,255,255,255)
green = (46,245,155,255)
shadow = (7,11,11,210)
def text(pos, words, face, color):
    x,y = pos
    draw.text((x+2,y+3), words, font=face, fill=shadow, anchor="lt", stroke_width=2, stroke_fill=shadow)
    draw.text((x,y), words, font=face, fill=color, anchor="lt")
draw.rounded_rectangle((64, 78, 367, 130), radius=10, fill=(7,11,11,185))
draw.text((80,90), "Ejemplo ilustrativo", font=label, fill=white, anchor="lt")
text((64,180), "Mil herramientas.", title, white)
text((64,280), "Cero ", title, white)
x=64+draw.textlength("Cero ", font=title)
text((x,280), "tiempo.", title, green)
canvas.save(base/"ROTULOS_CLIP_02.png")
print(base/"ROTULOS_CLIP_02.png")

