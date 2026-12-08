import json, csv, re
ads = {a['ad_id']: a for a in json.load(open('_work/all_ads_raw.json'))}
TOP = {'T1.1':'IA sin tecnicismos','T1.2':'Elige tu asistente','T1.3':'Dirige a la IA (prompts → instrucciones)','T1.4':'Noticias y mitos de IA',
'T2.1':'Segundo cerebro con IA','T2.2':'Cerebro de negocio / base de conocimiento','T2.3':'Contexto y memoria del asistente','T2.4':'Bóveda: plantillas, prompts y recursos',
'T3.1':'Diseña tu ayudante / primer agente','T3.2':'Agentes con herramientas y skills','T3.3':'MCP y automatizaciones (n8n, Make…)','T3.4':'Agentes en WhatsApp con supervisión',
'T4.1':'Publicidad con IA','T4.2':'Contenido con avatar IA','T4.3':'Embudos y ventas con agentes','T4.4':'Departamento de IA / implementación'}
PIL = {'1':'P1 · Entiende y dirige la IA','2':'P2 · Tu conocimiento como sistema','3':'P3 · Agentes que trabajan contigo','4':'P4 · IA que hace crecer tu negocio'}
# id: (topico, angulo, nivel, modelo, escalon, oferta_precio, nota)
A = {
'940198681924923':('T1.1','Comunidad + paso a paso en español','N1','DIY','Gratis','Comunidad Skool gratis (crear tu comunidad con IA)',''),
'4274273429457137':('T1.1','Orden vs. caos de tutoriales; ruta acompañada','N2','DIY/DWY','Comunidad (precio no visible)','Comunidad con clases en vivo, bots y acompañamiento; precio no visible',''),
'1748390659602125':('T1.1','Miedo a quedarse atrás + facilidad (15 min/día, 28 días)','N1','DIY','Low ticket (precio no visible; embudo con quiz)','App con reto de 28 días; precio no visible','43 anuncios activos del mismo anunciante, todos al mismo quiz'),
'1881964225805314':('T1.1','Precio irrisorio + certificado + miedo a quedarse atrás','N1','DIY','Low ticket','Curso + certificado QR por $100 MXN; garantía 90 días',''),
'1522961103071947':('T1.2','Gratis + herramienta de moda (Claude) + convertirlo en ingresos','N2','DIY','Gratis (curso en vivo 4 clases) → oferta posterior no visible','Curso en vivo gratuito de 4 clases con certificado','37 versiones del mismo anuncio: prueba creativa intensa'),
'1744928223402022':('T1.2','Autoridad del modelo («la IA más poderosa»)','N1–N2','DIY','Curso (precio no visible)','Claude Academy; precio no visible',''),
'1006226252394856':('T1.2','Precio bajo + temario exhaustivo + garantía','N2','DIY','Low ticket','Curso Claude de cero a experto: $150 → $99.90 MXN; certificado; garantía 90 días',''),
'1562271461891089':('T1.2','Educación gratis en el anuncio + comenta palabra clave','N2','DIY','Low/mid ticket (curso en USD, precio no visible)','Curso de Claude; «Comentá CLAUDE»',''),
'1744389563275030':('T1.2','Especialización por profesión («no otro curso genérico»)','N2','DIY','Low ticket','Claude para Finanzas: US$29, 6 horas',''),
'692681256931294':('T1.3','Lead magnet por comentario («comenta PROMPTS»)','N1–N2','DIY','Gratis','Guía de 7 prompts para networkers','539 días activo: el más antiguo del pilar'),
'740286488765409':('T1.3','Ahorro de tiempo («duplica tu productividad en <1 día»)','N2','DIY','Low ticket','Guía PDF de 120 prompts para Copilot M365 con 50 % de descuento',''),
'1355829726677892':('T1.3','Miedo competitivo + «el problema es no saber dar instrucciones»','N2','DIY','Low ticket (libro en Amazon, precio no visible)','Manual de 60+ prompts para abogados mexicanos','Mensaje de control humano: «El criterio jurídico siempre es tuyo»'),
'2366410470828195':('T1.4','Mito del reemplazo invertido («alguien que sepa usarla, sí»)','N1','DIY','Gratis','Cursos cortos gratis con certificado en app',''),
'2610575192700082':('T1.4','No te quedes atrás + comunidad gratuita','N1–N2','DIY','Gratis','Comunidad de IA gratuita (programa de FUNDES)',''),
'1478423170772458':('T1.4','Saturación de herramientas («no necesitas aprenderlo todo»)','N1–N2','DIY','Gratis (masterclass) → sistema de pago','Masterclass gratuita para docentes vía WhatsApp',''),
'1461105852143181':('T1.4','Noticia/ranking de país → conversación','N1','DIY','Contenido (sin oferta)','Sin oferta; busca comentarios',''),
'1472686638102777':('T1.4','Miedo al reemplazo + pack masivo barato','N1','DIY','Low ticket','Pack de +20 cursos IA/ChatGPT por $99 MXN',''),
'2265930454257464':('T1.4','Miedo al reemplazo + «tu mejor empleado» + ancla de precio','N1','DIY','Low ticket','Kit de +101 cursos: $999 → $99 MXN, acceso de por vida en Drive',''),
'1577946577104239':('T1.4','Curaduría anti-hype («esto sí te sirve, esto es puro hype»)','N2','DIY/DWY','Comunidad de pago','AI Troopers: US$57/mes; 1 live semanal; garantía 2x en 90 días','Competidor del benchmark (Mercatitlán)'),
'1793023751872825':('T2.1','Liderazgo + recuperar 40 h/semana sin perder el control','N3','DWY','High ticket (cohorte; precio no visible)','Programa Second Brain de 3 semanas por cohorte; «aplica»','Mensaje de control: «delegar en IA sin perder el control de las decisiones»'),
'1149261454101878':('T2.1','«Esto no lo hace ChatGPT»: IA que trabaja con tus notas','N2','DIY','Gratis (regalo) → curso','Clase gratis para crear tu agente personal con tu Cerebro Digital',''),
'949758631152855':('T2.1','Educativo útil (ordenar Gemini Notebook en 3 pasos)','N2','DIY','Gratis (lead magnet descargable)','Guía descargable',''),
'28797749483217378':('T2.2','Visualización del negocio como mapa de departamentos con agentes y base de conocimiento','N4','DFY','Servicio (auditoría de 30 min)','Auditoría gratuita «mira si tu negocio está listo para la IA»','Casi idéntico al concepto de cerebro de negocio + Departamento de IA'),
'934185959086259':('T2.2','Costo de oportunidad del tiempo facturable','N3–N4','DFY','Servicio','Agentes para despachos; 50 % de descuento en setup a 3 despachos piloto',''),
'888717204304742':('T2.3','«Deja de chatear. Crea un agente que te conozca» (contexto/memoria)','N2→N3','DIY','Comunidad de pago (precio no visible)','Club Skool de 4 niveles «de cero a un equipo de agentes»','Anuncio pagado por Skool (marca) para una comunidad'),
'29504338145838817':('T2.3','Tip práctico de contexto (documento maestro) + comenta IA','N2','DIY','Low/mid ticket (curso Claude; precio no visible)','Curso de Claude y taller de IA para abogados',''),
'1241368615726318':('T2.4','Sin contexto la IA es genérica → skills por profesión','N2','DIY','Low ticket','18 skills + 200 prompts para ingenieros eléctricos: US$14.90 pago único',''),
'940970088608233':('T2.4','«Claude no nació ingeniero civil; nosotros lo configuramos»','N2','DIY','Low ticket','10 skills + 200 prompts desde US$8.90','«Tú revisas y firmas»'),
'2359429118198165':('T2.4','Copia, pega y usa (vertical ingenieros)','N2','DIY','Low ticket (precio no visible)','Pack de 50 prompts para ingenieros','225 días activo'),
'2083975162477745':('T2.4','«Sistema IA» por profesión vendido por WhatsApp','N2','DIY','Low ticket (precio no visible)','Sistema IA para proyectos eléctricos (prompts + guías)','Mismo anunciante con 25 variantes por profesión'),
'1039085128868332':('T2.4','Deja de improvisar prompts (fotos con IA)','N1–N2','DIY','Low ticket (precio no visible)','Sistema IA para fotos profesionales',''),
'1440121051342476':('T2.4','Prompts gratis por área de la empresa','N2','DIY','Gratis (lead magnet) → cursos','34 prompts gratis para Copilot',''),
'2622872544844589':('T3.1','Prueba visible (agente que atiende 200 clientes/día) + «tú podrías crear uno»','N2→N3','DIY/DWY','Mid ticket','Builders Club: US$99; curso de +20 h + 3 sesiones en vivo por semana','31 anuncios activos del mismo anunciante'),
'3053184161685768':('T3.1','Facilidad («le hablas en español y la IA construye»)','N2→N3','DIY/DWY','Mid ticket','Builders Club US$99 (titular de otra versión)',''),
'2069459383773661':('T3.1','Ingresos: crea agentes y véndelos desde US$500','N2→N3','DIY/DWY','Mid ticket','Builders Club US$99 + taller para conseguir clientes',''),
'2104337193553280':('T3.1','Dolor cotidiano concreto («contestar el mismo precio todo el día»)','N2','DIY','Gratis (clase en vivo, no queda grabada)','Clase gratis «Claude desde cero: tu primer agente sin programar»',''),
'1500825375573587':('T3.1','Testimonio de alumno + «no necesitas venir de programación»','N2→N3','DWY','Programa (precio no visible)','Programa AI Agent Building',''),
'4551562535117841':('T3.2','«Deja de ver tutoriales. Empieza a construir»; soporte que revisa flujos','N3','DWY','Comunidad de pago (precio no visible)','Imperio Agéntico: cursos (Claude Code, Hermes, n8n…), 6 vivos/semana','Anuncio pagado por Skool (marca)'),
'1415674349891011':('T3.2','«ChatGPT ya no es suficiente» + empleado digital','N2→N3','DIY/DWY','Mid ticket (precio no visible)','Curso-taller de n8n con talleres en vivo semanales',''),
'2105167813680282':('T3.2','Autoridad institucional (doble titulación, docentes de consultoras)','N3','DIY','High ticket (máster; precio no visible)','Máster en Agentes de IA e Hiperautomatización',''),
'27628873076766798':('T3.3','Taller local presencial gratis','N2','DIY','Gratis (taller 3 h presencial)','Taller gratuito de IA en Aguascalientes','119 días activo; formato local'),
'1041867925343485':('T3.3','Gratis + «sin saber programar» + valor profesional','N2','DIY','Gratis (curso) → hosting/servicios','Curso gratuito de n8n con diploma',''),
'941821248474308':('T3.3','Tutorial rápido de MCP + comenta palabra clave','N2','DIY','SaaS (suscripción)','Herramienta Buzzy',''),
'1511577254118402':('T3.4','Advertencia técnica («Cuidado si vas a conectar WhatsApp…»)','N3','DIY','Contenido → perfil','Sin oferta directa; autoridad',''),
'1860469244918107':('T3.4','Hacer cuentas antes de vender un agente de WhatsApp','N3','DIY','Gratis (video + guía PDF)','Lead magnet: calculadora de costos de un agente de WhatsApp',''),
'1649289190112403':('T3.4','Miedo a que bloqueen tu número + API oficial','N3','DIY (SaaS)','SaaS (prueba 14 días)','CRM + chatbot de IA en WhatsApp',''),
'1693324772464614':('T3.4','Revende agentes con tu marca y quédate el margen','N3–N4','White label','Socio/reventa','Programa de revendedores de agentes',''),
'1501857925430381':('T4.1','Novedad + facilidad («esta nueva IA crea tus anuncios en minutos»)','N2','DIY (SaaS)','Gratis (video) → SaaS','Clase en video gratis; «+15.823 usan esta IA»',''),
'1531211235476554':('T4.1','Comenta CLASE para duplicar ventas con IA','N2','DIY','Gratis (clase)','Clase gratuita por DM',''),
'1622971529408196':('T4.1','Humor/provocación contra el botón «Promocionar»','N2','DIY (SaaS)','SaaS','Campaña con IA en 52 segundos',''),
'853011134084093':('T4.1','«Meta cambió»: la segmentación vieja ya no sirve','N2','DWY/DFY','Servicio (WhatsApp)','Asesoría de campañas por WhatsApp','170 días activo'),
'1003315189423887':('T4.1','«No te alcanza para contratar»: la IA hace la chamba contigo','N2','DIY/DWY','Comunidad de pago','AI Troopers US$57/mes; garantía 2x en 90 días; cifras de encuesta propias','Competidor del benchmark (Mercatitlán)'),
'1516473253650488':('T4.1','¿Gastas o inviertes? + autoridad (US$3M invertidos)','N2','DIY','Low/mid ticket (precio no visible)','Curso de anuncios; 14 días de garantía','Competidor del benchmark (Mercatitlán)'),
'661266716847779':('T4.2','Canal sin grabarte; «una persona, infinitas versiones»','N2','DIY','Contenido → comenta IA','Paso a paso por DM','394 días, 4 versiones'),
'792528453277189':('T4.2','Viralidad + herramienta gratis (VEO 3) + generador de prompts','N2','DIY','Low ticket (precio no visible; quiz)','Curso de videos con IA + soporte por WhatsApp','275 días, 2 versiones'),
'1736697390784761':('T4.2','Retargeting a quien vio el taller («Retomar»)','N2','DIY','Taller (precio no visible)','Taller de IA con módulo de avatar; 4.9/5',''),
'1754830979002470':('T4.2','«Esta persona no existe» + brecha insalvable en 6 meses','N2','DIY','Comunidad low ticket','SIM Club en Skool: US$9/mes; +400 creadores',''),
'1550204826773129':('T4.2','«Esta creadora no existe» → lo hacemos por ti','N3–N4','DFY','Servicio','10–100 creativos UGC con IA en 3–9 días; agenda llamada',''),
'1577489024130773':('T4.2','Contrario: el clon digital que hace todo no funciona en medicina','N3','DFY','Servicio','Marketing médico con IA y participación del doctor',''),
'1420068673433151':('T4.3','Leads perdidos por no responder a tiempo','N3','DFY/SaaS','Demo / SaaS','Sesión + «tu primer agente de ventas»',''),
'2309443279867161':('T4.3','Demostración en vivo: habla con el asistente','N3','DFY','Demo gratis → servicio','Demo gratis por WhatsApp',''),
'1865159504496302':('T4.3','«Tu equipo no necesita aprender más IA; necesita convertirla en ventas»','N3–N4','DWY','High ticket (programa; precio no visible)','AI Sales by 30X sobre el pipeline real',''),
'1612246456857714':('T4.3','Autoridad (Harvard, Oracle, SAP) + IA comercial para directivos','N3–N4','DWY','Gratis (masterclass) → programa','Masterclass en vivo gratis 9-dic',''),
'1969233044051769':('T4.3','Nicho vertical (climatización): cotizaciones sin seguimiento','N4','DFY','Servicio (consultoría)','«Sistema de Conversión de Demanda»™ con agentes',''),
'1116968081279196':('T4.4','La operación escala sin contratar más personas','N3–N4','DWY','High ticket (precio no visible)','AI Operations by 30X; cupos limitados',''),
'1828758564961359':('T4.4','Todo tu negocio en un sistema; creces por niveles','N4','DFY','Servicio (diagnóstico gratis)','Agencia: web, WhatsApp, CRM, automatización',''),
'29218578921064839':('T4.4','Monta tu agencia de automatización sin experiencia','N3','DIY','Low/mid ticket (Hotmart; precio no visible)','Franquicia IA',''),
'3611726255663892':('T4.4','White label para agencias + 70 % recurrente','N4','White label','Socio','CRM + agente de WhatsApp con tu marca','181 días activo'),
'1660281742292714':('T4.4','«Deja de usar IA. Empieza a construir con ella»','N3–N4','DIY','High ticket (diplomado; precio no visible)','Diplomado IA para Empresas Ágiles',''),
}
def dest(a):
    u=(a['destino_url'] or '').lower(); c=(a['cta'] or '')
    if 'whatsapp' in u or 'WhatsApp' in c: return 'WhatsApp'
    if 'skool.com' in u: return 'Skool'
    if 'instagram.com' in u: return 'Perfil de Instagram (comenta → DM)'
    if 'hotmart' in u: return 'Hotmart'
    if 'amazon.' in u: return 'Amazon'
    if 'play.google' in u: return 'App'
    if 'quiz' in u: return 'Landing con quiz'
    if not u and 'mensaje' in c.lower(): return 'Mensaje (Messenger/WhatsApp)'
    if 'clase' in u or 'taller' in u or 'lives.' in u or 'webinar' in u or 'masterclass' in u or '/w1' in u: return 'Landing de clase/taller'
    return 'Landing'
def hook(t):
    t=(t or '').strip()
    first=re.split(r'\n|(?<=[.!?])\s', t, maxsplit=1)[0]
    return first[:180]
out=[]
for i,(top,ang,niv,mod,esc,ofe,nota) in A.items():
    a=ads[i]
    out.append({'pilar':PIL[top[1]],'topico':f'{top} {TOP[top]}','termino_busqueda':' | '.join(a['terminos']),
     'anunciante':a['anunciante'],'url_pagina':a['url_pagina'],'likes_pagina':a['likes_pagina'],
     'fecha_inicio':a['fecha_inicio'],'dias_activo':max(a['dias_activo'] or 0,0),'versiones':a['versiones'],
     'plataformas':', '.join(a['plataformas'] or []),'formato':a['formato'],'texto_principal':a['texto'],
     'titular':a['titular'],'descripcion':a['descripcion_link'],'cta':a['cta'],'destino_tipo':dest(a),'destino_url':a['destino_url'],
     'oferta_precio':ofe,'escalon':esc,'gancho':hook(a['texto']),'angulo':ang,'nivel_conciencia':niv,'modelo':mod,
     'nota':nota,'ad_id':i,'ad_url':a['ad_url']})
out.sort(key=lambda r:(r['topico'],-r['dias_activo']))
json.dump({'fecha_captura':'2026-11-27','fuente':'Biblioteca de Anuncios de Meta (pública, sin sesión), anuncios activos, país MX salvo indicación, idioma español','n':len(out),'anuncios':out}, open('ads_meta.json','w'), ensure_ascii=False, indent=1)
with open('ads_meta.csv','w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f, fieldnames=list(out[0].keys())); w.writeheader(); w.writerows(out)
import collections
print(len(out), collections.Counter(r['pilar'] for r in out))
