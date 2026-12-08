import json,re,sys
ads=json.load(open('_work/all_ads_raw.json'))
REL=re.compile(r'\b(IA|I\.A\.|AI)\b|inteligencia artificial|chatgpt|claude|gemini|agentes?\b|automatiz|prompt|n8n|chatbot|avatar|notebooklm|segundo cerebro|notion|clon|heygen|skool',re.I)
NOISE=re.compile(r'revit|trading|forex|idiomas|inglés|autocad|licenciatura|masaje|spa |excel|power bi|reparaci|técnico en computación|bienes raíces|psicólog|casino|apuesta|crédito|préstamo|seguro de',re.I)
ES=re.compile(r'\b(que|para|tu|con|los|las|una|negocio|aprende)\b',re.I)
topic=sys.argv[1]; n=int(sys.argv[2])
rows=[a for a in ads if any(s.startswith(topic) for s in a['slugs'])]
def ok(a):
    t=(a['texto'] or '')+' '+(a['titular'] or '')
    return REL.search(t[:500]) and not NOISE.search(t[:600]) and len(ES.findall(t))>=3
rows=[a for a in rows if ok(a)]
seen=set(); out=[]
for a in sorted(rows,key=lambda a:(-(a['dias_activo'] or 0))):
    k=a['anunciante']
    if k in seen: continue
    seen.add(k); out.append(a)
print('##',topic,len(rows),'ads',len(out),'anunciantes')
for a in out[:n]:
    t=re.sub(r'\s+',' ',a['texto'] or '')[:150]
    d=re.sub(r'https?://(www\.)?','',a['destino_url'] or '')[:35]
    print(f"{a['ad_id']}|{a['dias_activo']}d|v{a['versiones']}|{(a['formato'] or '')[:3]}|{a['anunciante'][:28]}|{a['cta']}|{d}| {t}")
