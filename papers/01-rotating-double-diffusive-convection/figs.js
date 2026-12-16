/* Paper 01 interactive figures (figs.js).
   Every curve is computed here from the paper's own equations: the quartic dispersion relation (87)/(188), the stationary onset (92)/(93)/(151)
   and the oscillatory condition (135)/(136)/(153) (a1^2 - a3 a2 a1 + a3^2 a0 = 0, quadratic in Ra). No data are digitised.
   Theme-aware (Light / Kindle / Dark), no grid lines, Play/Pause + scrub + Reset on every figure. Salt-finger viewer: frames from the fluid-research repository (Module 10). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', PI = Math.PI, PI2 = PI * PI;
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function el(n, a, p, t) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; }
  function h(tag, cls, html, p) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (p) p.appendChild(e); return e; }
  function fmtN(v) { if (v === 0) return '0'; var s = String(parseFloat(v.toPrecision(5))); return s.replace('-', '−'); }
  function sci(v, d) { if (v === 0) return '0'; var e = Math.floor(Math.log10(Math.abs(v))); if (e > -3 && e < 5) return fmtN(+v.toPrecision(d || 4)); var m = v / Math.pow(10, e); return (+m.toPrecision(d || 3)) + '×10' + sup(e); }
  function sup(n) { var m = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }; return String(n).split('').map(function (c) { return m[c]; }).join(''); }
  function nice(a, b, n) { var st = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(st))), f = st / p; st = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; var r = []; for (var v = Math.ceil(a / st - 1e-9) * st; v <= b + st * 1e-6; v += st) r.push(+v.toPrecision(10)); return r; }
  function watchWidth(root, fn) { var w = root.clientWidth; if (window.ResizeObserver) { var t; new ResizeObserver(function () { var nw = root.clientWidth; if (Math.abs(nw - w) > 6) { w = nw; clearTimeout(t); t = setTimeout(fn, 120); } }).observe(root); } }
  function onVisible(root, fn) { if (reduce || !window.IntersectionObserver) return; var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .5 }); io.observe(root); }

  /* ---- mini maths markup: *italic*, _{sub}, ^{sup}, _{sub}^{sup}; plain text otherwise ---- */
  var TOK = /\*([^*]+)\*|_\{([^}]*)\}(?:\^\{([^}]*)\})?|\^\{([^}]*)\}|([^*_^]+)/g;
  function mtHTML(str) { var o = '', m; TOK.lastIndex = 0; while ((m = TOK.exec(str))) { if (m[1] != null) o += '<i>' + m[1] + '</i>'; else if (m[2] != null) o += m[3] != null ? '<span class="ss"><sup>' + m[3] + '</sup><sub>' + m[2] + '</sub></span>' : '<sub>' + m[2] + '</sub>'; else if (m[4] != null) o += '<sup>' + m[4] + '</sup>'; else o += m[5]; } return o; }
  function mtSVG(p, str, a) {
    var t = el('text', a || {}, p), m, off = 0;
    function put(txt, sc, want, it, dx) { var at = { dy: ((want - off) / sc).toFixed(3) + 'em' }; if (sc !== 1) at['font-size'] = (sc * 100) + '%'; if (it) at['font-style'] = 'italic'; if (dx) at.dx = dx; off = want; el('tspan', at, t, txt); }
    TOK.lastIndex = 0;
    while ((m = TOK.exec(str))) {
      if (m[1] != null) put(m[1], 1, 0, true);
      else if (m[2] != null) { put(m[2], .72, .28); if (m[3] != null) put(m[3], .72, -.42, false, (-0.55 * m[2].length) + 'em'); }
      else if (m[4] != null) put(m[4], .72, -.42);
      else put(m[5], 1, 0);
    }
    return t;
  }

  /* ---- axes (frame + outward ticks, NO grid). xs/ys divide tick values for display ---- */
  function axes(svg, W, H, m, xr, yr, xt, yt, o) {
    o = o || {}; var xs = o.xs || 1, ys = o.ys || 1;
    var X = function (v) { return m.l + (v - xr[0]) / (xr[1] - xr[0]) * (W - m.l - m.r); }, Y = function (v) { return H - m.b - (v - yr[0]) / (yr[1] - yr[0]) * (H - m.b - m.t); };
    yt.forEach(function (v) { el('line', { x1: m.l - 4, x2: m.l, y1: Y(v), y2: Y(v), 'class': 'ax' }, svg); el('text', { x: m.l - 7, y: Y(v) + 3.5, 'text-anchor': 'end', 'font-size': 11, 'class': 'tk' }, svg, fmtN(v / ys)); });
    xt.forEach(function (v) { el('line', { x1: X(v), x2: X(v), y1: H - m.b, y2: H - m.b + 4, 'class': 'ax' }, svg); if (o.xlabels !== false) el('text', { x: X(v), y: H - m.b + 16, 'text-anchor': 'middle', 'font-size': 11, 'class': 'tk' }, svg, fmtN(v / xs)); });
    el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, 'class': 'ax' }, svg);
    if (o.xl) mtSVG(svg, o.xl, { x: (m.l + W - m.r) / 2, y: H - 4, 'text-anchor': 'middle', 'font-size': 13, 'class': 'tk' });
    if (o.yl) mtSVG(svg, o.yl, { transform: 'translate(12 ' + (m.t + (H - m.t - m.b) / 2) + ') rotate(-90)', 'text-anchor': 'middle', 'font-size': 13, 'class': 'tk' });
    return { X: X, Y: Y, m: m, W: W, H: H };
  }
  var uid = 0;
  function clipRect(svg, m, W, H) { var id = 'p1c' + (++uid); var c = el('clipPath', { id: id }, svg); el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b }, c); return 'url(#' + id + ')'; }

  /* ---- numerics ---- */
  function polyRoots(c) { /* c = [1, c1, c2, ...] descending; Durand-Kerner; returns [[re,im],...] */
    var n = c.length - 1, i, j, r = [], R = 1 + Math.max.apply(null, c.slice(1).map(Math.abs));
    for (i = 0; i < n; i++) r.push([R * Math.cos(2 * PI * i / n + .4), R * Math.sin(2 * PI * i / n + .4)]);
    function ev(z) { var a = c[0], b = 0, t; for (var k = 1; k <= n; k++) { t = a * z[0] - b * z[1] + c[k]; b = a * z[1] + b * z[0]; a = t; } return [a, b]; }
    for (var it = 0; it < 300; it++) {
      var md = 0;
      for (i = 0; i < n; i++) {
        var p = ev(r[i]), dr = 1, di = 0;
        for (j = 0; j < n; j++) if (j !== i) { var ar = r[i][0] - r[j][0], ai = r[i][1] - r[j][1], t2 = dr * ar - di * ai; di = dr * ai + di * ar; dr = t2; }
        var den = dr * dr + di * di || 1e-300, qr = (p[0] * dr + p[1] * di) / den, qi = (p[1] * dr - p[0] * di) / den;
        r[i] = [r[i][0] - qr, r[i][1] - qi]; md = Math.max(md, Math.abs(qr) + Math.abs(qi));
      }
      if (md < 1e-13 * R) break;
    }
    return r;
  }
  /* classify a point on a marginal line from the roots of the dispersion polynomial.
     0 black: zero growth rate, all other roots stable; 1 red: zero growth rate but an unstable root; 2 green: complex roots, non-zero growth; 3 blue: all roots real */
  function classify(roots) {
    var sc = 1e-300, k; roots.forEach(function (z) { sc = Math.max(sc, Math.hypot(z[0], z[1])); }); var tol = 1e-6 * sc;
    var marg = -1; for (k = 0; k < roots.length; k++) if (Math.abs(roots[k][0]) < tol) { marg = k; break; }
    if (marg >= 0) { var un = false; roots.forEach(function (z, i) { if (Math.abs(z[0]) >= tol && z[0] > 0) un = true; else if (Math.abs(z[0]) < tol && i !== marg && Math.abs(z[1]) < tol && false) un = true; }); return un ? 1 : 0; }
    return roots.every(function (z) { return Math.abs(z[1]) < tol; }) ? 3 : 2;
  }
  function maxRe(roots) { return Math.max.apply(null, roots.map(function (z) { return z[0]; })); }
  /* quadratic coefficients of F(Ra)=0 when F is quadratic in Ra: sample at -1,0,1 */
  function quad(F) { var f0 = F(0), f1 = F(1), fm = F(-1); return [(f1 + fm) / 2 - f0, (f1 - fm) / 2, f0]; }
  function qroots(q) { var A = q[0], B = q[1], C = q[2]; if (Math.abs(A) < 1e-14 * (Math.abs(B) + Math.abs(C) + 1e-300)) return Math.abs(B) > 0 ? [-C / B] : []; var D = B * B - 4 * A * C; if (D < 0) return []; var s = Math.sqrt(D), r = [(-B - s) / (2 * A), (-B + s) / (2 * A)]; return r.sort(function (a, b) { return a - b; }); }

  /* (87): coefficients for unscaled Ra, Rs, Ta, wavenumber kH^2 = k2 */
  function co87(Ra, Rs, Ta, Pr, tau, k2) {
    var K = k2 + PI2;
    return [(2 * Pr + tau + 1) * K,
      K * K * (Pr * Pr + 2 * Pr + tau * (2 * Pr + 1)) + k2 / K * (Rs - Ra) * Pr + PI2 / K * Pr * Pr * Ta,
      Math.pow(K, 3) * (Pr * Pr + tau * (Pr * Pr + 2 * Pr)) + k2 * (Rs - Ra) * Pr * Pr + k2 * (Rs - tau * Ra) * Pr + PI2 * (1 + tau) * Pr * Pr * Ta,
      K * (k2 * (Rs - tau * Ra) * Pr * Pr + PI2 * Pr * Pr * tau * Ta + Math.pow(K, 3) * Pr * Pr * tau)];
  }
  function stat(k2, Rs, Ta, tau) { return (Math.pow(k2 + PI2, 3) + PI2 * Ta) / k2 + Rs / tau; }          /* (92) */
  function osc(k2, Rs, Ta, Pr, tau) {                                                                      /* smallest valid root of (136): need a1>0 so that sigma^2=a1/a3>0 */
    var q = quad(function (Ra) { var a = co87(Ra, Rs, Ta, Pr, tau, k2); return a[2] * a[2] - a[0] * a[1] * a[2] + a[0] * a[0] * a[3]; }), r = qroots(q), out = null;
    r.forEach(function (Ra) { var a = co87(Ra, Rs, Ta, Pr, tau, k2); if (a[2] > 0 && a[0] > 0 && out === null) out = Ra; });
    return out;
  }
  /* minimise a function of ln(kH) on a grid + refinement */
  function minimise(f, lo, hi, n) {
    var best = Infinity, bk = NaN, i, k, v, step = (Math.log(hi) - Math.log(lo)) / n;
    for (i = 0; i <= n; i++) { k = Math.exp(Math.log(lo) + i * step); v = f(k * k); if (v != null && v < best) { best = v; bk = k; } }
    if (!isFinite(best)) return null;
    var a = bk * Math.exp(-step), b = bk * Math.exp(step);
    for (i = 0; i < 60; i++) { var c1 = a + (b - a) / 3, c2 = b - (b - a) / 3, v1 = f(c1 * c1), v2 = f(c2 * c2); if (v1 == null) v1 = Infinity; if (v2 == null) v2 = Infinity; if (v1 < v2) b = c2; else a = c1; }
    k = (a + b) / 2; v = f(k * k); if (v != null && v < best) { best = v; bk = k; }
    return { Ra: best, k: bk };
  }

  /* ---------------- generic figure engine ---------------- */
  function make(root, S) {
    var D = S.compute ? S.compute() : null, p = S.def == null ? 1 : S.def, playing = false, raf = 0, last = 0, W, geo, g, vis = false;
    root.innerHTML = ''; root.classList.add('p1');
    if (S.heading) h('p', 'p1-head', mtHTML(S.heading), root);
    var ctl = h('div', 'p1-ctl', null, root), play = h('button', null, 'Play ▶', ctl), rs = h('input', null, null, ctl), rst = h('button', null, 'Reset', ctl), lab = h('span', 'p1-rl', '', ctl);
    play.type = rst.type = 'button'; rs.type = 'range'; rs.min = 0; rs.max = 1000; rs.value = 1000; rs.setAttribute('aria-label', S.sliderLabel || 'sweep parameter');
    if (S.legend) h('div', 'p1-leg c', S.legend, root);
    var host = h('div', null, null, root), read = h('div', 'p1-read', '', root);
    if (S.note) h('p', 'p1-note', S.note, root);
    function build() {
      W = Math.max(290, Math.min(660, root.clientWidth || 600)); var narrow = W < 470, Hh = Math.round(W * (S.aspect || (narrow ? .78 : .62))), m = narrow ? { l: 46, r: 10, t: 10, b: 38 } : { l: 52, r: 14, t: 12, b: 42 };
      host.innerHTML = ''; var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': S.title || S.heading }, host);
      var xr = S.xr, yr = S.yr;
      geo = axes(svg, W, Hh, m, xr, yr, S.xt || nice(xr[0], xr[1], 6), S.yt || nice(yr[0], yr[1], 6), { xl: S.xl, yl: S.yl, xs: S.xs, ys: S.ys });
      geo.clip = clipRect(svg, m, W, Hh); geo.narrow = narrow; geo.svg = svg; g = el('g', {}, svg); draw();
    }
    function draw() { while (g.firstChild) g.removeChild(g.firstChild); S.paint(g, geo, p, D); rs.value = Math.round(p * 1000); lab.textContent = S.label(p, D); read.textContent = S.readout ? S.readout(p, D) : ''; }
    function stop() { playing = false; cancelAnimationFrame(raf); play.textContent = 'Play ▶'; }
    function tick(ts) { if (!playing) return; var dt = Math.min(60, ts - last); last = ts; p += dt / (S.dur || 7000); if (p >= 1) { p = 1; draw(); stop(); return; } draw(); raf = requestAnimationFrame(tick); }
    function start() { if (p >= 1) p = 0; playing = true; play.textContent = 'Pause ❚❚'; last = performance.now(); raf = requestAnimationFrame(tick); }
    play.addEventListener('click', function () { playing ? stop() : start(); });
    rs.addEventListener('input', function () { stop(); p = rs.value / 1000; draw(); });
    rst.addEventListener('click', function () { stop(); p = S.def == null ? 1 : S.def; draw(); });
    build(); watchWidth(root, function () { build(); });
    onVisible(root, function () { if (!reduce) { p = 0; start(); } });
  }
  function leg(items) { return items.map(function (i) { return '<span><b class="' + (i.dot ? 'dot ' : 'sw ') + i.c + '"></b>' + i.t + '</span>'; }).join(''); }
  function pathOf(pts, X, Y, upto) { var d = '', pen = false; for (var i = 0; i < pts.length && i <= upto; i++) { var v = pts[i]; if (v == null || !isFinite(v[1])) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(v[0]).toFixed(1) + ' ' + Y(v[1]).toFixed(1); pen = true; } return d; }

  /* ---------------- Figures 1-3: stability boundary in the (Rs', Ra') plane ---------------- */
  var CLS = ['k', 'r', 'g', 'b'], CNAME = ['zero growth rate, other roots stable', 'zero growth rate, an unstable root present', 'two real and two complex roots, growth rate non-zero', 'all roots real'];
  function boundary(root, o) {
    var Pr = o.Pr, tau = o.tau, Ta = o.Ta || 0, quartic = !o.cubic;
    function polyAt(Ra, Rs) {
      if (quartic) return [1, 2 * Pr + tau + 1, Pr * Pr + 2 * Pr + tau * (2 * Pr + 1) + (Rs - Ra) * Pr + Pr * Pr * Ta, Pr * Pr + tau * (Pr * Pr + 2 * Pr) + (Rs - Ra) * Pr * Pr + (Rs - tau * Ra) * Pr + (1 + tau) * Pr * Pr * Ta, (Rs - tau * Ra) * Pr * Pr + Pr * Pr * tau * Ta + Pr * Pr * tau];
      return [1, Pr + tau + 1, Pr + tau * Pr + tau - (Ra - Rs) * Pr, tau * Pr + (Rs - tau * Ra) * Pr];
    }
    make(root, {
      heading: o.heading, title: o.title, xr: o.xr, yr: o.yr, xs: o.xs, ys: o.ys, xl: '*Rs*′' + (o.xs ? ' (×10' + sup(Math.round(Math.log10(o.xs))) + ')' : ''), yl: '*Ra*′' + (o.ys ? ' (×10' + sup(Math.round(Math.log10(o.ys))) + ')' : ''), sliderLabel: 'Rs prime', dur: 7500,
      legend: leg([{ c: 'k', t: CNAME[0] }, { c: 'r', t: CNAME[1] }].concat(o.cubic ? [] : [{ c: 'g', t: CNAME[2] }]).concat([{ c: 'b', t: CNAME[3] }])),
      note: o.note,
      compute: function () {
        var N = 500, L = [[], [], []], i, Rs;
        for (i = 0; i <= N; i++) {
          Rs = o.xr[0] + (o.xr[1] - o.xr[0]) * i / N; var lines = [1 + Ta + Rs / tau];
          var F = function (Ra) { var a = polyAt(Ra, Rs).slice(1); if (quartic) return a[2] * a[2] - a[0] * a[1] * a[2] + a[0] * a[0] * a[3]; return a[0] * a[1] - a[2]; };
          var q = quad(F), rr = quartic ? qroots(q) : (Math.abs(q[1]) > 0 ? [-q[2] / q[1]] : []); rr.forEach(function (v) { lines.push(v); });
          lines.forEach(function (Ra, k) { var rts = polyRoots(polyAt(Ra, Rs)); L[k][i] = { x: Rs, y: Ra, c: classify(rts), mr: maxRe(rts) }; });
        }
        return { L: L, N: N };
      },
      label: function (p) { return 'Rs′ = ' + sci(o.xr[0] + (o.xr[1] - o.xr[0]) * p, 3); },
      paint: function (g, geo, p, D) {
        var idx = Math.round(p * D.N), X = geo.X, Y = geo.Y;
        [3, 2, 0, 1].forEach(function (cl) {
          var d = ''; D.L.forEach(function (line) { var pen = false; for (var i = 1; i <= idx; i++) { if (line[i] && line[i - 1] && line[i].c === cl) { d += (pen ? 'L' : 'M') + X(line[i - 1].x).toFixed(1) + ' ' + Y(line[i - 1].y).toFixed(1) + 'L' + X(line[i].x).toFixed(1) + ' ' + Y(line[i].y).toFixed(1); pen = true; } else pen = false; } });
          if (d) el('path', { d: d, 'class': 'ln c-' + CLS[cl], 'clip-path': geo.clip }, g);
        });
        D.L.forEach(function (line) { var pt = line[idx]; if (!pt) return; var cx = X(pt.x), cy = Y(pt.y); if (cy < geo.m.t - 2 || cy > geo.H - geo.m.b + 2) return; el('circle', { cx: cx, cy: cy, r: 4.2, 'class': 'f-' + CLS[pt.c] }, g); el('circle', { cx: cx, cy: cy, r: 4.2, 'class': 'ring' }, g); });
      },
      readout: function (p, D) { var idx = Math.round(p * D.N), names = o.cubic ? ['stationary line', 'oscillatory line'] : ['stationary line', 'oscillatory line 1', 'oscillatory line 2']; return D.L.map(function (line, k) { var pt = line[idx]; return pt ? names[k] + ': Ra′ = ' + sci(pt.y, 4) + ' → ' + CNAME[pt.c] : ''; }).join('\n'); }
    });
  }

  /* ---------------- Figures 4 and 7: Ra against kH, stationary and oscillatory, as Ta increases ---------------- */
  function kHsweep(root, o) {
    var Pr = 0.025, tau = 0.1, Rs = o.Rs, LAD = [10, 1e2, 5e2, 1e3, 2e3, 5e3, 1e4, 3e4, 1e5, 3e5, 1e6], KK = [];
    for (var k = 0.25; k <= 18.0001; k += 0.06) KK.push(k);
    function curves(Ta) { var s = [], c = []; KK.forEach(function (kh) { s.push([kh, stat(kh * kh, Rs, Ta, tau)]); var v = osc(kh * kh, Rs, Ta, Pr, tau); c.push(v == null ? null : [kh, v]); }); return { s: s, o: c }; }
    function TaOf(p) { return p < .02 ? 0 : Math.pow(10, 1 + 5 * (p - .02) / .98); }
    make(root, {
      heading: o.heading, title: o.title, xr: [0, 18], yr: [0, 1e5], ys: 1e4, xl: '*k*_{H}', yl: '*Ra* (×10⁴)', sliderLabel: 'Taylor number', dur: 9000,
      legend: leg([{ c: 'k', t: 'stationary onset' }, { c: 'r', t: 'oscillatory onset' }]),
      note: 'Pr = 0.025 and τ = 0.1, the values of Tables 1 and 2; the curves are (92) (stationary) and the lower root of (136) where a₁ > 0 (oscillatory). Faint curves are the Taylor numbers of the original figure that have already been passed.',
      compute: function () { var D = { lad: LAD.map(function (T) { return curves(T); }) }; return D; },
      label: function (p) { return 'Ta = ' + sci(TaOf(p), 3); },
      paint: function (g, geo, p, D) {
        var T = TaOf(p); LAD.forEach(function (Tl, i) { if (Tl <= T) { var c = D.lad[i]; el('path', { d: pathOf(c.s, geo.X, geo.Y, 1e9), 'class': 'ln c-k ghost', 'clip-path': geo.clip }, g); el('path', { d: pathOf(c.o, geo.X, geo.Y, 1e9), 'class': 'ln c-r ghost', 'clip-path': geo.clip }, g); } });
        var c = curves(T); el('path', { d: pathOf(c.s, geo.X, geo.Y, 1e9), 'class': 'ln c-k', 'clip-path': geo.clip }, g); el('path', { d: pathOf(c.o, geo.X, geo.Y, 1e9), 'class': 'ln c-r', 'clip-path': geo.clip }, g);
        var ms = minimise(function (k2) { return stat(k2, Rs, T, tau); }, .3, 80, 700), mo = minimise(function (k2) { return osc(k2, Rs, T, Pr, tau); }, .3, 80, 700);
        if (ms && ms.Ra <= 1e5) el('circle', { cx: geo.X(ms.k), cy: geo.Y(ms.Ra), r: 4, 'class': 'f-k ring2' }, g); if (mo && mo.Ra <= 1e5) el('circle', { cx: geo.X(mo.k), cy: geo.Y(mo.Ra), r: 4, 'class': 'f-r ring2' }, g);
      },
      readout: function (p) { var T = TaOf(p), ms = minimise(function (k2) { return stat(k2, Rs, T, tau); }, .3, 80, 700), mo = minimise(function (k2) { return osc(k2, Rs, T, Pr, tau); }, .3, 80, 700); return 'stationary: Raᶜ = ' + (ms ? sci(ms.Ra, 4) + ' at k_H = ' + ms.k.toFixed(2) : '–') + '\noscillatory: Raᶜ = ' + (mo ? sci(mo.Ra, 4) + ' at k_H = ' + mo.k.toFixed(2) : 'none'); }
    });
  }

  /* ---------------- Figures 5, 6 and 8: critical values against Ta ---------------- */
  function critical(root, o) {
    var Pr = 0.025, tau = 0.1, Rs = o.Rs, pts = [], j;
    for (j = 2; j <= 26; j++) { var Ta = Math.pow(10, j / 2); pts.push({ Ta: Ta, lt: Math.log(Ta), s: minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, .3, 3000, 3000), o: minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, .3, 3000, 3000) }); }
    var Yv = o.y === 'k' ? function (r) { return r.k; } : function (r) { return Math.log(r.Ra); };
    make(root, {
      heading: o.heading, title: o.title, xr: [0, 30], yr: o.yr, xl: 'ln(*Ta*)', yl: o.y === 'k' ? '*k*_{H_{c}}' : 'ln(*Ra*_{c})', sliderLabel: 'Taylor number', dur: 7000, aspect: .6,
      legend: leg([{ c: 'k', dot: 1, t: 'stationary onset' }, { c: 'r', dot: 1, t: 'oscillatory onset' }]),
      note: o.note,
      label: function (p) { var n = Math.max(1, Math.round(p * (pts.length - 1)) + 1); return 'Ta = ' + sci(pts[n - 1].Ta, 2); },
      paint: function (g, geo, p) {
        var n = Math.max(1, Math.round(p * (pts.length - 1)) + 1);
        pts.slice(0, n).forEach(function (q, i) { [['s', 'k'], ['o', 'r']].forEach(function (a) { var r = q[a[0]]; if (!r) return; var y = Yv(r); if (!isFinite(y) || y < geo.m.t - 1e9) return; el('circle', { cx: geo.X(q.lt), cy: geo.Y(y), r: i === n - 1 ? 4.6 : 3.2, 'class': 'f-' + a[1] + (i === n - 1 ? ' ring2' : '') }, g); }); });
      },
      readout: function (p) { var n = Math.max(1, Math.round(p * (pts.length - 1)) + 1), q = pts[n - 1], f = function (r) { return r ? 'Raᶜ = ' + sci(r.Ra, 4) + ', k_Hc = ' + r.k.toFixed(2) : 'none'; }; return 'ln Ta = ' + q.lt.toFixed(2) + '\nstationary: ' + f(q.s) + '\noscillatory: ' + f(q.o); }
    });
  }

  /* ---------------- Figures 9-11: Ra against kH for a range of Pr ---------------- */
  function prSweep(root, o) {
    var tau = 0.1, Ta = o.Ta, Rs = o.Rs, KK = [], k, n = 420; for (var i = 0; i <= n; i++) KK.push(o.xr[0] + (o.xr[1] - o.xr[0]) * i / n);
    var st = KK.map(function (kh) { return [kh, stat(kh * kh, Rs, Ta, tau)]; });
    var cu = o.Pr.map(function (Pr) { var pts = KK.map(function (kh) { var v = osc(kh * kh, Rs, Ta, Pr, tau); return v == null ? null : [kh, v]; }); var mn = minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, o.xr[0] < 0.3 ? 0.3 : o.xr[0], o.xr[1], 800); return { Pr: Pr, pts: pts, mn: mn }; });
    var np = cu.length;
    make(root, {
      heading: o.heading, title: o.title, xr: o.xr, yr: o.yr, ys: o.ys, xl: '*k*_{H}', yl: '*Ra*' + (o.ys ? ' (×10' + sup(Math.round(Math.log10(o.ys))) + ')' : ''), sliderLabel: 'Prandtl number', dur: 9000,
      legend: leg([{ c: 'k', t: 'stationary (no <i>Pr</i> dependence)' }].concat(cu.map(function (c, i) { return { c: 'pr' + (i + 1), t: '<i>Pr</i> = ' + c.Pr }; }))),
      note: o.note,
      label: function (p) { var u = p * np, i = Math.min(np - 1, Math.floor(u)); return 'Pr = ' + cu[i].Pr; },
      paint: function (g, geo, p) {
        el('path', { d: pathOf(st, geo.X, geo.Y, 1e9), 'class': 'ln c-k', 'clip-path': geo.clip }, g);
        var u = p * np, cur = Math.min(np - 1, Math.floor(u)), frac = p >= 1 ? 1 : u - cur;
        cu.forEach(function (c, i) { if (i > cur) return; var upto = i < cur ? 1e9 : Math.floor(frac * n), d = pathOf(c.pts, geo.X, geo.Y, upto); if (d) el('path', { d: d, 'class': 'ln c-pr' + (i + 1), 'clip-path': geo.clip }, g); if (c.mn && (i < cur || frac > .999) && c.mn.Ra >= o.yr[0] && c.mn.Ra <= o.yr[1]) el('circle', { cx: geo.X(c.mn.k), cy: geo.Y(c.mn.Ra), r: 3.6, 'class': 'f-pr' + (i + 1) + ' ring2' }, g); });
      },
      readout: function (p) { var u = p * np, i = Math.min(np - 1, Math.floor(u)), c = cu[i]; return 'Pr = ' + c.Pr + '\noscillatory minimum: ' + (c.mn ? 'Ra = ' + sci(c.mn.Ra, 4) + ' at k_H = ' + c.mn.k.toFixed(2) : 'none in range') + '\nstationary minimum: Ra = ' + sci(minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, .3, o.xr[1] * 2, 800).Ra, 4); }
    });
  }

  /* ---------------- Salt-finger simulations (fluid-research, Module 10) ---------------- */
  var SALT = { base: 'media/salt/', views: [
    { id: 'S', n: 120, lab: 'Salinity <i>S</i>', run: 'CPU768', fam: 'scalar', bar: ['0 (fresh)', '0.5', '1 (salty)'], sub: 'CPU run, 768² grid' },
    { id: 'T', n: 61, lab: 'Temperature <i>T</i>', run: 'CPU768', fam: 'scalar', bar: ['0 (cold)', '0.5', '1 (warm)'], sub: 'CPU run, 768² grid' },
    { id: 'W', n: 61, lab: 'Vorticity ω', run: 'CPU768', fam: 'div', bar: ['−max', '0', '+max'], sub: 'CPU run, 768² grid' },
    { id: 'T4', n: 60, lab: 'T4 512²', run: 'T4', fam: 'scalar', bar: ['0 (fresh)', '0.5', '1 (salty)'], sub: 'salinity, Colab T4 GPU, 512², float32' },
    { id: 'L4', n: 60, lab: 'L4 1024²', run: 'L4', fam: 'scalar', bar: ['0 (fresh)', '0.5', '1 (salty)'], sub: 'salinity, Colab L4 GPU, 1024², float32' },
    { id: 'A100', n: 60, lab: 'A100 2048²', run: 'A100', fam: 'scalar', bar: ['0 (fresh)', '0.5', '1 (salty)'], sub: 'salinity, Colab A100 GPU, 2048², float64' }] };
  var saltJSON = null, saltQ = [];
  function loadSalt(cb) { if (saltJSON) return cb(saltJSON); saltQ.push(cb); if (saltQ.length > 1) return; Promise.all([fetch('data/salt_diag.json').then(function (r) { return r.json(); }), fetch('data/salt_schemes.json').then(function (r) { return r.json(); })]).then(function (a) { saltJSON = { diag: a[0], sch: a[1] }; saltQ.splice(0).forEach(function (f) { f(saltJSON); }); }).catch(function () { saltQ.splice(0).forEach(function (f) { f(null); }); }); }
  function lut(stops) { var st = stops.map(function (s) { var n = parseInt(s.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }), L = new Uint8ClampedArray(768); for (var i = 0; i < 256; i++) { var u = i / 255 * (st.length - 1), k = Math.min(st.length - 2, Math.floor(u)), f = u - k; for (var c = 0; c < 3; c++) L[i * 3 + c] = st[k][c] + (st[k + 1][c] - st[k][c]) * f; } return L; }
  function salt(root) {
    loadSalt(function (J) {
      root.innerHTML = ''; root.classList.add('p1', 'salt');
      if (!J) { h('p', 'p1-note', 'The simulation frames could not be loaded.', root); return; }
      var vi = 0, fi = 0, playing = false, raf = 0, last = 0, acc = 0, imgs = {}, scheme = 'default', LUTS = { scalar: lut(J.sch.RdYlBu_r), div: lut(J.sch.RdBu_r) };
      h('p', 'p1-head', 'Double-diffusive salt fingers: pseudo-spectral simulations (<i>τ</i> = 0.1)', root);
      var tabs = h('div', 'p1-tabs', null, root); SALT.views.forEach(function (v, i) { var b = h('button', null, v.lab, tabs); b.type = 'button'; b.addEventListener('click', function () { stop(); vi = i; fi = 0; show(); }); });
      var ctl = h('div', 'p1-ctl', null, root), play = h('button', null, 'Play ▶', ctl), rs = h('input', null, null, ctl), rst = h('button', null, 'Reset', ctl), lab = h('span', 'p1-rl', '', ctl);
      play.type = rst.type = 'button'; rs.type = 'range'; rs.min = 0; rs.setAttribute('aria-label', 'simulation time');
      var cv = h('canvas', 'p1-cv', null, root), cx = cv.getContext('2d'), read = h('div', 'p1-read', '', root);
      h('p', 'p1-note', 'Frames are produced by <code>salt_finger_solver.py</code> (Module 10 of the <a href="https://waqasrasul.github.io/fluid-research/" target="_blank" rel="noopener">fluid-research</a> repository): a 2-D vorticity–temperature–salinity (Boussinesq) model on a doubly periodic box with an integrating-factor Heun (RK2) stepper, 2/3 de-aliasing and sponge layers, with warm, salty water above cold, fresh water. Salinity, temperature and vorticity come from the same 768² CPU run; the T4, L4 and A100 views are separate salinity runs at 512², 1024² and 2048². Temperature and vorticity were not stored for the GPU runs, so they are not shown. Colours are applied to the stored 8-bit frames; the mixing-layer thickness and growth rate are read from the run’s diagnostics.', root);
      function V() { return SALT.views[vi]; }
      function frame(i) { var v = V(), key = v.id + i; if (imgs[key]) return imgs[key]; var im = new Image(); im.onload = function () { if (vis(v.id, i)) draw(); }; im.src = SALT.base + v.id + '/f' + String(i).padStart(2, '0') + '.jpg'; imgs[key] = im; return im; }
      function vis(id, i) { return V().id === id && i === fi; }
      var off = document.createElement('canvas');
      function draw() {
        var v = V(), im = frame(fi); if (!im.complete || !im.naturalWidth) return;
        var w = im.naturalWidth, hh = im.naturalHeight; off.width = w; off.height = hh; var ox = off.getContext('2d'); ox.drawImage(im, 0, 0); var d = ox.getImageData(0, 0, w, hh), px = d.data, L = LUTS[v.fam];
        for (var i = 0; i < px.length; i += 4) { var gg = px[i] * 3; px[i] = L[gg]; px[i + 1] = L[gg + 1]; px[i + 2] = L[gg + 2]; } ox.putImageData(d, 0, 0);
        var CW = cv.clientWidth || 600, dpr = Math.min(2, window.devicePixelRatio || 1), fh = Math.round(CW * hh / w), bar = 44; cv.width = Math.round(CW * dpr); cv.height = Math.round((fh + bar) * dpr); cv.style.height = (fh + bar) + 'px';
        cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.fillStyle = '#0b1220'; cx.fillRect(0, 0, CW, fh + bar); cx.imageSmoothingQuality = 'high'; cx.drawImage(off, 0, 0, CW, fh);
        var g = cx.createLinearGradient(8, 0, CW - 8, 0); for (var k = 0; k <= 16; k++) { var j = Math.round(k / 16 * 255) * 3; g.addColorStop(k / 16, 'rgb(' + L[j] + ',' + L[j + 1] + ',' + L[j + 2] + ')'); }
        cx.fillStyle = g; cx.fillRect(8, fh + 8, CW - 16, 9); cx.fillStyle = '#cbd5e1'; cx.font = '12px "STIX Two Math","Times New Roman",serif'; cx.textAlign = 'left'; cx.fillText(v.bar[0], 8, fh + 34); cx.textAlign = 'center'; cx.fillText(v.bar[1], CW / 2, fh + 34); cx.textAlign = 'right'; cx.fillText(v.bar[2], CW - 8, fh + 34);
      }
      function show() {
        var v = V(); rs.max = v.n - 1; rs.value = fi; [].forEach.call(tabs.children, function (b, i) { b.setAttribute('aria-pressed', i === vi ? 'true' : 'false'); });
        var D = J.diag[v.run], di = Math.round(fi * (D.n - 1) / (v.n - 1)); lab.textContent = 't = ' + D.t[di].toFixed(2);
        read.textContent = v.sub + '\nmixing-layer thickness h = ' + D.h[di].toFixed(3) + '   growth rate dh/dt = ' + D.g[di].toFixed(3) + '\n' + D.gpu + ', ' + D.prec + ', ' + D.grid + '² grid';
        draw(); for (var k = 1; k < v.n; k++) frame(k);
      }
      function stop() { playing = false; cancelAnimationFrame(raf); play.textContent = 'Play ▶'; }
      function tick(ts) { if (!playing) return; acc += Math.min(60, ts - last); last = ts; var step = 1000 / 14; if (acc >= step) { var m = Math.floor(acc / step); acc -= m * step; fi += m; if (fi >= V().n - 1) { fi = V().n - 1; show(); stop(); return; } show(); } raf = requestAnimationFrame(tick); }
      play.addEventListener('click', function () { if (playing) { stop(); return; } if (fi >= V().n - 1) fi = 0; playing = true; play.textContent = 'Pause ❚❚'; last = performance.now(); acc = 0; raf = requestAnimationFrame(tick); });
      rs.addEventListener('input', function () { stop(); fi = +rs.value; show(); });
      rst.addEventListener('click', function () { stop(); vi = 0; fi = 0; show(); });
      show(); watchWidth(root, draw);
    });
  }

  /* ---------------- registry ---------------- */
  var F = {
    f1: function (r) { boundary(r, { heading: 'Stability boundary without rotation (<i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs with no rotation', Pr: 7, tau: .1, Ta: 0, cubic: true, xr: [-1, 1], yr: [-5, 5], note: 'Rescaled variables (150), cubic (43) with <i>k</i><sub>H</sub> eliminated. The coloured lines are the stationary line (<i>a</i>₀ = 0) and the oscillatory line <i>a</i>₁<i>a</i>₂ = <i>a</i>₀; each point is coloured from the roots of the cubic at that point.' }); },
    f2: function (r) { boundary(r, { heading: 'Stability boundary, no rotation (<i>Ta</i>′ = 0, <i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs for Ta = 0', Pr: 7, tau: .1, Ta: 0, xr: [-200, 200], yr: [-300, 300], note: 'Solutions of the stationary line (151) and of the quadratic (153), with the roots of the quartic (188) found numerically at every point (variables rescaled as in (150)).' }); },
    f3: function (r) { boundary(r, { heading: 'Stability boundary for <i>Ta</i>′ = 10<sup>5</sup> (<i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs for Ta = 1e5', Pr: 7, tau: .1, Ta: 1e5, xr: [-1e7, 1e7], yr: [-3e7, 3e7], xs: 1e7, ys: 1e7, note: 'As Figure 2 but with rotation; where the two solutions of (153) meet there is a transition in stability.' }); },
    f4: function (r) { kHsweep(r, { Rs: 0, heading: 'Critical wavenumber curves, <i>Rs</i> = 0, <i>Ta</i> from 0 to 10<sup>6</sup>', title: 'Ra against kH for Rs = 0' }); },
    f5: function (r) { critical(r, { Rs: 0, yr: [6, 24], heading: 'ln <i>Ra</i><sub>c</sub> against ln <i>Ta</i>, <i>Rs</i> = 0', title: 'log Rac against log Ta, Rs = 0', note: 'Pr = 0.025, τ = 0.1. Each dot is the minimum over <i>k</i><sub>H</sub> of (92) (stationary) or (136) (oscillatory) at <i>Ta</i> = 10<sup>1</sup>, 10<sup>1.5</sup>, …, 10<sup>13</sup>; the original figure is built from Tables 1 and 2.' }); },
    f6: function (r) { critical(r, { Rs: 0, yr: [0, 60], y: 'k', heading: 'Critical wavenumber against ln <i>Ta</i>, <i>Rs</i> = 0', title: 'log Ta against kHc, Rs = 0', note: 'Same minimisation as Figure 5, showing the wavenumber at which each minimum occurs.' }); },
    f7: function (r) { kHsweep(r, { Rs: 1000, heading: 'Critical wavenumber curves, <i>Rs</i> = 1000, <i>Ta</i> from 0 to 10<sup>6</sup>', title: 'Ra against kH for Rs = 1000' }); },
    f8: function (r) { critical(r, { Rs: 2e4, yr: [8, 24], heading: 'ln <i>Ra</i><sub>c</sub> against ln <i>Ta</i>, <i>Rs</i> = 2×10<sup>4</sup>', title: 'log Ta against log Rac, Rs = 20000', note: 'Plotted for <i>Rs</i> = 2×10<sup>4</sup>, the value in the original plot’s title (the caption quotes <i>Rs</i> = 2000). The oscillatory onset lies below the stationary one throughout.' }); },
    f9: function (r) { prSweep(r, { Ta: 1e4, Rs: 0, Pr: [.1, .3, .51186, .65, .8], xr: [0, 10], yr: [1000, 20000], ys: 1e4, heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>4</sup>, <i>Rs</i> = 0)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e4, Rs 0', note: 'At <i>Pr</i> = 0.51186 the oscillatory and stationary minima coincide; for smaller <i>Pr</i> the onset is oscillatory.' }); },
    f10: function (r) { prSweep(r, { Ta: 1e4, Rs: 1e4, Pr: [.1, .3, .51186, .65, .8], xr: [0, 25], yr: [0, 3e5], ys: 1e5, heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>4</sup>, <i>Rs</i> = 10<sup>4</sup>)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e4, Rs 1e4', note: 'Same <i>Pr</i> values as Figure 9 with the values of <i>Ta</i> and <i>Rs</i> above.' }); },
    f11: function (r) { prSweep(r, { Ta: 1e13, Rs: 1e4, Pr: [.1, .3, .51186, .67659, .8], xr: [80, 200], yr: [0, 1.6e10], ys: 1e9, heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>13</sup>, <i>Rs</i> = 10<sup>4</sup>)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e13, Rs 1e4', note: 'Same as Figures 9 and 10 with <i>Pr</i> = 0.67659 as the fourth curve.' }); },
    salt: salt
  };
  window.__p1 = { classify: classify, polyRoots: polyRoots, stat: stat, osc: osc, minimise: minimise };
  function init() { [].forEach.call(document.querySelectorAll('[data-p1]'), function (r) { var f = F[r.getAttribute('data-p1')]; if (f) f(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
