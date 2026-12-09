"""Reproducible, theme-aware figures for 'The Source, Propagation and Dispersion of Tsunamis'.
All fields come from the linear dispersive water-wave relation  w^2 = g k tanh(k h)  (idealised, flat bed),
so every figure can be regenerated with:   python3 tsunami_figures.py <paper-folder>
Fig 1, 2, 5 are diagrams (SVG, currentColor); Fig 3 and Fig 4 write JSON read by an inline player in the page.
They are idealised reproductions of the physics, NOT the observed Jason-1 data or the original Storegga model run."""
import json, math, re, sys, base64
import numpy as np

G = 9.81; ACC, ACC2 = '#3b82f6', '#ef4444'
def omega(k, h): return np.sqrt(G * k * np.tanh(k * h))
def f(v): return f'{v:.1f}'
def svg(w, h, body, label, maxw=720): return f'<svg class="fig" viewBox="0 0 {w} {h}" style="max-width:{min(w,maxw)}px;width:100%" role="img" aria-label="{label}" font-family="inherit" fill="currentColor">{body}</svg>'
def path(pts, **kw):
    a = ' '.join(f'{k.replace("_","-")}="{v}"' for k, v in kw.items())
    return f'<path d="M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts) + f'" fill="none" {a}/>'
def txt(x, y, s, size=12.5, anchor='start', **kw):
    a = ' '.join(f'{k.replace("_","-")}="{v}"' for k, v in kw.items())
    return f'<text x="{f(x)}" y="{f(y)}" font-size="{size}" text-anchor="{anchor}" {a}>{s}</text>'

# ------------------------------------------------------------------ Figure 1
def surface_profile(x_km, t_s, h=4000., A=3., sigma_km=60.):
    """Right-going linear dispersive solution of a Gaussian hump (analytic spectrum)."""
    k = np.linspace(1e-7, 4e-3, 6000); dk = k[1] - k[0]; s = sigma_km * 1e3
    eh = A * s * math.sqrt(2 * math.pi) * np.exp(-0.5 * (k * s) ** 2)
    ph = np.outer(x_km * 1e3, k) - omega(k, h)[None, :] * t_s
    return (np.cos(ph) * eh[None, :]).sum(1) * dk / (2 * math.pi)

def fig1():
    W, H = 760, 330; x = np.linspace(0, 2200, 900); t = 2400 * 3.0
    eta = surface_profile(x - 250, 3600 * 1.9, A=3., sigma_km=22.)   # after 1.9 h over 4 km of water
    msl = 140; sc = 34
    pts = [(40 + xx / 2200 * 560, msl - e * sc) for xx, e in zip(x, eta)]
    b = [f'<line x1="40" y1="{msl}" x2="600" y2="{msl}" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".6"/>', path(pts, stroke=ACC, stroke_width=2)]
    # bed: deep ocean -> shelf -> beach
    bed = f'M40 250 L520 250 L600 214 L680 168 L720 {msl} L720 300 L40 300 Z'
    b.append(f'<path d="{bed}" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="1.4"/>')
    b.append(path([(600, msl), (720, msl)], stroke=ACC, stroke_width=2))
    b.append(txt(46, msl - 8, 'mean sea level', 11.5, fill_opacity='.8'))
    notes = [(70, 'source region', 'initial displacement'), (250, 'long leading wave', 'non-dispersive, speed √(gh)'), (420, 'dispersive tail', 'short waves lag behind'), (600, 'shoaling & run-up', 'amplitude grows, speed falls')]
    for xx, a, c in notes:
        b.append(txt(xx, 70, a, 12.5, font_weight='700')); b.append(txt(xx, 86, c, 11.5, fill_opacity='.85'))
    b.append(txt(380, 322, 'distance from the source →', 12.5, 'middle', font_style='italic'))
    b.append(txt(360, 275, 'deep ocean (h ≈ 4 km)', 12, 'middle', fill_opacity='.85'))
    return svg(W, H, ''.join(b), 'Wave types of a tsunami from source to shoreline: leading long wave, dispersive tail, and shoaling')

# ------------------------------------------------------------------ Figure 2
def fig2():
    W, H = 760, 460; lon0, lon1, lat0, lat1 = 70, 110, -12, 24
    X = lambda lo: 50 + (lo - lon0) / (lon1 - lon0) * 660; Y = lambda la: 400 - (la - lat0) / (lat1 - lat0) * 360
    b = [f'<rect x="50" y="40" width="660" height="360" fill="none" stroke="currentColor" stroke-width="1.3"/>']
    for lo in range(70, 111, 10): b.append(f'<line x1="{f(X(lo))}" y1="400" x2="{f(X(lo))}" y2="406" stroke="currentColor"/>' + txt(X(lo), 422, f'{lo}°E', 12, 'middle'))
    for la in range(-10, 21, 10): b.append(f'<line x1="44" y1="{f(Y(la))}" x2="50" y2="{f(Y(la))}" stroke="currentColor"/>' + txt(40, Y(la) + 4, f'{abs(la)}°{"N" if la>0 else ("S" if la<0 else "")}', 12, 'end'))
    # wavefront 2 h after the earthquake: c = sqrt(g h) for h = 3.5 km ~ 185 m/s -> 1330 km; slower toward shallow water (schematic)
    ep = (95.98, 3.3); R = 185 * 7200 / 1000
    th = np.linspace(0, 2 * math.pi, 240)
    pts = [(X(ep[0] + R / 111.2 * math.sin(a) / math.cos(math.radians(ep[1]))), Y(ep[1] + R / 111.2 * math.cos(a))) for a in th]
    b.append('<clipPath id="f2clip"><rect x="50" y="40" width="660" height="360"/></clipPath><g clip-path="url(#f2clip)">' + path(pts, stroke=ACC2, stroke_width=2.6) + '</g>')
    b.append(f'<circle cx="{f(X(ep[0]))}" cy="{f(Y(ep[1]))}" r="5" fill="{ACC2}"/>' + txt(X(ep[0]) - 8, Y(ep[1]) - 8, 'epicentre', 12.5, 'end'))
    # Jason-1 ground track (schematic), with sea-level anomaly profile drawn perpendicular
    tr = [(X(88.0), Y(-12)), (X(82.5), Y(24))]
    b.append(path(tr, stroke=ACC, stroke_width=1.6, stroke_dasharray='6 4')); b.append(txt(tr[1][0] + 8, tr[1][1] + 16, 'Jason-1 track', 12.5, fill=ACC))
    lat = np.linspace(-12, 24, 400); xt = X(88.0) + (X(82.5) - X(88.0)) * (lat + 12) / 36
    eta = 0.5 * np.exp(-((lat - (-2)) / 2.5) ** 2) * np.cos((lat + 2) * 2.4) + 0.02 * np.sin(lat * 3)
    b.append(path([(xt[i] + 60 * eta[i], Y(lat[i])) for i in range(len(lat))], stroke=ACC, stroke_width=1.8))
    for nm, lo, la in (('Sumatra', 98.0, 1.5), ('Sri Lanka', 80.7, 7.6), ('India', 78.0, 14), ('Thailand', 100.5, 14.5), ('Maldives', 73.2, 3.5)):
        b.append(f'<circle cx="{f(X(lo))}" cy="{f(Y(la))}" r="2.8"/>' + txt(X(lo) + 6, Y(la) + 4, nm, 12))
    b.append(txt(380, 450, 'Schematic geometry of the 26 December 2004 wavefront two hours after the earthquake (no coastlines drawn; positions approximate)', 11.5, 'middle', fill_opacity='.8'))
    return svg(W, H, ''.join(b), 'Schematic of the 2004 Indian Ocean tsunami wavefront and a Jason-1 altimeter track')

# ------------------------------------------------------------------ Figure 5
def fig5():
    W, H = 760, 330; b = []
    xs0, xs1, y0 = 60, 700, 120
    surf = [(xs0, y0 - 6), (300, y0 - 14), (360, y0 - 22), (420, y0 - 14), (xs1, y0 - 4)]
    b.append(f'<line x1="{xs0}" y1="{y0}" x2="{xs1}" y2="{y0}" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>')
    b.append(path([(xs0 + i * 6.4, y0 - 18 * math.exp(-((i - 50) / 14) ** 2)) for i in range(0, 101)], stroke=ACC, stroke_width=2))
    bed = f'M{xs0} 230 L300 230 L300 262 L{xs1} 262 L{xs1} 300 L{xs0} 300 Z'
    b.append(f'<path d="{bed}" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="1.5"/>')
    b.append(f'<line x1="100" y1="{y0}" x2="100" y2="230" stroke="currentColor" stroke-width="1.2"/><polygon points="100,{y0} 96,{y0+9} 104,{y0+9}"/><polygon points="100,230 96,221 104,221"/>')
    b.append(txt(108, 180, 'h', 15, font_style='italic'))
    b.append(f'<line x1="320" y1="{y0}" x2="320" y2="262" stroke="currentColor" stroke-width="1.2"/><polygon points="320,{y0} 316,{y0+9} 324,{y0+9}"/><polygon points="320,262 316,253 324,253"/>')
    b.append(txt(328, 200, 'h + b', 15, font_style='italic'))
    b.append(f'<line x1="285" y1="230" x2="285" y2="262" stroke="{ACC2}" stroke-width="1.6"/>' + txt(262, 250, 'b', 15, 'end', font_style='italic', fill=ACC2))
    b.append(txt(540, y0 - 22, 'η(x, t)', 15, font_style='italic', fill=ACC) + txt(xs1 + 4, y0 + 4, 'z = 0', 12))
    b.append(f'<line x1="{xs0}" y1="320" x2="{xs0+120}" y2="320" stroke="currentColor"/><polygon points="{xs0+120},320 {xs0+111},316 {xs0+111},324"/>' + txt(xs0 + 128, 324, 'x', 15, font_style='italic'))
    b.append(f'<line x1="{xs0}" y1="320" x2="{xs0}" y2="260" stroke="currentColor"/><polygon points="{xs0},260 {xs0-4},269 {xs0+4},269"/>' + txt(xs0 - 14, 266, 'z', 15, 'end', font_style='italic'))
    b.append(txt(300, 288, 'seismic centre: sudden change of the sea floor', 12, 'middle', y=0) if False else txt(300, 218, 'step in the sea floor at the seismic centre', 12, 'middle', fill_opacity='.9'))
    b.append(txt(380, 24, 'Two-depth model: still-water depth h on the left, h + b beyond the seismic centre', 13, 'middle', font_weight='700'))
    return svg(W, H, ''.join(b), 'Coordinate system of the numerical tsunami model with a sudden change b in sea-floor depth')

# ------------------------------------------------------------------ Figure 3 data: dispersive wave train at distance D + Morlet scalogram
def cwt_morlet(sig, dt, periods, w0=6.0):
    n = len(sig); freqs = np.fft.fftfreq(n, dt); S = np.fft.fft(sig - sig.mean()); out = np.zeros((len(periods), n))
    for i, T in enumerate(periods):
        s = w0 * T / (2 * math.pi)                           # scale giving Fourier period T
        psi = np.exp(-0.5 * (s * 2 * math.pi * freqs - w0) ** 2) * (freqs > 0)
        out[i] = np.abs(np.fft.ifft(S * psi * math.sqrt(2 * math.pi * s / dt)))
    return out

def data3():
    h = 4000.; frames = []; periods = np.geomspace(300, 3600, 48)
    t = np.arange(0, 10 * 3600, 30.)                         # 30 s sampling, 10 h window
    for D in np.linspace(1000, 6000, 14):                   # km
        k = np.linspace(1e-7, 3.2e-3, 5000); dk = k[1] - k[0]; s = 60e3
        eh = 3. * s * math.sqrt(2 * math.pi) * np.exp(-0.5 * (k * s) ** 2)
        sig = np.zeros(len(t)); w = omega(k, h)
        for j in range(0, len(t), 300):
            ph = D * 1e3 * k[None, :] - w[None, :] * t[j:j + 300, None]
            sig[j:j + 300] = (np.cos(ph) * eh[None, :]).sum(1) * dk / (2 * math.pi)
        sc = cwt_morlet(sig, 30., periods)[:, ::3]
        q = np.clip(sc / sc.max() * 255, 0, 255).astype(np.uint8)
        frames.append({'D': round(float(D)), 'sig': np.round(sig[::3], 4).tolist(), 'sc': base64.b64encode(q.tobytes()).decode()})
    return {'h': h, 'dt': 90., 'nt': len(t[::3]), 'periods': np.round(periods, 1).tolist(), 'frames': frames,
            'note': 'idealised: Gaussian source, flat bed, linear dispersion; not Jason-1 data'}

# ------------------------------------------------------------------ Figure 4 data: landslide-generated waves, dispersive vs shallow-water
def data4():
    h = 1500.; L = 1600e3; N = 1600; dx = L / N; x = (np.arange(N) - N // 2) * dx
    s = 22e3; eta0 = x / s * np.exp(0.5 - 0.5 * (x / s) ** 2); eta0 = eta0 / np.abs(eta0).max() * 30.   # +/-30 m dipole splits into two ~15 m waves
    kk = 2 * np.pi * np.fft.rfftfreq(N, dx); F = np.fft.rfft(eta0); w = omega(kk, h); c = math.sqrt(G * h)
    frames = []; sel = slice(N // 2 - 700, N // 2 + 700, 5)
    for tm in np.arange(0, 65, 1.0):                         # minutes
        t = tm * 60.; d = np.fft.irfft(F * np.cos(w * t), N); nd = np.fft.irfft(F * np.cos(kk * c * t), N)
        frames.append({'t': tm, 'd': np.round(d[sel], 2).tolist(), 'n': np.round(nd[sel], 2).tolist()})
    return {'x_km': np.round(x[sel] / 1e3, 1).tolist(), 'h': h, 'frames': frames, 'note': 'idealised 1-D landslide dipole of 30 m (two ~15 m waves); linear dispersive vs shallow-water solution'}

def patch(folder):
    p = folder + '/index.html'; s = open(p, encoding='utf8').read()
    figs = {'tsunamicharac': fig1(), 'fig-wavefront': fig2(), 'fig-coordsystem2step': fig5()}
    for fid, v in figs.items():
        pat = re.compile(r'(<figure id="%s">\s*)(?:<div class="center[^"]*">.*?</div>|<img [^>]*>)' % fid, re.S)
        if not pat.search(s): print('skip', fid); continue
        s = pat.sub(lambda m: m.group(1) + '<div class="center codefig">' + v + '</div>', s, count=1)
    json.dump(data3(), open(folder + '/data/fig3.json', 'w'), separators=(',', ':'))
    json.dump(data4(), open(folder + '/data/fig4.json', 'w'), separators=(',', ':'))
    open(p, 'w', encoding='utf8').write(s)

IDEALISED_NOTE = ' <em class="repro">In-house reproduction: computed in code from the linear dispersion relation for a flat bed (see code/tsunami_figures.py); an idealised illustration, not the observed or original model data.</em>'
def add_notes(folder):
    p = folder + '/index.html'; s = open(p, encoding='utf8').read()
    for fid in ('fig-wavefront', 'fig-sealevel', 'fig-landslidetsunami'):
        m = re.search(r'(<figure id="%s">.*?)(</figcaption>)' % fid, s, re.S)
        if m and 'class="repro"' not in m.group(1): s = s[:m.end(1)] + IDEALISED_NOTE + s[m.end(1):]
    open(p, 'w', encoding='utf8').write(s)

def patch_players(folder):
    p = folder + '/index.html'; s = open(p, encoding='utf8').read()
    css = open(folder + '/code/player.css').read(); js = open(folder + '/code/player.js').read()
    for fid, frag in (('fig-sealevel', 'players3.html'), ('fig-landslidetsunami', 'players.html')):
        pat = re.compile(r'(<figure id="%s">\s*)(?:<div class="center[^"]*">.*?</div>|<img [^>]*>|<div class="tplayer".*?</div>\s*</div>)' % fid, re.S)
        s = pat.sub(lambda m: m.group(1) + open(folder + '/code/' + frag).read().strip(), s, count=1)
    s = re.sub(r'<style id="tplayer-css">.*?</style>\s*<script id="tplayer-js">.*?</script>', '', s, flags=re.S)
    s = s.replace('</article>', '<style id="tplayer-css">' + css + '</style>\n<script id="tplayer-js">' + js + '</script>\n</article>', 1)
    open(p, 'w', encoding='utf8').write(s)

if __name__ == '__main__':
    if len(sys.argv) > 1: patch(sys.argv[1]); patch_players(sys.argv[1]); add_notes(sys.argv[1])
    else: print(len(fig1()), len(fig2()), len(fig5()))
