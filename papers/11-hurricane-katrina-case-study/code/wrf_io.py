"""Minimal, dependency-light reader and diagnostics for WRF `wrfout_d0*` files.
Reads NetCDF4 (if the netCDF4 package is installed) or classic NetCDF3 (scipy) - WRF writes either, depending on io_form.
Every diagnostic uses only standard wrfout variables so real WRF output drops in unchanged:
  U V W PH PHB T P PB QVAPOR QCLOUD QICE QRAIN QSNOW QGRAUP(opt) PSFC T2 U10 V10 XLAT XLONG Times  and the DX global attribute."""
import numpy as np
G, RD, CP, P0 = 9.81, 287.04, 1004.5, 1.0e5

class Wrf:
    def __init__(self, path):
        self.path = path
        try:
            import netCDF4
            self.nc = netCDF4.Dataset(path); self._v = lambda n: np.asarray(self.nc.variables[n][:]); self.attrs = {a: self.nc.getncattr(a) for a in self.nc.ncattrs()}
            self.has = lambda n: n in self.nc.variables
        except Exception:
            from scipy.io import netcdf_file
            self.nc = netcdf_file(path, 'r', mmap=False); self._v = lambda n: np.array(self.nc.variables[n][:]); self.attrs = dict(self.nc._attributes)
            self.has = lambda n: n in self.nc.variables
        self.dx = float(self.attrs['DX'])
        t = self._v('Times'); self.times = [b''.join(x).decode().strip('\x00 ') if t.dtype.kind in 'Sa' else str(x) for x in t]
        self.nt = len(self.times); self.idealised = 'IDEALISED' in str(self.attrs.get('TITLE', '')).upper()

    def v(self, name, it): return self._v(name)[it].astype(float)
    @staticmethod
    def destag(a, ax): s = [slice(None)] * a.ndim; s0 = list(s); s1 = list(s); s0[ax] = slice(0, -1); s1[ax] = slice(1, None); return 0.5 * (a[tuple(s0)] + a[tuple(s1)])
    # ---- basic 3-D fields on mass points  (nz, ny, nx)
    def theta(self, it): return self.v('T', it) + 300.
    def pressure(self, it): return self.v('P', it) + self.v('PB', it)
    def temperature(self, it): return self.theta(it) * (self.pressure(it) / P0) ** (RD / CP)
    def height(self, it): return self.destag((self.v('PH', it) + self.v('PHB', it)) / G, 0)        # m above sea level
    def u(self, it): return self.destag(self.v('U', it), 2)
    def vv(self, it): return self.destag(self.v('V', it), 1)
    def w(self, it): return self.destag(self.v('W', it), 0)
    def rh(self, it):
        T = self.temperature(it) - 273.15; es = 611.2 * np.exp(17.67 * T / (T + 243.5)); q = self.v('QVAPOR', it); p = self.pressure(it)
        e = q * p / (0.622 + q); return np.clip(100. * e / es, 0, 100)
    def q(self, name, it): return self.v(name, it) * 1e3 if self.has(name) else np.zeros_like(self.theta(it))       # g/kg
    # ---- surface diagnostics
    def mslp(self, it):                                                                           # hPa, hydrostatic reduction with T2
        ps, t2 = self.v('PSFC', it), self.v('T2', it); z0 = self.height(it)[0]
        return ps * np.exp(G * z0 / (RD * t2)) / 100.
    def wind10(self, it): return np.hypot(self.v('U10', it), self.v('V10', it))
    def centre(self, it):
        """Index (j, i) of the minimum of the 5-point smoothed MSLP field."""
        p = self.mslp(it); k = np.ones((5, 5)) / 25.; from numpy.lib.stride_tricks import sliding_window_view as sw
        sm = sw(np.pad(p, 2, mode='edge'), (5, 5)).mean((-1, -2)); j, i = np.unravel_index(np.argmin(sm), sm.shape); return int(j), int(i)
    def track(self):
        out = []
        for it in range(self.nt):
            j, i = self.centre(it); out.append((self.times[it], float(self.v('XLAT', it)[j, i]), float(self.v('XLONG', it)[j, i]), float(self.mslp(it)[j, i]), float(self.wind10(it).max())))
        return out
    # ---- vertical cross-section through the centre, west-east, interpolated to a regular height grid
    def cross(self, field3d, it, zgrid, half_width_km=400.):
        j, i = self.centre(it); z = self.height(it); n = int(half_width_km * 1e3 / self.dx); i0, i1 = max(0, i - n), min(field3d.shape[2], i + n + 1)
        out = np.empty((len(zgrid), i1 - i0))
        for c in range(i0, i1): out[:, c - i0] = np.interp(zgrid, z[:, j, c], field3d[:, j, c], left=np.nan, right=np.nan)
        x_km = (np.arange(i0, i1) - i) * self.dx / 1e3; return x_km, out
    def radial_wind(self, it):
        j, i = self.centre(it); ny, nx = self.u(it).shape[1:]; X, Y = np.meshgrid(np.arange(nx) - i, np.arange(ny) - j); r = np.hypot(X, Y); r[r == 0] = 1
        return (self.u(it) * X[None] + self.vv(it) * Y[None]) / r[None]
    # ---- Ertel potential vorticity (PVU) on isentropic surfaces
    def pv_isentropic(self, it, theta0):
        th, p, u, v = self.theta(it), self.pressure(it), self.u(it), self.vv(it); dx = self.dx
        zeta = np.gradient(v, dx, axis=2) - np.gradient(u, dx, axis=1)
        lat = np.deg2rad(self.v('XLAT', it)); f = 2 * 7.292e-5 * np.sin(lat)
        dthdp = np.gradient(th, axis=0) / np.gradient(p, axis=0)
        pv = -G * (zeta + f[None]) * dthdp * 1e6
        out = np.full(th.shape[1:], np.nan)
        for j in range(th.shape[1]):
            for i in range(th.shape[2]):
                c = th[:, j, i]
                k = np.searchsorted(c, theta0)
                if 0 < k < len(c): w = (theta0 - c[k - 1]) / (c[k] - c[k - 1]); out[j, i] = pv[k - 1, j, i] * (1 - w) + pv[k, j, i] * w
        return out
