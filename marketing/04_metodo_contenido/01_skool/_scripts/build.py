"""Construye lecciones/*.md + inventario_skool.json a partir de _raw/courses_list.txt y _raw/pages/*.json.
Si existe _scripts/resumenes.json ({leccion_id: {"resumen": str, "nivel": "N1".."N4"}}) los incorpora
y genera INVENTARIO_SKOOL.md.
Uso: python3 build.py
"""
import json, glob, os, re, unicodedata, collections

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(BASE, '_raw')
OUT_L = os.path.join(BASE, 'lecciones')
COMMUNITY = 'agenticos'
unknown_types = collections.Counter()

PRIVACY = {0: 'abierto (todos los miembros)', 1: 'restringido por tier de membresía',
           2: 'desbloqueo por nivel de la comunidad', 3: 'privado (miembros/tier específicos)'}
TIER = {1: 'Free', 2: 'Standard', 3: 'Premium', 4: 'VIP'}


def slugify(s, maxlen=60):
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'[^A-Za-z0-9]+', '-', s).strip('-').lower()
    return s[:maxlen].rstrip('-') or 'sin-titulo'


# ---------- TipTap/ProseMirror -> Markdown ----------
def wrap(text, left, right):
    if not text.strip():
        return text
    m = re.match(r'^(\s*)(.*?)(\s*)$', text, re.S)
    return f"{m.group(1)}{left}{m.group(2)}{right}{m.group(3)}"


def inline(nodes):
    out = []
    for n in nodes or []:
        t = n.get('type')
        if t == 'text':
            txt = n.get('text', '')
            marks = n.get('marks') or []
            mtypes = [m['type'] for m in marks]
            if 'code' in mtypes:
                txt = wrap(txt, '`', '`')
            if 'italic' in mtypes:
                txt = wrap(txt, '*', '*')
            if 'bold' in mtypes:
                txt = wrap(txt, '**', '**')
            if 'strike' in mtypes:
                txt = wrap(txt, '~~', '~~')
            for m in marks:
                if m['type'] == 'link':
                    href = (m.get('attrs') or {}).get('href', '')
                    lead = re.match(r'^\s*', txt).group(0)
                    trail = re.search(r'\s*$', txt).group(0)
                    core = txt.strip()
                    txt = f"{lead}[{core}]({href}){trail}"
                elif m['type'] not in ('bold', 'italic', 'code', 'strike'):
                    unknown_types['mark:' + m['type']] += 1
            out.append(txt)
        elif t == 'hardBreak':
            out.append('  \n')
        elif t == 'image':
            a = n.get('attrs') or {}
            out.append(f"![{a.get('alt') or a.get('title') or ''}]({a.get('src') or a.get('originalSrc') or ''})")
        else:
            unknown_types[t] += 1
            out.append(inline(n.get('content')))
    return ''.join(out)


def block(n, indent=''):
    """Devuelve lista de líneas."""
    t = n.get('type')
    c = n.get('content') or []
    if t == 'paragraph':
        txt = inline(c)
        return txt.split('\n') if txt.strip() else ['']
    if t == 'heading':
        lvl = max(2, min(6, (n.get('attrs') or {}).get('level', 2) + 0))
        return ['#' * lvl + ' ' + re.sub(r'\*\*(.*?)\*\*', r'\1', inline(c).replace('  \n', ' ')).strip()]
    if t in ('bulletList', 'unorderedList', 'orderedList'):
        lines = []
        start = (n.get('attrs') or {}).get('start') or 1
        for i, li in enumerate(c):
            marker = f"{start + i}. " if t == 'orderedList' else '- '
            sub = []
            for ch in li.get('content') or []:
                b = block(ch)
                if sub and ch.get('type') == 'paragraph':
                    sub.append('')
                sub.extend(b)
            while sub and sub[-1] == '':
                sub.pop()
            if not sub:
                sub = ['']
            pad = ' ' * len(marker)
            lines.append(marker + sub[0])
            lines.extend((pad + s) if s else '' for s in sub[1:])
        return lines + ['']
    if t == 'listItem':
        lines = []
        for ch in c:
            lines.extend(block(ch))
        return lines
    if t == 'blockquote':
        inner = []
        for ch in c:
            inner.extend(block(ch))
            inner.append('')
        while inner and inner[-1] == '':
            inner.pop()
        return [('> ' + s) if s else '>' for s in inner] + ['']
    if t == 'codeBlock':
        lang = (n.get('attrs') or {}).get('language') or ''
        code = ''.join(x.get('text', '') for x in c)
        return ['```' + lang] + code.split('\n') + ['```', '']
    if t == 'horizontalRule':
        return ['---', '']
    if t == 'image':
        return [inline([n]), '']
    unknown_types[t] += 1
    lines = []
    for ch in c:
        lines.extend(block(ch))
    return lines


def desc_to_md(desc):
    if not desc:
        return ''
    if not desc.startswith('[v2]'):
        return desc.strip()
    doc = json.loads(desc[4:])
    lines = []
    for n in doc:
        b = block(n)
        lines.extend(b)
        if b and b[-1] != '':
            lines.append('')
    md = '\n'.join(lines)
    md = re.sub(r'\n{3,}', '\n\n', md)
    return md.strip() + '\n'


# ---------- datos ----------
def find(n, i):
    if n['course']['id'] == i:
        return n
    for ch in n.get('children') or []:
        r = find(ch, i)
        if r:
            return r


def yaml_val(v):
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if v is None:
        return 'null'
    if isinstance(v, (int, float)):
        return str(v)
    return json.dumps(v, ensure_ascii=False)


def main():
    cl = json.load(open(os.path.join(RAW, 'courses_list.txt'), encoding='utf-8'))
    pages = {}
    trees = {}
    for f in glob.glob(os.path.join(RAW, 'pages', '*.json')):
        r = json.load(open(f, encoding='utf-8'))
        trees.setdefault(r['courseName'], r['course'])
        if r['selectedModule']:
            pages[r['selectedModule']] = r
    resumenes = {}
    rp = os.path.join(BASE, '_scripts', 'resumenes.json')
    if os.path.exists(rp):
        resumenes = json.load(open(rp, encoding='utf-8'))

    inventario = {'comunidad': COMMUNITY, 'url': f'https://www.skool.com/{COMMUNITY}/classroom',
                  'nota_acceso': 'privacy/minTier/minAccessLevel son valores crudos de Skool; la interpretación es probable (tier 2=Standard, 3=Premium).',
                  'cursos': []}
    pendientes = []
    tot_chars = 0
    for ci, c in enumerate(cl['allCourses'], 1):
        m = c['metadata']
        cname = c['name']
        ctitle = m.get('title', '').strip()
        cdir = f"{ci:02d}-{slugify(ctitle)}"
        priv = m.get('privacy')
        acceso = {'privacy': priv, 'privacy_interpretacion': PRIVACY.get(priv),
                  'minTier': m.get('minTier'), 'minTier_nombre': TIER.get(m.get('minTier')),
                  'minAccessLevel': m.get('minAccessLevel')}
        curso = {'orden': ci, 'titulo': ctitle, 'curso_id': cname, 'curso_uuid': c['id'],
                 'estado': 'publicado' if c.get('state') == 2 else 'borrador',
                 'url': f"https://www.skool.com/{COMMUNITY}/classroom/{cname}",
                 'numModules_skool': m.get('numModules'), 'acceso': acceso,
                 'descripcion': (m.get('desc') or '').strip(), 'carpeta': f'lecciones/{cdir}',
                 'lecciones': []}
        tree = trees.get(cname)
        order = []  # (node, modulo_title)
        if tree:
            def walk(n, mod=None):
                for ch in n.get('children') or []:
                    co = ch['course']
                    if co['unitType'] == 'module':
                        order.append((co, mod))
                    else:
                        walk(ch, co['metadata'].get('title', '').strip())
            walk(tree)
        else:
            pendientes.append(f'{cname}: sin árbol')
        for li, (co, mod) in enumerate(order, 1):
            lid = co['id']
            ltitle = co['metadata'].get('title', '').strip()
            url = f"https://www.skool.com/{COMMUNITY}/classroom/{cname}?md={lid}"
            pg = pages.get(lid)
            if not pg:
                pendientes.append(f'{cname}/{ltitle} ({lid})')
                continue
            node = find(pg['course'], lid)
            md = node['course']['metadata']
            body = desc_to_md(md.get('desc'))
            try:
                recursos = json.loads(md.get('resources') or '[]')
            except Exception:
                recursos = [md.get('resources')]
            video = pg.get('video') if md.get('videoId') else None
            video_link = md.get('videoLink')
            tiene_video = bool(md.get('videoId') or video_link)
            vurl = video_link or (url if md.get('videoId') else None)
            vid_links = sorted(set(re.findall(r'\((https?://[^)\s]*(?:youtube\.com|youtu\.be|loom\.com|vimeo\.com)[^)\s]*)\)', body)))
            chars = len(body)
            tot_chars += chars
            estado = 'publicado' if node['course'].get('state') == 2 else 'borrador'
            fname = f"{li:02d}-{slugify(ltitle)}.md"
            rel = f"lecciones/{cdir}/{fname}"
            fm = collections.OrderedDict([
                ('curso', ctitle), ('curso_id', cname), ('curso_estado', curso['estado']),
                ('modulo', mod), ('leccion', ltitle), ('leccion_id', lid), ('orden', li),
                ('estado', estado), ('url', url), ('tiene_video', tiene_video), ('video_url', vurl),
            ])
            if video:
                fm['video_nativo'] = {'proveedor': 'Skool (Mux)', 'video_id': video.get('id'),
                                      'playback_id': video.get('playbackId'),
                                      'duracion_ms': int(video['duration']) if video.get('duration') else None,
                                      'aspect_ratio': video.get('aspectRatio')}
            for k in ('videoLenMs', 'transcript'):
                if md.get(k):
                    fm[k] = md[k]
            fm['videos_enlazados'] = vid_links
            fm['recursos'] = [{'titulo': r.get('title'), 'archivo': r.get('file_name'), 'file_id': r.get('file_id'),
                               'tipo': r.get('file_content_type'), 'link': r.get('link') or r.get('url')}
                              if isinstance(r, dict) else r for r in recursos]
            fm['acceso_curso'] = acceso
            fm['lockFreeTrial'] = md.get('lockFreeTrial')
            fm['chars'] = chars
            lines = ['---']
            for k, v in fm.items():
                if isinstance(v, list):
                    if not v:
                        lines.append(f'{k}: []')
                    else:
                        lines.append(f'{k}:')
                        for it in v:
                            if isinstance(it, dict):
                                first = True
                                for kk, vv in it.items():
                                    if vv is None:
                                        continue
                                    lines.append(('  - ' if first else '    ') + f'{kk}: {yaml_val(vv)}')
                                    first = False
                            else:
                                lines.append(f'  - {yaml_val(it)}')
                elif isinstance(v, dict):
                    lines.append(f'{k}:')
                    for kk, vv in v.items():
                        lines.append(f'  {kk}: {yaml_val(vv)}')
                else:
                    lines.append(f'{k}: {yaml_val(v)}')
            lines.append('---')
            header = f"\n# {ltitle}\n\n> Curso: **{ctitle}**" + (f" · Módulo: **{mod}**" if mod else '') + \
                     f" · [Ver en Skool]({url})" + (' · *(borrador, no publicada)*' if estado == 'borrador' else '') + '\n\n'
            os.makedirs(os.path.join(OUT_L, cdir), exist_ok=True)
            open(os.path.join(BASE, rel), 'w', encoding='utf-8').write('\n'.join(lines) + header + body)
            res = resumenes.get(lid) or resumenes.get(lid[:8]) or {}
            curso['lecciones'].append({'orden': li, 'titulo': ltitle, 'leccion_id': lid, 'modulo': mod,
                                       'estado': estado, 'url': url, 'chars': chars, 'video': tiene_video,
                                       'video_url': vurl, 'videos_enlazados': vid_links,
                                       'recursos': [r.get('file_name') or r.get('title') if isinstance(r, dict) else r for r in recursos],
                                       'archivo': rel, 'resumen': res.get('resumen'), 'nivel': res.get('nivel')})
        inventario['cursos'].append(curso)

    allL = [l for c in inventario['cursos'] for l in c['lecciones']]
    pub = [l for c in inventario['cursos'] for l in c['lecciones'] if l['estado'] == 'publicado' and c['estado'] == 'publicado']
    inventario['totales'] = {'cursos': len(inventario['cursos']),
                             'cursos_publicados': sum(c['estado'] == 'publicado' for c in inventario['cursos']),
                             'lecciones_extraidas': len(allL),
                             'lecciones_publicadas_en_cursos_publicados': len(pub),
                             'lecciones_borrador_o_en_curso_borrador': len(allL) - len(pub),
                             'chars_total': tot_chars, 'lecciones_con_video': sum(l['video'] for l in allL),
                             'lecciones_con_recursos': sum(bool(l['recursos']) for l in allL),
                             'pendientes': pendientes}
    json.dump(inventario, open(os.path.join(BASE, 'inventario_skool.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(json.dumps(inventario['totales'], ensure_ascii=False, indent=1))
    print('tipos desconocidos:', dict(unknown_types))
    if resumenes:
        write_md(inventario)


def write_md(inv):
    t = inv['totales']
    L = ['# Inventario del classroom de Skool — AgenticOS', '',
         f"Fuente: {inv['url']} (extracción de solo lectura vía MCP de Skool, sesión de cofundador). "
         'Contenido íntegro de cada lección en `lecciones/`; datos estructurados en `inventario_skool.json`.', '',
         f"- Cursos: **{t['cursos']}** ({t['cursos_publicados']} publicados, {t['cursos'] - t['cursos_publicados']} en borrador)",
         f"- Lecciones extraídas: **{t['lecciones_extraidas']}** ({t['lecciones_publicadas_en_cursos_publicados']} publicadas en cursos publicados; "
         f"{t['lecciones_borrador_o_en_curso_borrador']} en borrador o dentro de cursos en borrador)",
         f"- Caracteres totales: **{t['chars_total']:,}**".replace(',', '.'),
         f"- Lecciones con video: **{t['lecciones_con_video']}** · con archivos adjuntos: **{t['lecciones_con_recursos']}**",
         f"- Pendientes/fallos: {', '.join(t['pendientes']) or 'ninguno'}", '',
         '**Niveles:** N1 entender · N2 aprovechar · N3 orquestar · N4 departamento de IA.  ',
         '**Acceso:** valores crudos de Skool (`privacy`, `minTier`, `minAccessLevel`); interpretación probable: tier 2 = Standard, tier 3 = Premium.', '']
    for c in inv['cursos']:
        a = c['acceso']
        acc = a['privacy_interpretacion'] or f"privacy {a['privacy']}"
        if a.get('minTier'):
            acc += f" · tier mínimo {a['minTier']} ({a['minTier_nombre']})"
        if a.get('minAccessLevel'):
            acc += f" · nivel mínimo {a['minAccessLevel']}"
        L += [f"## {c['orden']:02d}. {c['titulo']}", '',
              f"`{c['curso_id']}` · {c['estado']} · {acc} · {len(c['lecciones'])} lecciones · [abrir]({c['url']})", '',
              f"> {c['descripcion']}" if c['descripcion'] else '', '']
        if not c['lecciones']:
            L += ['*Sin lecciones (curso vacío).*', '']
            continue
        L += ['| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |',
              '|---|---|---|---|---:|:---:|---|:---:|---|']
        for l in c['lecciones']:
            rec = '<br>'.join(l['recursos']) if l['recursos'] else '—'
            vid = 'sí' if l['video'] else ('enlace' if l['videos_enlazados'] else 'no')
            est = 'publicada' if l['estado'] == 'publicado' else 'borrador'
            title = f"[{l['titulo']}]({l['archivo']})".replace('|', '\\|')
            L.append(f"| {l['orden']} | {title} | {(l['modulo'] or '—').replace('|', '/')} | {est} | {format(l['chars'], ',').replace(',', '.')} | {vid} | {rec} | "
                     f"{l['nivel'] or '?'} | {(l['resumen'] or '').replace('|', '/')} |")
        L.append('')
    open(os.path.join(BASE, 'INVENTARIO_SKOOL.md'), 'w', encoding='utf-8').write('\n'.join(L))
    print('INVENTARIO_SKOOL.md escrito')


if __name__ == '__main__':
    main()
