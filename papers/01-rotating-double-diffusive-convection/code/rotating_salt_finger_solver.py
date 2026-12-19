#!/usr/bin/env python3
"""
2-D (x-z) salt-finger convection on an f-plane: pseudo-spectral solver with rotation.

This extends salt_finger_solver.py (fluid-research, Module 10) with the standard "2.5-D" rotating Boussinesq system:
all fields depend on (x, z) only, but there are THREE velocity components, (u, w) in the plane and the out-of-plane
component q (the y-velocity).  With a vertical rotation axis, f = 2*Omega the Coriolis parameter and the same
non-dimensionalisation as the non-rotating script:

    d(omega)/dt + u.grad(omega) = d/dx( g_a T' - g_b S' ) - f dq/dz + nu lap(omega)          [in-plane vorticity omega = dw/dx - du/dz]
    dq/dt       + u.grad(q)     = - f u + nu lap(q)                                            [out-of-plane velocity]
    dT'/dt      + u.grad(T')    = - w dT0/dz + kappa_T lap(T') + kappa_T d2T0/dz2
    dS'/dt      + u.grad(S')    = - w dS0/dz + kappa_S lap(S') + kappa_S d2S0/dz2,   kappa_S = tau * kappa_T

with u = d(psi)/dz, w = -d(psi)/dx, omega = -lap(psi); T0 and S0 are the same tanh base profiles as the non-rotating run
(warm, salty water above cold, fresh water, interface at z = 0.5).  f = 0 recovers the original model exactly.

Numerics are those of the original script: pseudo-spectral in x and z, integrating-factor (exact diffusion) Heun/RK2
time stepping, 2/3 de-aliasing, a high-wavenumber filter and top/bottom sponge layers.  Because the Coriolis terms
couple omega and q, the time step is additionally limited by 0.1/f.

Honest limits: this is a two-dimensional (x-z) model with an out-of-plane velocity, not a full 3-D rotating simulation;
it illustrates, and is not a quantitative test of, the linear stability theory (free-boundary layer, Ra, Rs, Ta) of the paper.

Usage:   python3 rotating_salt_finger_solver.py --f 4 --grid 256 --frames 60 --out-dir out_f4
Outputs: out_dir/{S,T,W}/fNN.jpg  (8-bit grey frames, central 80 % of the box, same format as the website frames) and run.json
"""
import argparse, json, os, time
import numpy as np

try:
    import cupy as cp
    HAVE_CUPY = True
except Exception:
    cp = None
    HAVE_CUPY = False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--f", type=float, default=0.0, help="Coriolis parameter (inverse time units of the box model)")
    ap.add_argument("--grid", type=int, default=256)
    ap.add_argument("--frames", type=int, default=60)
    ap.add_argument("--t-end", type=float, default=8.0)
    ap.add_argument("--tau", type=float, default=0.1)
    ap.add_argument("--nu512", type=float, default=1.2e-4, help="viscosity (= kappa_T, Pr = 1) of the 512^2 reference run; scaled as in the original script")
    ap.add_argument("--wmax", type=float, default=None, help="vorticity scale for the grey mapping (default: from this run)")
    ap.add_argument("--cpu", action="store_true")
    ap.add_argument("--out-dir", default="out")
    ap.add_argument("--quality", type=int, default=82)
    args = ap.parse_args()

    use_gpu = HAVE_CUPY and not args.cpu
    xp = cp if use_gpu else np
    n = args.grid
    dtype = xp.float32
    D = lambda v: dtype(v)
    s = n / 512.0
    nu = D(args.nu512 / s ** 1.5); kT = D(args.nu512 / s ** 1.5); kS = D(float(kT) * args.tau)
    g_alpha, g_beta = D(1.4), D(1.0)
    f = D(args.f)

    x = xp.linspace(0.0, 1.0, n, endpoint=False, dtype=dtype)
    X, Y = xp.meshgrid(x, x, indexing="xy")                      # arrays are [z, x] (z vertical)
    dy = 1.0 / n
    k1d = (2.0 * np.pi * xp.fft.fftfreq(n, d=1.0 / n)).astype(dtype)
    KX, KY = xp.meshgrid(k1d, k1d, indexing="xy")
    K2 = KX ** 2 + KY ** 2
    inv_K2 = xp.where(K2 > 0, 1.0 / xp.where(K2 > 0, K2, 1.0), 0.0).astype(dtype)
    kcut = (np.pi * n) * (2.0 / 3.0)
    dealias = ((xp.abs(KX) < kcut) & (xp.abs(KY) < kcut)).astype(dtype)

    w = D(max(0.004, 4.0 * dy))
    B = D(0.5) * (D(1.0) + xp.tanh((Y - D(0.5)) / w))
    dB = (D(0.5) / w) / xp.cosh((Y - D(0.5)) / w) ** 2
    d2B = -(D(1.0) / w) * dB * xp.tanh((Y - D(0.5)) / w)

    rng = np.random.default_rng(42)                               # same seeded interface noise as the original
    env = xp.exp(-((Y - D(0.5)) / D(2.5 * float(w))) ** 2)
    pert = xp.zeros_like(X)
    for m in range(max(8, n // 24), max(24, n // 7)):
        pert = pert + D(rng.uniform(0.5, 1.0)) * xp.sin(D(2.0 * np.pi * m) * X + D(rng.uniform(0, 2 * np.pi)))
    pert = D(0.02) * pert / xp.max(xp.abs(pert)) * env
    Tp = pert.astype(dtype); Sp = (D(1.15) * pert).astype(dtype)

    sp_w = D(0.06)
    sponge = (D(30.0) * (xp.exp(-(Y / sp_w) ** 2) + xp.exp(-((D(1.0) - Y) / sp_w) ** 2))).astype(dtype)
    N_buoy = float(np.sqrt(1.4 * float(dB.max())))
    kfrac = xp.sqrt(K2) / (np.pi * n * np.sqrt(2.0))
    filt = xp.exp(-36.0 * kfrac ** 18).astype(dtype)
    ifft = lambda a: xp.fft.ifft2(a).real
    fft = xp.fft.fft2

    def rhs(oh, qh, Th, Sh):
        ps = oh * inv_K2
        u, v = ifft(1j * KY * ps), ifft(-1j * KX * ps)            # u: horizontal, v: vertical
        om, qq = ifft(oh), ifft(qh)
        T_, S_ = ifft(Th), ifft(Sh)
        buoy = g_alpha * ifft(1j * KX * Th) - g_beta * ifft(1j * KX * Sh)
        adv = lambda ah: u * ifft(1j * KX * ah) + v * ifft(1j * KY * ah)
        r_om = -adv(oh) + buoy - f * ifft(1j * KY * qh) - sponge * om          # Coriolis: -f dq/dz
        r_q = -adv(qh) - f * u - sponge * qq                                    # Coriolis: -f u
        r_T = -adv(Th) - v * dB + kT * d2B - sponge * T_
        r_S = -adv(Sh) - v * dB + kS * d2B - sponge * S_
        return fft(r_om) * dealias, fft(r_q) * dealias, fft(r_T) * dealias, fft(r_S) * dealias

    oh = fft(xp.zeros_like(X)); qh = fft(xp.zeros_like(X)); Th = fft(Tp) * dealias; Sh = fft(Sp) * dealias
    os.makedirs(args.out_dir, exist_ok=True)
    for fld in "STW":
        os.makedirs(os.path.join(args.out_dir, fld), exist_ok=True)
    from PIL import Image
    g = (lambda z: z.get()) if use_gpu else (lambda z: z)
    keep = {"S": [], "T": [], "W": []}; diag = []
    t_frame = args.t_end / max(1, args.frames - 1); t_sim, steps, t0 = 0.0, 0, time.time()
    print(f"=== ROTATING SALT FINGERS | f={args.f} (f/N={args.f / N_buoy:.2f}) | grid {n}x{n} | frames {args.frames} | N={N_buoy:.2f} ===", flush=True)
    for fi in range(1, args.frames + 1):
        if fi > 1:
            ps = oh * inv_K2
            vm = max(float(xp.max(xp.abs(ifft(KY * 1j * ps)))), float(xp.max(xp.abs(ifft(-1j * KX * ps)))), 1e-6)
            dt_max = min(0.4 * dy / vm, 0.5 / N_buoy, 0.02, (0.1 / args.f) if args.f > 0 else 1.0)
            nsub = int(np.ceil(t_frame / dt_max)); dt = D(t_frame / nsub)
            eN, eT, eS = xp.exp(-nu * K2 * dt), xp.exp(-kT * K2 * dt), xp.exp(-kS * K2 * dt)
            for _ in range(nsub):
                k1o, k1q, k1T, k1S = rhs(oh, qh, Th, Sh)
                o1, q1, T1, S1 = (oh + dt * k1o) * eN, (qh + dt * k1q) * eN, (Th + dt * k1T) * eT, (Sh + dt * k1S) * eS
                k2o, k2q, k2T, k2S = rhs(o1, q1, T1, S1)
                hh = D(0.5) * dt
                oh = (oh * eN + hh * (k1o * eN + k2o)) * filt; qh = (qh * eN + hh * (k1q * eN + k2q)) * filt
                Th = (Th * eT + hh * (k1T * eT + k2T)) * filt; Sh = (Sh * eS + hh * (k1S * eS + k2S)) * filt
                t_sim += float(dt); steps += 1
        Sfull = xp.clip(B + ifft(Sh), 0.0, 1.0)
        keep["S"].append(g(Sfull)[::-1, :].astype(np.float32))
        keep["T"].append(g(xp.clip(B + ifft(Th), 0.0, 1.0))[::-1, :].astype(np.float32))
        keep["W"].append(g(ifft(oh))[::-1, :].astype(np.float32))
        ps = oh * inv_K2
        vmax = float(xp.maximum(xp.max(xp.abs(ifft(-1j * KX * ps))), xp.max(xp.abs(ifft(1j * KY * ps)))))
        qmax = float(xp.max(xp.abs(ifft(qh))))
        prof = np.asarray(g(xp.mean(Sfull, axis=1)))
        rows = np.where((prof > 0.05) & (prof < 0.95))[0]
        h_mix = float((rows.max() - rows.min() + 1) / len(prof)) if len(rows) else 0.0
        diag.append({"frame": fi, "t": round(t_sim, 5), "h": round(h_mix, 5), "max_abs_v": round(vmax, 5), "max_abs_q": round(qmax, 5)})
        if fi == 1 or fi % 10 == 0 or fi == args.frames:
            print(f"[PROGRESS] frame {fi}/{args.frames} steps={steps} t={t_sim:.3f} max|w|={vmax:.3e} max|q|={qmax:.3e} h={h_mix:.3f} wall={time.time() - t0:.0f}s", flush=True)
    wmax = args.wmax or float(np.percentile(np.abs(np.stack(keep["W"][-20:])), 99.7))
    lo = int(0.1 * n); hi = int(0.9 * n)                          # central 80 % of the box, as in the website frames
    for fld in "STW":
        for i, arr in enumerate(keep[fld]):
            a = (np.clip(arr, 0, 1) if fld != "W" else np.clip((arr + wmax) / (2 * wmax), 0, 1))
            im = Image.fromarray((a[lo:hi] * 255 + .5).astype(np.uint8), "L")
            im.save(os.path.join(args.out_dir, fld, f"f{i:02d}.jpg"), quality=args.quality)
    for i, d_ in enumerate(diag):
        a_, b_ = max(0, i - 4), min(len(diag) - 1, i + 4)
        d_["g"] = round((diag[b_]["h"] - diag[a_]["h"]) / max(1e-9, diag[b_]["t"] - diag[a_]["t"]), 5)
    meta = {"f": args.f, "N": round(N_buoy, 3), "f_over_N": round(args.f / N_buoy, 3), "grid": n, "frames": args.frames, "t_end": args.t_end, "tau": args.tau,
            "nu": float(nu), "kappa_T": float(kT), "kappa_S": float(kS), "Pr": 1.0, "wmax": wmax, "steps": steps, "wall_seconds": round(time.time() - t0, 1),
            "gpu": "CuPy GPU" if use_gpu else "CPU (NumPy)", "prec": "float32", "diagnostics": diag}
    json.dump(meta, open(os.path.join(args.out_dir, "run.json"), "w"))
    print(f"[SUCCESS] {args.out_dir} in {time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    main()
