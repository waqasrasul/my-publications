"""Figure 3 (Jason-1 sea-level profile and wavelet analysis) rebuilt as code.

Input : data/jason_digitised.json  - the two sea-level profiles (cycles 108 and 109) and the dispersion curve,
        digitised from the original manuscript figure (Kulikov, 2006; Jason-1 pass, 26 Dec 2004 Indian Ocean tsunami).
        These are NOT raw altimetry; digitising error is about +/-3 cm in sea level and +/-0.1 degree in latitude.
Output: data/fig3_jason.json  - panel specification consumed by assets/tsplot.js
        (sea level against latitude, plus a Morlet wavelet power field recomputed here from the cycle-109 profile).
Run   : python3 jason_figure.py
"""
import base64, io, json, os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(HERE, '..', 'data')
d = json.load(open(os.path.join(DATA, 'jason_digitised.json')))
lat = np.array(d['lat']); c109 = np.array(d['c109']); c108 = np.array(d['c108'])

def morlet_power(x, dx_km, ks, w0=6.0):
    n = len(x); x = x - x.mean(); X = np.fft.fft(x, 2 * n); om = 2 * np.pi * np.fft.fftfreq(2 * n, d=dx_km)
    P = np.zeros((len(ks), n))
    for i, k in enumerate(ks):
        s = w0 / (2 * np.pi * k)                           # scale giving wavenumber k (cycles per km)
        psi = np.pi ** -0.25 * np.exp(-0.5 * (s * om - w0) ** 2) * (om > 0)
        w = np.fft.ifft(X * psi)[:n]                       # amplitude normalisation chosen so that small-scale structure remains visible
        P[i] = np.abs(w) ** 2
    return P

dx = (lat[1] - lat[0]) * 111.2
ks = np.logspace(-3, -1, 120)
P = morlet_power(c109 - np.interp(lat, lat, c108) * 0.0, dx, ks)
dB = 10 * np.log10(P / P.max()); dB = np.clip(dB, -10, 0)

def jet(v):                                                # v in 0..1 -> rgb
    r = np.clip(1.5 - abs(4 * v - 3), 0, 1); g = np.clip(1.5 - abs(4 * v - 2), 0, 1); b = np.clip(1.5 - abs(4 * v - 1), 0, 1)
    return (np.stack([r, g, b], -1) * 255).astype(np.uint8)

img = jet((dB[::-1] + 10) / 10.0)                          # top row = highest wavenumber
im = Image.fromarray(img).resize((len(lat) * 3, 120 * 5), Image.BICUBIC)
buf = io.BytesIO(); im.save(buf, 'PNG', optimize=True)
href = 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()

curve = json.load(open(os.path.join(DATA, 'jason_curve.json')))
spec = {
  "label": "Sea level along a Jason-1 pass and its wavelet analysis", "duration": 12, "unit": "deg", "tlabel": "Latitude", "scrub": [-12, 20], "panelHeight": 250,
  "panels": [
    {"title": "(a) Sea level along the satellite track", "xlabel": "Latitude (degrees N)", "ylabel": "Sea level (cm)", "xlim": [-12, 20], "ylim": [-80, 80],
     "xticks": [-10, 0, 10, 20], "yticks": [-80, -40, 0, 40, 80], "zero": 0,
     "series": [{"x": lat.round(3).tolist(), "y": c108.round(1).tolist(), "style": "line", "name": "Cycle 108 (before the tsunami)", "cls": "tsp-obs", "lcls": "tsp-obs", "w": 1.2},
                {"x": lat.round(3).tolist(), "y": c109.round(1).tolist(), "style": "line", "name": "Cycle 109 (tsunami)", "cls": "tsp-v2l", "lcls": "tsp-v2l", "w": 1.4}],
     "legend": [{"name": "Cycle 109", "cls": "tsp-v2l", "lcls": "tsp-v2l", "w": 1.4}, {"name": "Cycle 108", "cls": "tsp-obs", "lcls": "tsp-obs", "w": 1.2}],
     "marks": [{"x": -5.5, "y": 0, "label": "T", "dx": 8, "dy": -14}]},
    {"title": "(b) Wavelet power of the cycle-109 profile", "xlabel": "Latitude (degrees N)", "ylabel": "Wavenumber k (km⁻¹)", "height": 360, "xlim": [-12, 20], "ylim": [-3, -1],
     "xticks": [-10, 0, 10, 20], "yticks": [[-3, "10⁻³"], [-2, "10⁻²"], [-1, "10⁻¹"]], "y2ticks": [[-3, "1000"], [-2, "100"], [-1, "10"]], "y2label": "Wavelength (km)",
     "image": {"href": href, "x0": -12, "x1": 20, "y0": -3, "y1": -1},
     "curve": {"x": [c[0] for c in curve], "y": [c[1] for c in curve], "name": "Dispersion curve (wave theory)"},
     "cbar": {"label": "dB relative to maximum", "ticks": [-10, -8, -6, -4, -2, 0]}}
  ]}
json.dump(spec, open(os.path.join(DATA, 'fig3_jason.json'), 'w'), separators=(',', ':'))
print('written', os.path.getsize(os.path.join(DATA, 'fig3_jason.json')) // 1024, 'kB')
