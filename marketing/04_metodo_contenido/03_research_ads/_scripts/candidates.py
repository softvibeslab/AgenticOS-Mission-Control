import json,re,sys
ads=json.load(open('_work/all_ads_raw.json'))
REL=re.compile(r'\b(IA|I\.A\.|AI)\b|inteligencia artificial|chatgpt|gpt|claude|gemini|agente|automatiz|prompt|n8n|chatbot|avatar|notebooklm|segundo cerebro|notion|clon',re.I)
ES=re.compile(r'\b(que|para|tu|con|los|las|una|negocio|aprende)\b',re.I)
pref=sys.argv[1]
rows=[a for a in ads if any(s.startswith(pref) for s in a['slugs'])]
rows=[a for a in rows if REL.search((a['texto'] or '')+' '+(a['titular'] or '')) and len(ES.findall(a['texto'] or ''))>=3]
# dedupe by advertiser+first 80 chars
seen=set(); out=[]
for a in sorted(rows,key=lambda a:-(a['dias_activo'] or 0)):
    k=(a['anunciante'],(a['texto'] or '')[:80])
    if k in seen: continue
    seen.add(k); out.append(a)
print(pref,len(rows),len(out))
for a in out[:int(sys.argv[2]) if len(sys.argv)>2 else 40]:
    t=re.sub(r'\s+',' ',a['texto'] or '')[:170]
    print(f"{a['ad_id']}|{a['dias_activo']}d|v{a['versiones']}|{a['formato']}|{a['anunciante']}|{a['likes_pagina']}|{a['cta']}|{(a['destino_url'] or '')[:50]}|{','.join(s for s in a['slugs'])}\n   {t}")
