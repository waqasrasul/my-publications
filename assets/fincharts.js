/* Interactive, theme-aware illustrative finance charts for the briefings.
   Usage: <div class="fin-chart" data-chart="warrant|etp|convertible|venture"></div>
   All numbers are illustrative parameters chosen by the reader, not market data. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a, p, t) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; }
  function css(root) { var s = document.createElement('style'); s.textContent = '.fin-chart{border:1px solid var(--border,#ddd);border-radius:10px;padding:.8rem;margin:1.2rem 0;background:var(--surface,transparent)}.fin-chart .fc-t{font-weight:600;margin:0 0 .4rem}.fin-chart .fc-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.4rem .9rem;margin:.5rem 0}.fin-chart label{font-size:.85rem;display:flex;flex-direction:column;gap:.1rem}.fin-chart input[type=range]{width:100%;accent-color:var(--viz-1,#0072b2)}.fin-chart .fc-n{font-size:.85rem;color:var(--muted,#555);margin-top:.4rem}.fin-chart svg{width:100%;height:auto;display:block;color:var(--ink,#111)}.fin-chart .v{font-variant-numeric:tabular-nums;font-family:ui-monospace,monospace}'; document.head.appendChild(s); }
  var cssDone = false;
  function colors() { var cs = getComputedStyle(document.documentElement), g = function (n, d) { return cs.getPropertyValue(n).trim() || d; }; var dark = document.documentElement.getAttribute('data-theme') === 'dark' || (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches); var sepia = document.documentElement.getAttribute('data-theme') === 'sepia'; return { c1: dark ? '#56b4e9' : sepia ? '#005a8c' : '#0072b2', c2: dark ? '#e69f00' : sepia ? '#a34400' : '#d55e00', ink: dark ? '#e5ecf6' : sepia ? '#3b2f22' : '#0f172a' }; }
  function chart(root, o) {
    var W = 640, H = 300, m = { l: 56, r: 14, t: 14, b: 40 }, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': o.title }, root), C = colors();
    var xs = o.x, x0 = xs[0], x1 = xs[xs.length - 1];
    var all = []; o.series.forEach(function (s) { all = all.concat(s.y); });
    var lo = Math.min.apply(null, all.concat(0)), hi = Math.max.apply(null, all.concat(0)); if (hi - lo < 1e-9) hi = lo + 1; var pad = (hi - lo) * .06; lo -= pad; hi += pad;
    var X = function (v) { return m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r); }, Y = function (v) { return H - m.b - (v - lo) / (hi - lo) * (H - m.t - m.b); };
    function nice(a, b, n) { var st = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(st))), f = st / p; st = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; var r = []; for (var v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) r.push(+v.toFixed(8)); return r; }
    nice(lo, hi, 5).forEach(function (v) { el('line', { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: 'currentColor', 'stroke-opacity': v === 0 ? .55 : .12 }, svg); el('text', { x: m.l - 6, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: 'currentColor' }, svg, o.yfmt ? o.yfmt(v) : v); });
    nice(x0, x1, 6).forEach(function (v) { el('text', { x: X(v), y: H - m.b + 15, 'text-anchor': 'middle', 'font-size': 11, fill: 'currentColor' }, svg, o.xfmt ? o.xfmt(v) : v); });
    el('text', { x: (m.l + W - m.r) / 2, y: H - 6, 'text-anchor': 'middle', 'font-size': 12, fill: 'currentColor' }, svg, o.xlabel);
    var yl = el('text', { transform: 'rotate(-90)', x: -(H - m.b + m.t) / 2, y: 13, 'text-anchor': 'middle', 'font-size': 12, fill: 'currentColor' }, svg, o.ylabel);
    o.series.forEach(function (s, i) {
      var col = i ? C.c2 : C.c1, d = s.y.map(function (v, j) { return (j ? 'L' : 'M') + X(xs[j]).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('');
      el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': s.dash || '' }, svg);
      var lx = W - m.r - 4, lyy = m.t + 14 + i * 16; el('line', { x1: lx - 150, x2: lx - 128, y1: lyy - 4, y2: lyy - 4, stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': s.dash || '' }, svg); el('text', { x: lx - 124, y: lyy, 'font-size': 11, fill: 'currentColor' }, svg, s.name);
    });
    if (o.marker != null) { var mx = X(o.marker); el('line', { x1: mx, x2: mx, y1: m.t, y2: H - m.b, stroke: 'currentColor', 'stroke-dasharray': '3 4', 'stroke-opacity': .6 }, svg); o.series.forEach(function (s, i) { var j = Math.round((o.marker - x0) / (x1 - x0) * (xs.length - 1)); el('circle', { cx: mx, cy: Y(s.y[j]), r: 4.5, fill: i ? C.c2 : C.c1, stroke: 'var(--surface,#fff)', 'stroke-width': 1.5 }, svg); }); }
  }
  function build(root) {
    if (!cssDone) { css(); cssDone = true; }
    var kind = root.getAttribute('data-chart'), ctl, note, host;
    var defs = {
      warrant: { title: 'Warrant versus share: profit and loss at expiry', inputs: [['K', 'Exercise price (£)', 40, 160, 100, 5], ['P', 'Price paid per warrant (£)', 1, 40, 12, 1], ['S', 'Share price at expiry (£)', 20, 220, 130, 5]] },
      etp: { title: 'Leveraged product: daily compounding and volatility decay', inputs: [['L', 'Leverage multiple', 1, 3, 2, 1], ['V', 'Daily volatility of the index (%)', 0.5, 4, 2, 0.5], ['N', 'Trading days', 20, 250, 120, 10]] },
      convertible: { title: 'Convertible bond: value at maturity against share price', inputs: [['F', 'Face value (£)', 100, 100, 100, 1], ['R', 'Conversion ratio (shares per bond)', 0.5, 2, 1, 0.1], ['S', 'Share price at maturity (£)', 20, 220, 120, 5]] },
      venture: { title: 'Venture debt versus equity: founders’ proceeds at exit', inputs: [['A', 'Amount raised (£m)', 1, 10, 3, 0.5], ['M', 'Pre-money valuation for the equity round (£m)', 5, 50, 12, 1], ['I', 'Venture debt interest, per year (%)', 6, 18, 12, 1], ['Y', 'Years until exit', 1, 6, 3, 1]] }
    };
    var d = defs[kind]; if (!d) return;
    root.innerHTML = ''; var h = document.createElement('p'); h.className = 'fc-t'; h.textContent = d.title; root.appendChild(h);
    ctl = document.createElement('div'); ctl.className = 'fc-ctl'; root.appendChild(ctl);
    host = document.createElement('div'); root.appendChild(host); note = document.createElement('p'); note.className = 'fc-n'; root.appendChild(note);
    var v = {}, outs = {};
    d.inputs.forEach(function (i) { v[i[0]] = i[4]; var lab = document.createElement('label'), sp = document.createElement('span'), out = document.createElement('span'); out.className = 'v'; outs[i[0]] = out; sp.textContent = i[1] + ': '; sp.appendChild(out); var r = document.createElement('input'); r.type = 'range'; r.min = i[2]; r.max = i[3]; r.step = i[5]; r.value = i[4]; if (i[2] === i[3]) r.disabled = true; r.addEventListener('input', function () { v[i[0]] = +r.value; draw(); }); lab.appendChild(sp); lab.appendChild(r); ctl.appendChild(lab); });
    function range(a, b, n) { var r = []; for (var k = 0; k <= n; k++) r.push(a + (b - a) * k / n); return r; }
    function draw() {
      host.innerHTML = ''; d.inputs.forEach(function (i) { outs[i[0]].textContent = v[i[0]]; });
      var gbp = function (x) { return (x < 0 ? '−£' : '£') + Math.abs(+x.toFixed(2)); };
      if (kind === 'warrant') {
        var xs = range(20, 220, 100), w = xs.map(function (s) { return Math.max(s - v.K, 0) - v.P; }), sh = xs.map(function (s) { return s - 100; });
        chart(host, { title: d.title, x: xs, xlabel: 'Share price at expiry (£)', ylabel: 'Profit or loss per unit (£)', yfmt: function (y) { return Math.round(y); }, series: [{ name: 'Warrant (cost £' + v.P + ')', y: w }, { name: 'Share bought at £100', y: sh, dash: '6 4' }], marker: v.S });
        var wl = Math.max(v.S - v.K, 0) - v.P, sl = v.S - 100;
        note.textContent = 'At £' + v.S + ' the warrant returns ' + (wl / v.P * 100).toFixed(0) + '% on its cost, against ' + sl.toFixed(0) + '% for the share. The most the warrant can lose is its price (£' + v.P + ', a loss of 100%): below the exercise price it expires worthless. Illustrative; time value and dilution are ignored.';
      } else if (kind === 'etp') {
        var N = v.N, sig = v.V / 100, mu = 0, idx = [1], lev = [1], seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, gauss = function () { return Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd()); };
        for (var k = 1; k <= N; k++) { var r = sig * gauss(); idx.push(idx[k - 1] * (1 + r)); lev.push(Math.max(lev[k - 1] * (1 + v.L * r), 0)); }
        var ref = idx.map(function (q, j) { return 1 + v.L * (q - 1); });
        chart(host, { title: d.title, x: range(0, N, N), xlabel: 'Trading day', ylabel: 'Value (start = 1)', yfmt: function (y) { return +y.toFixed(2); }, series: [{ name: 'Leveraged, reset daily', y: lev }, { name: v.L + '× the index’s total move', y: ref, dash: '6 4' }, { name: 'Index', y: idx.map(function (q) { return q; }), dash: '2 3' }] });
        note.textContent = 'One simulated price path (fixed random seed, no drift). After ' + N + ' days the index is at ' + idx[N].toFixed(2) + '; the daily-reset product is at ' + lev[N].toFixed(2) + ', whereas ' + v.L + '× the index’s total move would give ' + ref[N].toFixed(2) + '. The gap widens with volatility and holding time. Illustrative, not market data.';
      } else if (kind === 'convertible') {
        var xs2 = range(20, 220, 100), conv = xs2.map(function (s) { return v.R * s; }), cb = xs2.map(function (s) { return Math.max(v.F, v.R * s); });
        chart(host, { title: d.title, x: xs2, xlabel: 'Share price at maturity (£)', ylabel: 'Value per bond (£)', yfmt: function (y) { return Math.round(y); }, series: [{ name: 'Convertible bond', y: cb }, { name: 'Shares only (conversion value)', y: conv, dash: '6 4' }], marker: v.S });
        note.textContent = 'Conversion becomes worthwhile above £' + (v.F / v.R).toFixed(0) + ' per share. At £' + v.S + ' the bond is worth £' + Math.max(v.F, v.R * v.S).toFixed(0) + ' against a face value of £' + v.F + ' (assuming the issuer does not default; credit risk would pull the floor down). Coupons and dilution are ignored.';
      } else {
        var ex = range(2, 80, 78), eq = ex.map(function (e) { return e * (v.M / (v.M + v.A)); }), debt = ex.map(function (e) { return Math.max(e - v.A * Math.pow(1 + v.I / 100, v.Y), 0); });
        var rep = v.A * Math.pow(1 + v.I / 100, v.Y), be = rep / (1 - v.M / (v.M + v.A));
        chart(host, { title: d.title, x: ex, xlabel: 'Company value at exit (£m)', ylabel: 'Founders’ proceeds (£m)', yfmt: function (y) { return Math.round(y); }, series: [{ name: 'Equity round (dilutive)', y: eq }, { name: 'Venture debt (repaid with interest)', y: debt, dash: '6 4' }] });
        note.textContent = 'Debt repayment is £' + rep.toFixed(1) + 'm after ' + v.Y + ' years; founders keep ' + (v.M / (v.M + v.A) * 100).toFixed(0) + '% in the equity case. Above an exit value of about £' + be.toFixed(1) + 'm the non-dilutive debt leaves the founders better off; below it the equity route is safer. Illustrative; covenants, warrants attached to debt and fees are ignored.';
      }
    }
    draw();
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  window.initFinCharts = function (scope) { [].forEach.call((scope || document).querySelectorAll('.fin-chart'), build); };
})();
