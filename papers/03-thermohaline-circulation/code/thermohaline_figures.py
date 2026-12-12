"""Code-generated versions of Figures 1-3 of the thermohaline-circulation paper.

Run:  python3 thermohaline_figures.py  -> writes fig1_loop.svg, fig2_pitchfork.svg, fig3_type3.svg
All drawing uses currentColor so the figures follow the light/dark theme.
Fig 2: fixed points w=0 and w=±sqrt(2-R^2) of the type-1 loop (stability threshold R=sqrt(2), eq. 50).
Fig 3: real root of the cubic (57)  w^3 + R^2 w + sqrt(2) R = 0  (type 3 convection).
"""
import math, os
import numpy as np

OUT = os.path.dirname(os.path.abspath(__file__))
HEAD = '<svg class="fig th" viewBox="0 0 %d %d" style="max-width:%dpx;width:100%%" role="img" aria-label="%s" font-family="inherit" fill="currentColor">'

def axes(W, H, x0, x1, y0, y1, xt, yt, xl, yl, L=62, R=14, T=40, B=48):
    px = lambda x: L + (x - x0) / (x1 - x0) * (W - L - R)
    py = lambda y: H - B - (y - y0) / (y1 - y0) * (H - B - T)
    s = ['<rect x="%g" y="%g" width="%g" height="%g" fill="none" stroke="currentColor" stroke-width="1.2"/>' % (L, T, W - L - R, H - B - T)]
    for t in xt:
        s.append('<line x1="%g" x2="%g" y1="%g" y2="%g" stroke="currentColor"/><text x="%g" y="%g" font-size="12" text-anchor="middle">%s</text>' % (px(t), px(t), H - B, H - B + 5, px(t), H - B + 19, ('%g' % t)))
    for t in yt:
        s.append('<line x1="%g" x2="%g" y1="%g" y2="%g" stroke="currentColor"/><text x="%g" y="%g" font-size="12" text-anchor="end">%s</text>' % (L - 5, L, py(t), py(t), L - 9, py(t) + 4, ('%g' % t)))
    s.append('<text x="%g" y="%g" font-size="14" font-style="italic" text-anchor="middle">%s</text>' % ((L + W - R) / 2, H - 10, xl))
    s.append('<text transform="translate(16 %g) rotate(-90)" font-size="14" font-style="italic" text-anchor="middle">%s</text>' % ((T + H - B) / 2, yl))
    return px, py, s

def fig2():
    W, H = 560, 380
    px, py, s = axes(W, H, 0, 2.05, -1.6, 1.6, [0, .5, 1, 1.5, 2], [-1.5, -1, -.5, 0, .5, 1, 1.5], 'R', 'w')
    s.append('<line x1="%g" x2="%g" y1="%g" y2="%g" stroke="currentColor" stroke-width=".8" opacity=".35"/>' % (px(0), px(2.05), py(0), py(0)) if False else '')
    for R in np.arange(0.0, 2.0001, 0.04):
        stab0 = R >= math.sqrt(2)
        m = (lambda x, y, st: '<circle cx="%.1f" cy="%.1f" r="3.4"/>' % (x, y) if st else '<path d="M%.1f %.1f l6 6 m-6 0 l6 -6" transform="translate(-3 -3)" stroke="#e11d48" stroke-width="1.3" fill="none"/>' % (x, y))
        s.append(m(px(R), py(0), stab0))
        if R < math.sqrt(2):
            wv = math.sqrt(2 - R * R); st = R >= 0.2
            s.append(m(px(R), py(wv), st)); s.append(m(px(R), py(-wv), st))
    s.append('<text x="%g" y="%g" font-size="15" text-anchor="middle" font-weight="600">Pitchfork bifurcation</text>' % (W / 2 + 24, 22))
    s.append('<circle cx="%g" cy="%g" r="3.4"/><text x="%g" y="%g" font-size="12">stable</text><path d="M%g %g l6 6 m-6 0 l6 -6" stroke="#e11d48" stroke-width="1.3" fill="none"/><text x="%g" y="%g" font-size="12">unstable</text>' % (px(1.62), py(0.85), px(1.62) + 10, py(0.85) + 4, px(1.62) - 3, py(0.6) - 3, px(1.62) + 10, py(0.6) + 4))
    return HEAD % (W, H, W, 'Pitchfork bifurcation of the type 1 loop: w against R') + ''.join(s) + '</svg>'

def fig3():
    W, H = 560, 360
    Rs = np.concatenate([np.linspace(0, 0.3, 40), np.linspace(0.3, 15, 220)])
    ws = []
    for r in Rs:
        rt = np.roots([1, 0, r * r, r * math.sqrt(2)]); ws.append(float(min(x.real for x in rt if abs(x.imag) < 1e-7)))
    px, py, s = axes(W, H, -0.6, 15.6, -0.95, 0.05, [0, 2, 4, 6, 8, 10, 12, 14], [-0.8, -0.6, -0.4, -0.2, 0], 'R', 'w')
    s.append('<line x1="%g" x2="%g" y1="%g" y2="%g" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>' % (px(-0.6), px(15.6), py(0), py(0)))
    d = 'M' + ' L'.join('%.1f %.1f' % (px(r), py(w)) for r, w in zip(Rs, ws))
    s.append('<path d="%s" fill="none" stroke="currentColor" stroke-width="2.2"/>' % d)
    i = int(np.argmin(ws)); s.append('<circle cx="%.1f" cy="%.1f" r="4.2" fill="#e11d48"/><text x="%.1f" y="%.1f" font-size="12">minimum w ≈ %.2f</text>' % (px(Rs[i]), py(ws[i]), px(Rs[i]) + 10, py(ws[i]) + 4, ws[i]))
    return HEAD % (W, H, W, 'Type 3 convection: real root w of the cubic against R') + ''.join(s) + '</svg>'

def fig1():
    W, H = 520, 500; cx, cy, r = 250, 290, 190
    s = ['<circle cx="%d" cy="%d" r="%d" fill="none" stroke="currentColor" stroke-width="3"/>' % (cx, cy, r)]
    s.append('<line x1="%d" x2="%d" y1="%d" y2="30" stroke="currentColor" stroke-width="1.6"/><path d="M%d 22 l-5 12 l10 0 z"/><text x="%d" y="26" font-size="16" font-style="italic">z</text>' % (cx, cx, cy, cx, cx + 10))
    s.append('<line x1="%d" x2="%d" y1="%d" y2="%d" stroke="currentColor" stroke-width="1.6"/>' % (cx, cx + 150, cy - r, cy - r))
    pt = lambda deg: (cx + r * math.sin(math.radians(deg)), cy - r * math.cos(math.radians(deg)))
    for deg, lab in ((-34, None), (53, None)):
        x, y = pt(deg); s.append('<line x1="%d" y1="%d" x2="%.1f" y2="%.1f" stroke="currentColor" stroke-width="1.6"/><circle cx="%.1f" cy="%.1f" r="6"/>' % (cx, cy, x, y, x, y))
    x, y = pt(-104); s.append('<line x1="%d" y1="%d" x2="%.1f" y2="%.1f" stroke="currentColor" stroke-width="1.6"/>' % (cx, cy, x, y))
    def arc(a0, a1, rad, label, lx, ly):
        x0, y0 = cx + rad * math.sin(math.radians(a0)), cy - rad * math.cos(math.radians(a0)); x1, y1 = cx + rad * math.sin(math.radians(a1)), cy - rad * math.cos(math.radians(a1))
        sweep = 1 if a1 > a0 else 0
        return '<path d="M%.1f %.1f A%d %d 0 0 %d %.1f %.1f" fill="none" stroke="currentColor" stroke-width="1"/><text x="%d" y="%d" font-size="16" font-style="italic">%s</text>' % (x0, y0, rad, rad, sweep, x1, y1, lx, ly, label)
    s.append(arc(0, -34, 100, 'φ<tspan font-size="11" dy="4">+</tspan>', cx - 70, cy - 112))
    s.append(arc(0, 53, 100, 'φ<tspan font-size="11" dy="4">−</tspan>', cx + 52, cy - 104))
    s.append(arc(0, -104, 56, 'φ', cx - 88, cy - 36))
    s.append('<text x="%d" y="%d" font-size="16">Heat / Salinify</text><text x="%d" y="%d" font-size="16">Cool / Freshen</text>' % (30, cy - r - 14, cx + 166, cy - r + 62))
    s.append('<text x="%d" y="%d" font-size="17" font-style="italic">a</text>' % (cx + 84, cy - 22))
    s.append('<line x1="%d" x2="%d" y1="%d" y2="%d" stroke="currentColor" stroke-width="1.6"/><path d="M%d %d l-5 -11 l10 0 z"/><text x="%d" y="%d" font-size="16" font-style="italic">g</text>' % (W - 40, W - 40, cy - 20, cy + 70, W - 40, cy + 82, W - 34, cy + 100))
    return HEAD % (W, H, 460, 'Loop model of radius a with heating at phi plus and cooling at phi minus') + ''.join(s) + '</svg>'

if __name__ == '__main__':
    for n, f in (('fig1_loop', fig1), ('fig2_pitchfork', fig2), ('fig3_type3', fig3)):
        open(os.path.join(OUT, n + '.svg'), 'w').write(f()); print('wrote', n)
