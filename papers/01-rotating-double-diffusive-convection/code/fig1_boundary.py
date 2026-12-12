"""Figure 1 (Ra against Rs, no rotation, Pr = 7, tau = 0.1) drawn in code from Eqs. (42) and (55) of the paper.
   Run: python3 fig1_boundary.py ../index.html   (replaces the raster by an inline, theme-aware SVG; original kept in a fold-out)"""
import math, re, sys
Pr, tau = 7.0, 0.1; C = 27 * math.pi ** 4 / 4
stat = lambda Rs: C + Rs / tau                                              # Eq. (42)
osc = lambda Rs: (Pr + tau) / (Pr + 1) * Rs + (1 + tau) * (1 + tau / Pr) * C  # Eq. (55)
W, H, L, R, T, B = 560, 400, 78, 20, 26, 62; pw, ph = W - L - R, H - T - B
xmin, xmax, ymin, ymax = -1e5, 1e5, -5e5, 5e5
px = lambda v: L + (v - xmin) / (xmax - xmin) * pw; py = lambda v: T + ph - (v - ymin) / (ymax - ymin) * ph
def seg(fn, a, b, col, w=3):
    # clip to the visible window by solving for the Rs range where ymin <= fn <= ymax
    xs = [a + (b - a) * i / 200 for i in range(201)]; pts = [(x, fn(x)) for x in xs if ymin <= fn(x) <= ymax]
    return f'<polyline points="{" ".join(f"{px(x):.1f},{py(y):.1f}" for x, y in pts)}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'
r_cross = None
body = [f'<rect x="{L}" y="{T}" width="{pw}" height="{ph}" fill="none" stroke="currentColor" stroke-opacity=".5"/>']
for v in (-1e5, -5e4, 0, 5e4, 1e5):
    body.append(f'<line x1="{px(v):.1f}" x2="{px(v):.1f}" y1="{T+ph}" y2="{T+ph+5}" stroke="currentColor"/><text x="{px(v):.1f}" y="{T+ph+20}" font-size="13" text-anchor="middle">{v/1e5:g}</text>')
for v in range(-5, 6):
    body.append(f'<line x1="{L-5}" x2="{L}" y1="{py(v*1e5):.1f}" y2="{py(v*1e5):.1f}" stroke="currentColor"/><text x="{L-9}" y="{py(v*1e5)+4:.1f}" font-size="13" text-anchor="end">{v}</text>')
body.append(f'<line x1="{px(0):.1f}" x2="{px(0):.1f}" y1="{T}" y2="{T+ph}" stroke="currentColor" stroke-opacity=".25"/><line x1="{L}" x2="{L+pw}" y1="{py(0):.1f}" y2="{py(0):.1f}" stroke="currentColor" stroke-opacity=".25"/>')
body += [seg(stat, xmin, 0, 'currentColor'), seg(stat, 0, xmax, '#dc2626'), seg(osc, 0, xmax, 'currentColor'), seg(osc, xmin, 0, '#2563eb')]
body.append(f'<text x="{L+pw/2}" y="{H-14}" font-size="15" font-style="italic" text-anchor="middle">Rs (×10⁵)</text>')
body.append(f'<text transform="translate(18 {T+ph/2}) rotate(-90)" font-size="15" font-style="italic" text-anchor="middle">Ra (×10⁵)</text>')
body.append(f'<text x="{L+pw/2}" y="16" font-size="13" text-anchor="middle">Pr = 7, τ = 0.1</text>')
svg = f'<svg class="fig" viewBox="0 0 {W} {H}" style="max-width:{W}px;width:100%" role="img" aria-label="Stability boundary Ra against Rs for no rotation" font-family="inherit" fill="currentColor">{"".join(body)}</svg>'
if len(sys.argv) > 1:
    p = sys.argv[1]; s = open(p, encoding='utf8').read()
    m = re.search(r'(<figure id="fig-RaVsRs_noRotation">\s*)(<img [^>]*>)', s)
    if m and 'orig-fig' not in s[m.start():m.start() + 4000].split('</figure>')[0]:
        orig = m.group(2).replace('<img ', '<img class="plot" ', 1) if 'class=' not in m.group(2) else m.group(2)
        s = s.replace(m.group(0), m.group(1) + '<div class="center codefig">' + svg + '</div>', 1)
        i = s.index('</figcaption>', s.index('fig-RaVsRs_noRotation')) + 13
        s = s[:i] + '\n<details class="orig-fig"><summary>Show the original figure from the manuscript (for comparison)</summary>' + orig + '</details>' + s[i:]
        open(p, 'w', encoding='utf8').write(s); print('patched')
    else: print('pattern not found or already patched')
else: print(len(svg))
