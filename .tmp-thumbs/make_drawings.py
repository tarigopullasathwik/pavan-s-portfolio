from pathlib import Path
import math

OUT = Path('public/images/drawings')
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1600, 1100
BG = '#0d1924'
LINE = '#dbe6ed'
DIM = '#8fa8ba'
ACCENT = '#7fb5d4'
MUTED = '#5f7b8f'
MONO = "'IBM Plex Mono', Consolas, monospace"

def head(title, subtitle):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{title}">
<defs>
  <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#1d3141" stroke-width="1"/></pattern>
  <pattern id="gridBig" width="125" height="125" patternUnits="userSpaceOnUse"><path d="M125 0H0V125" fill="none" stroke="#284154" stroke-width="1"/></pattern>
  <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="{ACCENT}" stroke-width="1" opacity="0.55"/></pattern>
  <pattern id="hatch2" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="12" stroke="{LINE}" stroke-width="1" opacity="0.35"/></pattern>
  <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0 0L8 3L0 6Z" fill="{DIM}"/></marker>
  <marker id="dot" markerWidth="8" markerHeight="8" refX="4" refY="4"><circle cx="4" cy="4" r="2" fill="{ACCENT}"/></marker>
</defs>
<rect width="{W}" height="{H}" fill="{BG}"/>
<rect width="{W}" height="{H}" fill="url(#grid)"/>
<rect width="{W}" height="{H}" fill="url(#gridBig)"/>
<rect x="34" y="34" width="{W-68}" height="{H-68}" fill="none" stroke="{MUTED}" stroke-width="1.5"/>
<path d="M34 64H64M34 34V64M{W-64} 34H{W-34}V64M{W-34} {H-64}V{H-34}H{W-64}M64 {H-34}H34V{H-64}" stroke="{ACCENT}" stroke-width="3" fill="none"/>
<text x="72" y="92" fill="{LINE}" font-family="{MONO}" font-size="23" font-weight="500" letter-spacing="2">{title}</text>
<text x="72" y="120" fill="{DIM}" font-family="{MONO}" font-size="14" letter-spacing="1.5">{subtitle}</text>
'''

def titleblock(sheet, name, scale):
    x, y, w, h = 1150, 930, 380, 110
    return f'''<g>
<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#0a141d" stroke="{MUTED}" stroke-width="1.5"/>
<line x1="{x}" y1="{y+38}" x2="{x+w}" y2="{y+38}" stroke="{MUTED}" stroke-width="1"/>
<line x1="{x}" y1="{y+74}" x2="{x+w}" y2="{y+74}" stroke="{MUTED}" stroke-width="1"/>
<line x1="{x+190}" y1="{y+38}" x2="{x+190}" y2="{y+h}" stroke="{MUTED}" stroke-width="1"/>
<text x="{x+14}" y="{y+25}" fill="{ACCENT}" font-family="{MONO}" font-size="14" letter-spacing="2">PAVAN / STRUCTURAL STUDIES</text>
<text x="{x+14}" y="{y+61}" fill="{LINE}" font-family="{MONO}" font-size="14">{name}</text>
<text x="{x+14}" y="{y+97}" fill="{DIM}" font-family="{MONO}" font-size="12">SCALE {scale}</text>
<text x="{x+204}" y="{y+61}" fill="{LINE}" font-family="{MONO}" font-size="14">{sheet}</text>
<text x="{x+204}" y="{y+97}" fill="{DIM}" font-family="{MONO}" font-size="12">CONCEPT · NOT FOR CONSTRUCTION</text>
</g>
<g transform="translate(84, 1000)">
<rect x="0" y="0" width="6" height="40" fill="{ACCENT}"/>
<text x="18" y="16" fill="{LINE}" font-family="{MONO}" font-size="14" letter-spacing="1">CONCEPT DRAWING — ILLUSTRATIVE ONLY</text>
<text x="18" y="36" fill="{DIM}" font-family="{MONO}" font-size="12" letter-spacing="0.5">NOT A DESIGN DELIVERABLE · DO NOT SCALE · REPLACE WITH VERIFIED DRAWINGS</text>
</g>
</svg>'''

def bubble(x, y, label, r=15):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{BG}" stroke="{ACCENT}" stroke-width="1.5"/><text x="{x}" y="{y+5}" fill="{ACCENT}" font-family="{MONO}" font-size="13" text-anchor="middle">{label}</text>'

def dim_h(x1, x2, y, label, tick=8):
    return f'''<g stroke="{DIM}" stroke-width="1" fill="none"><line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}"/><line x1="{x1}" y1="{y-tick}" x2="{x1}" y2="{y+tick}"/><line x1="{x2}" y1="{y-tick}" x2="{x2}" y2="{y+tick}"/></g><text x="{(x1+x2)/2}" y="{y-7}" fill="{DIM}" font-family="{MONO}" font-size="13" text-anchor="middle">{label}</text>'''

def dim_v(y1, y2, x, label, tick=8):
    cy = (y1 + y2) / 2
    return f'''<g stroke="{DIM}" stroke-width="1" fill="none"><line x1="{x}" y1="{y1}" x2="{x}" y2="{y2}"/><line x1="{x-tick}" y1="{y1}" x2="{x+tick}" y2="{y1}"/><line x1="{x-tick}" y1="{y2}" x2="{x+tick}" y2="{y2}"/></g><text x="{x-10}" y="{cy}" fill="{DIM}" font-family="{MONO}" font-size="12" text-anchor="middle" transform="rotate(-90 {x-10} {cy})">{label}</text>'''

# ---------------------------------------------------------------- floor plan
s = head('STRUCTURAL FLOOR FRAMING PLAN', 'TYPICAL FLOOR · CONCEPTUAL LAYOUT · ALL DIMENSIONS ILLUSTRATIVE')
xs = [300, 520, 740, 960, 1180, 1400]
ys = [230, 400, 570, 740, 900]
for i, x in enumerate(xs):
    s += f'<line x1="{x}" y1="150" x2="{x}" y2="945" stroke="{MUTED}" stroke-width="1" stroke-dasharray="14 6 2 6" opacity="0.7"/>'
    s += bubble(x, 148, str(i + 1)) + bubble(x, 964, str(i + 1))
for i, y in enumerate(ys):
    s += f'<line x1="170" y1="{y}" x2="1435" y2="{y}" stroke="{MUTED}" stroke-width="1" stroke-dasharray="14 6 2 6" opacity="0.7"/>'
    s += bubble(145, y, chr(65 + i)) + bubble(1460, y, chr(65 + i))
# slab area
s += f'<rect x="{xs[0]}" y="{ys[0]}" width="{xs[-1]-xs[0]}" height="{ys[-1]-ys[0]}" fill="{ACCENT}" opacity="0.045"/>'
s += f'<rect x="{xs[0]}" y="{ys[0]}" width="{xs[-1]-xs[0]}" height="{ys[-1]-ys[0]}" fill="url(#hatch)" opacity="0.12"/>'
# beams
for x in xs:
    s += f'<line x1="{x}" y1="{ys[0]}" x2="{x}" y2="{ys[-1]}" stroke="{LINE}" stroke-width="9" opacity="0.9"/><line x1="{x}" y1="{ys[0]}" x2="{x}" y2="{ys[-1]}" stroke="{BG}" stroke-width="4"/>'
for y in ys:
    s += f'<line x1="{xs[0]}" y1="{y}" x2="{xs[-1]}" y2="{y}" stroke="{LINE}" stroke-width="9" opacity="0.9"/><line x1="{xs[0]}" y1="{y}" x2="{xs[-1]}" y2="{y}" stroke="{BG}" stroke-width="4"/>'
# secondary beams
for y in [315, 485, 655, 820]:
    s += f'<line x1="{xs[0]}" y1="{y}" x2="{xs[-1]}" y2="{y}" stroke="{ACCENT}" stroke-width="2.5" opacity="0.75"/>'
for x in [630, 850, 1070, 1290]:
    s += f'<line x1="{x}" y1="{ys[0]}" x2="{x}" y2="{ys[-1]}" stroke="{ACCENT}" stroke-width="2.5" opacity="0.55"/>'
# columns
for x in xs:
    for y in ys:
        s += f'<rect x="{x-13}" y="{y-13}" width="26" height="26" fill="{LINE}" stroke="{BG}" stroke-width="2"/>'
# core walls
cx1, cy1, cx2, cy2 = xs[2]+22, ys[1]+22, xs[3]-22, ys[2]-22
s += f'<rect x="{cx1}" y="{cy1}" width="{cx2-cx1}" height="{cy2-cy1}" fill="{BG}" stroke="{LINE}" stroke-width="7"/>'
s += f'<line x1="{cx1}" y1="{cy1}" x2="{cx2}" y2="{cy2}" stroke="{MUTED}" stroke-width="1.5"/><line x1="{cx2}" y1="{cy1}" x2="{cx1}" y2="{cy2}" stroke="{MUTED}" stroke-width="1.5"/>'
s += f'<text x="{(cx1+cx2)/2}" y="{(cy1+cy2)/2+5}" fill="{ACCENT}" font-family="{MONO}" font-size="13" text-anchor="middle">SHEAR CORE</text>'
# stairs
sx1, sy1 = xs[3]+24, ys[2]+24
s += f'<rect x="{sx1}" y="{sy1}" width="188" height="128" fill="none" stroke="{LINE}" stroke-width="4"/>'
for k in range(1, 9):
    s += f'<line x1="{sx1+4}" y1="{sy1+k*14}" x2="{sx1+184}" y2="{sy1+k*14}" stroke="{DIM}" stroke-width="1.2"/>'
s += f'<line x1="{sx1+94}" y1="{sy1+4}" x2="{sx1+94}" y2="{sy1+124}" stroke="{ACCENT}" stroke-width="2"/>'
# opening
ox1, oy1 = xs[1]+26, ys[3]+24
s += f'<rect x="{ox1}" y="{oy1}" width="180" height="122" fill="{BG}" stroke="{ACCENT}" stroke-width="2" stroke-dasharray="8 5"/>'
s += f'<line x1="{ox1}" y1="{oy1}" x2="{ox1+180}" y2="{oy1+122}" stroke="{ACCENT}" stroke-width="1.2"/><line x1="{ox1+180}" y1="{oy1}" x2="{ox1}" y2="{oy1+122}" stroke="{ACCENT}" stroke-width="1.2"/>'
s += f'<text x="{ox1+90}" y="{oy1+68}" fill="{ACCENT}" font-family="{MONO}" font-size="12" text-anchor="middle">OPENING</text>'
# dimensions
for i in range(len(xs)-1):
    s += dim_h(xs[i], xs[i+1], 190, '6 000')
s += dim_h(xs[0], xs[-1], 168, '24 000 (TYP.)') if False else ''
s += dim_v(ys[0], ys[-1], 900, '') if False else ''
for i in range(len(ys)-1):
    s += dim_v(ys[i], ys[i+1], 205, '5 000')
# section markers
s += f'''<g><line x1="1480" y1="230" x2="1480" y2="900" stroke="{ACCENT}" stroke-width="1.5" stroke-dasharray="10 5"/><path d="M1480 230l-12 -18h24zM1480 900l-12 18h24z" fill="{ACCENT}" transform="rotate(0 1480 230)"/><circle cx="1480" cy="230" r="22" fill="{BG}" stroke="{ACCENT}" stroke-width="2"/><text x="1480" y="236" fill="{ACCENT}" font-family="{MONO}" font-size="17" text-anchor="middle">A</text><circle cx="1480" cy="900" r="22" fill="{BG}" stroke="{ACCENT}" stroke-width="2"/><text x="1480" y="906" fill="{ACCENT}" font-family="{MONO}" font-size="17" text-anchor="middle">A</text></g>'''
# north arrow
s += f'''<g transform="translate(1440,860)"><circle r="34" fill="none" stroke="{MUTED}" stroke-width="1"/><path d="M0 -30L10 8L0 0L-10 8Z" fill="{ACCENT}"/><text x="0" y="-40" fill="{ACCENT}" font-family="{MONO}" font-size="13" text-anchor="middle">N</text></g>'''
# notes
s += f'''<g font-family="{MONO}" font-size="13" fill="{DIM}">
<text x="270" y="1010" fill="{LINE}" font-size="14" letter-spacing="1.5">FRAMING NOTES</text>
<text x="270" y="1036">01 · BEAM LINES SCHEMATIC — SIZES SUBJECT TO DESIGN.</text>
<text x="270" y="1058">02 · SECONDARY BEAMS SHOWN INDICATIVELY ONLY.</text>
</g>'''
s += titleblock('S-101', 'FLOOR FRAMING PLAN', '1:100 @ A1 (CONCEPT)')
(OUT / 'floor-plan.svg').write_text(s, encoding='utf-8')

# ---------------------------------------------------------------- elevation
s = head('STRUCTURAL ELEVATION', 'GRID 1–5 · CONCEPTUAL FRAME · LEVELS AND MEMBERS ILLUSTRATIVE')
gx = [270, 500, 730, 960, 1190, 1420]
gy = [860, 750, 640, 530, 420, 310, 200]
# ground
s += f'<line x1="200" y1="{gy[0]}" x2="1470" y2="{gy[0]}" stroke="{LINE}" stroke-width="3"/>'
s += f'<rect x="200" y="{gy[0]}" width="1270" height="14" fill="url(#hatch2)"/>'
for i, x in enumerate(gx):
    s += f'<line x1="{x}" y1="150" x2="{x}" y2="900" stroke="{MUTED}" stroke-width="1" stroke-dasharray="14 6 2 6" opacity="0.65"/>'
    s += bubble(x, 145, str(i + 1))
for y in gy[1:]:
    s += f'<line x1="210" y1="{y}" x2="1435" y2="{y}" stroke="{MUTED}" stroke-width="1" stroke-dasharray="14 6 2 6" opacity="0.45"/>'
# frame members
for x in gx:
    s += f'<line x1="{x}" y1="{gy[-1]}" x2="{x}" y2="{gy[0]}" stroke="{LINE}" stroke-width="10"/>'
    s += f'<line x1="{x}" y1="{gy[-1]}" x2="{x}" y2="{gy[0]}" stroke="{BG}" stroke-width="3"/>'
for i, y in enumerate(gy):
    s += f'<line x1="{gx[0]-14}" y1="{y}" x2="{gx[-1]+14}" y2="{y}" stroke="{LINE}" stroke-width="10"/>'
    s += f'<line x1="{gx[0]-14}" y1="{y}" x2="{gx[-1]+14}" y2="{y}" stroke="{BG}" stroke-width="3"/>'
    if 0 < i < len(gy) - 1:
        s += f'<rect x="{gx[0]}" y="{y-8}" width="{gx[-1]-gx[0]}" height="16" fill="url(#hatch)" opacity="0.35"/>'
# bracing (X in end bays)
for bx in [(gx[0], gx[1]), (gx[-2], gx[-1])]:
    for k in range(1, len(gy) - 1):
        y1, y2 = gy[k], gy[k-1]
        s += f'<line x1="{bx[0]}" y1="{y1}" x2="{bx[1]}" y2="{y2}" stroke="{ACCENT}" stroke-width="4"/><line x1="{bx[1]}" y1="{y1}" x2="{bx[0]}" y2="{y2}" stroke="{ACCENT}" stroke-width="4"/>'
# roof truss
for k in range(len(gx) - 1):
    x1, x2 = gx[k], gx[k+1]
    mid = (x1 + x2) / 2
    s += f'<path d="M{x1} {gy[-1]}L{mid} {gy[-1]-62}L{x2} {gy[-1]}" fill="none" stroke="{ACCENT}" stroke-width="4"/><line x1="{mid}" y1="{gy[-1]-62}" x2="{mid}" y2="{gy[-1]}" stroke="{ACCENT}" stroke-width="3"/>'
s += f'<line x1="{gx[0]}" y1="{gy[-1]-62}" x2="{gx[-1]}" y2="{gy[-1]-62}" stroke="{LINE}" stroke-width="7"/>'
# columns filled base
for x in gx:
    s += f'<rect x="{x-22}" y="{gy[0]-6}" width="44" height="22" fill="{LINE}"/>'
# level markers
levels = ['GF ±0.000', 'L1 +4.200', 'L2 +8.400', 'L3 +12.600', 'L4 +16.800', 'L5 +21.000', 'ROOF +25.200']
for i, y in enumerate(gy):
    s += f'<path d="M214 {y}l-9 10h18z" fill="{ACCENT}"/><line x1="223" y1="{y}" x2="250" y2="{y}" stroke="{ACCENT}" stroke-width="1.5"/>'
    s += f'<text x="196" y="{y-8}" fill="{ACCENT}" font-family="{MONO}" font-size="12" text-anchor="end">{levels[i]}</text>'
# vertical dims
for i in range(len(gy) - 1):
    s += dim_v(gy[i+1], gy[i], 1480, '4 200')
# horiz dims
dims = dim_h(gx[0], gx[1], 925, '') if False else ''
s += dim_h(gx[0], gx[-1], 950, '24 000 — 4 × 6 000 TYP.')
# labels
s += f'''<g font-family="{MONO}" font-size="13" fill="{DIM}">
<text x="270" y="1010" fill="{LINE}" font-size="14" letter-spacing="1.5">ELEVATION NOTES</text>
<text x="270" y="1036">01 · BRACING SHOWN IN END BAYS — SCHEMATIC ARRANGEMENT.</text>
<text x="270" y="1058">02 · MEMBER SIZES, CONNECTIONS AND FOUNDATIONS NOT DESIGNED.</text>
<text x="1010" y="850" fill="{ACCENT}" text-anchor="middle">TYPICAL FRAME ELEVATION</text>
</g>'''
s += titleblock('S-201', 'STRUCTURAL ELEVATION', '1:100 @ A1 (CONCEPT)')
(OUT / 'elevation.svg').write_text(s, encoding='utf-8')

# ---------------------------------------------------------------- section
s = head('BUILDING SECTION A–A', 'CONCEPTUAL STRUCTURAL SECTION · FOUNDATIONS, FRAME AND ROOF')
gx = [360, 610, 860, 1110, 1360]
gy = [770, 650, 530, 410, 290, 200]
# soil
s += f'<line x1="190" y1="{gy[0]}" x2="1470" y2="{gy[0]}" stroke="{LINE}" stroke-width="3"/>'
s += f'<rect x="190" y="{gy[0]}" width="1280" height="150" fill="url(#hatch2)" opacity="0.55"/>'
for x in gx:
    s += f'<line x1="{x}" y1="150" x2="{x}" y2="930" stroke="{MUTED}" stroke-width="1" stroke-dasharray="14 6 2 6" opacity="0.5"/>'
    s += bubble(x, 145, ['1', '2', '3', '4', '5'][gx.index(x)])
# footings
for x in gx:
    s += f'<rect x="{x-55}" y="{gy[0]+38}" width="110" height="34" fill="{LINE}" stroke="{BG}" stroke-width="2"/><rect x="{x-32}" y="{gy[0]+16}" width="64" height="24" fill="{LINE}" stroke="{BG}" stroke-width="2"/>'
    s += f'<line x1="{x}" y1="{gy[0]+72}" x2="{x}" y2="{gy[0]+100}" stroke="{DIM}" stroke-width="8" opacity="0.5"/>'
# columns
for x in gx:
    s += f'<rect x="{x-11}" y="{gy[-1]}" width="22" height="{gy[0]-gy[-1]}" fill="{LINE}"/>'
# slabs
for i, y in enumerate(gy):
    thick = 24 if i == 0 else 16
    s += f'<rect x="{gx[0]-30}" y="{y}" width="{gx[-1]-gx[0]+60}" height="{thick}" fill="{LINE}" stroke="{BG}" stroke-width="2"/>'
    if i > 0:
        s += f'<line x1="{gx[0]-30}" y1="{y+thick}" x2="{gx[-1]+30}" y2="{y+thick}" stroke="{ACCENT}" stroke-width="3"/>'
        s += f'<text x="{gx[0]-42}" y="{y+16}" fill="{ACCENT}" font-family="{MONO}" font-size="12" text-anchor="end">L{i} +{4.2*i:.1f}m</text>'
    else:
        s += f'<text x="{gx[0]-42}" y="{y+20}" fill="{ACCENT}" font-family="{MONO}" font-size="12" text-anchor="end">GF ±0.000</text>'
# roof truss
for k in range(len(gx) - 1):
    x1, x2 = gx[k], gx[k+1]
    mid = (x1 + x2) / 2
    s += f'<path d="M{x1} {gy[-1]}L{mid} {gy[-1]-70}L{x2} {gy[-1]}" fill="none" stroke="{ACCENT}" stroke-width="5"/><line x1="{mid}" y1="{gy[-1]-70}" x2="{mid}" y2="{gy[-1]}" stroke="{ACCENT}" stroke-width="3"/>'
s += f'<line x1="{gx[0]}" y1="{gy[-1]-70}" x2="{gx[-1]}" y2="{gy[-1]-70}" stroke="{LINE}" stroke-width="8"/>'
s += f'<text x="{gx[2]+180}" y="{gy[-1]-84}" fill="{ACCENT}" font-family="{MONO}" font-size="13">STEEL ROOF TRUSS (TYP.)</text>'
# dimension
for i in range(len(gy) - 1):
    s += dim_v(gy[i+1], gy[i], 1465, '4 200')
s += dim_h(gx[0], gx[-1], 940, '24 000')
# callout
def callout(x, y, tx, ty, text, anchor='start'):
    return f'''<g><circle cx="{x}" cy="{y}" r="4" fill="{ACCENT}"/><path d="M{x} {y}L{tx} {ty-5}H{tx + (len(text)*8.2 if anchor=='start' else -len(text)*8.2)}" fill="none" stroke="{ACCENT}" stroke-width="1.2"/><text x="{tx + (6 if anchor=='start' else -6)}" y="{ty-10}" fill="{LINE}" font-family="{MONO}" font-size="13" text-anchor="{anchor}">{text}</text></g>'''

s += callout(gx[1], 648, 655, 612, 'R.C. BEAM', 'start') if False else ''
s += f'''<g><circle cx="{gx[1]}" cy="650" r="4" fill="{ACCENT}"/><line x1="{gx[1]}" y1="650" x2="690" y2="620" stroke="{ACCENT}" stroke-width="1.2"/><text x="698" y="618" fill="{LINE}" font-family="{MONO}" font-size="13">R.C. BEAM &amp; SLAB</text>
<circle cx="{gx[2]}" cy="640" r="4" fill="{ACCENT}"/><line x1="{gx[2]}" y1="640" x2="940" y2="605" stroke="{ACCENT}" stroke-width="1.2"/><text x="948" y="600" fill="{LINE}" font-family="{MONO}" font-size="13">R.C. COLUMN</text>
<circle cx="1305" cy="808" r="4" fill="{ACCENT}"/><line x1="1305" y1="808" x2="1245" y2="870" stroke="{ACCENT}" stroke-width="1.2"/><text x="1237" y="884" fill="{LINE}" font-family="{MONO}" font-size="13" text-anchor="end">ISOLATED PAD FOOTING (CONCEPT)</text></g>'''
s += f'''<g font-family="{MONO}" font-size="13" fill="{DIM}">
<text x="230" y="1010" fill="{LINE}" font-size="14" letter-spacing="1.5">SECTION NOTES</text>
<text x="230" y="1036">01 · SCHEMATIC SECTION — REINFORCEMENT OMITTED FOR CLARITY.</text>
<text x="230" y="1058">02 · FOUNDATION TYPE AND DEPTH SUBJECT TO GEOTECHNICAL DESIGN.</text>
</g>'''
s += titleblock('S-301', 'BUILDING SECTION A–A', '1:100 @ A1 (CONCEPT)')
(OUT / 'section.svg').write_text(s, encoding='utf-8')

# ---------------------------------------------------------------- rebar detail
s = head('BEAM–COLUMN JOINT REINFORCEMENT DETAIL', 'CONCEPTUAL DETAIL · BAR ARRANGEMENT AND ANCHORAGE SHOWN SCHEMATICALLY')
# column outline
cx1, cx2, cy1, cy2 = 560, 820, 190, 890
s += f'<rect x="{cx1}" y="{cy1}" width="{cx2-cx1}" height="{cy2-cy1}" fill="{LINE}" opacity="0.07" stroke="{LINE}" stroke-width="3"/>'
# beam outline
bx1, bx2, by1, by2 = 330, 1360, 395, 635
s += f'<rect x="{bx1}" y="{by1}" width="{bx2-bx1}" height="{by2-by1}" fill="{LINE}" opacity="0.06" stroke="{LINE}" stroke-width="3"/>'
# column vertical bars (as thick accent + dots top/bottom)
for i, x in enumerate([590, 625, 660, 695, 730, 765, 795]):
    s += f'<line x1="{x}" y1="{cy1+18}" x2="{x}" y2="{cy2-18}" stroke="{ACCENT}" stroke-width="5"/>'
    s += f'<circle cx="{x}" cy="{cy1+18}" r="7" fill="{ACCENT}"/><circle cx="{x}" cy="{cy2-18}" r="7" fill="{ACCENT}"/>'
# column ties
for y in range(225, 880, 70):
    s += f'<rect x="576" y="{y}" width="228" height="26" rx="10" fill="none" stroke="{LINE}" stroke-width="3"/>'
# beam top bars
for y in [425, 448, 471]:
    s += f'<line x1="{bx1+20}" y1="{y}" x2="{bx2-20}" y2="{y}" stroke="{ACCENT}" stroke-width="5"/>'
    s += f'<circle cx="{bx1+20}" cy="{y}" r="7" fill="{ACCENT}"/><circle cx="{bx2-20}" cy="{y}" r="7" fill="{ACCENT}"/>'
# beam bottom bars with bend into joint
for y in [560, 583, 606]:
    s += f'<path d="M{bx1+20} {y}H{cx1+50}V{cy1+60}" fill="none" stroke="{ACCENT}" stroke-width="5"/>'
    s += f'<path d="M{bx2-20} {y}H{cx2-30}V{cy1+60}" fill="none" stroke="{ACCENT}" stroke-width="5"/>'
    s += f'<circle cx="{bx1+20}" cy="{y}" r="7" fill="{ACCENT}"/><circle cx="{bx2-20}" cy="{y}" r="7" fill="{ACCENT}"/>'
# beam stirrups
for x in list(range(380, 540, 45)) + list(range(850, 1340, 45)):
    s += f'<rect x="{x}" y="{by1+16}" width="22" height="{by2-by1-32}" rx="9" fill="none" stroke="{LINE}" stroke-width="2.5" opacity="0.85"/>'
# hidden column lines behind beam
s += f'<line x1="{cx1}" y1="{by1}" x2="{cx1}" y2="{by2}" stroke="{MUTED}" stroke-width="1.5" stroke-dasharray="8 6"/><line x1="{cx2}" y1="{by1}" x2="{cx2}" y2="{by2}" stroke="{MUTED}" stroke-width="1.5" stroke-dasharray="8 6"/>'
# dims
s += dim_h(560, 820, 150, 'COLUMN WIDTH b꜀ (INDICATIVE)')
s += dim_v(395, 635, 300, 'BEAM DEPTH h (INDICATIVE)')
s += dim_v(190, 890, 485, '') if False else ''
# callouts right
notes = [
    (760, 436, 980, 300, 'TOP LONGITUDINAL BARS — ANCHOR INTO JOINT'),
    (1190, 595, 1190, 720, 'CLOSED STIRRUPS — TIGHTEN NEAR JOINT'),
    (705, 260, 900, 230, 'COLUMN TIES — CONTINUE THROUGH JOINT'),
    (650, 620, 900, 840, 'BOTTOM BARS — BEND / ANCHOR INTO COLUMN'),
]
for x, y, tx, ty, text in notes:
    s += f'<circle cx="{x}" cy="{y}" r="5" fill="{ACCENT}"/><path d="M{x} {y}L{tx} {ty-5}H{tx + len(text)*8.1}" fill="none" stroke="{ACCENT}" stroke-width="1.2"/><text x="{tx+8}" y="{ty-10}" fill="{LINE}" font-family="{MONO}" font-size="13">{text}</text>'
s += f'''<g font-family="{MONO}" font-size="13" fill="{DIM}">
<text x="230" y="1010" fill="{LINE}" font-size="14" letter-spacing="1.5">DETAIL NOTES</text>
<text x="230" y="1036">01 · SCHEMATIC ILLUSTRATION — BAR SIZES, SPACING AND ANCHORAGE LENGTHS TO BE DESIGNED.</text>
<text x="230" y="1058">02 · CONCRETE COVER AND CONFINEMENT ZONES NOT SHOWN TO SCALE.</text>
</g>'''
s += titleblock('S-501', 'BEAM–COLUMN JOINT DETAIL', 'NTS — CONCEPTUAL')
(OUT / 'rebar-detail.svg').write_text(s, encoding='utf-8')

print('drawings written')
