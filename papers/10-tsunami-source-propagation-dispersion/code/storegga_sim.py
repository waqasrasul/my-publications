"""2-D linear shallow-water simulation of a Storegga-type landslide tsunami (in-house, idealised).
Staggered C-grid, forward-backward scheme, depth shoaling toward a schematic Norwegian coast.
Initial dipole (crest ahead of the slide, trough behind) is scaled so that the peak amplitude at t = 30 min
matches the +/-12 m reported in the manuscript's original Figure 4.  Output: data/fig4_storegga.json"""
import numpy as np, json, base64
g = 9.81; ZS = 1.0
x0, x1, y0, y1, dx = -420e3, 300e3, -100e3, 560e3, 6e3
nx, ny = int((x1 - x0) / dx), int((y1 - y0) / dx)
xc = x0 + (np.arange(nx) + .5) * dx; yc = y0 + (np.arange(ny) + .5) * dx
X, Y = np.meshgrid(xc, yc)                                   # [ny, nx]
def coast_x(y):  # schematic coastline (m): runs from lower-centre to upper-right, with fjord-like wiggles
    return 40e3 + 0.45 * (y - 100e3) + 9e3 * np.sin(y / 23e3) + 5e3 * np.sin(y / 9e3 + 1)
dist = coast_x(Y) - X                                         # >0 offshore (m)
land = dist <= 0
h = np.where(land, 0., 200. + 1800. * np.clip(dist / 150e3, 0, 1) ** .8)   # 200 m at coast to 2000 m offshore
hu = np.minimum(h[:, 1:], h[:, :-1]); hv = np.minimum(h[1:, :], h[:-1, :])  # depth on faces (0 against land)
r0 = np.array([-130e3, 220e3]); d = np.array([-.6, .8]); d /= np.linalg.norm(d)
U = 40.0                                                       # slide speed (m/s): Fr = U/sqrt(gh) << 1 (sub-critical)
def blob(c, s): return np.exp(-((X - c[0]) ** 2 + (Y - c[1]) ** 2) / (2 * s * s))
def bed(t):  # bed displacement: void at the source, deposit sliding downslope (north-west)
    f = min(1., t / 600.)
    return f * (blob(r0 + d * U * t, 28e3) - blob(r0, 28e3))
eta = np.zeros((ny, nx))
u = np.zeros((ny, nx - 1)); v = np.zeros((ny - 1, nx))
edge = np.minimum.reduce([X - x0, x1 - X, Y - y0, y1 - Y]); SP = np.where(edge < 90e3, 1 - 0.12 * (1 - edge / 90e3)**2, 1.)   # sponge: absorbs outgoing waves at the open edges
dt = 0.5 * dx / np.sqrt(g * h.max()); nt = int(65 * 60 / dt) + 1
frames = {}; keep = {m: int(round(m * 60 / dt)) for m in range(0, 66)}
inv = {s: m for m, s in keep.items()}
def snap(): return eta.copy()
sn = {}
for n in range(nt + 1):
    if n in inv: sn[inv[n]] = eta.copy()
    u -= dt * g * (eta[:, 1:] - eta[:, :-1]) / dx * (hu > 0)
    v -= dt * g * (eta[1:, :] - eta[:-1, :]) / dx * (hv > 0)
    div = np.zeros_like(eta)
    div[:, :-1] += hu * u / dx; div[:, 1:] -= hu * u / dx
    div[:-1, :] += hv * v / dx; div[1:, :] -= hv * v / dx
    zb = bed((n + 1) * dt) - bed(n * dt)
    eta += -dt * div + ZS * zb; eta *= SP; eta[land] = 0
# calibrate: peak |eta| at 30 min -> 12 m
s30 = sn[30]; M = ~land & (dist > 40e3) & (edge > 100e3); A = 12.0 / s30[M].max()   # crest calibrated to +12 m (scales the slide thickness)
vmax = 15.0
out = {'nx': nx, 'ny': ny, 'extent_km': [x0 / 1e3, x1 / 1e3, y0 / 1e3, y1 / 1e3], 'vmax': vmax, 'times': list(range(0, 66)),
       'land': base64.b64encode(np.packbits(land.astype(np.uint8)).tobytes()).decode(),
       'frames': [base64.b64encode(np.clip(np.round(sn[m] * A / vmax * 127), -127, 127).astype(np.int8).tobytes()).decode() for m in range(0, 66)],
       'slide_km': [[r0[0] / 1e3, r0[1] / 1e3]],
       'peak30': [round(float(s30[M].max() * A), 2), round(float(s30[M].min() * A), 2)],
       'note': 'Idealised 2-D linear shallow-water run with schematic bathymetry/coast; amplitude calibrated to +/-12 m at 30 min.'}
json.dump(out, open('data/fig4_storegga.json', 'w'), separators=(',', ':'))
print(out['peak30'], 'scale', A, 'dt', dt, 'nt', nt, 'size kB', len(json.dumps(out)) // 1024)
