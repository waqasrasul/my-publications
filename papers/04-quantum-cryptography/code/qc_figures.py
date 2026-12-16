"""Theme-aware figures for the quantum computation paper, generated in code.
Everything is SVG drawn with currentColor, so it follows the page's light / dark theme.
Run:  python3 qc_figures.py ../index.html     (replaces the picture figures with the SVGs below)"""
import math, re, sys, cmath
import numpy as np

ACC, ACC2 = '#3b82f6', '#ef4444'

def svg(w, h, body, label):
    return (f'<svg class="fig qc" viewBox="0 0 {w} {h}" style="max-width:{min(w,640)}px;width:100%" role="img" aria-label="{label}" '
            f'font-family="inherit" fill="currentColor">{body}</svg>')

def f(v): return f'{v:.1f}'

# ---------- Bloch sphere (Fig 3) and Hadamard on the Bloch sphere (Fig 8) ----------
def proj(p, az=math.radians(28), el=math.radians(18), R=120, cx=190, cy=170):
    x, y, z = p
    x1 = x * math.cos(az) - y * math.sin(az); y1 = x * math.sin(az) + y * math.cos(az)
    X = cx + R * x1; Y = cy - R * (z * math.cos(el) - y1 * math.sin(el)); d = y1 * math.cos(el) + z * math.sin(el)
    return X, Y, d

def curve(fn, t0, t1, n=120, front=None):
    segs, cur = [], []
    for i in range(n + 1):
        t = t0 + (t1 - t0) * i / n; X, Y, d = proj(fn(t))
        ok = True if front is None else ((d <= 0) == front)
        if ok: cur.append((X, Y))
        elif cur: segs.append(cur); cur = []
    if cur: segs.append(cur)
    return segs

def pl(segs, **kw):
    attrs = ' '.join(f'{k.replace("_","-")}="{v}"' for k, v in kw.items())
    return ''.join('<path d="M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in s) + f'" fill="none" {attrs}/>' for s in segs if len(s) > 1)

def sphere_base():
    b = []
    X, Y, _ = proj((0, 0, 0))
    b.append(f'<circle cx="{f(X)}" cy="{f(Y)}" r="120" fill="none" stroke="currentColor" stroke-width="1.4"/>')
    for fn in (lambda t: (math.cos(t), math.sin(t), 0), lambda t: (math.cos(t), 0, math.sin(t)), lambda t: (0, math.cos(t), math.sin(t))):
        b.append(pl(curve(fn, 0, 2 * math.pi, front=True), stroke='currentColor', stroke_width='1', stroke_opacity='.55'))
        b.append(pl(curve(fn, 0, 2 * math.pi, front=False), stroke='currentColor', stroke_width='1', stroke_opacity='.28', stroke_dasharray='3 3'))
    for (v, lab, dx, dy) in (((1.28, 0, 0), 'x', 6, 4), ((0, 1.28, 0), 'y', -16, 12), ((0, 0, 1.28), 'z', 8, 0)):
        X1, Y1, _ = proj(v); X0, Y0, _ = proj((0, 0, 0))
        b.append(f'<line x1="{f(X0)}" y1="{f(Y0)}" x2="{f(X1)}" y2="{f(Y1)}" stroke="currentColor" stroke-width="1.2"/>')
        b.append(f'<text x="{f(X1+dx)}" y="{f(Y1+dy)}" font-size="15" font-style="italic">{lab}</text>')
    for p, lab, dx, dy in (((0, 0, 1), '|0⟩', 12, -16), ((0, 0, -1), '|1⟩', 12, 26), ((1, 0, 0), '|+⟩', 10, 26), ((-1, 0, 0), '|−⟩', -44, 4)):
        X, Y, _ = proj(p)
        b.append(f'<circle cx="{f(X)}" cy="{f(Y)}" r="3" />')
        b.append(f'<text x="{f(X+dx)}" y="{f(Y+dy)}" font-size="14">{lab}</text>')
    return ''.join(b)

def arrow(p, color, w=2.6):
    X0, Y0, _ = proj((0, 0, 0)); X1, Y1, _ = proj(p)
    a = math.atan2(Y1 - Y0, X1 - X0)
    h = [(X1, Y1), (X1 - 11 * math.cos(a - .35), Y1 - 11 * math.sin(a - .35)), (X1 - 11 * math.cos(a + .35), Y1 - 11 * math.sin(a + .35))]
    return (f'<line x1="{f(X0)}" y1="{f(Y0)}" x2="{f(X1)}" y2="{f(Y1)}" stroke="{color}" stroke-width="{w}"/>'
            f'<polygon points="{" ".join(f(x)+","+f(y) for x,y in h)}" fill="{color}"/>')

def fig_bloch():
    th, ph = math.radians(50), math.radians(28)   # chosen so the state vector is not foreshortened in the 28-degree view
    p = (math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th))
    b = [sphere_base(), arrow(p, ACC2)]
    Xp, Yp, _ = proj((p[0], p[1], 0)); X0, Y0, _ = proj((0, 0, 0)); Xt, Yt, _ = proj(p)
    b.append(f'<line x1="{f(X0)}" y1="{f(Y0)}" x2="{f(Xp)}" y2="{f(Yp)}" stroke="{ACC2}" stroke-dasharray="4 3" stroke-width="1.3"/>')
    b.append(f'<line x1="{f(Xp)}" y1="{f(Yp)}" x2="{f(Xt)}" y2="{f(Yt)}" stroke="{ACC2}" stroke-dasharray="4 3" stroke-width="1.3"/>')
    arc_th = [proj((0.42 * math.sin(t) * math.cos(ph), 0.42 * math.sin(t) * math.sin(ph), 0.42 * math.cos(t)))[:2] for t in np.linspace(0, th, 20)]
    arc_ph = [proj((0.42 * math.cos(t), 0.42 * math.sin(t), 0))[:2] for t in np.linspace(0, ph, 20)]
    b.append(pl([arc_th], stroke=ACC2, stroke_width='1.5')); b.append(pl([arc_ph], stroke=ACC, stroke_width='1.5'))
    tx, ty = arc_th[10]; b.append(f'<text x="{f(tx+3)}" y="{f(ty-10)}" font-size="15" fill="{ACC2}">θ</text>')
    px_, py_ = arc_ph[12]; b.append(f'<text x="{f(px_-4)}" y="{f(py_+26)}" font-size="15" fill="{ACC}">φ</text>')
    b.append(f'<text x="{f(Xt+9)}" y="{f(Yt-9)}" font-size="14" fill="{ACC2}">|ψ⟩</text>')
    b.append('<text x="190" y="334" text-anchor="middle" font-size="13.5">|ψ⟩ = cos(θ/2)|0⟩ + e<tspan font-size="10" dy="-5">iφ</tspan><tspan dy="5"> sin(θ/2)|1⟩</tspan></text>')
    return svg(380, 345, ''.join(b), 'The Bloch sphere with a state vector at polar angle theta and azimuth phi')

def fig_hadamard():
    b = [sphere_base()]
    ax = (1 / math.sqrt(2), 0, 1 / math.sqrt(2))
    X0, Y0, _ = proj((0, 0, 0)); X1, Y1, _ = proj((ax[0] * 1.3, 0, ax[2] * 1.3)); X2, Y2, _ = proj((-ax[0] * 1.0, 0, -ax[2] * 1.0))
    b.append(f'<line x1="{f(X2)}" y1="{f(Y2)}" x2="{f(X1)}" y2="{f(Y1)}" stroke="{ACC}" stroke-dasharray="6 4" stroke-width="1.6"/>')

    arc = [proj((math.sin(t), 0, math.cos(t)))[:2] for t in np.linspace(0, math.pi / 2, 30)]
    b.append(pl([arc], stroke=ACC2, stroke_width='2.4'))
    xe, ye = arc[-1]; xp, yp = arc[-3]
    b.append(f'<polygon points="{f(xe)},{f(ye)} {f(xe-9*math.cos(math.atan2(ye-yp,xe-xp)-.4))},{f(ye-9*math.sin(math.atan2(ye-yp,xe-xp)-.4))} {f(xe-9*math.cos(math.atan2(ye-yp,xe-xp)+.4))},{f(ye-9*math.sin(math.atan2(ye-yp,xe-xp)+.4))}" fill="{ACC2}"/>')
    b.append(arrow((0, 0, 1), ACC2, 2.2)); b.append(arrow((1, 0, 0), ACC2, 2.2))
    b.append('<text x="190" y="322" text-anchor="middle" font-size="13.5">H|0⟩ = |+⟩</text><text x="190" y="341" text-anchor="middle" font-size="12.5">a π rotation about (x+z)/√2 takes the north pole to +x (dashed line: rotation axis)</text>')
    return svg(380, 350, ''.join(b), 'Hadamard gate as a rotation of the Bloch sphere')

# ---------- circuits (Fig 7, Fig 9) ----------
def wire(y, x0, x1): return f'<line x1="{x0}" y1="{y}" x2="{x1}" y2="{y}" stroke="currentColor" stroke-width="1.3"/>'
def box(x, y, t, w=34): return (f'<rect x="{x-w/2}" y="{y-17}" width="{w}" height="34" rx="4" fill="var(--surface,transparent)" stroke="currentColor" stroke-width="1.4"/>'
                               f'<text x="{x}" y="{y+5}" text-anchor="middle" font-size="14">{t}</text>')
def ctrl(x, y0, y1, t):
    return (f'<line x1="{x}" y1="{y0}" x2="{x}" y2="{y1}" stroke="currentColor" stroke-width="1.3"/><circle cx="{x}" cy="{y0}" r="4.5"/>' + box(x, y1, t))
def swap(x, y0, y1):
    s = ''
    for y in (y0, y1): s += f'<path d="M{x-7} {y-7} L{x+7} {y+7} M{x-7} {y+7} L{x+7} {y-7}" stroke="currentColor" stroke-width="2.2"/>'
    return s + f'<line x1="{x}" y1="{y0}" x2="{x}" y2="{y1}" stroke="currentColor" stroke-width="1.3"/>'

def fig_qft2():
    ys = [60, 130]; b = []
    for y in ys: b.append(wire(y, 70, 470))
    labs = ['|x₁⟩', '|x₀⟩']; outs = ['|y₀⟩', '|y₁⟩']
    for y, l in zip(ys, labs): b.append(f'<text x="62" y="{y+5}" text-anchor="end" font-size="15">{l}</text>')
    for y, l in zip(ys, outs): b.append(f'<text x="478" y="{y+5}" font-size="15">{l}</text>')
    b += [box(115, 60, 'H'), ctrl(185, 130, 60, 'R₂'), box(255, 130, 'H'), swap(335, 60, 130)]
    b.append('<text x="270" y="190" text-anchor="middle" font-size="13.5">R₂ = phase shift by e<tspan font-size="10" dy="-5">iπ/2</tspan><tspan dy="5"> (matrix [1 0; 0 e</tspan><tspan font-size="10" dy="-5">iπ/2</tspan><tspan dy="5">])</tspan></text>')
    return svg(540, 205, ''.join(b), 'Quantum Fourier transform on two qubits: Hadamard, controlled phase, Hadamard, swap')

def fig_qftm(m=4):
    step, y0, dy = 50, 40, 56; ys = [y0 + i * dy for i in range(m)]; b = []
    ncol = sum(m - i for i in range(m)) + 2; W = 110 + step * ncol + 90
    for y in ys: b.append(wire(y, 70, W - 80))
    for i, y in enumerate(ys):
        b.append(f'<text x="62" y="{y+5}" text-anchor="end" font-size="14">|x<tspan font-size="10" dy="3">{m-i}</tspan><tspan dy="-3">\u27e9</tspan></text>')
        b.append(f'<text x="{W-72}" y="{y+5}" font-size="14">|y<tspan font-size="10" dy="3">{i+1}</tspan><tspan dy="-3">\u27e9</tspan></text>')
    x = 100
    for i in range(m):
        b.append(box(x, ys[i], 'H')); x += step
        for k in range(i + 1, m):
            b.append(ctrl(x, ys[k], ys[i], f'R<tspan font-size="10" dy="3">{k-i+1}</tspan>')); x += step
    for i in range(m // 2):
        b.append(swap(x + 10 + 28 * i, ys[i], ys[m - 1 - i]))
    b.append(f'<text x="{W/2}" y="{ys[-1]+46}" text-anchor="middle" font-size="13.5">R<tspan font-size="10" dy="3">k</tspan><tspan dy="-3"> = phase shift by e</tspan><tspan font-size="10" dy="-5">2\u03c0i/2</tspan><tspan font-size="8" dy="-3">k</tspan><tspan dy="8">);  drawn for m = {m}, the same pattern extends to any m</tspan></text>')
    return svg(W, ys[-1] + 66, ''.join(b), f'Quantum Fourier transform on a general m-qubit register, drawn for m={m}')

# ---------- Fig 6: |g(c)| from Shor's example (n = 21, a = 11, 2^9 = 512, measured value 2 -> x = 5 mod 6) ----------
def g_values():
    x = np.arange(5, 512, 6); c = np.arange(512)
    return c, np.abs(np.exp(2j * np.pi * np.outer(c, x) / 512).sum(1)) / math.sqrt(512)

def fig_gc():
    c, g = g_values()
    assert abs(g[341] - 3.111) < 2e-3 and abs(g[0] - 3.756) < 2e-3, (g[341], g[0])   # numbers quoted in the paper
    W, H, L, T, R, B = 620, 340, 64, 40, 600, 280; ymax = 3.4
    sx = lambda v: L + (R - L) * v / 511; sy = lambda v: B - (B - T) * min(v, ymax) / ymax
    b = [f'<line x1="{L}" y1="{B}" x2="{R}" y2="{B}" stroke="currentColor" stroke-width="1.3"/><line x1="{L}" y1="{T}" x2="{L}" y2="{B}" stroke="currentColor" stroke-width="1.3"/>']
    for v in range(0, 4): b.append(f'<line x1="{L-5}" y1="{f(sy(v))}" x2="{L}" y2="{f(sy(v))}" stroke="currentColor"/><text x="{L-9}" y="{f(sy(v)+4)}" text-anchor="end" font-size="12.5">{v}</text>')
    for v in range(0, 513, 100): b.append(f'<line x1="{f(sx(min(v,511)))}" y1="{B}" x2="{f(sx(min(v,511)))}" y2="{B+5}" stroke="currentColor"/><text x="{f(sx(min(v,511)))}" y="{B+20}" text-anchor="middle" font-size="12.5">{v}</text>')
    d = 'M' + ' L'.join(f'{f(sx(ci))} {f(sy(gi))}' for ci, gi in zip(c, g))
    b.append(f'<path d="{d}" fill="none" stroke="{ACC}" stroke-width="1.5"/>')
    for p in (85, 171, 256, 341, 427):
        if p != 256: b.append(f'<text x="{f(sx(p))}" y="{f(sy(g[p])-6)}" text-anchor="middle" font-size="11.5">{p}</text>')
    b.append(f'<text x="{L}" y="16" font-size="12">g(0) = g(256) = 3.756, above the plotted range</text>')

    b.append(f'<text x="{(L+R)/2}" y="{H-12}" text-anchor="middle" font-size="14" font-style="italic">c</text>')
    b.append(f'<text transform="translate(18 {(T+B)/2}) rotate(-90)" text-anchor="middle" font-size="14">|g(c)|</text>')
    return svg(W, H, ''.join(b), 'Absolute value of g(c) showing peaks near multiples of 85')

FIGS = {'bloch': (fig_bloch, 3), 'shorfreq': (fig_gc, 6), '2qubitQFT': (fig_qft2, 7), 'hadamardbloch': (fig_hadamard, 8), 'mqubits': (fig_qftm, 9)}

def patch(path):
    s = open(path, encoding='utf8').read()
    for fid, (fn, n) in FIGS.items():
        pat = re.compile(r'(<figure id="%s">\s*)<div class="center[^"]*">.*?</div>' % fid, re.S)
        if not pat.search(s): print('skip', fid); continue
        s = pat.sub(lambda m: m.group(1) + '<div class="center codefig">' + fn() + '</div>', s, count=1)
    open(path, 'w', encoding='utf8').write(s)

if __name__ == '__main__':
    patch(sys.argv[1]) if len(sys.argv) > 1 else [print(k, len(v[0]())) for k, v in FIGS.items()]
