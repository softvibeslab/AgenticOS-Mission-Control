"""Escanea los tool-results del MCP de Skool (skool_request) y guarda, por cada página
de classroom, el __NEXT_DATA__ relevante en _raw/pages/<courseName>__<selectedModule>.json.
Uso: python3 ingest.py <dir_tool_results>"""
import json, re, sys, glob, os
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BASE, '_raw', 'pages')
os.makedirs(OUT, exist_ok=True)
pat = re.compile(r'<script id="__NEXT_DATA__" type="application/json"[^>]*>(.*?)</script>', re.S)
n = 0
for f in sorted(glob.glob(os.path.join(sys.argv[1], 'mcp-skool-skool_request-*.txt'))):
    t = open(f, encoding='utf-8').read()
    m = pat.search(t)
    if not m:
        print('SIN __NEXT_DATA__:', f, t[:200].replace('\n', ' ')); continue
    d = json.loads(m.group(1))
    pp = d.get('props', {}).get('pageProps', {})
    if 'course' not in pp or not pp.get('course'):
        print('SIN course:', f, list(pp.keys())[:10]); continue
    root = pp['course']['course']
    sel = pp.get('selectedModule')
    rec = {'source': os.path.basename(f), 'courseName': root['name'], 'selectedModule': sel,
           'course': pp['course'], 'video': pp.get('video')}
    out = os.path.join(OUT, f"{root['name']}__{sel}.json")
    json.dump(rec, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    n += 1
print('páginas guardadas:', n, '| archivos en pages/:', len(os.listdir(OUT)))
