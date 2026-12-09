"""Writes an IDEALISED, wrfout-style NetCDF3 file (Holland-type vortex) used ONLY to test the plotting pipeline.
It is not a Katrina simulation. The title attribute says so and every figure made from it carries a watermark.
Usage: python3 make_idealised_wrfout.py wrfout_idealised.nc"""
import sys, numpy as np
from scipy.io import netcdf_file
G = 9.81; NX = NY = 100; NZ = 38; DX = 9000.
def build(path):
    zf = np.linspace(0, 20000, NZ + 1); zm = 0.5 * (zf[1:] + zf[:-1])
    x = (np.arange(NX) - NX / 2 + .5) * DX; X, Y = np.meshgrid(x, x); r = np.hypot(X, Y) + 1.
    pn, pc, B, rm = 1010., 920., 1.4, 45e3; A = rm ** B
    ps = (pc + (pn - pc) * np.exp(-A / r ** B)) * 100.
    vt = np.sqrt(B * (pn - pc) * 100. / 1.15 * (A / r ** B) * np.exp(-A / r ** B))
    zfac = np.exp(-zm / 9000.)[:, None, None]
    U = -vt * (Y / r); V = vt * (X / r); U3 = U[None] * zfac; V3 = V[None] * zfac
    ring = np.exp(-((r - 1.2 * rm) / (0.45 * rm)) ** 2); zz = zm[:, None, None]
    W = 3.0 * ring[None] * np.sin(np.pi * np.clip(zz / 16000., 0, 1)) + 0.0 * zz
    th = 300. + 3.2e-3 * zm[:, None, None] + 0.00045 * np.maximum(zm[:, None, None] - 11000., 0) + 8. * np.exp(-(r / (2.2 * rm)) ** 2)[None] * np.sin(np.pi * np.clip(zz / 18000., 0, 1)) ** 2
    pb = 1e5 * np.exp(-zm / 7500.)[:, None, None] * np.ones((1, NY, NX)); P = -(ps[None] - 1.01e5) * np.exp(-zm / 7500.)[:, None, None] * 0.0
    P = (ps[None] - 1.0e5) * np.exp(-zm[:, None, None] / 7500.) - (pb - 1e5 * np.exp(-zm[:, None, None] / 7500.)); pb = pb
    T = th - 300.
    qv = 0.018 * np.exp(-zm / 2600.)[:, None, None] * (0.7 + 0.3 * ring[None]) * np.ones((1, NY, NX))
    qc = 1.2e-3 * ring[None] * np.sin(np.pi * np.clip(zz / 9000., 0, 1)) * (zz < 9000); qi = 0.8e-3 * ring[None] * np.clip((zz - 7000.) / 9000., 0, 1) * (zz < 16000)
    qr = 2.0e-3 * ring[None] * np.exp(-((zz - 2500.) / 2500.) ** 2)
    f = netcdf_file(path, 'w'); f.TITLE = 'IDEALISED vortex for pipeline testing only - not a WRF forecast of Hurricane Katrina'; f.DX = DX; f.DY = DX
    for n, s in (('Time', None), ('DateStrLen', 19), ('west_east', NX), ('south_north', NY), ('bottom_top', NZ), ('west_east_stag', NX + 1), ('south_north_stag', NY + 1), ('bottom_top_stag', NZ + 1)): f.createDimension(n, s)
    def put(n, dims, a, dt='f'): v = f.createVariable(n, dt, dims); v[:] = a[None] if a.ndim == len(dims) - 1 else a
    t = np.zeros((1, 19), dtype='c'); t[0] = list('2005-08-28_12:00:00'); v = f.createVariable('Times', 'c', ('Time', 'DateStrLen')); v[:] = t
    ud = lambda a, ax: np.concatenate([np.take(a, [0], ax), a, np.take(a, [-1], ax)], axis=ax)
    Ust = 0.5 * (ud(U3, 2)[:, :, :-1] + ud(U3, 2)[:, :, 1:]); Vst = 0.5 * (ud(V3, 1)[:, :-1] + ud(V3, 1)[:, 1:]); Wst = np.concatenate([np.zeros((1, NY, NX)), 0.5 * (W[:-1] + W[1:]), np.zeros((1, NY, NX))], 0)
    PHB = (zf * G)[:, None, None] * np.ones((1, NY, NX)); PH = np.zeros_like(PHB)
    put('U', ('Time', 'bottom_top', 'south_north', 'west_east_stag'), Ust); put('V', ('Time', 'bottom_top', 'south_north_stag', 'west_east'), Vst); put('W', ('Time', 'bottom_top_stag', 'south_north', 'west_east'), Wst)
    put('PH', ('Time', 'bottom_top_stag', 'south_north', 'west_east'), PH); put('PHB', ('Time', 'bottom_top_stag', 'south_north', 'west_east'), PHB)
    for n, a in (('T', T), ('P', P), ('PB', pb), ('QVAPOR', qv), ('QCLOUD', qc), ('QICE', qi), ('QRAIN', qr)): put(n, ('Time', 'bottom_top', 'south_north', 'west_east'), a)
    put('PSFC', ('Time', 'south_north', 'west_east'), ps); put('T2', ('Time', 'south_north', 'west_east'), th[0] - 1.5)
    put('U10', ('Time', 'south_north', 'west_east'), U * .8); put('V10', ('Time', 'south_north', 'west_east'), V * .8)
    lat = 25. + Y / 111e3; lon = -89. + X / (111e3 * np.cos(np.deg2rad(25.)))
    put('XLAT', ('Time', 'south_north', 'west_east'), lat); put('XLONG', ('Time', 'south_north', 'west_east'), lon); f.close()
if __name__ == '__main__': build(sys.argv[1] if len(sys.argv) > 1 else 'wrfout_idealised.nc')
