#!/usr/bin/env python3
"""Erzeugt lineare-algebra-1/index.html aus den LaTeX-Quellen der Mitschrift.

Aufruf: python3 tools/linalg/build.py <Quellordner mit main.tex> [Ausgabedatei]
Benötigt pandoc, pdflatex, pdftocairo, node und bs4. Seitengerüst, Stil und Skripte
kommen aus analysis-1/index.html, damit beide Skripten gleich aussehen.
"""
import json, os, re, subprocess, sys, tempfile, html
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

ROOT = Path(__file__).resolve().parents[2]
SRC = Path(sys.argv[1]).resolve()
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'lineare-algebra-1' / 'index.html'
WORK = Path(tempfile.mkdtemp(prefix='linalg-'))

CHAPTERS = ['00-einfuehrung', '01-gleichungssysteme', '02-strukturen', '03-vektorraeume',
            '04-abbildungen', '04-fortsetzung', '05-matrizen', 'literatur']
KLASSE = {'Satz': 'satz', 'Korollar': 'satz', 'Definition': 'defn', 'Bemerkung': 'bem',
          'Lemma': 'lem', 'Beispiel': 'lernbsp', 'Algorithmus': 'nebengedanken'}
MACROS = {
    r'\R': r'\mathbb R', r'\Z': r'\mathbb Z', r'\Span': r'\operatorname{Span}', r'\Bild': r'\operatorname{Im}',
    r'\Rang': r'\operatorname{rang}', r'\SR': r'\operatorname{SR}', r'\ZR': r'\operatorname{ZR}',
    r'\sr': r'\operatorname{sr}', r'\zr': r'\operatorname{zr}', r'\Lsg': r'\mathcal L', r'\trans': r'^{\mathrm T}',
    r'\eins': r'\mathbf{1}', r'\vek': r'\begin{pmatrix}#1\end{pmatrix}', r'\mat': r'\begin{bmatrix}#1\end{bmatrix}',
    r'\fokus': r'\textcolor{royalblue}{#1}', r'\frei': r'\textcolor{firebrick}{#1}',
}


def arg(s, i, open_='{', close='}'):
    """Liest ein Argument in Klammern ab Position i (Leerraum davor erlaubt)."""
    while i < len(s) and s[i] in ' \t\n':
        i += 1
    if i >= len(s) or s[i] != open_:
        return None, i
    depth, j = 0, i
    while j < len(s):
        c = s[j]
        if c == '\\':
            j += 2
            continue
        if c == open_:
            depth += 1
        elif c == close:
            depth -= 1
            if depth == 0:
                return s[i + 1:j], j + 1
        j += 1
    raise ValueError('Klammer nicht geschlossen bei ' + s[i:i + 60])


def replace_cmd(s, name, n, fn, optional=False):
    out, i, pat = [], 0, re.compile(r'\\' + name + r'(?![A-Za-z])')
    while True:
        m = pat.search(s, i)
        if not m:
            out.append(s[i:])
            return ''.join(out)
        out.append(s[i:m.start()])
        j, opt, args = m.end(), None, []
        if optional:
            o, k = arg(s, j, '[', ']')
            if o is not None:
                opt, j = o, k
        for _ in range(n):
            a, j = arg(s, j)
            args.append(a)
        out.append(fn(opt, *args))
        i = j


tikz_pics = []


def tikz(s):
    def sub(m):
        tikz_pics.append(m.group(0))
        return f'@@TIKZ:{len(tikz_pics) - 1}@@'
    return re.sub(r'\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}', sub, s, flags=re.S)


chapter_numbers = []


def enum_marks(s):
    def fmt_of(label):
        kind = 'i' if 'roman' in label else 'a' if 'alph' in label else 'A' if 'Alph' in label else '1'
        paren = '(' in label
        return ('p' if paren else 'd' if label.rstrip('}').endswith('.') else 'r') + kind
    out, i = [], 0
    for m in re.finditer(r'\\begin\{enumerate\}(\[[^\]]*\])?', s):
        look = s[m.end():m.end() + 300]
        label = m.group(1) or ''
        d = re.search(r'\\def\\labelenumi\{(.*?)\}\s*\n', look)
        if d:
            label = d.group(1)
        c = re.search(r'\\setcounter\{enumi\}\{(\d+)\}', look)
        start = int(c.group(1)) + 1 if c else 1
        out.append(s[i:m.start()])
        out.append(f'\n\n@@OL:{fmt_of(label) if label else "d1"}:{start}@@\n\n' + s[m.start():m.end()])
        i = m.end()
    out.append(s[i:])
    return ''.join(out)


def preprocess(s):
    s = re.sub(r'(?m)^%.*\n', '', s)
    s = tikz(s)
    s = enum_marks(s)
    s = re.sub(r'\\includegraphics\[[^\]]*page=(\d+)[^\]]*\]\{Abbildungen\.pdf\}', r'@@ABBI:\1@@', s)
    for k, v in {'Satz': 'firebrick', 'Korollar': 'firebrick', 'Definition': 'royalblue', 'Bemerkung': 'teal', 'Lemma': 'purple', 'Beispiel': 'green', 'Sek': 'gray', 'Tinte': 'navy', 'Orange': 'sienna'}.items():
        s = s.replace('\\textcolor{' + k + '}', '\\textcolor{' + v + '}')
    s = re.sub(r'\\renewcommand\{\\arraystretch\}\{[^}]*\}', '', s)
    s = replace_cmd(s, 'kapitel', 2, lambda o, n, t: (chapter_numbers.append(n), f'\\section{{{t}}}')[1])
    s = replace_cmd(s, 'termin', 2, lambda o, n, d: f'\n\n@@TERMIN:{n}:{d}@@\n\n')
    s = replace_cmd(s, 'abb', 1, lambda o, n: f'\n\n@@ABB:{n}@@\n\n', optional=True)
    s = replace_cmd(s, 'quer', 2, lambda o, i, t: f'@@QUER:{i}:{t}@@')
    s = replace_cmd(s, 'absatz', 1, lambda o, t: f'\\textbf{{{t}}}~')
    s = re.sub(r'\\begin\{kasten\}(\[[^\]]*\])?', lambda m: '\\KSTART' + (m.group(1) or '[]'), s)
    s = replace_cmd(s, 'KSTART', 2, lambda o, typ, t: f'\n\n@@KSTART:{o}:{typ}@@ \\textbf{{{t}}}@@KTEND@@\n\n', optional=True)
    s = s.replace('\\end{kasten}', '\n\n@@KEND@@\n\n')
    s = re.sub(r'\\beweis(?![A-Za-z])\s*', '\n\n@@PSTART@@ ', s)
    s = re.sub(r'\\schluss(?![A-Za-z])', '@@PEND@@', s)
    s = re.sub(r'\\beweisende(?![A-Za-z])', '@@QED@@', s)
    s = re.sub(r'\\hinweis(\{\})?', r'\\textbf{Hinweis.}~', s)
    s = re.sub(r'\\(Needspace\{[^}]*\}|clearpage|phantomsection|smallskip|medskip|noindent)', '', s)
    s = re.sub(r'\\addcontentsline\{[^}]*\}\{[^}]*\}\{[^}]*\}', '', s)
    s = re.sub(r'\\section\*\{([^}]*)\}', r'\\section{\1}', s)
    return s


body = ''.join(preprocess((SRC / 'kapitel' / f'{c}.tex').read_text(encoding='utf-8')) + '\n\n' for c in CHAPTERS)
(WORK / 'body.tex').write_text(body, encoding='utf-8')
html_body = subprocess.run(['pandoc', '-f', 'latex', '-t', 'html5', '--mathjax', '--wrap=none', str(WORK / 'body.tex')],
                           capture_output=True, text=True, check=True).stdout

# --- Abbildungen und TikZ als SVG ---
def svg_clean(svg, prefix):
    svg = re.sub(r'<\?xml[^>]*>\s*', '', svg)
    ids = set(re.findall(r'id="([^"]+)"', svg))
    for i in sorted(ids, key=len, reverse=True):
        svg = svg.replace(f'id="{i}"', f'id="{prefix}{i}"').replace(f'"#{i}"', f'"#{prefix}{i}"').replace(f'(#{i})', f'(#{prefix}{i})')
    return svg


def pdf_page_svg(pdf, page, prefix):
    out = WORK / f'{prefix}.svg'
    subprocess.run(['pdftocairo', '-svg', '-f', str(page), '-l', str(page), str(pdf), str(out)], check=True)
    return svg_clean(out.read_text(encoding='utf-8'), prefix)


preamble = (SRC / 'gestaltung.tex').read_text(encoding='utf-8')
preamble = preamble.split('\\usepackage[unicode')[0]
preamble = preamble.replace('\\usepackage[margin=2.4cm]{geometry}', '')
tikz_svg = []
for k, pic in enumerate(tikz_pics):
    d = WORK / f't{k}'
    d.mkdir()
    (d / 'p.tex').write_text('\\documentclass[border=2pt]{standalone}\n' + preamble +
                             '\n\\begin{document}\n' + pic + '\n\\end{document}\n', encoding='utf-8')
    subprocess.run(['pdflatex', '-interaction=nonstopmode', 'p.tex'], cwd=d, capture_output=True)
    tikz_svg.append(pdf_page_svg(d / 'p.pdf', 1, f't{k}-'))

# --- Markierungen in HTML-Struktur übersetzen ---
soup = BeautifulSoup('<div id="root">' + html_body + '</div>', 'html.parser')
root = soup.find(id='root')

for p in root.find_all('p'):
    t = p.get_text().strip()
    m = re.fullmatch(r'@@ABB:(\d+)@@', t)
    if m:
        n = int(m.group(1))
        p.replace_with(BeautifulSoup(f'<div class="center fig">{pdf_page_svg(SRC / "Abbildungen.pdf", n, f"a{n}-")}</div>', 'html.parser'))
        continue
    m = re.fullmatch(r'@@TERMIN:(\d+):(.*)@@', t)
    if m:
        p.replace_with(BeautifulSoup(f'<p class="vo" id="vo-{m.group(1)}"><strong>{m.group(1)}. Vorlesung</strong> ({html.escape(m.group(2))})</p>', 'html.parser'))

for p in root.find_all('p'):
    m = re.fullmatch(r'@@OL:(\w)(\w):(\d+)@@', p.get_text().strip())
    if m:
        ol = p.find_next('ol')
        if ol is not None:
            style, kind, start = m.group(1), m.group(2), int(m.group(3))
            ol['type'] = kind
            if start != 1:
                ol['start'] = str(start)
            if style == 'p':
                ol['class'] = ol.get('class', []) + ['paren', 'k' + {'i': 'i', 'a': 'a', 'A': 'A', '1': 'n'}[kind]]
                ol['style'] = f'counter-reset:li {start - 1}'
            elif style == 'r':
                ol['class'] = ol.get('class', []) + ['rparen', 'k' + {'i': 'i', 'a': 'a', 'A': 'A', '1': 'n'}[kind]]
                ol['style'] = f'counter-reset:li {start - 1}'
        p.decompose()

text = str(root)
text = re.sub(r'@@ABBI:(\d+)@@', lambda m: f'<span class="tikz">{pdf_page_svg(SRC / "Abbildungen.pdf", int(m.group(1)), "i" + m.group(1) + "-")}</span>', text)
text = re.sub(r'@@TIKZ:(\d+)@@', lambda m: f'<span class="tikz">{tikz_svg[int(m.group(1))]}</span>', text)
text = text.replace('@@QED@@', '<span class="qed">:3</span>')
soup = BeautifulSoup(text, 'html.parser')
root = soup.find(id='root')

BOXES = set(KLASSE.values())


def statement_anchor(number):
    """Keep the original fragment IDs after changing the visible numbering."""
    chapter, suffix = number.split('.', 1)
    return f'nr-{int(chapter) - 1}.{suffix}'


def group_boxes(container):
    kids = list(container.children)
    i = 0
    while i < len(kids):
        k = kids[i]
        if getattr(k, 'name', None) == 'p' and k.get_text().strip().startswith('@@KSTART:'):
            m = re.match(r'@@KSTART:([^:]*):([A-Za-z]+)@@', k.get_text().strip())
            nr, typ = m.group(1), m.group(2)
            strong = k.find('strong')
            title = strong.decode_contents() if strong else ''
            if nr:
                label = f'{typ} {nr}' + (f' ({title})' if title else '')
            else:
                label = 'Lernbeispiel: ' + title
            box = soup.new_tag('div', attrs={'class': KLASSE.get(typ, 'bem')})
            if nr:
                box['id'] = statement_anchor(nr)
            bt = BeautifulSoup(f'<div class="bt">{label}</div>', 'html.parser')
            box.append(bt)
            k.replace_with(box)
            j = i + 1
            while j < len(kids):
                n = kids[j]
                if getattr(n, 'name', None) == 'p' and n.get_text().strip() == '@@KEND@@':
                    n.decompose()
                    break
                box.append(n.extract())
                j += 1
            group_proofs(box)
            i = j + 1
        else:
            i += 1


def group_proofs(container):
    kids = list(container.children)
    i = 0
    while i < len(kids):
        k = kids[i]
        if getattr(k, 'name', None) == 'p' and k.get_text().lstrip().startswith('@@PSTART@@'):
            pr = soup.new_tag('div', attrs={'class': 'proof'})
            k.insert_before(pr)
            j, done = i, False
            while j < len(kids) and not done:
                n = kids[j]
                if j > i and (getattr(n, 'name', None) in ('h1', 'h2', 'h3') or
                              (getattr(n, 'name', None) == 'div' and set(n.get('class') or []) & BOXES) or
                              (getattr(n, 'name', None) == 'p' and ('vo' in (n.get('class') or []) or n.get_text().lstrip().startswith('@@PSTART@@')))):
                    break
                if '@@PEND@@' in str(n):
                    done = True
                pr.append(n.extract())
                j += 1
            i = j
        else:
            i += 1


group_boxes(root)
group_proofs(root)
text = str(root)
text = text.replace('@@PSTART@@', '<em>Beweis.</em>').replace('@@PEND@@', '<span class="qed">:3</span>')
assert '@@' not in re.sub(r'@@QUER:[^@]+@@', '', text), re.findall(r'@@[^@]{0,40}', text)[:5]
soup = BeautifulSoup(text, 'html.parser')
root = soup.find(id='root')

# --- Überschriften nummerieren, Inhaltsverzeichnis ---
toc, ch_i, sub_n, subsub_n, chap = [], -1, 0, 0, None
for h in root.find_all(['h1', 'h2', 'h3']):
    title = h.decode_contents()
    if h.name == 'h1':
        ch_i += 1
        if ch_i < len(chapter_numbers):
            chap, sub_n, subsub_n = chapter_numbers[ch_i], 0, 0
            num = chap
        else:
            num = ''
        hid = h.get('id') or re.sub(r'\W+', '-', h.get_text().lower()).strip('-')
        h['id'] = hid
        h['data-number'] = num
        if num != '':
            h.insert(0, BeautifulSoup(f'<span class="header-section-number">{num}</span> ', 'html.parser'))
        toc.append(('h1', hid, num, title, []))
    elif h.name == 'h2':
        sub_n += 1
        subsub_n = 0
        num = f'{chap}.{sub_n}'
        hid = h.get('id') or re.sub(r'\W+', '-', h.get_text().lower()).strip('-')
        h['id'], h['data-number'] = hid, num
        h.insert(0, BeautifulSoup(f'<span class="header-section-number">{num}</span> ', 'html.parser'))
        toc[-1][4].append((hid, num, title))
    elif sub_n and 'unnumbered' not in h.get('class', []):
        subsub_n += 1
        num = f'{chap}.{sub_n}.{subsub_n}'
        h['data-number'] = num
        h.insert(0, BeautifulSoup(f'<span class="header-section-number">{num}</span> ', 'html.parser'))

# --- Inhalt in .cv-Blöcke je Überschrift teilen ---
blocks, cur = [], []
for k in list(root.children):
    if getattr(k, 'name', None) in ('h1', 'h2') and cur:
        blocks.append(cur)
        cur = []
    cur.append(k)
if cur:
    blocks.append(cur)
parts = []
for b in blocks:
    inner = ''.join(str(x) for x in b)
    plain = len(re.sub(r'<[^>]+>', '', inner))
    h = max(60, int(plain * 0.33 + inner.count('class="katex-display"') * 30 + inner.count('<svg') * 220))
    parts.append(f'<div class="cv" style="--h:{h}px;--hm:{int(h * 1.35)}px">{inner}</div>')
content = '\n'.join(parts)

# --- Formeln mit KaTeX rendern ---
(WORK / 'content.html').write_text(content, encoding='utf-8')
(WORK / 'macros.json').write_text(json.dumps(MACROS), encoding='utf-8')
render = f'''
const fs=require('fs');const katex=require({json.dumps(str(ROOT / 'learn/vendor/katex-0.16.11/katex.min.js'))});
const macros=JSON.parse(fs.readFileSync({json.dumps(str(WORK / 'macros.json'))},'utf8'));
let h=fs.readFileSync({json.dumps(str(WORK / 'content.html'))},'utf8');let bad=0;
const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
h=h.replace(/<span class="math (inline|display)">\\\\[(\\[]([\\s\\S]*?)\\\\[)\\]]<\\/span>/g,(m,k,t)=>{{
  const tex=dec(t).replace(/@@QUER:([^:@]+):([^@]+)@@/g,'$2~$1');try{{return katex.renderToString(tex,{{displayMode:k==='display',throwOnError:true,macros:{{...macros}},strict:'ignore',trust:false}});}}
  catch(e){{bad++;console.error('KaTeX:',e.message.split('\\n')[0],'|',tex.slice(0,90));return katex.renderToString(tex,{{displayMode:k==='display',throwOnError:false,macros:{{...macros}},strict:'ignore'}});}}}});
fs.writeFileSync({json.dumps(str(WORK / 'content.html'))},h);console.error('KaTeX-Fehler:',bad);
'''
(WORK / 'render.js').write_text(render, encoding='utf-8')
subprocess.run(['node', str(WORK / 'render.js')], check=True)
content = (WORK / 'content.html').read_text(encoding='utf-8')
content = re.sub(r'@@QUER:([^:@]+):([^@]+)@@',
                 lambda m: f'<a href="#{statement_anchor(m.group(1))}">{m.group(2)}&nbsp;{m.group(1)}</a>',
                 content)
assert '@@' not in content, re.findall(r'@@[^@]{0,40}', content)[:5]

# --- Seite aus der Analysis-Vorlage zusammensetzen ---
tpl = (ROOT / 'analysis-1' / 'index.html').read_text(encoding='utf-8')
head, rest = tpl.split('<body', 1)
title = 'Lineare Algebra 1 – Mitschrift Faber'
desc = ('Lineare Algebra 1 – Mitschrift Faber (WiSe 2026): das komplette Skriptum im Browser mit Definitionen, '
        'Sätzen, Beweisen, Beispielen und Abbildungen.')
head = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', head)
head = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title, head)
head = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\g<1>' + desc, head)
head = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + desc, head)
head = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', head)
head = head.replace('https://math.grazer.net/analysis-1/', 'https://math.grazer.net/lineare-algebra-1/')
head = re.sub(r'<meta property="og:image[^>]*>\n?', '', head)
head = head.replace('<meta name="twitter:card" content="summary_large_image">', '<meta name="twitter:card" content="summary">')

body_tpl = '<body' + rest
side_start = body_tpl.index('<nav id="side"')
main_start = body_tpl.index('<main')
main_end = body_tpl.index('</main>') + len('</main>')
side_html = body_tpl[side_start:main_start]
nav_close = side_html.rindex('</nav>')
side_top_end = side_html.index('<div class="sh"') if '<div class="sh"' in side_html else None


def toc_html():
    out = ['<ul>']
    for _, hid, num, ttl, subs in toc:
        lab = f'<span class="toc-section-number">{num}</span> ' if num != '' else ''
        out.append(f'<li><a href="#{hid}">{lab}{ttl}</a>')
        if subs:
            out.append('<ul>' + ''.join(f'<li><a href="#{i}"><span class="toc-section-number">{n}</span> {t}</a></li>' for i, n, t in subs) + '</ul>')
        out.append('</li>')
    out.append('</ul>')
    return ''.join(out)


m_sh = re.search(r'<div class="sh">.*?</div>', side_html, re.S)
side_new = side_html[:m_sh.end()] + toc_html() + side_html[nav_close:] if m_sh else side_html

main_tpl = body_tpl[main_start:main_end]
doc_start = main_tpl.index('<article class="doc">')
doc_end = main_tpl.index('</article>')
pre_doc = main_tpl[:doc_start]
post_doc = main_tpl[doc_end:]

vorlesungen = []
for line in (SRC / 'auftakt.tex').read_text(encoding='utf-8').splitlines():
    m = re.match(r'\\eintrag\{(\d+)\}\{([^}]*)\}\{([^}]*)\}', line)
    if m:
        vorlesungen.append(f'<li><a href="#vo-{m.group(1)}">{m.group(1)}. Vorlesung · {m.group(2)}</a> – {html.escape(m.group(3))}</li>')
hero = f'''<article class="doc">
<header class="hero">
  <nav class="crumbs" aria-label="Lernen und Downloads"><span><a href="/learn/lineare-algebra-1/">Lernen</a><a href="/tools/media-upload/downloads/LineareAlgebra1-Skriptum.pdf" download>PDF ↓</a><a href="/tools/media-upload/downloads/LineareAlgebra1-LaTeX.zip" download>LaTeX (ZIP) ↓</a></span></nav>
  <h1>Lineare Algebra 1</h1>
  <p class="sub">Mitschrift Faber</p>
  <p class="who">22. Oktober bis 17. Dezember · WiSe 2026</p>
  <p>Definitionen, Sätze, Lemmata, Bemerkungen und Beispiele tragen die Nummern aus der Vorlesung. Grüne Beispiele zeigen die Rechenschritte an konkreten Aufgaben.</p>
  <div class="legend">
    <span style="border-color:var(--satz-c);background:var(--satz-b)">Sätze und Korollare</span>
    <span style="border-color:var(--defn-c);background:var(--defn-b)">Definitionen</span>
    <span style="border-color:var(--bem-c);background:var(--bem-b)">Bemerkungen</span>
    <span style="border-color:var(--lem-c);background:var(--lem-b)">Lemmata</span>
    <span style="border-color:var(--ng-c);background:var(--ng-b)">Algorithmen</span>
    <span style="border-color:var(--lb-c);background:var(--lb-b)">Beispiele</span>
  </div>
  <details class="vz"><summary>Vorlesungsverzeichnis</summary><ol class="vzl">{''.join(vorlesungen)}</ol>
  <p class="note">Die 13. Vorlesung (Lemma 5.26 bis Korollar 5.36) stammt aus einer zweiten Mitschrift. Die Nummer 5.39 wurde in der Vorlage übersprungen.</p></details>
</header>
'''
extra_css = '''<style>
.doc .fig{margin:14px 0;overflow-x:auto}.doc .fig svg{max-width:100%;height:auto}
.doc .tikz{display:inline-block;vertical-align:middle;max-width:100%}.doc .tikz svg{max-width:100%;height:auto}
:root[data-theme=dark] .doc .fig svg,:root[data-theme=dark] .doc .tikz svg{filter:invert(.92) hue-rotate(180deg)}
.doc p.vo{margin:26px 0 8px;font:600 15px "Fira Sans",sans-serif;color:var(--mute)}
.doc .qed{float:right;font:12px "Fira Sans",sans-serif;border:1px solid currentColor;padding:0 3px;margin-left:8px}
.hero .vz{margin-top:16px;font:15px/1.5 "Fira Sans",sans-serif}.hero .vz summary{cursor:pointer;font-weight:600}
.hero .vzl{margin:8px 0;padding-left:0;list-style:none}.hero .vzl li{padding:2px 0}.hero .note{color:var(--mute);font-size:14px}
ol.paren,ol.rparen{list-style:none;padding-left:2.4em}ol.paren>li,ol.rparen>li{counter-increment:li;position:relative}
ol.paren>li::before,ol.rparen>li::before{position:absolute;left:-2.4em;width:2.1em;text-align:right}
ol.paren.ki>li::before{content:"(" counter(li,lower-roman) ")"}ol.paren.ka>li::before{content:"(" counter(li,lower-alpha) ")"}
ol.paren.kA>li::before{content:"(" counter(li,upper-alpha) ")"}ol.paren.kn>li::before{content:"(" counter(li) ")"}
ol.rparen.ki>li::before{content:counter(li,lower-roman) ")"}ol.rparen.ka>li::before{content:counter(li,lower-alpha) ")"}
ol.rparen.kA>li::before{content:counter(li,upper-alpha) ")"}ol.rparen.kn>li::before{content:counter(li) ")"}
.doc table{border-collapse:collapse;margin:10px auto}.doc td,.doc th{padding:2px 10px}
</style>
'''
main_new = pre_doc + extra_css + hero + content + '\n' + post_doc

# Skripte: Dandelin-Visualisierung entfernen
scripts = body_tpl[main_end:]
scripts = re.sub(r'<script>\s*\{\s*const \$v=id=>document\.getElementById\(id\);.*?</script>', '', scripts, flags=re.S)
body_new = body_tpl[:side_start] + side_new + main_new + scripts
body_new = body_new.replace('<b class="tt">Analysis 1</b>', '<b class="tt">Lineare Algebra 1</b>')
body_new = body_new.replace('</body>', '<script>' + (ROOT / 'tools' / 'linalg' / 'suche.js').read_text(encoding='utf-8') + '</script>\n</body>')
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(head + body_new, encoding='utf-8')
print(OUT, f'{OUT.stat().st_size // 1024} KB', 'Kapitel', chapter_numbers, 'Abschnitte', sum(len(t[4]) for t in toc))
