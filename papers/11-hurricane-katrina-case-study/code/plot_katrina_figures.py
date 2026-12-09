"""Theme-aware figures for the Hurricane Katrina case study, generated from WRF output.

    python3 plot_katrina_figures.py --bmj wrfout_d02_BMJ --kf wrfout_d02_KF --time -1 --out ../figures/generated [--patch ../index.html]

Reads standard wrfout files (see wrf_io.py), makes the vertical cross-sections through the storm centre (vertical
velocity, cloud liquid, cloud ice, precipitation, radial wind, potential temperature, relative humidity), the potential
vorticity maps on the 310, 330 and 360 K isentropic surfaces, and the track / minimum-pressure / maximum-wind series.
Figures are SVG with transparent backgrounds and text/axes in currentColor, so they follow the page's light / dark theme.
Files whose TITLE attribute says IDEALISED (see make_idealised_wrfout.py) are watermarked as a pipeline test."""
import argparse, io, os, re, sys
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wrf_io import Wrf

plt.rcParams.update({'svg.fonttype': 'none', 'font.family': 'serif', 'font.size': 11, 'axes.edgecolor': 'black', 'axes.labelcolor': 'black',
                     'xtick.color': 'black', 'ytick.color': 'black', 'text.color': 'black', 'figure.facecolor': 'none', 'axes.facecolor': 'none',
                     'savefig.transparent': True, 'axes.linewidth': 1.0, 'mathtext.fontset': 'stix'})
ZG = np.linspace(0, 18000, 181)
CROSS = {  # key: (title, units, cmap, getter(w, it) -> 3-D field, symmetric?, page image stem)
    'w':    ('Vertical velocity through the centre of the hurricane', 'm s$^{-1}$', 'RdBu_r', lambda w, it: w.w(it), True, 'cross_verticalvelocity'),
    'qc':   ('Cloud liquid water through the centre', 'g kg$^{-1}$', 'Blues', lambda w, it: w.q('QCLOUD', it), False, 'cross_cloudliquid'),
    'qi':   ('Cloud ice through the centre', 'g kg$^{-1}$', 'Purples', lambda w, it: w.q('QICE', it), False, 'cross_cloudice'),
    'pr':   ('Precipitation (rain + snow) through the centre', 'g kg$^{-1}$', 'GnBu', lambda w, it: w.q('QRAIN', it) + w.q('QSNOW', it), False, 'cross_precipitation'),
    'vr':   ('Radial velocity through the centre', 'm s$^{-1}$', 'RdBu_r', lambda w, it: w.radial_wind(it), True, 'cross_radial'),
    'th':   ('Potential temperature through the centre', 'K', 'viridis', lambda w, it: w.theta(it), False, 'cross_potentialtemp'),
    'rh':   ('Relative humidity through the centre', '%', 'YlGnBu', lambda w, it: w.rh(it), False, 'cross_humidity'),
}
THETA = (310, 330, 360)

def themeify(svg):
    svg = re.sub(r'<\?xml.*?\?>|<!DOCTYPE.*?>', '', svg, flags=re.S)
    svg = svg.replace('#000000', 'currentColor').replace('rgb(0%, 0%, 0%)', 'currentColor').replace('black', 'currentColor')
    svg = re.sub(r'<svg ', '<svg class="fig katrina" style="max-width:720px;width:100%;height:auto;color:inherit" ', svg, count=1)
    svg = re.sub(r'(<svg [^>]*?)\swidth="[^"]*"\sheight="[^"]*"', r'\1', svg, count=1)
    svg = re.sub(r'(<svg [^>]*>)', r'\1<style>text{fill:currentColor}</style>', svg, count=1)
    return svg

def save(fig, path):
    buf = io.StringIO(); fig.savefig(buf, format='svg'); plt.close(fig); s = themeify(buf.getvalue())
    open(path, 'w', encoding='utf8').write(s); return s

def stamp(ax, w):
    if w.idealised: ax.text(.5, .5, 'IDEALISED PIPELINE TEST - NOT KATRINA', transform=ax.transAxes, ha='center', va='center', rotation=18, fontsize=15, alpha=.28, color='#ef4444')

def cross_fig(w, it, key, scheme, out):
    title, unit, cmap, get, sym, _ = CROSS[key]; x, f = w.cross(get(w, it), it, ZG)
    fig, ax = plt.subplots(figsize=(7.2, 4.6)); fig.subplots_adjust(top=.80, bottom=.2, left=.1, right=.96)
    lim = np.nanpercentile(np.abs(f), 99.5) or 1.
    lv = np.linspace(-lim, lim, 21) if sym else np.linspace(np.nanmin(f), max(np.nanmax(f), np.nanmin(f) + 1e-6), 21)
    cs = ax.contourf(x, ZG / 1e3, f, levels=lv, cmap=cmap, extend='neither'); ax.set_xlabel('Distance from the storm centre, west-east (km)'); ax.set_ylabel('Height (km)')
    cb = fig.colorbar(cs, ax=ax, orientation='horizontal', location='top', fraction=.05, pad=.16, aspect=40); cb.set_label(f'{title}, {scheme} ({unit})', labelpad=8); cb.outline.set_linewidth(.8)
    stamp(ax, w); return save(fig, os.path.join(out, f'katrina_{key}_{scheme.lower()}.svg'))

def pv_fig(w, it, th0, scheme, out):
    pv = w.pv_isentropic(it, float(th0)); lat, lon = w.v('XLAT', it), w.v('XLONG', it)
    fig, ax = plt.subplots(figsize=(7.2, 5.4)); fig.subplots_adjust(top=.84, bottom=.12, left=.1, right=.96)
    lim = np.nanpercentile(np.abs(pv), 99) or 1.; cs = ax.pcolormesh(lon, lat, pv, cmap='magma_r', vmin=0, vmax=lim, shading='auto', rasterized=True)
    j, i = w.centre(it); ax.plot(lon[j, i], lat[j, i], marker='x', color='#ef4444', ms=9, mew=2)
    ax.set_xlabel('Longitude (°)'); ax.set_ylabel('Latitude (°)'); ax.set_aspect(1 / np.cos(np.deg2rad(lat.mean())))
    cb = fig.colorbar(cs, ax=ax, orientation='horizontal', location='top', fraction=.05, pad=.16, aspect=40); cb.set_label(f'Potential vorticity on the {th0} K surface, {scheme} (PVU)', labelpad=8)
    stamp(ax, w); return save(fig, os.path.join(out, f'katrina_pv{th0}_{scheme.lower()}.svg'))

def track_fig(runs, out):
    fig, axs = plt.subplots(2, 1, figsize=(7.2, 5.4), sharex=True); fig.subplots_adjust(top=.9, hspace=.12, left=.11, right=.96, bottom=.14)
    cols = {'BMJ': '#3b82f6', 'KF': '#ef4444'}
    for name, w in runs.items():
        tr = w.track(); t = np.arange(len(tr)) * (float((w.attrs.get('DT_OUT_H', 1))) if len(tr) > 1 else 1)
        axs[0].plot(t, [r[3] for r in tr], '-o', color=cols[name], label=name, lw=1.8, ms=3); axs[1].plot(t, [r[4] for r in tr], '-o', color=cols[name], lw=1.8, ms=3)
    axs[0].set_ylabel('Minimum sea-level\npressure (hPa)'); axs[1].set_ylabel('Maximum 10 m\nwind (m s$^{-1}$)'); axs[1].set_xlabel('Time (output index)')
    axs[0].legend(frameon=False, ncol=2, loc='lower left'); fig.suptitle('Minimum sea-level pressure and maximum wind speed: Betts–Miller–Janjić against Kain–Fritsch', fontsize=11)
    return save(fig, os.path.join(out, 'katrina_track_intensity.svg'))

def patch_page(page, out):
    s = open(page, encoding='utf8').read(); n = 0
    table = {CROSS[k][5] + ('' if sc == 'bmj' else '_kf'): f'katrina_{k}_{sc}.svg' for k in CROSS for sc in ('bmj', 'kf')}
    for t in THETA:
        for sc in ('bmj', 'kf'): table[f'th_potvor_{t}' + ('' if sc == 'bmj' else '_kf')] = f'katrina_pv{t}_{sc}.svg'
    def rep(m):
        nonlocal n
        stem = re.search(r'wrfrun_([a-z_0-9]+)\.png', m.group(0))
        if stem and table.get(stem.group(1)) and os.path.exists(os.path.join(out, table[stem.group(1)])):
            n += 1; return '<div class="codefig">' + open(os.path.join(out, table[stem.group(1)]), encoding='utf8').read() + '</div>'
        return m.group(0)
    s = re.sub(r'<img [^>]*wrfrun_[^>]*>', rep, s); open(page, 'w', encoding='utf8').write(s); return n

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--bmj', required=True); ap.add_argument('--kf'); ap.add_argument('--time', type=int, default=-1)
    ap.add_argument('--out', default='generated'); ap.add_argument('--patch'); a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
    runs = {'BMJ': Wrf(a.bmj)}
    if a.kf: runs['KF'] = Wrf(a.kf)
    for name, w in runs.items():
        it = a.time % w.nt
        for k in CROSS: cross_fig(w, it, k, name, a.out)
        for t in THETA: pv_fig(w, it, t, name, a.out)
    track_fig(runs, a.out); print('wrote', len(os.listdir(a.out)), 'files to', a.out)
    if a.patch: print('page images replaced:', patch_page(a.patch, a.out))
