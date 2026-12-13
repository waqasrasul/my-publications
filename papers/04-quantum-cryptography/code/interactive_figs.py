"""Patches the interactive figures into Paper 04 (idempotent):
   Fig 5 Pauli-X on the Bloch sphere, Fig 6 animated |g(c)| (same Shor example, n = 21, a = 11, Q = 512),
   Fig 7 / Fig 9 QFT step-through, Fig 11 classical + quantum channel animation, Fig 12 heading above the pair.
   Originals are kept in <details class="orig-fig"> folds."""
import json, math, re, sys
import numpy as np
p = sys.argv[1]; s = open(p, encoding='utf8').read()
FOLD = '<details class="orig-fig"><summary>Show the original figure from the manuscript (for comparison)</summary>%s</details>'

# ---- Fig 5
if 'data-demo="pauli"' not in s:
    m = re.search(r'<figure id="pauliX">\s*(<img [^>]*>)', s)
    s = s.replace(m.group(0), '<figure id="pauliX">\n<div class="qdemo" data-demo="pauli"></div>', 1)
    i = s.index('</figcaption>', s.index('id="pauliX"')) + 13
    s = s[:i] + '\n' + FOLD % m.group(1).replace('<img ', '<img class="plot" ', 1) + s[i:]

# ---- Fig 6 (animated |g(c)|)
c = np.arange(512); x = np.arange(5, 512, 6); g = np.abs(np.exp(2j * np.pi * np.outer(c, x) / 512).sum(1)) / math.sqrt(512)
assert abs(g[341] - 3.111) < 2e-3 and abs(g[0] - 3.756) < 2e-3
xs = list(range(0, 64)); reg = [pow(11, k, 21) for k in xs]
meas = [k for k in xs if k % 6 == 5]
peaks = [0, 85, 171, 256, 341, 427]
cfg = {'autolabel': True, 'responsive': True, 'label': 'Period finding for n = 21, a = 11', 'duration': 12, 'unit': '', 'scrub': [0, 511], 'panelHeight': 220,
       'panels': [{'title': 'Register after measuring 2 (11^x mod 21)', 'xlabel': 'x', 'ylabel': '11^x mod 21', 'xlim': [-1, 64], 'ylim': [-1, 23], 'xticks': [0, 12, 24, 36, 48, 60], 'yticks': [1, 4, 8, 11, 16, 21],
                   'legend': [{'cls': 'tsp-obs', 'name': 'all x'}, {'cls': 'tsp-v2l', 'name': 'x ≡ 5 (mod 6): value 2'}],
                   'series': [{'x': xs, 't': [v * 8 for v in xs], 'y': reg, 'style': 'dots', 'cls': 'tsp-obs'}, {'x': meas, 't': [v * 8 for v in meas], 'y': [pow(11, k, 21) for k in meas], 'style': 'dots', 'cls': 'tsp-v2'}]},
                  {'title': 'Absolute value of g(c)', 'xlabel': 'c', 'ylabel': '|g(c)|', 'xlim': [0, 512], 'ylim': [0, 4.2], 'xticks': [0, 85, 171, 256, 341, 427, 512], 'yticks': [0, 1, 2, 3, 4],
                   'series': [{'x': [int(v) for v in c], 'y': [round(float(v), 4) for v in g], 'style': 'dots', 'cls': 'tsp-v1'}],
                   'marks': [{'x': pk, 'y': round(float(g[pk]), 3), 'label': 'c = %d' % pk} for pk in peaks if pk not in (0, 256)]}]}
fig6 = '<div class="tsplot viz"><script type="application/json">%s</script></div>' % json.dumps(cfg, ensure_ascii=False)
m = re.search(r'(<figure id="shorfreq">\s*)<div class="center codefig">.*?</div>', s, re.S)
if m and 'Register after measuring' not in s: s = s.replace(m.group(0), m.group(1) + fig6, 1)

# ---- Fig 7 demo -> generic engine; Fig 9 demo
a = s.find('<div class="qft-demo" id="qft-demo">')
if a >= 0:
    e = s.index('</script>', s.index('<script>', a)) + len('</script>')
    s = s[:a] + '<div class="qdemo" data-demo="qft" data-m="2"></div>' + s[e:]
if 'id="mqubits"' in s and 'class="qdemo" data-demo="qft"></div>' not in s:
    i = s.index('</figure>', s.index('id="mqubits"')) + 9
    s = s[:i] + '\n<p><strong>Interactive demonstration of Figure 9.</strong> Choose the number of qubits and an input state, then step through the circuit gate by gate (Hadamard on each qubit, the controlled phase rotations, and the final swaps).</p>\n<div class="qdemo" data-demo="qft"></div>' + s[i:]

# ---- Fig 11
if 'data-demo="channel"' not in s:
    m = re.search(r'<figure id="quantumchannel">\s*<div class="center">\s*(<img [^>]*>)\s*</div>', s)
    s = s.replace(m.group(0), '<figure id="quantumchannel">\n<div class="qdemo" data-demo="channel"></div>', 1)
    i = s.index('</figcaption>', s.index('id="quantumchannel"')) + 13
    s = s[:i] + '\n' + FOLD % m.group(1) + s[i:]

# ---- Fig 12: heading above the pair, Remark after the pair
a = s.index('<figure id="bb84fig2">\n<figure id="bb84fig1">') if '<figure id="bb84fig2">\n<figure id="bb84fig1">' in s else -1
if a >= 0:
    b = s.index('<figcaption>BB84 bases</figcaption>\n</figure>', a) + len('<figcaption>BB84 bases</figcaption>\n</figure>')
    block = s[a:b]
    f1 = re.search(r'<figure id="bb84fig1">.*?</figure>', block, re.S).group(0)
    f2 = re.search(r'<figure id="bb84fig2">\s*<img.*?</figure>', block, re.S).group(0)
    rem = re.search(r'<div class="thm remark">.*?</div>', block, re.S).group(0)
    s = s[:a] + '<p class="fig-heading"><strong>BB84 bases</strong></p>\n<div class="figgroup row">\n' + f1 + '\n' + f2 + '\n</div>\n' + rem + s[b:]

# ---- scripts
if 'qdemo.js' not in s:
    s = s.replace('<script src="../../assets/theme.js"></script>', '<script src="../../assets/tsplot.js"></script><script src="../../assets/qdemo.js"></script><script src="../../assets/theme.js"></script>', 1)
open(p, 'w', encoding='utf8').write(s); print('patched')
