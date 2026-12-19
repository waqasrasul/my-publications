#!/usr/bin/env python3
"""
Rotating 2-D salt-finger (double-diffusive) convection: pseudo-spectral solver.

This extends salt_finger_solver.py (fluid-research, Module 10) with the Coriolis force. The numerics are unchanged:
doubly periodic box [0,1]^2, departures T', S' from smooth base profiles, integrating-factor Heun (RK2), 2/3 de-aliasing,
sponge layers at the top and bottom, warm/salty water above cold/fresh water with the interface at y = 0.5.

Model ("2-D, three-component"): fields depend on x and y only (y is vertical, along gravity); the velocity has an in-plane
part (u, v) and an out-of-plane horizontal part w. The rotation vector is vertical, Omega = Omega e_y, f = 2 Omega:
    d(omega)/dt + u.grad(omega) =  d/dx( g_a T' - g_b S' ) + f dw/dy + nu lap(omega) - sponge*omega
    dw/dt       + u.grad(w)     =  f u + nu lap(w) - sponge*w
    dT'/dt + u.grad(T') + v dT0/dy = kappa_T lap(T') + kappa_T T0'' - sponge*T'
    dS'/dt + u.grad(S') + v dS0/dy = kappa_S lap(S') + kappa_S S0'' - sponge*S'
with omega = dv/dx - du/dy, u = dpsi/dy, v = -dpsi/dx, omega = -lap(psi), tau = kappa_S/kappa_T = 0.1, Pr = nu/kappa_T = 1.
f = 0 recovers the non-rotating solver exactly. Run:  python3 salt_finger_rotating.py --f 8 --out-dir ../media/saltrot/f8
"""
import argparse, json, os, time
import numpy as np
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("--f", type=float, default=8.0, help="Coriolis parameter f = 2*Omega (inverse time units of the run)")
ap.add_argument("--grid", type=int, default=512)
ap.add_argument("--frames", type=int, default=60)
ap.add_argument("--t-end", type=float, default=8.0)
ap.add_argument("--out-dir", required=True)
a = ap.parse_args()

n, f = a.grid, a.f
s = n / 512.0
nu = kT = 1.2e-4 / s ** 1.5            # same scaling rule as the original --grid option
tau = 0.1; kS = kT * tau
g_alpha, g_beta = 1.4, 1.0
dt_ = np.float32
x = np.linspace(0, 1, n, endpoint=False, dtype=dt_)
X, Y = np.meshgrid(x, x, indexing="xy"); dy = 1.0 / n
k1 = (2 * np.pi * np.fft.fftfreq(n, d=1.0 / n)).astype(dt_)
KX, KY = np.meshgrid(k1, k1, indexing="xy"); K2 = KX ** 2 + KY ** 2
inv = np.where(K2 > 0, 1.0 / np.where(K2 > 0, K2, 1.0), 0.0).astype(dt_)
kcut = np.pi * n * 2 / 3
dealias = ((np.abs(KX) < kcut) & (np.abs(KY) < kcut)).astype(dt_)
w0 = max(0.004, 4 * dy)
B = 0.5 * (1 + np.tanh((Y - 0.5) / w0)).astype(dt_)
dB = ((0.5 / w0) / np.cosh((Y - 0.5) / w0) ** 2).astype(dt_)
d2B = (-(1.0 / w0) * dB * np.tanh((Y - 0.5) / w0)).astype(dt_)
rng = np.random.default_rng(42)
env = np.exp(-((Y - 0.5) / (2.5 * w0)) ** 2)
pert = np.zeros_like(X)
for m in range(max(8, n // 24), max(24, n // 7)):
    pert = pert + rng.uniform(0.5, 1.0) * np.sin(2 * np.pi * m * X + rng.uniform(0, 2 * np.pi))
pert = (0.02 * pert / np.max(np.abs(pert)) * env).astype(dt_)
sponge = (30.0 * (np.exp(-(Y / 0.06) ** 2) + np.exp(-((1 - Y) / 0.06) ** 2))).astype(dt_)
N_buoy = float(np.sqrt(1.4 * float(dB.max())))
filt = np.exp(-36.0 * (np.sqrt(K2) / (np.pi * n * np.sqrt(2))) ** 18).astype(dt_)
ifft = lambda q: np.fft.ifft2(q).real.astype(dt_)
fft = np.fft.fft2

def rhs(oh, wh, Th, Sh):
    ps = oh * inv
    u, v = ifft(1j * KY * ps), ifft(-1j * KX * ps)
    om, ww = ifft(oh), ifft(wh)
    adv = lambda qh: u * ifft(1j * KX * qh) + v * ifft(1j * KY * qh)
    buoy = g_alpha * ifft(1j * KX * Th) - g_beta * ifft(1j * KX * Sh)
    r_om = -adv(oh) + buoy + f * ifft(1j * KY * wh) - sponge * om
    r_w = -adv(wh) + f * u - sponge * ww
    r_T = -adv(Th) - v * dB + kT * d2B - sponge * ifft(Th)
    r_S = -adv(Sh) - v * dB + kS * d2B - sponge * ifft(Sh)
    return [fft(r) * dealias for r in (r_om, r_w, r_T, r_S)]

oh = fft(np.zeros_like(X)); wh = fft(np.zeros_like(X)); Th = fft(pert) * dealias; Sh = fft(1.15 * pert) * dealias
os.makedirs(a.out_dir, exist_ok=True)
for fld in "STWV":
    os.makedirs(os.path.join(a.out_dir, fld), exist_ok=True)
keep = {"S": [], "T": [], "W": [], "V": []}
diag = []; t_frame = a.t_end / max(1, a.frames - 1); t_sim = 0.0; t0 = time.time()
for fi in range(1, a.frames + 1):
    if fi > 1:
        ps = oh * inv
        vm = max(float(np.max(np.abs(ifft(1j * KY * ps)))), float(np.max(np.abs(ifft(-1j * KX * ps)))), 1e-6)
        dtm = min(0.4 * dy / vm, 0.5 / N_buoy, 0.02, 0.3 / max(abs(f), 1e-9))
        nsub = int(np.ceil(t_frame / dtm)); dt = dt_(t_frame / nsub)
        eN, eT, eS = (np.exp(-q * K2 * dt).astype(dt_) for q in (nu, kT, kS))
        for _ in range(nsub):
            k1 = rhs(oh, wh, Th, Sh)
            o1, w1, T1, S1 = (oh + dt * k1[0]) * eN, (wh + dt * k1[1]) * eN, (Th + dt * k1[2]) * eT, (Sh + dt * k1[3]) * eS
            k2 = rhs(o1, w1, T1, S1); hh = dt_(0.5) * dt
            oh = (oh * eN + hh * (k1[0] * eN + k2[0])) * filt
            wh = (wh * eN + hh * (k1[1] * eN + k2[1])) * filt
            Th = (Th * eT + hh * (k1[2] * eT + k2[2])) * filt
            Sh = (Sh * eS + hh * (k1[3] * eS + k2[3])) * filt
            t_sim += float(dt)
    Sf = np.clip(B + ifft(Sh), 0, 1)
    keep["S"].append(Sf[::-1]); keep["T"].append(np.clip(B + ifft(Th), 0, 1)[::-1])
    keep["W"].append(ifft(oh)[::-1]); keep["V"].append(ifft(wh)[::-1])
    ps = oh * inv
    umax = float(np.max(np.abs(ifft(1j * KY * ps)))); wmax_ = float(np.max(np.abs(ifft(wh))))
    prof = Sf.mean(axis=1); rows = np.where((prof > 0.05) & (prof < 0.95))[0]
    hmix = float((rows.max() - rows.min() + 1) / n) if len(rows) else 0.0
    diag.append({"t": round(t_sim, 4), "h": round(hmix, 4), "umax": round(umax, 4), "wmax": round(wmax_, 4)})
    if fi % 10 == 0 or fi == 1:
        print(f"frame {fi}/{a.frames} t={t_sim:.3f} h={hmix:.3f} max|u|={umax:.3e} max|w|={wmax_:.3e} ({time.time() - t0:.0f}s)", flush=True)

def gray(arr, lo, hi):
    return Image.fromarray((np.clip((arr - lo) / (hi - lo), 0, 1) * 255 + 0.5).astype(np.uint8), "L")
def flim(x):
    m = float(np.max(np.abs(x)))
    return 0.0 if m < 1e-12 else max(float(np.percentile(np.abs(x), 99.7)), 0.02 * m)
wlim = float(np.percentile(np.abs(np.stack(keep["W"][-20:])), 99.7))
vlim = float(np.percentile(np.abs(np.stack(keep["V"][-20:])), 99.7))
# omega and w each use a per-frame symmetric range (stored in the diagnostics as wl, vl), so early, weak frames stay visible
for i in range(a.frames):
    wl, vl = flim(keep["W"][i]), flim(keep["V"][i])
    diag[i]["wl"] = round(wl, 5); diag[i]["vl"] = round(vl, 6)
    gray(keep["S"][i], 0, 1).save(os.path.join(a.out_dir, "S", f"f{i:02d}.jpg"), quality=85)
    gray(keep["T"][i], 0, 1).save(os.path.join(a.out_dir, "T", f"f{i:02d}.jpg"), quality=85)
    gray(keep["W"][i], -(wl or 1), (wl or 1)).save(os.path.join(a.out_dir, "W", f"f{i:02d}.jpg"), quality=85)
    gray(keep["V"][i], -(vl or 1), (vl or 1)).save(os.path.join(a.out_dir, "V", f"f{i:02d}.jpg"), quality=85)
for i, d_ in enumerate(diag):
    lo, hi = max(0, i - 4), min(len(diag) - 1, i + 4)
    d_["g"] = round((diag[hi]["h"] - diag[lo]["h"]) / max(1e-9, diag[hi]["t"] - diag[lo]["t"]), 4)
json.dump({"f": f, "grid": n, "frames": a.frames, "t_end": a.t_end, "nu": nu, "kappa_T": kT, "kappa_S": kS, "tau": tau, "wlim": wlim, "vlim": vlim, "diag": diag},
          open(os.path.join(a.out_dir, "meta.json"), "w"))
print("done", round(time.time() - t0), "s")
