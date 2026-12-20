import re, sys, html
from html.parser import HTMLParser
src, outdir = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()
h = re.sub(r'<svg.*?</svg>', '[Abbildung]', h, flags=re.S)
h = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', h, flags=re.S)
# katex spans -> $tex$ ; display math detection via katex-display wrapper
def kat(m):
    return ' $' + html.unescape(m.group(1)) + '$ '
# replace katex span with aria-label; need to drop its inner content: do via parser
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.out=[]; s.skip=0; s.stack=[]
    def handle_starttag(s, tag, a):
        a=dict(a); cls=a.get('class','') or ''
        if s.skip:
            if tag not in ('br','img','hr','meta','link','input'): s.skip+=1
            return
        if 'katex' in cls.split() and 'aria-label' in a:
            s.out.append(' $'+a['aria-label']+'$ ')
            s.skip=1; return
        if a.get('id') and not a['id'].startswith('toc'):
            if tag in ('h1','h2','h3'): s.out.append('\n\n'+'#'*int(tag[1])+' ')
            s.out.append('[#'+a['id']+'] ')
        elif tag in ('h1','h2','h3'): s.out.append('\n\n'+'#'*int(tag[1])+' ')
        if tag in ('p','div','li','br','tr'): s.out.append('\n')
        if tag=='li': s.out.append('- ')
    def handle_endtag(s, tag):
        if s.skip:
            s.skip-=1; return
        if tag in ('p','div','h1','h2','h3'): s.out.append('\n')
    def handle_data(s, d):
        if not s.skip: s.out.append(d)
p=P(); p.feed(h)
t=''.join(p.out)
t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n\s*\n\s*\n+','\n\n',t)
# split by h1 chapters
parts=re.split(r'\n(?=# \[#)', t)
import os
n=0
for part in parts:
    m=re.match(r'# \[#([^\]]+)\]', part)
    if not m: 
        open(os.path.join(outdir,'00-vorspann.md'),'w').write(part); continue
    n+=1
    open(os.path.join(outdir,f'kapitel-{n}.md'),'w').write(part.strip()+'\n')
print(n,'Kapitel')
