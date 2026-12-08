"""Genera las piezas del kit de redes (HTML -> PNG con Chrome headless).
Uso: python3 generar.py   (desde cualquier carpeta)"""
import os, subprocess, pathlib
BASE = pathlib.Path(__file__).resolve().parent
OUT = BASE.parent / "png"; HTML = BASE / "html"; HTML.mkdir(exist_ok=True); OUT.mkdir(exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

MARK = '''<svg viewBox="0 0 120 120" width="{s}" height="{s}"><circle cx="47" cy="60" r="21" fill="none" stroke="#2EF59B" stroke-width="10"/><path d="M68 60H84" stroke="#2EF59B" stroke-width="6" stroke-linecap="round"/><circle cx="91" cy="60" r="10" fill="#C3F7E6"/></svg>'''

CSS = '''@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:%(w)dpx;height:%(h)dpx;overflow:hidden;background:#070B0B;color:#F5F7F4;font-family:Inter,sans-serif}
.f{position:relative;width:100%%;height:100%%;overflow:hidden;
 background:radial-gradient(ellipse at 85%% 0%%,rgba(46,245,155,.16),transparent 55%%),radial-gradient(ellipse at 0%% 100%%,rgba(46,245,155,.08),transparent 50%%),#070B0B}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(46,245,155,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(46,245,155,.05) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse at center,#000 30%%,transparent 80%%)}
.d{font-family:'Inter Tight',sans-serif;font-weight:900;letter-spacing:-.035em;line-height:.95}
.v{color:#2EF59B}.m{color:#8E9C98}.c{color:#C3F7E6}
.pill{display:inline-block;border:2px solid rgba(46,245,155,.5);color:#2EF59B;border-radius:999px;padding:10px 26px;font-weight:700;font-size:26px;letter-spacing:.04em;text-transform:uppercase}
.brand{display:flex;align-items:center;gap:14px;font-family:'Inter Tight';font-weight:800;font-size:30px;letter-spacing:-.01em}
.brand small{font-family:Inter;font-weight:500;color:#8E9C98;font-size:22px}
.num{font-family:'Inter Tight';font-weight:900;color:#2EF59B}
.card{background:#111817;border:1.5px solid #25302E;border-radius:28px}
.mono{font-family:ui-monospace,Menlo,monospace}
'''

def page(name, w, h, body):
    p = HTML / f"{name}.html"
    p.write_text(f"<!doctype html><meta charset=utf-8><style>{CSS % {'w':w,'h':h}}</style><div class=f><div class=grid></div>{body}</div>", encoding="utf-8")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    f"--window-size={w},{h}", "--virtual-time-budget=8000", f"--screenshot={OUT / (name + '.png')}", p.as_uri()],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print("ok", name)

BR = f'<div class=brand>{MARK.format(s=54)}AgenticOS <small>by Softvibes</small></div>'

# 1. Foto de perfil (contenido dentro del círculo central)
page("01_perfil_1080", 1080, 1080, f'''<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
<div style="width:760px;height:760px;border-radius:50%;background:#111817;border:4px solid rgba(46,245,155,.45);display:flex;align-items:center;justify-content:center">{MARK.format(s=600)}</div></div>''')

# 2. Portada de Facebook 1640x624 (texto en la zona segura central)
page("02_portada_facebook_1640x624", 1640, 624, f'''<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1120px;text-align:center">
<div class=pill style="font-size:22px;padding:8px 22px">Comunidad de IA aplicada · México</div>
<div class=d style="font-size:104px;margin-top:22px">Menos prompts,<br><span class=v>más sistemas.</span></div>
<div style="font-size:30px;margin-top:22px;color:#C9D1CE">Agentes de IA trabajando en tu negocio, <b class=c>con reglas y revisión humana</b>.</div>
<div style="margin-top:22px;font-size:24px;font-weight:700;letter-spacing:.06em" class=v>TALLER GRATIS EN VIVO · 15-DIC · 19:00 CDMX · AGENTICOS.CLUB</div></div>''')

# 3. Portadas de historias destacadas (1080x1920, icono en el centro)
ICONS = {
 "empieza": '<path d="M30 70 L60 40 L90 70" /><path d="M60 40 V95"/>',
 "taller": '<rect x="22" y="30" width="76" height="62" rx="10"/><path d="M22 48 H98"/><path d="M42 22 V38 M78 22 V38"/><circle cx="60" cy="70" r="7" fill="#2EF59B"/>',
 "agentes": '<circle cx="60" cy="60" r="16"/><circle cx="26" cy="32" r="9"/><circle cx="96" cy="34" r="9"/><circle cx="60" cy="100" r="9"/><path d="M48 50 L33 38 M72 50 L88 40 M60 76 V91"/>',
 "comunidad": '<circle cx="42" cy="48" r="13"/><circle cx="80" cy="48" r="13"/><path d="M18 94 C20 74 64 74 66 94"/><path d="M58 80 C66 72 100 72 104 94"/>',
 "fundadores": '<path d="M60 18 L70 46 L100 46 L76 64 L85 94 L60 76 L35 94 L44 64 L20 46 L50 46 Z"/>',
}
for i, (k, d) in enumerate(ICONS.items(), 1):
    page(f"03_destacada_{i}_{k}", 1080, 1920, f'''<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
<div style="width:620px;height:620px;border-radius:50%;background:#111817;border:4px solid rgba(46,245,155,.45);display:flex;align-items:center;justify-content:center">
<svg viewBox="0 0 120 120" width="330" height="330" fill="none" stroke="#2EF59B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">{d}</svg></div></div>''')

# 4. Imagen tipográfica «Menos prompts, más sistemas» (4:5)
page("04_post_menos_prompts_1080x1350", 1080, 1350, f'''<div style="position:absolute;left:90px;top:90px">{BR}</div>
<div style="position:absolute;left:90px;right:90px;top:330px">
<div class=d style="font-size:150px">Menos<br>prompts,<br><span class=v>más<br>sistemas.</span></div>
<div style="font-size:38px;margin-top:50px;color:#C9D1CE;line-height:1.35">Primero la tarea. Después el agente.<br><b class=c>Lo sensible lo apruebas tú.</b></div></div>
<div style="position:absolute;left:90px;bottom:80px;font-size:26px;font-weight:700;letter-spacing:.06em" class=v>AGENTICOS.CLUB</div>''')

# 5. Carrusel «Taller gratis 15-dic» (7 láminas, 4:5)
def slide(name, n, total, inner, cta=False):
    page(name, 1080, 1350, f'''<div style="position:absolute;left:80px;top:80px">{BR}</div>
<div style="position:absolute;right:80px;top:96px;font-size:26px;font-weight:700" class=m>{n:02d}/{total:02d}</div>
<div style="position:absolute;left:80px;right:80px;top:300px">{inner}</div>
<div style="position:absolute;left:80px;bottom:76px;font-size:24px;font-weight:700;letter-spacing:.06em" class=m>{"AGENTICOS.CLUB/TALLER" if not cta else ""}</div>
{"" if n==total else '<div style="position:absolute;right:80px;bottom:66px;font-size:46px" class=v>→</div>'}''')

T = [
 '<div class=pill>Taller gratis en vivo</div><div class=d style="font-size:118px;margin-top:40px">De preguntarle a la IA a <span class=v>ponerla a trabajar.</span></div><div style="font-size:40px;margin-top:50px;font-weight:600">15 de diciembre · 19:00 CDMX <span class=m>(20:00 Cancún)</span></div><div style="font-size:30px;margin-top:14px" class=m>90 minutos · con Chris y Roger</div>',
 '<div class=d style="font-size:104px">Ya usas ChatGPT.</div><div class=d style="font-size:104px;margin-top:30px" >Pero sigues haciendo <span class=v>tú todo el trabajo.</span></div><div style="font-size:36px;margin-top:60px;color:#C9D1CE;line-height:1.4">Preguntarle a la IA ahorra minutos.<br>Delegarle una tarea con reglas ahorra horas.</div>',
 '<div class=num style="font-size:160px">01</div><div class=d style="font-size:92px;margin-top:20px">3 tareas de tu semana que <span class=v>un agente puede hacer</span> por ti.</div><div style="font-size:34px;margin-top:50px" class=m>Cómo elegir una tarea pequeña que puedas comprobar.</div>',
 '<div class=num style="font-size:160px">02</div><div class=d style="font-size:92px;margin-top:20px">Cómo darle instrucciones y <span class=v>revisar lo que entrega.</span></div><div style="font-size:34px;margin-top:50px" class=m>Contexto, encargo claro y criterio de «buen resultado».</div>',
 '<div class=num style="font-size:160px">03</div><div class=d style="font-size:92px;margin-top:20px">Cuándo <span class=v>NO</span> usar IA.</div><div style="font-size:38px;margin-top:50px;color:#C9D1CE;line-height:1.4">Y qué revisa siempre una persona antes de enviar, publicar, gastar o borrar.</div>',
 '<div class=pill>En vivo</div><div class=d style="font-size:104px;margin-top:40px">Armamos un agente sencillo <span class=v>paso a paso.</span></div><div style="font-size:36px;margin-top:50px;color:#C9D1CE;line-height:1.4">Y sales con una tarea delegada antes de que termine el taller.</div>',
 '<div class=d style="font-size:130px">Reserva <span class=v>gratis.</span></div><div class=card style="margin-top:60px;padding:44px 50px"><div style="font-size:30px" class=m>Regístrate en</div><div class=d style="font-size:72px;margin-top:10px" >agenticos.club<span class=v>/taller</span></div><div style="font-size:30px;margin-top:24px;color:#C9D1CE">El enlace de la sesión llega por el grupo de WhatsApp.</div></div><div style="font-size:32px;margin-top:44px" class=c>O comenta <b class=v>TALLER</b> y te lo mandamos.</div>',
]
for i, t in enumerate(T, 1):
    slide(f"05_carrusel_taller_{i:02d}", i, len(T), t, cta=(i == len(T)))

# 6. Carrusel «Primero la tarea, después el agente» (basado en el curso de Skool «Aprende a trabajar con tu asistente»)
P = [
 '<div class=pill>Guía rápida · 4 pasos</div><div class=d style="font-size:124px;margin-top:40px">Primero la tarea.<br><span class=v>Después el agente.</span></div><div style="font-size:36px;margin-top:50px;color:#C9D1CE;line-height:1.4">Cómo hacerle a la IA un encargo que puedas comprobar. Guárdalo para tu próxima tarea.</div>',
 '<div class=num style="font-size:150px">1</div><div class=d style="font-size:96px;margin-top:10px">Elige un reto <span class=v>concreto.</span></div><div style="font-size:34px;margin-top:44px;color:#C9D1CE;line-height:1.45">«Ayúdame con mi negocio» deja demasiadas preguntas abiertas.<br><br><b class=c>«Resume estas notas y separa las decisiones de las preguntas pendientes»</b> sí se puede revisar.</div>',
 '<div class=num style="font-size:150px">2</div><div class=d style="font-size:96px;margin-top:10px">Dale <span class=v>contexto.</span></div><div style="font-size:34px;margin-top:44px;color:#C9D1CE;line-height:1.45">Qué está pasando, qué ya sabes y qué falta.<br><br>Para practicar, cambia nombres, cifras y datos privados por <b class=c>datos inventados</b>.</div>',
 '<div class=num style="font-size:150px">3</div><div class=d style="font-size:88px;margin-top:10px">Hazle un <span class=v>encargo claro.</span></div><div class="card mono" style="margin-top:40px;padding:36px 40px;font-size:27px;line-height:1.55;color:#C9D1CE">Mi reto es: ___<br>Contexto (ficticio): ___<br>Necesito que prepares: ___<br>Debe cumplir: ___<br><span class=v>Si falta información, pregúntame. No inventes datos.</span><br><span class=v>Muéstrame primero tu plan.</span></div>',
 '<div class=num style="font-size:150px">4</div><div class=d style="font-size:88px;margin-top:10px">Revisa y <span class=v>vuelve a probar.</span></div><div style="font-size:33px;margin-top:40px;color:#C9D1CE;line-height:1.7">✓ ¿Usó solo los datos que le diste?<br>✓ ¿Separa hechos, supuestos y preguntas?<br>✓ ¿Respetó lo que no debía hacer?<br>✓ Pide una 2.ª versión con <b class=c>una</b> corrección.</div>',
 '<div class=d style="font-size:104px">Lo sensible <span class=v>lo apruebas tú.</span></div><div style="font-size:34px;margin-top:44px;color:#C9D1CE;line-height:1.45">Nada de enviar, publicar, gastar o borrar sin tu visto bueno.</div><div class=card style="margin-top:56px;padding:40px 46px"><div style="font-size:30px" class=m>Practícalo gratis en la comunidad</div><div class=d style="font-size:60px;margin-top:10px">skool.com/<span class=v>agenticos</span></div><div style="font-size:28px;margin-top:20px" class=c>Comenta AGENTES y te mandamos la guía.</div></div>',
]
for i, t in enumerate(P, 1):
    slide(f"06_carrusel_primero_la_tarea_{i:02d}", i, len(P), t, cta=True)
