"""Builds guia.html, checklist.html and portada.html from guia.md (pizarra style)."""
import re, markdown, pathlib
D = pathlib.Path(__file__).parent
INK, RD, BL, GR, AM = '#1A1A1A', '#E63946', '#1D6FD1', '#2A9D57', '#F2A900'

def rod(x, y, ang, L=170):  # electrode: tip at (x,y), leaning back by ang degrees
    return (f'<g transform="rotate({ang} {x} {y})"><rect x="{x-7}" y="{y-L}" width="14" height="{L-8}" rx="3" fill="#C9CED6" stroke="{INK}" stroke-width="4"/>'
            f'<rect x="{x-11}" y="{y-L-40}" width="22" height="46" rx="6" fill="{INK}"/></g>')
def spark(x, y):
    return ''.join(f'<line x1="{x}" y1="{y}" x2="{x+22*c}" y2="{y+22*s}" stroke="{AM}" stroke-width="5" stroke-linecap="round"/>'
                   for c, s in [(1, 0), (-1, 0), (.7, -.7), (-.7, -.7), (0, -1)])
def plate(y, x0=40, x1=560):
    return f'<rect x="{x0}" y="{y}" width="{x1-x0}" height="40" fill="none" stroke="{INK}" stroke-width="5"/>'
def T(x, y, s, col=INK, size=26, anchor='middle'):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}" font-weight="800">{s}</text>'
def svg(body, h=300):
    return f'<figure><svg viewBox="0 0 600 {h}" role="img">{body}</svg></figure>'

SVG = {
 'arc': svg(plate(200) + rod(300, 172, 0) + spark(300, 186) +
            f'<line x1="330" y1="172" x2="330" y2="200" stroke="{RD}" stroke-width="5"/>' +
            T(450, 192, 'ARCO ≈ GROSOR', RD) + T(450, 222, 'del alambre', RD, 22) + T(300, 280, 'Arco largo = poros y salpicadura', INK, 24)),
 'angle': svg(plate(200) + rod(300, 198, -15) + spark(300, 198) +
              f'<path d="M300 198 L300 60" stroke="{BL}" stroke-width="3" stroke-dasharray="10 8"/><path d="M300 110 A88 88 0 0 0 277 113" fill="none" stroke="{RD}" stroke-width="5"/>' +
              T(195, 95, '10°–15°', RD) + f'<path d="M360 270 L500 270" stroke="{GR}" stroke-width="6" marker-end="url(#ah)"/>' +
              f'<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="{GR}"/></marker></defs>' +
              T(430, 300, 'AVANCE', GR, 22) + T(140, 270, 'Arrastre: inclina hacia', INK, 20) + T(140, 292, 'donde vienes', INK, 20), 320),
 'bead': svg(f'<rect x="40" y="90" width="520" height="120" fill="none" stroke="{INK}" stroke-width="5"/>' +
             ''.join(f'<path d="M{x} 120 q18 30 0 60" fill="none" stroke="{INK}" stroke-width="4"/>' for x in range(90, 500, 26)) +
             f'<path d="M80 120 H520 M80 180 H520" stroke="{INK}" stroke-width="4"/><path d="M545 120 V180" stroke="{RD}" stroke-width="5"/>' +
             T(300, 60, 'Vista de arriba: ondas parejas', INK, 24) + T(300, 250, 'Ancho ≈ 2–3 × el diámetro del electrodo', RD, 24), 270),
}
def defect(i, x, y):
    b = f'<path d="M{x} {y} h90 M{x+130} {y} h90" stroke="{INK}" stroke-width="5"/><rect x="{x}" y="{y}" width="220" height="50" fill="none" stroke="{INK}" stroke-width="5"/>'
    if i == 0: b += f'<path d="M{x+60} {y} q50 -60 100 0" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/><path d="M{x+52} {y} q4 10 10 0 M{x+158} {y} q4 10 10 0" stroke="{RD}" stroke-width="5" fill="none"/>'
    if i == 1: b += f'<path d="M{x+80} {y} q-5 -95 30 -95 q35 0 30 95" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/>'
    if i == 2: b += f'<path d="M{x+70} {y} q40 -50 80 0" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/><path d="M{x+100} {y+4} l10 40 l10 -40" fill="none" stroke="{RD}" stroke-width="5"/>'
    if i == 3: b += f'<path d="M{x+60} {y} q50 -55 100 0" fill="#F2C9A0" stroke="{INK}" stroke-width="4"/>' + ''.join(f'<circle cx="{x+cx}" cy="{y-cy}" r="6" fill="#fff" stroke="{INK}" stroke-width="3"/>' for cx, cy in [(90, 12), (112, 24), (130, 10)])
    name = ['Socavado', 'Sobremonta', 'Falta de penetración', 'Porosidad'][i]
    return b + T(x + 110, y + 90, name, RD, 24)
SVG['defects'] = svg(defect(0, 40, 120) + defect(1, 340, 120) + defect(2, 40, 300) + defect(3, 340, 300), 420)

md = (D / 'guia.md').read_text()
md = md.replace('### 1. Longitud del arco\n', '### 1. Longitud del arco\n\n@@arc@@\n')
md = md.replace('### 2. Ángulo del electrodo\n', '### 2. Ángulo del electrodo\n\n@@angle@@\n')
md = md.replace('### 3. Velocidad de avance\n', '### 3. Velocidad de avance\n\n@@bead@@\n')
md = md.replace('Tu cordón te habla. Esta tabla es tu traductor.\n', 'Tu cordón te habla. Esta tabla es tu traductor.\n\n@@defects@@\n')
md = md.replace('- [ ] ', '- ☐ ')
for k in SVG: assert f'@@{k}@@' in md, k
head, _, body = md.partition('## Wepa')
body = '## Wepa' + body
html = markdown.markdown(body, extensions=['tables'])
for k, v in SVG.items(): html = html.replace(f'<p>@@{k}@@</p>', v)
for h in ('Capítulo', 'Bonus', 'Plan de', 'Checklist', 'Mini'): html = html.replace(f'<h2>{h}', f'<h2 class="ch">{h}')
toc = ''.join(f'<li>{h}</li>' for h in re.findall(r'<h2[^>]*>(.*?)</h2>', html))

CSS = f"""@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=block');
@font-face{{font-family:P;src:url(poppins900.ttf);font-weight:900}}@font-face{{font-family:P;src:url(poppins800.ttf);font-weight:800}}
@page{{size:letter;margin:0.7in 0.75in}}
body{{font-family:Poppins,P,sans-serif;font-size:10.5pt;line-height:1.55;color:{INK};background:#fff;margin:0}}
h1,h2,h3{{font-family:P,Poppins;font-weight:900;line-height:1.15}}
h2{{font-size:22pt;color:{RD};margin:1.4em 0 .4em;break-after:avoid}} h2.ch{{break-before:page;margin-top:0}}
h3{{font-size:14pt;color:{BL};break-after:avoid}}
strong{{font-weight:600}} figure{{margin:12px auto;max-width:420px;break-inside:avoid}} svg{{width:100%;font-family:P}}
table{{border-collapse:collapse;width:100%;margin:10px 0;font-size:9pt;break-inside:avoid}}
th{{background:{INK};color:#fff;text-align:left;padding:6px 8px;font-weight:600}} td{{border-bottom:1.5px solid #C9CED6;padding:6px 8px;vertical-align:top}}
blockquote{{margin:12px 0;padding:10px 16px;background:#fff;border:3px solid {INK};border-radius:10px}}
ul{{padding-left:1.2em}} li{{margin:.2em 0}}
.cover{{height:9.3in;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;break-after:page;border:6px solid #8A9097;border-radius:14px;padding:0 .5in}}
.cover h1{{font-size:44pt;margin:.2em 0}} .cover h1 span{{color:{RD}}}
.tag{{display:inline-block;background:{INK};color:#fff;font:900 16pt P;padding:6px 22px;border-radius:10px;transform:rotate(-3deg)}}
.toc{{break-after:page}} .toc li{{font-weight:600;margin:.45em 0}}"""

COVER_ART = f'<svg viewBox="0 0 600 260" style="width:70%">{plate(200)}{rod(300, 190, -15)}{spark(300, 196)}<path d="M80 196 q12 -18 24 0 q12 -18 24 0 q12 -18 24 0 q12 -18 24 0 q12 -18 24 0 q12 -18 24 0 q12 -18 24 0 q12 -18 24 0" fill="none" stroke="{INK}" stroke-width="5"/></svg>'
cover = f"""<section class="cover"><div class="tag">GUÍA PDF</div>
<h1>El cordón perfecto<br><span>no es suerte</span></h1>{COVER_ART}
<p style="font-size:13pt;max-width:5in">Lo que de verdad importa para soldar bonito, fuerte y sin dolores de cabeza. Electrodo (SMAW) + bonus MIG y TIG.</p>
<p style="font:800 14pt P;margin-top:1em">Gab Albarrán · @gab.albarran</p></section>"""
page = lambda title, inner: f'<!doctype html><html lang="es"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>{inner}</body></html>'
(D / 'guia.html').write_text(page('El cordón perfecto no es suerte', cover + f'<section class="toc"><h2 style="margin-top:0">Lo que vas a aprender</h2><ol>{toc}</ol></section>' + html))

# free lead magnet: one-page checklist
chk = re.search(r'## Checklist del cordón perfecto\n(.*?)\n## ', md, re.S).group(1)
items = ''.join(f'<li>{l[4:]}</li>' for l in chk.splitlines() if l.startswith('- ☐'))
(D / 'checklist.html').write_text(page('Checklist del cordón perfecto', f"""<div style="border:6px solid #8A9097;border-radius:14px;padding:.45in;height:9.1in;box-sizing:border-box">
<div class="tag">GRATIS</div><h1 style="font-size:32pt;margin:.3em 0">Checklist del <span style="color:{RD}">cordón perfecto</span></h1>
<p>Pégalo en la pared del taller. Repásalo antes de cada cordón.</p>
<ul style="list-style:none;padding:0;font-size:13pt">{items.replace('<li>', '<li style="margin:.55em 0;font-size:13pt">☐ ')}</ul>
<blockquote><strong>¿Quieres la guía completa?</strong> 8 capítulos: amperaje por electrodo, ángulos, cómo leer tu cordón, defectos y plan de práctica de 10 días. Link en mi bio: <strong>@gab.albarran</strong></blockquote></div>"""))

# cover image for posts / store listing (1080x1350)
(D / 'portada.html').write_text(f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS} @page{{margin:0}} body{{width:1080px;height:1350px;margin:0}}</style></head><body>
<div style="position:absolute;inset:18px;border:10px solid #8A9097;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
<div class="tag" style="font-size:40px">GUÍA PDF</div><h1 style="font-size:96px;margin:.25em 0">El cordón perfecto<br><span style="color:{RD}">no es suerte</span></h1>
{COVER_ART.replace('width:70%', 'width:80%')}
<p style="font:800 40px P;margin:.6em 0 0">8 capítulos · tablas · plan de 10 días</p><p style="font:800 34px P;opacity:.6">@gab.albarran</p></div></body></html>""")
print('BUILD_OK')
