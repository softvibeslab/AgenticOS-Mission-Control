"""Genera las piezas de arranque (10 de inicio + semana 8–14 dic) de AgenticOS.
HTML -> PNG con Chrome headless; los reels se arman con ffmpeg a partir de escenas PNG.
Uso:  python3 generar.py            (todo)
      python3 generar.py I04 S10    (solo esas piezas)
Los textos se editan aquí. Los copys de publicación están en ../CALENDARIO.md."""
import subprocess, pathlib, sys, shutil

BASE = pathlib.Path(__file__).resolve().parent
ROOT = BASE.parent                      # publicaciones/
HTML = BASE / "html"; HTML.mkdir(exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SOLO = set(sys.argv[1:])

MARK = '''<svg viewBox="0 0 120 120" width="{s}" height="{s}"><circle cx="47" cy="60" r="21" fill="none" stroke="#2EF59B" stroke-width="10"/><path d="M68 60H84" stroke="#2EF59B" stroke-width="6" stroke-linecap="round"/><circle cx="91" cy="60" r="10" fill="#C3F7E6"/></svg>'''

CSS = '''@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:%(w)dpx;height:%(h)dpx;overflow:hidden;background:#070B0B;color:#F5F7F4;font-family:Inter,sans-serif}
.f{position:relative;width:100%%;height:100%%;overflow:hidden;
 background:radial-gradient(ellipse at 85%% 0%%,rgba(46,245,155,.16),transparent 55%%),radial-gradient(ellipse at 0%% 100%%,rgba(46,245,155,.08),transparent 50%%),#070B0B}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(46,245,155,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(46,245,155,.05) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse at center,#000 30%%,transparent 80%%)}
.d{font-family:'Inter Tight',sans-serif;font-weight:900;letter-spacing:-.035em;line-height:.95}
.v{color:#2EF59B}.m{color:#8E9C98}.c{color:#C3F7E6}.r{color:#FF7A6B}
.pill{display:inline-block;border:2px solid rgba(46,245,155,.5);color:#2EF59B;border-radius:999px;padding:10px 26px;font-weight:700;font-size:26px;letter-spacing:.04em;text-transform:uppercase}
.pill.r{border-color:rgba(255,122,107,.55);color:#FF7A6B}
.brand{display:flex;align-items:center;gap:14px;font-family:'Inter Tight';font-weight:800;font-size:30px;letter-spacing:-.01em}
.brand small{font-family:Inter;font-weight:500;color:#8E9C98;font-size:22px}
.num{font-family:'Inter Tight';font-weight:900;color:#2EF59B}
.card{background:#111817;border:1.5px solid #25302E;border-radius:28px}
.mono{font-family:ui-monospace,Menlo,monospace}
.txt{font-size:36px;color:#C9D1CE;line-height:1.42}
.li{display:flex;gap:22px;align-items:flex-start;margin-top:26px;font-size:34px;line-height:1.35;color:#C9D1CE}
.li b{flex:none;width:52px;height:52px;border-radius:14px;background:rgba(46,245,155,.12);color:#2EF59B;display:flex;align-items:center;justify-content:center;font-family:'Inter Tight';font-weight:900;font-size:28px}
.li.no b{background:rgba(255,122,107,.12);color:#FF7A6B}
.tag{position:absolute;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#8E9C98}
'''
BR = f'<div class=brand>{MARK.format(s=54)}AgenticOS <small>by Softvibes</small></div>'


def page(path, w, h, body):
    path.parent.mkdir(parents=True, exist_ok=True)
    p = HTML / (path.parent.name + "__" + path.stem + ".html")
    p.write_text(f"<!doctype html><meta charset=utf-8><style>{CSS % {'w': w, 'h': h}}</style><div class=f><div class=grid></div>{body}</div>", encoding="utf-8")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    f"--window-size={w},{h}", "--virtual-time-budget=8000", f"--screenshot={path}", p.as_uri()],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def carrusel(carpeta, laminas, pie="AGENTICOS.CLUB", ficticio=False):
    d = ROOT / carpeta
    n = len(laminas)
    for i, inner in enumerate(laminas, 1):
        aviso = '<div class=tag style="bottom:150px">Ejemplo ilustrativo · datos ficticios</div>' if ficticio and 1 < i < n else ""
        page(d / f"{i:02d}.png", 1080, 1350, f'''<div style="position:absolute;left:80px;top:80px">{BR}</div>
<div style="position:absolute;right:80px;top:96px;font-size:26px;font-weight:700" class=m>{i:02d}/{n:02d}</div>
<div style="position:absolute;left:80px;right:80px;top:200px;bottom:200px;display:flex;flex-direction:column;justify-content:center"><div>{inner}</div></div>{aviso}
<div style="position:absolute;left:80px;bottom:76px;font-size:24px;font-weight:700;letter-spacing:.06em" class=m>{pie}</div>
{"" if i == n else '<div style="position:absolute;right:80px;bottom:66px;font-size:46px" class=v>→</div>'}''')
    print("ok", carpeta, n, "láminas")


def imagen(carpeta, inner, nombre="01.png"):
    page(ROOT / carpeta / nombre, 1080, 1350, f'''<div style="position:absolute;left:90px;top:90px">{BR}</div>
<div style="position:absolute;left:90px;right:90px;top:200px;bottom:170px;display:flex;flex-direction:column;justify-content:center"><div>{inner}</div></div>
<div style="position:absolute;left:90px;bottom:80px;font-size:26px;font-weight:700;letter-spacing:.06em" class=v>AGENTICOS.CLUB</div>''')
    print("ok", carpeta)


def vertical(path, inner, top=520, pie="AGENTICOS.CLUB", centro=True, extra=""):
    """Escena 1080x1920 (historia o escena de reel). Zona segura: 250 px arriba y abajo."""
    pos = "top:50%;transform:translateY(-50%)" if centro else f"top:{top}px"
    page(path, 1080, 1920, f'''<div style="position:absolute;left:90px;top:250px">{BR}</div>
<div style="position:absolute;left:90px;right:90px;{pos}">{inner}</div>
<div style="position:absolute;left:90px;bottom:280px;font-size:28px;font-weight:700;letter-spacing:.06em" class=v>{pie}</div>{extra}''')


def reel(carpeta, escenas, seg=2.6, ficticio=False):
    """escenas: lista de HTML (o (HTML, segundos)). Zoom lento + fundido entre escenas, 30 fps, sin audio."""
    d = ROOT / carpeta; esc = d / "_escenas"
    if esc.exists(): shutil.rmtree(esc)
    durs = []
    for i, e in enumerate(escenas, 1):
        html, t = (e if isinstance(e, tuple) else (e, seg))
        extra = '<div class=tag style="bottom:330px;font-size:26px">Ejemplo ilustrativo · datos ficticios</div>' if ficticio and 1 < i < len(escenas) else ""
        vertical(esc / f"{i:02d}.png", html, centro=True, pie="", extra=extra)
        durs.append(t)
    fps, xf = 30, 0.35
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for i, t in enumerate(durs, 1):
        cmd += ["-i", str(esc / f"{i:02d}.png")]   # un solo cuadro: zoompan genera los d cuadros
    f, prev, off = [], "0:v", 0.0
    for i, t in enumerate(durs):
        n = int((t + xf) * fps)
        f.append(f"[{i}:v]scale=1188:2112,zoompan=z='1+0.06*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1080x1920:fps={fps},setsar=1,format=yuv420p[z{i}]")
    prev = "z0"
    for i in range(1, len(durs)):
        off += durs[i - 1]
        f.append(f"[{prev}][z{i}]xfade=transition=fade:duration={xf}:offset={off:.2f}[x{i}]")
        prev = f"x{i}"
    cmd += ["-filter_complex", ";".join(f), "-map", f"[{prev}]", "-r", str(fps), "-c:v", "libx264", "-preset", "medium",
            "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(d / "reel.mp4")]
    subprocess.run(cmd, check=True)
    shutil.copy(esc / "01.png", d / "portada.png")
    print("ok", carpeta, f"reel {sum(durs):.1f}s")


def quiero(k):
    return not SOLO or k in SOLO


# ───────────────────────── 10 CONTENIDOS DE INICIO ─────────────────────────
# I01 «Menos prompts» (publicado 27-nov) · I02 «Primero la tarea» · I03 «Taller 15-dic» → ya están en ../kit_vestir_redes/png

if quiero("I04"):
    carrusel("I04_carrusel_3_niveles", [
        '<div class=pill>Mapa rápido</div><div class=d style="font-size:120px;margin-top:40px">¿En qué <span class=v>nivel de IA</span> estás?</div><div class=txt style="margin-top:50px">Aprender IA no es coleccionar prompts. Es pasar de que la IA te responda a que trabaje contigo.</div>',
        '<div class=num style="font-size:150px">1</div><div class=d style="font-size:100px;margin-top:10px">La IA <span class=v>responde.</span></div><div class=txt style="margin-top:44px">ChatGPT, Claude, Gemini.<br>Te da ideas, borradores y análisis.</div><div class=card style="margin-top:50px;padding:34px 40px;font-size:31px;line-height:1.4"><span class=m>Es como tener</span> un asesor sentado contigo.<br><span class=r>Riesgo:</span> sigues operando todo tú.</div>',
        '<div class=num style="font-size:150px">2</div><div class=d style="font-size:100px;margin-top:10px">La IA <span class=v>ejecuta.</span></div><div class=txt style="margin-top:44px">Un agente usa herramientas: abre archivos, investiga, escribe y entrega resultados.</div><div class=card style="margin-top:50px;padding:34px 40px;font-size:31px;line-height:1.4"><span class=m>Es como tener</span> un asistente que hace la tarea.<br><span class=r>Ojo:</span> necesita contexto, permisos y supervisión.</div>',
        '<div class=num style="font-size:150px">3</div><div class=d style="font-size:100px;margin-top:10px">La IA <span class=v>opera contigo.</span></div><div class=txt style="margin-top:44px">Varios agentes y automatizaciones sostienen un proceso completo: contenido, ventas, seguimiento.</div><div class=card style="margin-top:50px;padding:34px 40px;font-size:31px;line-height:1.4"><span class=m>Es como tener</span> un pequeño equipo conectado a tu operación.<br><span class=v>Regla:</span> lo sensible lo apruebas tú.</div>',
        '<div class=d style="font-size:96px">La ruta no es saltar al nivel 3.</div><div class="card mono" style="margin-top:56px;padding:44px 46px;font-size:34px;line-height:1.9">Idea <span class=v>→</span> Prompt <span class=v>→</span> Prototipo<br><span class=v>→</span> Agente <span class=v>→</span> Sistema <span class=v>→</span> <b class=v>Negocio</b></div><div class=txt style="margin-top:44px">Un paso a la vez, con una tarea que puedas comprobar.</div>',
        '<div class=d style="font-size:110px">¿En qué nivel estás <span class=v>hoy?</span></div><div class=txt style="margin-top:44px">Comenta <b class=v>1, 2 o 3</b>. Te leemos.</div><div class=card style="margin-top:56px;padding:40px 46px"><div style="font-size:30px" class=m>Taller gratis en vivo · 15-dic · 19:00 CDMX</div><div class=d style="font-size:64px;margin-top:12px">agenticos.club<span class=v>/taller</span></div></div>',
    ])

if quiero("I05"):
    T5 = [("Resumir tus reuniones", "y separar decisiones, pendientes y preguntas abiertas."),
          ("Preparar borradores de respuesta", "a las preguntas que más te repiten tus clientes. Tú apruebas antes de enviar."),
          ("Ordenar lo que entra", "correos, mensajes o prospectos: clasificarlos y decirte qué atender primero."),
          ("Armar tu reporte semanal", "a partir de tus hojas y notas, con lo que cambió y lo que falta."),
          ("Investigar antes de una llamada", "quién es el prospecto, qué hace y qué preguntarle.")]
    L = ['<div class=pill>Guárdalo 📌</div><div class=d style="font-size:112px;margin-top:40px">5 tareas de tu semana que <span class=v>un agente ya puede hacer.</span></div><div class=txt style="margin-top:46px">Tareas pequeñas, repetidas y fáciles de revisar. Por ahí se empieza.</div>']
    for i, (t, s) in enumerate(T5, 1):
        L.append(f'<div class=num style="font-size:150px">0{i}</div><div class=d style="font-size:92px;margin-top:14px">{t}</div><div class=txt style="margin-top:40px">{s}</div>')
    L.append('<div class=d style="font-size:104px">El agente prepara.<br><span class=v>Tú apruebas.</span></div><div class=txt style="margin-top:44px">Nada sale a un cliente, se paga o se borra sin tu visto bueno.</div><div class=card style="margin-top:56px;padding:40px 46px"><div style="font-size:30px" class=m>Te enseñamos a delegar la primera, en vivo</div><div class=d style="font-size:64px;margin-top:12px">agenticos.club<span class=v>/taller</span></div><div style="font-size:28px;margin-top:18px" class=c>Comenta TALLER y te mandamos el enlace.</div></div>')
    carrusel("I05_carrusel_5_tareas", L)

if quiero("I06"):
    imagen("I06_imagen_cuando_no_usar_ia", '''<div class="pill r">Criterio</div><div class=d style="font-size:118px;margin-top:36px">Cuándo <span class=r>NO</span><br>usar IA.</div>
<div class="li no"><b>✕</b><span>Cuando no puedes revisar si el resultado está bien.</span></div>
<div class="li no"><b>✕</b><span>Con datos sensibles de clientes sin su permiso.</span></div>
<div class="li no"><b>✕</b><span>Para enviar, pagar o borrar sin que una persona apruebe.</span></div>
<div class="li no"><b>✕</b><span>Cuando todavía no sabes qué tarea quieres resolver.</span></div>
<div class=txt style="margin-top:44px"><b class=c>Primero la tarea. Después el agente.</b></div>''')

if quiero("I07"):
    reel("I07_reel_que_es_un_agente", [
        ('<div class=d style="font-size:118px">¿Qué es un <span class=v>agente de IA?</span></div><div class=txt style="margin-top:40px">En 20 segundos.</div>', 2.4),
        '<div class=m style="font-size:40px;font-weight:600">ChatGPT</div><div class=d style="font-size:120px;margin-top:20px">te <span class=v>responde.</span></div>',
        '<div class=m style="font-size:40px;font-weight:600">Un agente</div><div class=d style="font-size:120px;margin-top:20px">hace la <span class=v>tarea.</span></div>',
        '<div class=d style="font-size:84px">Usa herramientas:</div><div class=li><b>✓</b><span>abre tus archivos</span></div><div class=li><b>✓</b><span>investiga</span></div><div class=li><b>✓</b><span>redacta y ordena</span></div><div class=li><b>✓</b><span>te entrega el resultado</span></div>',
        '<div class=d style="font-size:96px">Pero necesita <span class=v>3 cosas:</span></div><div class=li><b>1</b><span>una tarea clara</span></div><div class=li><b>2</b><span>contexto y reglas</span></div><div class=li><b>3</b><span>alguien que revise</span></div>',
        '<div class=d style="font-size:112px">Lo sensible<br><span class=v>lo apruebas tú.</span></div>',
        ('<div class=pill>Taller gratis · 15-dic</div><div class=d style="font-size:96px;margin-top:36px">Armamos uno <span class=v>en vivo.</span></div><div class=txt style="margin-top:40px">Link en la bio.</div>', 3.0),
    ])

if quiero("I08"):
    reel("I08_reel_quienes_somos", [
        ('<div class=d style="font-size:124px">Si ya usas ChatGPT,<br><span class=v>te falta un paso.</span></div>', 2.6),
        '<div class=m style="font-size:40px;font-weight:600">Chris</div><div class=d style="font-size:92px;margin-top:20px">15+ años formando <span class=v>equipos de ventas.</span></div><div class=txt style="margin-top:36px">El problema nunca fue el talento.<br>Fue el sistema.</div>',
        '<div class=m style="font-size:40px;font-weight:600">Roger</div><div class=d style="font-size:92px;margin-top:20px">Construye y opera <span class=v>agentes de IA.</span></div><div class=txt style="margin-top:36px">El problema con la IA no es la herramienta.<br>Es no saber qué tarea darle.</div>',
        ('<div style="display:flex;align-items:center;gap:26px">' + MARK.format(s=150) + '<div class=d style="font-size:110px">AgenticOS</div></div><div class=d style="font-size:76px;margin-top:40px">Menos prompts,<br><span class=v>más sistemas.</span></div>', 2.8),
        '<div class=d style="font-size:96px">De preguntarle a la IA a <span class=v>ponerla a trabajar.</span></div><div class=txt style="margin-top:36px">Con reglas. Y con una persona que revisa.</div>',
        ('<div class=pill>Taller gratis en vivo</div><div class=d style="font-size:104px;margin-top:36px">15 de diciembre<br><span class=v>19:00 CDMX</span></div><div class=txt style="margin-top:40px">Link en la bio.</div>', 3.0),
    ])

if quiero("I09"):
    d = ROOT / "I09_historias_empieza_aqui"
    vertical(d / "01.png", '<div class=pill>Empieza aquí</div><div class=d style="font-size:120px;margin-top:40px">¿Qué es <span class=v>AgenticOS?</span></div><div class=txt style="margin-top:50px;font-size:42px">Una comunidad para dejar de solo preguntarle a la IA y empezar a <b class=c>delegarle tareas reales.</b></div>')
    vertical(d / "02.png", '<div class=d style="font-size:100px">Nuestras <span class=v>3 reglas</span></div><div class=li style="font-size:42px"><b>1</b><span>Primero la tarea.</span></div><div class=li style="font-size:42px"><b>2</b><span>Menos prompts, más sistemas.</span></div><div class=li style="font-size:42px"><b>3</b><span>Lo sensible lo apruebas tú.</span></div>')
    vertical(d / "03.png", '<div class=d style="font-size:104px">¿Cómo usas hoy <span class=v>la IA?</span></div><div class=li style="font-size:40px"><b>A</b><span>Le pregunto cosas</span></div><div class=li style="font-size:40px"><b>B</b><span>Le pido textos y borradores</span></div><div class=li style="font-size:40px"><b>C</b><span>Ya le delego tareas</span></div><div class=txt style="margin-top:50px">Respóndenos con la letra 👇</div>')
    vertical(d / "04.png", '<div class=pill>Taller gratis en vivo</div><div class=d style="font-size:104px;margin-top:40px">De preguntarle a la IA a <span class=v>ponerla a trabajar.</span></div><div class=txt style="margin-top:44px;font-size:42px">15-dic · 19:00 CDMX<br>Link en la bio · o comenta <b class=v>TALLER</b></div>')
    print("ok I09 historias")

# I10 = post de texto en Facebook (sin imagen): copy en CALENDARIO.md

# ───────────────────────── SEMANA PREVIA · 8–14 DIC ─────────────────────────
if quiero("S08"):
    carrusel("S08_carrusel_error_comun", [
        '<div class="pill r">Error común</div><div class=d style="font-size:112px;margin-top:40px">El error más común al usar <span class=v>ChatGPT.</span></div><div class=txt style="margin-top:46px">Casi todos lo cometimos al principio.</div>',
        '<div class=d style="font-size:96px">Pedirle todo en <span class=r>una sola frase…</span></div><div class=d style="font-size:96px;margin-top:30px">…y quedarte con la <span class=r>primera respuesta.</span></div>',
        '<div class=d style="font-size:96px">¿Por qué falla?</div><div class=txt style="margin-top:44px">Sin contexto, la IA rellena los huecos con suposiciones. Y suena tan segura que no notas cuáles son.</div>',
        '<div class=num style="font-size:130px">01</div><div class=d style="font-size:90px;margin-top:10px">Dale una tarea <span class=v>concreta</span> y su contexto.</div><div class=txt style="margin-top:36px">Qué necesitas, para quién y qué debe cumplir.</div>',
        '<div class=num style="font-size:130px">02</div><div class=d style="font-size:90px;margin-top:10px">Pídele <span class=v>primero su plan.</span></div><div class=txt style="margin-top:36px">Y que te pregunte lo que le falte en vez de inventarlo.</div>',
        '<div class=num style="font-size:130px">03</div><div class=d style="font-size:90px;margin-top:10px">Revisa y pide <span class=v>una 2.ª versión.</span></div><div class=txt style="margin-top:36px">Con una sola corrección a la vez.</div>',
        '<div class=d style="font-size:100px">Esto lo practicamos <span class=v>en vivo.</span></div><div class=card style="margin-top:56px;padding:40px 46px"><div style="font-size:30px" class=m>Taller gratis · martes 15-dic · 19:00 CDMX</div><div class=d style="font-size:64px;margin-top:12px">agenticos.club<span class=v>/taller</span></div><div style="font-size:28px;margin-top:18px" class=c>Comenta TALLER y te mandamos el enlace.</div></div>',
    ])

if quiero("S09"):
    imagen("S09_imagen_live", '''<div class=pill>Hoy en vivo</div><div class=d style="font-size:132px;margin-top:40px">Preguntas sobre <span class=v>agentes de IA.</span></div>
<div class=txt style="margin-top:46px">Chris y Roger responden en vivo lo que nos mandes.</div>
<div class=card style="margin-top:56px;padding:38px 46px"><div class=d style="font-size:68px">Miércoles 9-dic</div><div style="font-size:36px;margin-top:12px" class=v>19:00 CDMX · 20:00 Cancún</div></div>''')
    vertical(ROOT / "S09_imagen_live" / "historia.png", '<div class=pill>Hoy en vivo</div><div class=d style="font-size:116px;margin-top:40px">Pregúntanos lo que quieras de <span class=v>agentes de IA.</span></div><div class=txt style="margin-top:44px;font-size:42px">19:00 CDMX · aquí en Instagram<br>Déjanos tu pregunta por DM 👇</div>')

if quiero("S10"):
    C = 'class="card mono" style="padding:40px 44px;font-size:32px;line-height:1.5;color:#C9D1CE"'
    reel("S10_reel_asi_trabaja_un_agente", [
        ('<div class=d style="font-size:116px">Así trabaja <span class=v>un agente</span></div><div class=txt style="margin-top:36px">en 30 segundos.</div>', 2.4),
        (f'<div class=m style="font-size:36px;font-weight:600">1 · El encargo</div><div {C} ><span class=v>Tú:</span> Resume las notas de la reunión con la tienda «Café Luna», separa decisiones y pendientes. Si falta algo, pregúntame. Muéstrame primero tu plan.</div>', 4.2),
        (f'<div class=m style="font-size:36px;font-weight:600">2 · Su plan</div><div {C} ><span class=v>Agente:</span><br>1. Leo las notas<br>2. Separo decisiones / pendientes / dudas<br>3. Te pregunto lo que no esté claro<br><span class=c>¿Avanzo?</span></div>', 3.8),
        (f'<div class=m style="font-size:36px;font-weight:600">3 · La entrega</div><div {C} ><b class=v>Decisiones</b><br>· Lanzar menú de temporada<br><b class=v>Pendientes</b><br>· Cotizar empaques<br><b class=c>Dudas</b><br>· ¿Quién aprueba el presupuesto?</div>', 3.8),
        ('<div class=m style="font-size:36px;font-weight:600">4 · Tu revisión</div><div class=d style="font-size:100px;margin-top:20px">Tú decides <span class=v>qué se envía.</span></div>', 2.8),
        ('<div class=pill>Taller gratis · 15-dic</div><div class=d style="font-size:96px;margin-top:36px">Aprende a hacerlo <span class=v>en vivo.</span></div><div class=txt style="margin-top:40px">Link en la bio.</div>', 3.0),
    ], ficticio=True)

if quiero("S11"):
    carrusel("S11_carrusel_antes_despues", [
        '<div class=pill>Antes / después</div><div class=d style="font-size:112px;margin-top:40px">Qué cambia cuando <span class=v>delegas una tarea.</span></div><div class=txt style="margin-top:46px">Ejemplo: el reporte semanal de un negocio pequeño.</div>',
        '<div class="pill r">Antes</div><div class=d style="font-size:88px;margin-top:30px">Tú haces todo.</div><div class="li no"><b>1</b><span>Copias datos de tres hojas distintas.</span></div><div class="li no"><b>2</b><span>Armas el resumen a mano.</span></div><div class="li no"><b>3</b><span>Lo mandas tarde… o no lo mandas.</span></div>',
        '<div class=pill>Después</div><div class=d style="font-size:88px;margin-top:30px">El agente prepara.</div><div class=li><b>1</b><span>Junta los datos de las tres hojas.</span></div><div class=li><b>2</b><span>Arma un borrador con lo que cambió.</span></div><div class=li><b>3</b><span>Marca lo que no cuadra para que lo revises.</span></div>',
        '<div class=d style="font-size:100px">Y tú haces <span class=v>lo importante.</span></div><div class=txt style="margin-top:44px">Revisas, corriges una cosa y decides qué se envía.</div>',
        '<div class=d style="font-size:96px">No es magia.<br><span class=v>Es un sistema.</span></div><div class=txt style="margin-top:44px">Tarea clara + contexto + reglas + revisión humana.</div>',
        '<div class=d style="font-size:100px">¿Qué tarea delegarías <span class=v>tú?</span></div><div class=txt style="margin-top:40px">Déjala en los comentarios.</div><div class=card style="margin-top:50px;padding:40px 46px"><div style="font-size:30px" class=m>Taller gratis · martes 15-dic · 19:00 CDMX</div><div class=d style="font-size:64px;margin-top:12px">agenticos.club<span class=v>/taller</span></div></div>',
    ], ficticio=True)

if quiero("S12"):
    imagen("S12_imagen_para_quien", '''<div class=d style="font-size:96px">¿El taller es <span class=v>para ti?</span></div>
<div class=d style="font-size:44px;margin-top:44px" class=v><span class=v>Sí, si…</span></div>
<div class=li><b>✓</b><span>ya usas ChatGPT, Gemini o Claude</span></div>
<div class=li><b>✓</b><span>quieres delegarle tareas reales a la IA</span></div>
<div class=li><b>✓</b><span>no quieres programar</span></div>
<div class=d style="font-size:44px;margin-top:50px"><span class=r>No, si…</span></div>
<div class="li no"><b>✕</b><span>buscas dinero rápido o «IA mágica»</span></div>
<div class="li no"><b>✕</b><span>quieres que la IA decida por ti sin revisar</span></div>''')

if quiero("S13"):
    reel("S13_reel_que_te_llevas", [
        ('<div class=d style="font-size:116px">El martes,<br><span class=v>en 90 minutos:</span></div>', 2.4),
        '<div class=num style="font-size:150px">01</div><div class=d style="font-size:88px;margin-top:10px">3 tareas de tu semana que <span class=v>puedes delegar.</span></div>',
        '<div class=num style="font-size:150px">02</div><div class=d style="font-size:88px;margin-top:10px">Cómo darle instrucciones y <span class=v>revisar lo que entrega.</span></div>',
        '<div class=num style="font-size:150px">03</div><div class=d style="font-size:88px;margin-top:10px">Cuándo <span class=r>NO</span> usar IA.</div>',
        '<div class=num style="font-size:150px">04</div><div class=d style="font-size:88px;margin-top:10px">Armamos un agente <span class=v>en vivo.</span></div>',
        ('<div class=d style="font-size:100px">Y sales con una <span class=v>tarea delegada.</span></div><div class=txt style="margin-top:40px">Martes 15-dic · 19:00 CDMX · gratis<br>Link en la bio.</div>', 3.2),
    ])

if quiero("S14"):
    imagen("S14_imagen_manana", '''<div class=pill>Es mañana</div><div class=d style="font-size:150px;margin-top:40px">Mañana,<br><span class=v>19:00.</span></div>
<div class=txt style="margin-top:46px">Taller gratis en vivo: de preguntarle a la IA a ponerla a trabajar.</div>
<div class=card style="margin-top:50px;padding:36px 44px;font-size:34px;line-height:1.6">🇲🇽 19:00 CDMX<br>🏝️ 20:00 Cancún<br><span class=m>⏱️ 90 minutos · con Chris y Roger</span></div>''')

# ───────────── HISTORIAS DIARIAS DE CUENTA REGRESIVA (8–15 dic) ─────────────
if quiero("H"):
    d = ROOT / "H_historias_cuenta_regresiva"
    dias = [("08", "7 días"), ("09", "6 días"), ("10", "5 días"), ("11", "4 días"), ("12", "3 días"), ("13", "2 días"), ("14", "Mañana")]
    for f, t in dias:
        big = f'Faltan<br><span class=v>{t}</span>' if t != "Mañana" else '<span class=v>Mañana</span><br>19:00'
        vertical(d / f"{f}-dic.png", f'<div class=pill>Taller gratis en vivo</div><div class=d style="font-size:170px;margin-top:40px">{big}</div><div class=txt style="margin-top:50px;font-size:42px">De preguntarle a la IA a ponerla a trabajar.<br>Martes 15-dic · 19:00 CDMX</div><div class=txt style="margin-top:40px;font-size:40px"><b class=c>Regístrate: link en la bio</b></div>')
    for f, t, s in [("15-dic_a_3h", "En 3 horas", "Ten a la mano ChatGPT, Gemini o Claude."),
                    ("15-dic_b_15min", "En 15 minutos", "El enlace está en el grupo de WhatsApp."),
                    ("15-dic_c_en_vivo", "Estamos en vivo", "Entra ya: el enlace está en el grupo.")]:
        vertical(d / f"{f}.png", f'<div class=pill>Hoy · 19:00 CDMX</div><div class=d style="font-size:150px;margin-top:40px"><span class=v>{t}</span></div><div class=txt style="margin-top:50px;font-size:42px">{s}</div>')
    print("ok historias cuenta regresiva")

# ───────────── PIEZAS NUEVAS POR RED (basadas en lecciones de Skool) ─────────────
# IG06 · Carrusel «Modelo, asistente y agente» (Skool: Profundiza · Fundamentos de IA)
if quiero("IG06"):
    carrusel("IG06_carrusel_modelo_asistente_agente", [
        '<div class=pill>3 palabras que se confunden</div><div class=d style="font-size:116px;margin-top:40px">Modelo, asistente y agente <span class=v>no son lo mismo.</span></div><div class=txt style="margin-top:46px">Y confundirlos es la razón por la que muchos esperan de ChatGPT algo que no hace.</div>',
        '<div class=m style="font-size:34px;font-weight:700;letter-spacing:.06em">EL MODELO</div><div class=d style="font-size:96px;margin-top:16px">Genera la <span class=v>respuesta.</span></div><div class=txt style="margin-top:40px">Procesa la información y escribe. Su nombre no te dice qué archivos, conexiones o permisos tiene.</div>',
        '<div class=m style="font-size:34px;font-weight:700;letter-spacing:.06em">EL ASISTENTE</div><div class=d style="font-size:96px;margin-top:16px">Es con quien <span class=v>conversas.</span></div><div class=txt style="margin-top:40px">Junta el modelo con una app: chat, archivos, búsqueda o memoria. Lo que puede hacer depende de lo que tenga activado.</div>',
        '<div class=m style="font-size:34px;font-weight:700;letter-spacing:.06em">EL AGENTE</div><div class=d style="font-size:96px;margin-top:16px">Elige pasos y <span class=v>usa herramientas.</span></div><div class=txt style="margin-top:40px">Consulta, prepara y avanza hacia un objetivo, dentro de los permisos que tú le das.</div>',
        '<div class=d style="font-size:92px">Redactar un mensaje <span class=v>no es</span> enviarlo.</div><div class=txt style="margin-top:44px">Que un sistema pueda escribir algo no significa que pueda mandarlo… ni que deba hacerlo.</div><div class=card style="margin-top:50px;padding:36px 42px;font-size:32px;line-height:1.5">Antes de delegar, pregunta:<br><b class=v>¿Qué puede leer? ¿Qué puede cambiar? ¿Cuándo debe pedirme permiso?</b></div>',
        '<div class=d style="font-size:100px">Guárdalo para tu próxima <span class=v>conversación de IA.</span></div><div class=card style="margin-top:56px;padding:40px 46px"><div style="font-size:30px" class=m>La lección completa es gratis en la comunidad</div><div class=d style="font-size:60px;margin-top:12px">skool.com/<span class=v>agenticos</span></div><div style="font-size:28px;margin-top:18px" class=c>Comenta AGENTES y te mandamos el enlace.</div></div>',
    ])

# IG08 · Reel «Manifiesto» sin cara (adaptado de guiones-video V2)
if quiero("IG08"):
    reel("IG08_reel_manifiesto", [
        ('<div class=d style="font-size:120px">Deja de comprar <span class=v>herramientas de IA.</span></div>', 2.6),
        '<div class=d style="font-size:104px">Otra app <span class=r>no arregla</span> tu operación.</div>',
        '<div class=m style="font-size:40px;font-weight:600">Lo que funciona:</div><div class=d style="font-size:124px;margin-top:20px">Primero <span class=v>la tarea.</span></div>',
        '<div class=txt style="font-size:60px;line-height:1.45">La que se repite.<br>La que se pierde.<br><b class=c>La que nadie quiere hacer.</b></div>',
        '<div class=d style="font-size:92px">Después, <span class=v>el agente:</span></div><div class=li style="font-size:42px"><b>1</b><span>una función</span></div><div class=li style="font-size:42px"><b>2</b><span>sus herramientas</span></div><div class=li style="font-size:42px"><b>3</b><span>reglas claras</span></div>',
        '<div class=d style="font-size:112px">Lo sensible <span class=v>lo apruebas tú.</span></div>',
        '<div class=d style="font-size:100px">No es reemplazar personas. Es que tu equipo <span class=v>deje de cargar con todo.</span></div>',
        ('<div style="display:flex;align-items:center;gap:26px">' + MARK.format(s=140) + '<div class=d style="font-size:100px">AgenticOS</div></div><div class=d style="font-size:80px;margin-top:40px">Menos prompts,<br><span class=v>más sistemas.</span></div><div class=txt style="margin-top:36px">agenticos.club</div>', 3.0),
    ])

# FB03 · Imagen-pregunta (conversación)
if quiero("FB03"):
    imagen("FB03_imagen_pregunta", '''<div class=pill>Pregunta de la semana</div><div class=d style="font-size:112px;margin-top:40px">Si la IA pudiera hacer <span class=v>una sola tarea</span> de tu semana…</div>
<div class=d style="font-size:112px;margin-top:30px" >¿cuál le <span class=v>darías?</span></div>
<div class=txt style="margin-top:50px">Te leemos en los comentarios 👇</div>''')

# FB04 · Imagen «4 elementos de un buen encargo» (Skool: Cómo pedir un resultado útil)
if quiero("FB04"):
    imagen("FB04_imagen_4_elementos", '''<div class=d style="font-size:92px">Un buen encargo a la IA tiene <span class=v>4 partes.</span></div>
<div class=li><b>1</b><span><strong class=c>Qué necesitas.</strong> El resultado, no el tema.</span></div>
<div class=li><b>2</b><span><strong class=c>Qué información debe usar.</strong> Y solo esa.</span></div>
<div class=li><b>3</b><span><strong class=c>Qué límites respeta.</strong> Lo que no debe inventar ni hacer.</span></div>
<div class=li><b>4</b><span><strong class=c>Cómo lo quieres recibir.</strong> Lista, tabla, borrador…</span></div>
<div class="card mono" style="margin-top:44px;padding:30px 36px;font-size:25px;line-height:1.55;color:#C9D1CE">«Resume estas notas de reunión. Usa solo este texto. No inventes responsables. Entrégalo como lista: decisiones, tareas y preguntas pendientes.»</div>''')

# FB07 · Imagen «Guía para elegir tu agente de IA» (Skool: Fundamentos · Guía para elegir tu agente)
if quiero("FB07"):
    imagen("FB07_imagen_guia_elegir_agente", '''<div class=pill>Guía gratis</div><div class=d style="font-size:100px;margin-top:36px">¿Qué agente de IA <span class=v>te conviene?</span></div>
<div class=txt style="margin-top:36px">Comparamos 6 opciones para que elijas por tu tarea, no por la moda.</div>
<div class=card style="margin-top:40px;padding:34px 40px;font-size:31px;line-height:1.75">ChatGPT dots · Grok Bot · Meta Muse<br>Instinct · Hermes Agent · Cue by Manus</div>
<div class=txt style="margin-top:36px"><b class=c>Regla 1:</b> empieza por la tarea y prueba en pequeño antes de pagar otra suscripción.</div>''')

# FB08 · Imagen «Suena segura ≠ tiene razón» (Skool: Límites, revisión y privacidad)
if quiero("FB08"):
    imagen("FB08_imagen_suena_segura", '''<div class="pill r">Ojo con esto</div><div class=d style="font-size:118px;margin-top:40px">Que suene segura <span class=r>no significa</span> que tenga razón.</div>
<div class=txt style="margin-top:44px">La fluidez y la exactitud son cosas distintas. Antes de usar una respuesta, revisa:</div>
<div class=li><b>✓</b><span>fechas y cifras</span></div><div class=li><b>✓</b><span>fuentes (ábrelas)</span></div><div class=li><b>✓</b><span>compromisos y nombres</span></div>''')
