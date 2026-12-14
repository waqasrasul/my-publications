"""Interactive figures from the NHC best track (HURDAT2, AL122005) for Paper 11.
   Input : ../data/katrina_best_track.json  (rows: date, time, status, lat, lon, wind_kt, pres_mb)
   Output: HTML inserted after the Figure 2 group of ../index.html (run once; idempotent via marker comment)."""
import json, re, sys, datetime as dt
KT = 0.514444
rows = json.load(open('data/katrina_best_track.json'))
T0 = dt.datetime(2005, 8, 23, 18)                       # first best-track point
def hrs(r): return (dt.datetime.strptime(r['date'] + r['time'], '%Y%m%d%H%M') - T0).total_seconds() / 3600
H = [round(hrs(r), 3) for r in rows]
lon = [r['lon'] for r in rows]; lat = [r['lat'] for r in rows]; pres = [r['pres_mb'] for r in rows]; wind = [round(r['wind_kt'] * KT, 1) for r in rows]
def pt(name): return next(i for i, r in enumerate(rows) if (r['date'], r['time']) == name)
pk = max(range(len(rows)), key=lambda i: rows[i]['wind_kt'])
land = [i for i, r in enumerate(rows) if r['id'] == 'L']
lab = {pt(('20050825', '2230')): ('Florida landfall', 12, -14, 'start'), pt(('20050829', '1110')): ('Louisiana landfall (Buras)', 16, 8, 'start'), pt(('20050829', '1445')): ('Mississippi landfall', 16, -16, 'start')}
marks = [{'x': lon[i], 'y': lat[i], 't': H[i], 'label': lab[i][0], 'dx': lab[i][1], 'dy': lab[i][2], 'anchor': lab[i][3]} for i in land]   # label offsets are chosen automatically (assets/tsplot.js, cfg.autolabel)
marks.append({'x': lon[pk], 'y': lat[pk], 't': H[pk], 'label': 'peak: %d hPa, %d kt' % (pres[pk], rows[pk]['wind_kt'])})
lt = [[v, '%d°W' % -v] for v in (-90, -85, -80, -75)]; bt = [[v, '%d°N' % v] for v in (25, 30, 35, 40)]
cfgA = {'autolabel': True, 'responsive': True, 'label': 'NHC best track of Hurricane Katrina', 'duration': 14, 'start': '2005-08-23T18:00Z', 'scrub': [0, H[-1]], 'panelHeight': 300,
        'panels': [{'title': 'Track of Hurricane Katrina', 'xlabel': 'Longitude', 'ylabel': 'Latitude', 'xlim': [-92, -74], 'ylim': [22, 42], 'xticks': lt, 'yticks': bt,
                    'series': [{'x': lon, 'y': lat, 't': H, 'style': 'line', 'name': 'track', 'cls': 'tsp-v1', 'lcls': 'tsp-v1l', 'head': True}], 'marks': marks},
                   {'title': 'Central pressure', 'xlabel': 'Hours after 18:00 UTC, 23 Aug', 'ylabel': 'Pressure (hPa)', 'xlim': [0, 192], 'ylim': [890, 1015],
                    'xticks': [0, 24, 48, 72, 96, 120, 144, 168, 192], 'yticks': [900, 925, 950, 975, 1000],
                    'series': [{'x': H, 'y': pres, 'style': 'line', 'name': 'pressure', 'cls': 'tsp-v1', 'lcls': 'tsp-v1l', 'head': True}], 'marks': [{'x': H[pk], 'y': pres[pk], 'label': '%d hPa' % pres[pk], }]}]}
# comparison with the simulated series of Figure 2: hour h of Figure 2 = 06:00 UTC 28 Aug + (h-1)
src = open('index.html', encoding='utf8').read()
js = [json.loads(m) for m in re.findall(r'<script type="application/json">(.*?)</script>', src, re.S)]
fig2 = [c for c in js if 'Minimum sea level' in c['label'] or 'Maximum wind' in c['label']]
mslp = next(c for c in fig2 if 'Minimum' in c['label'])['panels'][0]['series'][0]; wsp = next(c for c in fig2 if 'Maximum' in c['label'])['panels'][0]['series'][0]
off = (dt.datetime(2005, 8, 28, 6) - T0).total_seconds() / 3600       # hours from best-track origin to 06 UTC 28 Aug
ob = [(h - off + 1, r) for h, r in zip(H, rows)]; ob = [(x, r) for x, r in ob if 0 <= x <= 46]
ox = [round(x, 2) for x, r in ob]
cfgB = {'autolabel': True, 'responsive': True, 'label': 'Simulated and observed intensity', 'duration': 10, 'unit': 'h', 'tlabel': 'Time', 'scrub': [1, 43], 'panelHeight': 280, 'tight': True,
        'panels': [{'title': 'Minimum sea level pressure', 'xlabel': 'Hours from 06:00 UTC, 28 Aug', 'ylabel': 'Pressure (hPa)', 'xlim': [0, 45], 'ylim': [900, 965],
                    'xticks': [0, 10, 20, 30, 40], 'yticks': [900, 920, 940, 960],
                    'legend': [{'cls': 'tsp-obs', 'name': 'Best track (observed)'}, {'cls': 'tsp-v2l', 'name': 'Simulation'}],
                    'series': [{'x': ox, 'y': [r['pres_mb'] for x, r in ob], 'style': 'line', 'cls': 'tsp-obs', 'smooth': True, 'w': 2}, {'x': mslp['x'], 'y': mslp['y'], 'style': 'dots', 'cls': 'tsp-v2', 'r': 2.2}]},
                   {'title': 'Maximum wind speed', 'xlabel': 'Hours from 06:00 UTC, 28 Aug', 'ylabel': 'Wind speed (m s⁻¹)', 'xlim': [0, 45], 'ylim': [20, 85],
                    'xticks': [0, 10, 20, 30, 40], 'yticks': [20, 40, 60, 80],
                    'legend': [{'cls': 'tsp-obs', 'name': 'Best track (observed)'}, {'cls': 'tsp-v2l', 'name': 'Simulation'}],
                    'series': [{'x': ox, 'y': [round(r['wind_kt'] * KT, 1) for x, r in ob], 'style': 'line', 'cls': 'tsp-obs', 'smooth': True, 'w': 2}, {'x': wsp['x'], 'y': wsp['y'], 'style': 'dots', 'cls': 'tsp-v2', 'r': 2.2}]}]}
fig = lambda i, c, cap: '<figure id="%s"><div class="tsplot viz"><script type="application/json">%s</script></div><figcaption><strong class="cap-label">%s</strong> %s</figcaption></figure>' % (i, json.dumps(c, ensure_ascii=False), cap[0], cap[1])
html = ('<!--BEST-TRACK-START--><p>For context, Figures 2(c) and 2(d) show the observed evolution of Katrina in the National Hurricane Center best track <span>[</span><a href="#ref-10">10</a><span>]</span>, <span>[</span><a href="#ref-11">11</a><span>]</span>. '
        'These are observational records and are not output of the Betts–Miller or Kain–Fritsch simulations.</p><div class="figgroup">'
        + fig('besttrack', cfgA, ('Figure 2(c).', 'Track of Hurricane Katrina (top) and best-track central pressure (bottom), 23–31 August 2005, at the six-hourly best-track times plus the three landfall times. Interactive: press Play or drag the slider. <em>Source: NHC best track (HURDAT2, AL122005) <span>[</span><a href="#ref-11">11</a><span>]</span>; observational data, not simulation output.</em>'))
        + fig('obssim', cfgB, ('Figure 2(d).', 'Minimum sea level pressure (top) and maximum wind speed (bottom) from the simulation of Figure 2(a)–(b) (orange dots) compared with the best track (solid line), plotted against hours from 06:00 UTC on 28 August 2005. Best-track winds are 1-minute sustained winds converted from knots (1 kt = 0.5144 m s⁻¹) and are not defined in exactly the same way as the model’s maximum surface wind. <em>Source: NHC best track (HURDAT2) <span>[</span><a href="#ref-11">11</a><span>]</span>.</em>'))
        + '</div><!--BEST-TRACK-END-->')
p = '../index.html' if len(sys.argv) < 2 else sys.argv[1]
s = open(p, encoding='utf8').read()
s = re.sub(r'<!--BEST-TRACK-START-->.*?<!--BEST-TRACK-END-->', '', s, flags=re.S)
k = s.index('id="mwspd"'); k = s.index('</figure></div>', k) + len('</figure></div>')
s = s[:k] + html + s[k:]
if 'id="ref-10"' not in s:
    s = s.replace('</li></ol></section>', '</li><li id="ref-10">Knabb, R. D., Rhome, J. R. and Brown, D. P. (2005). <em>Tropical Cyclone Report: Hurricane Katrina, 23–30 August 2005</em>. National Hurricane Center, 20 December 2005 (updated 14 September 2011).</li><li id="ref-11">Landsea, C. W. and Franklin, J. L. (2013). Atlantic hurricane database uncertainty and presentation of a new database format. <em>Monthly Weather Review</em>, 141, 3576–3592. Best track data: HURDAT2, storm AL122005, National Hurricane Center.</li></ol></section>', 1)
open(p, 'w', encoding='utf8').write(s); print('ok', len(rows), 'rows;', len(ob), 'obs points in comparison; peak', pres[pk], rows[pk]['wind_kt'])
