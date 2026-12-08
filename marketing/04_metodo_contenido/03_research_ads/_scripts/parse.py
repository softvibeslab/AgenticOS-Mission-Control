import json, glob, os, sys, datetime, re
RAW = sys.argv[1]; OUT = sys.argv[2]
dec = json.JSONDecoder()
TODAY = datetime.datetime(2026,11,27)
def nodes_from_text(t):
    res = []
    for m in re.finditer(r'"collated_results":\[', t):
        try:
            arr, _ = dec.raw_decode(t, m.end()-1)
            res.extend(arr)
        except Exception: pass
    return res
def count_from(t):
    m = re.search(r'"search_results_connection":\{"count":(\d+)', t)
    return int(m.group(1)) if m else None
allads = {}; summary = {}
for meta in sorted(glob.glob(f'{RAW}/*.meta.json')):
    md = json.load(open(meta)); slug = md['slug']
    html = open(f'{RAW}/{slug}.html', encoding='utf-8', errors='ignore').read()
    gql = json.load(open(f'{RAW}/{slug}.gql.json'))
    ns = nodes_from_text(html)
    for g in gql: ns += nodes_from_text(g)
    summary[slug] = {'term': md['q'], 'country': md['country'], 'total_reported': count_from(html), 'captured': len(ns), 'captcha': '"xfb_ad_library_is_captcha_required":true' in html}
    for n in ns:
        s = n.get('snapshot') or {}
        aid = n['ad_archive_id']
        body = (s.get('body') or {}).get('text') or ''
        cards = s.get('cards') or []
        if not body and cards: body = cards[0].get('body') or ''
        title = s.get('title') or (cards[0].get('title') if cards else None)
        link = s.get('link_url') or (cards[0].get('link_url') if cards else None)
        sd = n.get('start_date'); 
        start = datetime.datetime.utcfromtimestamp(sd) if sd else None
        rec = allads.setdefault(aid, {
            'ad_id': aid, 'ad_url': f'https://www.facebook.com/ads/library/?id={aid}',
            'anunciante': n.get('page_name'), 'page_id': n.get('page_id'),
            'url_pagina': s.get('page_profile_uri'), 'likes_pagina': s.get('page_like_count'),
            'categorias_pagina': s.get('page_categories'),
            'fecha_inicio': start.strftime('%Y-%m-%d') if start else None,
            'dias_activo': (TODAY-start).days if start else None,
            'plataformas': n.get('publisher_platform'), 'versiones': n.get('collation_count'),
            'formato': s.get('display_format'), 'n_cards': len(cards),
            'texto': body, 'titular': title, 'descripcion_link': s.get('link_description'),
            'cta': s.get('cta_text'), 'cta_type': s.get('cta_type'),
            'destino_url': link, 'caption': s.get('caption'),
            'terminos': [], 'slugs': []})
        if md['q'] not in rec['terminos']: rec['terminos'].append(md['q']); rec['slugs'].append(slug)
json.dump(list(allads.values()), open(f'{OUT}/all_ads_raw.json','w'), ensure_ascii=False, indent=1)
json.dump(summary, open(f'{OUT}/summary.json','w'), ensure_ascii=False, indent=1)
for k,v in summary.items(): print(k, v)
print('unique ads', len(allads))
