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
    yt.forEach(function (v) { el('line', { x1: m.l - 4, x2: m.l, y1: Y(v), y2: Y(v), 'class': 'ax' }, svg); el('text', { x: m.l - 7, y: Y(v) + 3.5, 'text-anchor': 'end', 'font-size': 11, 'class': 'tk' }, svg, o.yfmt ? o.yfmt(v) : fmtN(v / ys)); });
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
  /* quadratic coefficients of F(Ra)=0 when F is quadratic in Ra: sample at -s, 0, s with s the natural size of Ra (avoids cancellation) */
  function quad(F, s) { s = s || 1; var f0 = F(0), f1 = F(s), fm = F(-s); return [(f1 + fm) / 2 - f0, (f1 - fm) / 2, f0, s]; }
  function qroots(q) { var A = q[0], B = q[1], C = q[2], sc = q[3] || 1; if (Math.abs(A) < 1e-13 * (Math.abs(B) + Math.abs(C) + 1e-300)) return Math.abs(B) > 0 ? [-C / B * sc] : []; var D = B * B - 4 * A * C; if (D < 0) return []; var s = Math.sqrt(D), qq = -(B + (B >= 0 ? s : -s)) / 2, r = [qq / A * sc, C / qq * sc]; return r.sort(function (a, b) { return a - b; }); }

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
    var q = quad(function (Ra) { var a = co87(Ra, Rs, Ta, Pr, tau, k2); return a[2] * a[2] - a[0] * a[1] * a[2] + a[0] * a[0] * a[3]; }, Math.max(1, Math.abs(stat(k2, Rs, Ta, tau)))), r = qroots(q), out = null;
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
    var D = S.compute ? S.compute() : null, p = S.def == null ? 1 : S.def, mode = 0, playing = false, raf = 0, last = 0, W, geo, gax, g, svgEl;
    root.innerHTML = ''; root.classList.add('p1');
    if (S.heading) h('p', 'p1-head', mtHTML(S.heading), root);
    var ctl = h('div', 'p1-ctl', null, root), play = h('button', null, 'Play \u25b6', ctl), rs = h('input', null, null, ctl), rst = h('button', null, 'Reset', ctl), lab = h('span', 'p1-rl', '', ctl), mb = [];
    play.type = rst.type = 'button'; rs.type = 'range'; rs.min = 0; rs.max = 1000; rs.value = 1000; rs.setAttribute('aria-label', S.sliderLabel || 'sweep parameter');
    if (S.modes) { var mw = h('div', 'p1-modes', null, root); mw.setAttribute('role', 'group'); mw.setAttribute('aria-label', 'curve style'); S.modes.forEach(function (t, i) { var b = h('button', null, t, mw); b.type = 'button'; b.addEventListener('click', function () { mode = i; draw(); }); mb.push(b); }); }
    if (S.legend) h('div', 'p1-leg c', S.legend, root);
    var host = h('div', null, null, root), read = h('div', 'p1-read', '', root);
    if (S.note) h('p', 'p1-note', S.note, root);
    function build() {
      W = Math.max(290, Math.min(660, root.clientWidth || 600)); var narrow = W < 470, Hh = Math.round(W * (S.aspect || (narrow ? .78 : .62))), m = narrow ? { l: 46, r: 10, t: 10, b: 38 } : { l: 52, r: 14, t: 12, b: 42 };
      host.innerHTML = ''; svgEl = el('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': S.title || S.heading }, host);
      geo = { W: W, H: Hh, m: m, narrow: narrow, clip: clipRect(svgEl, m, W, Hh) }; gax = el('g', {}, svgEl); g = el('g', {}, svgEl); draw();
    }
    function draw() {
      p = Math.max(0, Math.min(1, p || 0));
      while (gax.firstChild) gax.removeChild(gax.firstChild); while (g.firstChild) g.removeChild(g.firstChild);
      var yr = S.dyn ? S.dyn(p, D) : S.yr, ys = S.ys, yl = S.yl;
      if (S.dyn && S.dynUnit) { var e = Math.floor(Math.log10(yr[1])); ys = Math.pow(10, e); yl = S.yl + (e ? ' (\u00d710' + sup(e) + ')' : ''); }
      var a = axes(gax, W, geo.H, geo.m, S.xr, yr, S.xt || nice(S.xr[0], S.xr[1], 6), (S.yt || nice(yr[0], yr[1], 6)).filter(function (v) { return v >= yr[0] - 1e-9 && v <= yr[1] + 1e-9; }), { xl: S.xl, yl: yl, xs: S.xs, ys: ys, yfmt: S.yfmt }); geo.X = a.X; geo.Y = a.Y; geo.yr = yr;
      S.paint(g, geo, p, D, mode); rs.value = Math.round(p * 1000); lab.textContent = S.label(p, D); read.textContent = S.readout ? S.readout(p, D) : '';
      mb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
    }
    function stop() { playing = false; cancelAnimationFrame(raf); play.textContent = 'Play \u25b6'; }
    function tick(ts) { if (!playing) return; var dt = Math.max(0, Math.min(60, ts - last)); last = ts; p += dt / (S.dur || 7000); if (p >= 1) { p = 1; draw(); stop(); return; } draw(); raf = requestAnimationFrame(tick); }
    function start() { if (p >= 1) p = 0; playing = true; play.textContent = 'Pause \u275a\u275a'; last = performance.now(); raf = requestAnimationFrame(tick); }
    play.addEventListener('click', function () { playing ? stop() : start(); });
    rs.addEventListener('input', function () { stop(); p = rs.value / 1000; draw(); });
    rst.addEventListener('click', function () { stop(); p = S.def == null ? 1 : S.def; mode = 0; draw(); });
    build(); watchWidth(root, function () { build(); });
    onVisible(root, function () { if (!reduce) { p = 0; start(); } });
  }
  function leg(items) { return items.map(function (i) { return '<span><b class="' + (i.dot ? 'dot ' : 'sw ') + i.c + '"></b><em>' + i.t + '</em></span>'; }).join(''); }
  function pathOf(pts, X, Y, upto) { var d = '', pen = false; for (var i = 0; i < pts.length && i <= upto; i++) { var v = pts[i]; if (v == null || !isFinite(v[1])) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(v[0]).toFixed(1) + ' ' + Y(v[1]).toFixed(1); pen = true; } return d; }
  function niceMax(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), f = v / e; return (f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * e; }
  function ease(t) { return t * t * (3 - 2 * t); }

  /* ---------------- Figures 1-3: stability boundary in the (Rs', Ra') plane ---------------- */
  var CLS = ['k', 'r', 'g', 'b'], CNAME = ['zero growth rate, other roots stable', 'zero growth rate, an unstable root present', 'two real and two complex roots, growth rate non-zero', 'all roots real'];
  function boundary(root, o) {
    var Pr = o.Pr, tau = o.tau, Ta = o.Ta || 0, quartic = !o.cubic, nl = quartic ? 3 : 2;
    function polyAt(Ra, Rs) {
      if (quartic) return [1, 2 * Pr + tau + 1, Pr * Pr + 2 * Pr + tau * (2 * Pr + 1) + (Rs - Ra) * Pr + Pr * Pr * Ta, Pr * Pr + tau * (Pr * Pr + 2 * Pr) + (Rs - Ra) * Pr * Pr + (Rs - tau * Ra) * Pr + (1 + tau) * Pr * Pr * Ta, (Rs - tau * Ra) * Pr * Pr + Pr * Pr * tau * Ta + Pr * Pr * tau];
      return [1, Pr + tau + 1, Pr + tau * Pr + tau - (Ra - Rs) * Pr, tau * Pr + (Rs - tau * Ra) * Pr];
    }
    /* the nl marginal Ra values at this Rs, as an array of fixed length (null where a root does not exist) */
    function linesAt(Rs) {
      var st = 1 + Ta + Rs / tau, out = [st], F = function (Ra) { var a = polyAt(Ra, Rs).slice(1); if (quartic) return a[2] * a[2] - a[0] * a[1] * a[2] + a[0] * a[0] * a[3]; return a[0] * a[1] - a[2]; };
      var q = quad(F, Math.max(1, Math.abs(st))), rr = quartic ? qroots(q) : (Math.abs(q[1]) > 0 ? [-q[2] / q[1] * q[3]] : []);
      for (var k = 0; k < nl - 1; k++) out.push(rr.length > k ? rr[k] : null);
      return out;
    }
    function pointAt(k, Rs) { var Ra = linesAt(Rs)[k]; if (Ra == null) return null; var rts = polyRoots(polyAt(Ra, Rs)); return { x: Rs, y: Ra, c: classify(rts), mr: maxRe(rts) }; }
    make(root, {
      heading: o.heading, title: o.title, xr: o.xr, yr: o.yr, xs: o.xs, ys: o.ys, xl: '*Rs*\u2032' + (o.xs ? ' (\u00d710' + sup(Math.round(Math.log10(o.xs))) + ')' : ''), yl: '*Ra*\u2032' + (o.ys ? ' (\u00d710' + sup(Math.round(Math.log10(o.ys))) + ')' : ''), sliderLabel: 'Rs prime', dur: 7500,
      legend: leg([{ c: 'k', t: CNAME[0] }, { c: 'r', t: CNAME[1] }].concat(o.cubic ? [] : [{ c: 'g', t: CNAME[2] }]).concat([{ c: 'b', t: CNAME[3] }])),
      note: o.note,
      compute: function () {
        var N = 400, L = [], k, i, Rs;
        for (k = 0; k < nl; k++) {
          var arr = [], prev = null;
          for (i = 0; i <= N; i++) {
            Rs = o.xr[0] + (o.xr[1] - o.xr[0]) * i / N; var pt = pointAt(k, Rs);
            if (pt && prev && pt.c !== prev.c) { /* refine the class change by bisection; both sides share the joint so the line stays continuous */
              var lo = prev.x, hi = pt.x, pl = prev, ph = pt;
              for (var it = 0; it < 28; it++) { var mid = (lo + hi) / 2, pm = pointAt(k, mid); if (!pm) break; if (pm.c === prev.c) { lo = mid; pl = pm; } else { hi = mid; ph = pm; } }
              arr.push({ x: pl.x, y: pl.y, c: prev.c, mr: pl.mr, j: 1 }); arr.push({ x: pl.x, y: pl.y, c: pt.c, mr: pl.mr, j: 1, joint: 1 });
              if (ph.x !== pl.x) { arr[arr.length - 1] = { x: ph.x, y: ph.y, c: pt.c, mr: ph.mr, j: 1, joint: 1 }; arr.push(arr[arr.length - 1]); arr[arr.length - 2] = { x: pl.x, y: pl.y, c: prev.c, mr: pl.mr, j: 1 }; }
            }
            if (pt) { arr.push(pt); prev = pt; } else prev = null;
          }
          L.push(arr);
        }
        return { L: L };
      },
      label: function (p) { return 'Rs\u2032 = ' + sci(o.xr[0] + (o.xr[1] - o.xr[0]) * p, 3); },
      paint: function (g, geo, p, D) {
        var xc = o.xr[0] + (o.xr[1] - o.xr[0]) * p, X = geo.X, Y = geo.Y, ends = [];
        var segs = {}; D.L.forEach(function (line, li) {
          for (var i = 1; i < line.length; i++) { var a = line[i - 1], b = line[i]; if (Math.abs(b.x - a.x) > (o.xr[1] - o.xr[0]) / 150 && !(b.x > a.x)) continue; if (b.x - a.x > (o.xr[1] - o.xr[0]) / 40) continue; if (a.x > xc) break; var bx = b.x, by = b.y; if (bx > xc) { var t = (xc - a.x) / (bx - a.x || 1); bx = xc; by = a.y + t * (b.y - a.y); } var c = b.c; (segs[c] = segs[c] || []).push('M' + X(a.x).toFixed(2) + ' ' + Y(a.y).toFixed(2) + 'L' + X(bx).toFixed(2) + ' ' + Y(by).toFixed(2)); }
        });
        [3, 2, 0, 1].forEach(function (cl) { if (segs[cl]) el('path', { d: segs[cl].join(''), 'class': 'ln c-' + CLS[cl], 'clip-path': geo.clip }, g); });
        for (var k = 0; k < nl; k++) { var pt = pointAt(k, xc); if (!pt) continue; var cx = X(pt.x), cy = Y(pt.y); if (cy < geo.m.t - 2 || cy > geo.H - geo.m.b + 2) continue; el('circle', { cx: cx, cy: cy, r: 4.4, 'class': 'f-' + CLS[pt.c] }, g); el('circle', { cx: cx, cy: cy, r: 4.4, 'class': 'ring' }, g); }
      },
      readout: function (p) { var xc = o.xr[0] + (o.xr[1] - o.xr[0]) * p, names = o.cubic ? ['stationary line', 'oscillatory line'] : ['stationary line', 'oscillatory line 1', 'oscillatory line 2']; var out = []; for (var k = 0; k < nl; k++) { var pt = pointAt(k, xc); out.push(pt ? names[k] + ': Ra\u2032 = ' + sci(pt.y, 4) + ' \u2192 ' + CNAME[pt.c] : names[k] + ': no real solution'); } return out.join('\n'); }
    });
  }

  /* ---------------- Figures 4 and 7: Ra against kH, stationary and oscillatory, as Ta increases (continuous in log Ta) ---------------- */
  function kHsweep(root, o) {
    var Pr = 0.025, tau = 0.1, Rs = o.Rs, LAD = [10, 1e2, 5e2, 1e3, 2e3, 5e3, 1e4, 3e4, 1e5, 3e5, 1e6], KK = [], NT = 220, k;
    for (k = 0.25; k <= 18.0001; k += 0.06) KK.push(k);
    function curves(Ta) { var s = [], c = []; KK.forEach(function (kh) { s.push(stat(kh * kh, Rs, Ta, tau)); var v = osc(kh * kh, Rs, Ta, Pr, tau); c.push(v == null ? null : v); }); return { s: s, o: c }; }
    function mins(Ta) { return { s: minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, .3, 80, 500), o: minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, .3, 80, 500) }; }
    /* fine log-Ta grid; the animation interpolates between its neighbours so the curves slide continuously */
    var GT = [0]; for (var i = 0; i < NT; i++) GT.push(Math.pow(10, 1 + 5 * i / (NT - 1)));
    function TaOf(p) { return p < .02 ? 0 : Math.pow(10, 1 + 5 * (p - .02) / .98); }
    function idxOf(T) { if (T <= 0) return [0, 0, 0]; var u = (Math.log10(T) - 1) / 5 * (NT - 1) + 1, i0 = Math.max(1, Math.min(NT - 1, Math.floor(u))); return [i0, i0 + 1 > NT ? NT : i0 + 1, Math.max(0, Math.min(1, u - i0))]; }
    function lerpArr(a, b, f) { return a.map(function (v, i) { return v == null || b[i] == null ? (f < .5 ? v : b[i]) : v + (b[i] - v) * f; }); }
    make(root, {
      heading: o.heading, title: o.title, xr: [0, 18], yr: [0, 1e5], ys: 1e4, dyn: function (p, D) { var ix = idxOf(TaOf(p)), top = 0; ['s', 'o'].forEach(function (k) { var A = D.M[ix[0]][k], B = D.M[ix[1]][k]; if (A && B) top = Math.max(top, A.Ra + (B.Ra - A.Ra) * ix[2]); }); return [0, niceMax(Math.max(2e4, top * 1.5))]; }, xl: '*k*_{H}', yl: '*Ra* (\u00d710\u2074)', sliderLabel: 'Taylor number', dur: 11000,
      legend: leg([{ c: 'k', t: 'stationary onset' }, { c: 'r', t: 'oscillatory onset' }]),
      note: 'Pr = 0.025 and \u03c4 = 0.1, the values of Tables 1 and 2; the curves are (92) (stationary) and the lower valid root of (136) (oscillatory, where <i>a</i>\u2081 > 0). <i>Ta</i> increases continuously on a logarithmic scale and the curves are interpolated between 220 computed values; faint curves are the Taylor numbers of the original figure already passed, and the dots mark each curve\u2019s minimum.',
      compute: function () { var C = GT.map(function (T) { return curves(T); }), M = GT.map(function (T) { return mins(T); }); return { C: C, M: M, lad: LAD.map(function (T) { return curves(T); }) }; },
      label: function (p) { return 'Ta = ' + sci(TaOf(p), 3); },
      paint: function (g, geo, p, D) {
        var T = TaOf(p), ix = idxOf(T), c = { s: lerpArr(D.C[ix[0]].s, D.C[ix[1]].s, ix[2]), o: lerpArr(D.C[ix[0]].o, D.C[ix[1]].o, ix[2]) }, pts = function (a) { return a.map(function (v, i) { return v == null ? null : [KK[i], v]; }); };
        LAD.forEach(function (Tl, i) { if (Tl <= T) { var cc = D.lad[i]; el('path', { d: pathOf(pts(cc.s), geo.X, geo.Y, 1e9), 'class': 'ln c-k ghost', 'clip-path': geo.clip }, g); el('path', { d: pathOf(pts(cc.o), geo.X, geo.Y, 1e9), 'class': 'ln c-r ghost', 'clip-path': geo.clip }, g); } });
        el('path', { d: pathOf(pts(c.s), geo.X, geo.Y, 1e9), 'class': 'ln c-k', 'clip-path': geo.clip }, g); el('path', { d: pathOf(pts(c.o), geo.X, geo.Y, 1e9), 'class': 'ln c-r', 'clip-path': geo.clip }, g);
        var m0 = D.M[ix[0]], m1 = D.M[ix[1]], f = ix[2];
        [['s', 'k'], ['o', 'r']].forEach(function (a) { var A = m0[a[0]], B = m1[a[0]]; if (!A || !B) return; var Ra = A.Ra + (B.Ra - A.Ra) * f, kk = A.k + (B.k - A.k) * f; var cyy = geo.Y(Ra); if (isFinite(cyy) && cyy >= geo.m.t - 1 && cyy <= geo.H - geo.m.b + 1) el('circle', { cx: geo.X(kk), cy: cyy, r: 4.2, 'class': 'f-' + a[1] + ' ring2' }, g); });
      },
      readout: function (p, D) { var ix = idxOf(TaOf(p)), m0 = D.M[ix[0]], m1 = D.M[ix[1]], f = ix[2], r = function (k) { var A = m0[k], B = m1[k]; return A && B ? sci(A.Ra + (B.Ra - A.Ra) * f, 4) + ' at k_H = ' + (A.k + (B.k - A.k) * f).toFixed(2) : 'none'; }; return 'stationary: Ra\u1d9c = ' + r('s') + '\noscillatory: Ra\u1d9c = ' + r('o'); }
    });
  }

  /* ---------------- Figures 5, 6 and 8: critical values against Ta ---------------- */
  function critical(root, o) {
    var Pr = 0.025, tau = 0.1, Rs = o.Rs, dense = [], dots = [], j;
    function one(Ta) { var s = minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, .3, 3000, 3000), oo = minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, .3, 3000, 3000);
      /* an oscillatory solution only counts as the onset if it is not an isolated far-away branch (Ra_o more than 20 times the stationary onset) */
      var bad = oo && s && oo.Ra > 20 * s.Ra; return { Ta: Ta, lt: Math.log(Ta), s: s, o: bad ? null : oo, bad: bad ? oo : null }; }
    for (j = 2; j <= 26; j++) dots.push(one(Math.pow(10, j / 2)));
    for (j = 20; j <= 260; j++) dense.push(one(Math.pow(10, j / 20)));
    var Yv = o.y === 'k' ? function (r) { return Math.log10(r.k); } : function (r) { return Math.log(r.Ra); };
    var firstOsc = Infinity; dense.forEach(function (q) { if (q.o && q.s && q.o.Ra <= 1.3 * q.s.Ra && q.lt < firstOsc) firstOsc = q.lt; });
    var x0 = Math.floor(firstOsc * 2) / 2, xt = []; for (var xv = Math.ceil(x0); xv <= 30; xv += 5 - (Math.ceil(x0) % 5 ? 0 : 0)) { xt.push(xv); if (xt.length > 8) break; }
    xt = [x0]; for (var xq = Math.ceil(x0 / 5) * 5; xq <= 30; xq += 5) if (xq - x0 > 1) xt.push(xq);
    function polyline(arr, key, upto, X, Y) { var d = '', pen = false; arr.forEach(function (q) { var r = q[key]; if (q.lt > upto || !r || q.lt < firstOsc - 1e-9) { pen = false; return; } d += (pen ? 'L' : 'M') + X(q.lt).toFixed(1) + ' ' + Y(Yv(r)).toFixed(1); pen = true; }); return d; }
    var ltMax = Math.log(1e13), ltMin = firstOsc;
    function cur(p) { return ltMin + p * (ltMax - ltMin); }
    make(root, {
      heading: o.heading, title: o.title, xr: [x0, 30], xt: xt, yr: o.y === 'k' ? [0, 1.8] : o.yr, yt: o.y === 'k' ? [Math.log10(.5), 0, Math.log10(2), Math.log10(5), 1, Math.log10(20), Math.log10(50)] : undefined, yfmt: o.y === 'k' ? function (v) { return String(Math.round(Math.pow(10, v) * 10) / 10); } : undefined, dyn: o.y === 'k' ? function (p) { var lo = 9, hi = -9, up = cur(p); dense.forEach(function (q) { [q.s, q.o].forEach(function (r, i) { if (r && q.lt >= firstOsc - 1e-9) { var v = Math.log10(r.k); lo = Math.min(lo, v); if (q.lt <= up) hi = Math.max(hi, v); } }); }); hi = Math.max(hi, lo + .3); return [Math.floor((lo - .05) * 10) / 10, Math.ceil((hi + .08) * 10) / 10]; } : null, xl: 'ln(*Ta*)', yl: o.y === 'k' ? '*k*_{H,c}' : 'ln(*Ra*_{c})', sliderLabel: 'Taylor number', dur: 8000, aspect: .6, modes: ['Smooth curve', 'Data points'],
      legend: leg([{ c: 'k', dot: 1, t: 'stationary onset' }, { c: 'r', dot: 1, t: 'oscillatory onset' }]),
      note: o.note,
      label: function (p) { return 'Ta = ' + sci(Math.exp(cur(p)), 2); },
      paint: function (g, geo, p, D, mode) {
        var up = cur(p);
        if (mode === 0) { [['s', 'k'], ['o', 'r']].forEach(function (a) { var d = polyline(dense, a[0], up, geo.X, geo.Y); if (d) el('path', { d: d, 'class': 'ln c-' + a[1], 'clip-path': geo.clip }, g); }); }
        var vis = dots.filter(function (q) { return q.lt <= up + 1e-9 && q.lt >= firstOsc - 1e-9; });
        if (mode === 1) vis.forEach(function (q) { [['s', 'k'], ['o', 'r']].forEach(function (a) { var r = q[a[0]]; if (r) el('circle', { cx: geo.X(q.lt), cy: geo.Y(Yv(r)), r: 3.4, 'class': 'f-' + a[1] }, g); }); });
        var q = null; dense.forEach(function (d) { if (d.lt <= up) q = d; }); if (q) [['s', 'k'], ['o', 'r']].forEach(function (a) { var r = q[a[0]]; if (r) { el('circle', { cx: geo.X(q.lt), cy: geo.Y(Yv(r)), r: 4.6, 'class': 'f-' + a[1] }, g); el('circle', { cx: geo.X(q.lt), cy: geo.Y(Yv(r)), r: 4.6, 'class': 'ring' }, g); } });
      },
      readout: function (p) { var up = cur(p), q = dense[0]; dense.forEach(function (d) { if (d.lt <= up) q = d; }); var f = function (r, bad) { return r ? 'Ra\u1d9c = ' + sci(r.Ra, 4) + ', k_Hc = ' + r.k.toFixed(2) : bad ? 'none (only an isolated branch at k_H = ' + bad.k.toFixed(0) + ', Ra = ' + sci(bad.Ra, 2) + ')' : 'none'; }; return 'ln Ta = ' + q.lt.toFixed(2) + '\nstationary: ' + f(q.s) + '\noscillatory: ' + f(q.o, q.bad); }
    });
  }

  /* ---------------- Figures 9-11: Ra against kH for a range of Pr ---------------- */
  function prSweep(root, o) {
    var tau = 0.1, Ta = o.Ta, Rs = o.Rs, KK = [], n = 480; for (var i = 0; i <= n; i++) KK.push(o.xr[0] + (o.xr[1] - o.xr[0]) * i / n);
    var kmin = o.xr[0] < 0.3 ? 0.3 : o.xr[0];
    function omin(Pr) { return minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, kmin, o.xr[1] * 1.5, 900); }
    var smin = minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, kmin, o.xr[1] * 4, 900), st = KK.map(function (kh) { return [kh, stat(kh * kh, Rs, Ta, tau)]; });
    /* choose the Prandtl numbers: the paper's critical value, three below it with equal steps in the oscillatory minimum, two above with Pr spacing mirrored from the nearest step below */
    var Pc = o.Pc || -1, Rc = smin.Ra, Rlow = omin(0.1) ? omin(0.1).Ra : Rc * .3, prs = [];
    function bis(target) { var lo = 0.02, hi = Pc; for (var it = 0; it < 40; it++) { var mid = (lo + hi) / 2, m = omin(mid); if (m && m.Ra < target) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    var p1 = 0.1, p2, p3, gap; if (!o.prs) { var d1 = (Rc - Rlow) / 3; p2 = bis(Rlow + d1); p3 = bis(Rlow + 2 * d1); gap = Math.min(Pc - p3, (0.95 - Pc) / 2); }
    if (o.prs) prs = o.prs.slice(); else { prs = [p1, p2, p3, Pc, Pc + gap, Pc + 2 * gap].map(function (v) { return +v.toPrecision(3); }); prs[3] = Pc; }
    var cu = prs.map(function (Pr) { var pts = KK.map(function (kh) { var v = osc(kh * kh, Rs, Ta, Pr, tau); return v == null ? null : [kh, v]; }); return { Pr: Pr, pts: pts, mn: omin(Pr) }; }), np = cu.length;
    function topOf(c) { var v = c.mn ? c.mn.Ra : Rc; return o.prs ? v * 2.2 : Math.min(v * 2.1, Math.max(v * 1.4, Rc * 1.7)); }
    make(root, {
      heading: o.heading, title: o.title, xr: o.xr, yr: [0, o.prs ? 5e4 : Rc * 2], dyn: function (p) { var u = p * np, cur = Math.min(np - 1, Math.floor(u)), fr = p >= 1 ? 1 : u - cur, m = o.prs ? 0 : Rc * 1.7; cu.forEach(function (c, i) { if (i < cur) m = Math.max(m, topOf(c)); }); var t = topOf(cu[cur]); m = Math.max(m, m + (t - m) * ease(fr)); return [0, niceMax(m)]; }, dynUnit: true, xl: '*k*_{H}', yl: '*Ra*', sliderLabel: 'Prandtl number', dur: 11000,
      legend: leg([{ c: 'k', t: 'stationary' }].concat(cu.map(function (c, i) { return { c: 'pr' + (i + 1), t: '<i>Pr</i> = ' + c.Pr + (c.Pr === Pc ? ' (crit.)' : '') }; }))),
      note: o.note + ' ' + (o.prs ? 'The <i>Pr</i> values differ from the manuscript\u2019s: they are doubled each time (0.1 to 3.2), because for these values of <i>Ta</i> and <i>Rs</i> there is no critical <i>Pr</i> at which the oscillatory and stationary minima meet. The oscillatory minimum rises with <i>Pr</i> but levels off near Ra ≈ 1.6×10<sup>4</sup>, well below the stationary minimum (Ra ≈ 1.05×10<sup>5</sup>), so the curves converge to a limit rather than onto the stationary curve. ' : 'The <i>Pr</i> values differ from the manuscript\u2019s: the critical value (' + Pc + ') is kept, three smaller values are chosen so that the oscillatory minima are equally spaced between the lowest and the stationary minimum, and two larger values mirror the step in <i>Pr</i> below the critical value. ') + 'The vertical axis rescales as each curve is drawn.',
      label: function (p) { var u = p * np, i = Math.min(np - 1, Math.floor(u)); return 'Pr = ' + cu[i].Pr; },
      paint: function (g, geo, p) {
        el('path', { d: pathOf(st, geo.X, geo.Y, 1e9), 'class': 'ln c-k', 'clip-path': geo.clip }, g);
        var u = p * np, cur = Math.min(np - 1, Math.floor(u)), frac = p >= 1 ? 1 : u - cur;
        cu.forEach(function (c, i) { if (i > cur) return; var upto = i < cur ? 1e9 : Math.floor(frac * n), d = pathOf(c.pts, geo.X, geo.Y, upto); if (d) el('path', { d: d, 'class': 'ln c-pr' + (i + 1), 'clip-path': geo.clip }, g); if (c.mn && (i < cur || frac > .999)) el('circle', { cx: geo.X(c.mn.k), cy: geo.Y(c.mn.Ra), r: 3.8, 'class': 'f-pr' + (i + 1) + ' ring2' }, g); else if (i === cur) { var tp = null; for (var z = Math.min(upto, c.pts.length - 1); z >= 0; z--) if (c.pts[z] && isFinite(c.pts[z][1])) { tp = c.pts[z]; break; } if (tp) { var tx = geo.X(tp[0]), ty = geo.Y(tp[1]); if (ty >= geo.m.t - 1 && ty <= geo.H - geo.m.b + 1) el('circle', { cx: tx, cy: ty, r: 3.8, 'class': 'f-pr' + (i + 1) + ' ring2' }, g); } } });
      },
      readout: function (p) { var u = p * np, i = Math.min(np - 1, Math.floor(u)), c = cu[i]; return 'Pr = ' + c.Pr + '\noscillatory minimum: ' + (c.mn ? 'Ra = ' + sci(c.mn.Ra, 4) + ' at k_H = ' + c.mn.k.toFixed(2) : 'none in range') + '\nstationary minimum: Ra = ' + sci(smin.Ra, 4) + ' at k_H = ' + smin.k.toFixed(2); }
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
  var saltRot = null, saltRotQ = [];
  function loadRot(cb) { if (saltRot) return cb(saltRot); saltRotQ.push(cb); if (saltRotQ.length > 1) return; Promise.all(ROT.runs.map(function (r) { return r.id; }).map(function (k) { return fetch('media/saltrot/' + k + '/meta.json').then(function (r) { return r.json(); }); })).then(function (a) { saltRot = a; saltRotQ.splice(0).forEach(function (f) { f(saltRot); }); }).catch(function () { saltRotQ.splice(0).forEach(function (f) { f(null); }); }); }
  var ROT = { views: [
    { id: 'S', n: 60, lab: 'Salinity <i>S</i>', fam: 'scalar', bar: ['0 (fresh)', '0.5', '1 (salty)'] },
    { id: 'T', n: 60, lab: 'Temperature <i>T</i>', fam: 'scalar', bar: ['0 (cold)', '0.5', '1 (warm)'] },
    { id: 'W', n: 60, lab: 'Vorticity ω', fam: 'div', bar: ['−max', '0', '+max'] },
    { id: 'V', n: 60, lab: 'Out-of-plane velocity <i>w</i>', fam: 'div', bar: ['−max', '0', '+max'] }],
    runs: [{ id: 'f0', lab: '<i>f</i> = 0 (control)', sel: 'f = 0 (control)' }, { id: 'f2', lab: '<i>f</i> = 2', sel: 'f = 2' }, { id: 'f4', lab: '<i>f</i> = 4', sel: 'f = 4' }, { id: 'f8', lab: '<i>f</i> = 8', sel: 'f = 8' }, { id: 'f16', lab: '<i>f</i> = 16', sel: 'f = 16' }], def: 3 };
  /* generic viewer: cfg = { head, views, runs?, base(v, ri), info(v, ri, fi) -> {t, text}, note, load(cb) } */
  function viewer(root, cfg) {
    cfg.load(function (J) {
      root.innerHTML = ''; root.classList.add('p1', 'salt');
      if (!J) { h('p', 'p1-note', 'The simulation frames could not be loaded.', root); return; }
      var SCH = J.sch.schemes, LST = J.sch.lists, chosen = { scalar: 'RdYlBu_r', div: 'RdBu_r' }, dflt = { scalar: 'RdYlBu_r', div: 'RdBu_r' };
      var vi = 0, ri = cfg.defRun || 0, fi = 0, playing = false, raf = 0, last = 0, acc = 0, imgs = {};
      function LUT(fam) { return lut(SCH[chosen[fam]]); }
      var LUTS = { scalar: LUT('scalar'), div: LUT('div') };
      h('p', 'p1-head', cfg.head, root);
      var tabs = h('div', 'p1-tabs', null, root); cfg.views.forEach(function (v, i) { var b = h('button', null, v.lab, tabs); b.type = 'button'; b.addEventListener('click', function () { stop(); vi = i; fi = Math.min(fi, V().n - 1); show(); }); });
      var rtabs = null; if (cfg.runs) { h('p', 'p1-sub', 'Coriolis parameter <i>f</i> = 2Ω (one run selected at a time; the field, colour map and time are kept):', root); rtabs = h('div', 'p1-tabs', null, root); cfg.runs.forEach(function (r, i) { var b = h('button', null, r.lab, rtabs); b.type = 'button'; b.addEventListener('click', function () { ri = i; show(); }); }); }
      var ctl = h('div', 'p1-ctl', null, root), play = h('button', null, 'Play ▶', ctl), rs = h('input', null, null, ctl), rst = h('button', null, 'Reset', ctl), lab = h('span', 'p1-rl', '', ctl);
      var cm = h('div', 'p1-ctl p1-cm', null, root), cml = h('label', null, 'Colour map: ', cm), sel = h('select', null, null, cml); sel.setAttribute('aria-label', 'colour map');
      var csel = null; if (cfg.runs) { var cl = h('label', null, 'Compare with: ', cm); csel = h('select', null, null, cl); csel.setAttribute('aria-label', 'comparison run'); var o0 = h('option', null, 'none', csel); o0.value = -1; cfg.runs.forEach(function (r, i) { var op = h('option', null, r.sel || r.lab.replace(/<[^>]+>/g, ''), csel); op.value = i; }); csel.addEventListener('change', function () { cmp = +csel.value; show(); }); }
      function fillSel() { sel.innerHTML = ''; LST[V().fam].forEach(function (o) { var op = h('option', null, o[1], sel); op.value = o[0]; }); sel.value = chosen[V().fam]; }
      sel.addEventListener('change', function () { chosen[V().fam] = sel.value; LUTS[V().fam] = LUT(V().fam); draw(); });
      play.type = rst.type = 'button'; rs.type = 'range'; rs.min = 0; rs.setAttribute('aria-label', 'simulation time');
      var cv = h('canvas', 'p1-cv', null, root), cx = cv.getContext('2d'), read = h('div', 'p1-read', '', root);
      h('p', 'p1-note', cfg.note, root);
      function V() { return cfg.views[vi]; }
      var cmp = -1;
      function frame(i, r) { var v = V(), key = r + v.id + i; if (imgs[key]) return imgs[key]; var im = new Image(); im.onload = function () { if (V().id === v.id && (r === ri || r === cmp) && i === fi) draw(); }; im.src = cfg.base(v, r) + 'f' + String(i).padStart(2, '0') + '.jpg'; imgs[key] = im; return im; }
      var off = document.createElement('canvas');
      function draw() {
        var v = V(), runs = cmp >= 0 && cmp !== ri ? [ri, cmp] : [ri], ims = runs.map(function (r) { return frame(fi, r); }), ok = ims.every(function (im) { return im.complete && im.naturalWidth; }); if (!ok) return;
        var L = LUTS[v.fam], w = ims[0].naturalWidth, hh = ims[0].naturalHeight, np = runs.length, CW = cv.clientWidth || 600, dpr = Math.min(2, window.devicePixelRatio || 1), pw = Math.floor((CW - (np - 1) * 4) / np), fh = Math.round(pw * hh / w), bar = 44;
        cv.width = Math.round(CW * dpr); cv.height = Math.round((fh + bar) * dpr); cv.style.height = (fh + bar) + 'px';
        cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.fillStyle = '#0b1220'; cx.fillRect(0, 0, CW, fh + bar); cx.imageSmoothingQuality = 'high';
        ims.forEach(function (im, pi) {
          off.width = w; off.height = hh; var ox = off.getContext('2d'); ox.drawImage(im, 0, 0); var d = ox.getImageData(0, 0, w, hh), px = d.data;
          for (var i = 0; i < px.length; i += 4) { var gg = px[i] * 3; px[i] = L[gg]; px[i + 1] = L[gg + 1]; px[i + 2] = L[gg + 2]; } ox.putImageData(d, 0, 0);
          var x0 = pi * (pw + 4); cx.drawImage(off, x0, 0, pw, fh);
          var cap = cfg.caption ? cfg.caption(v, runs[pi], fi) : null;
          if (cap) { cx.font = '12px "STIX Two Math","Times New Roman",serif'; var tw = cx.measureText(cap.text).width; cx.fillStyle = 'rgba(11,18,32,.72)'; cx.fillRect(x0 + 4, 4, tw + 10, 20); cx.fillStyle = '#e2e8f0'; cx.textAlign = 'left'; cx.fillText(cap.text, x0 + 9, 18); if (cap.flat) { cx.textAlign = 'center'; cx.fillStyle = 'rgba(11,18,32,.72)'; var m = cap.flat, mw = cx.measureText(m).width; cx.fillRect(x0 + pw / 2 - mw / 2 - 8, fh / 2 - 12, mw + 16, 24); cx.fillStyle = '#e2e8f0'; cx.fillText(m, x0 + pw / 2, fh / 2 + 4); } }
        });
        var g = cx.createLinearGradient(8, 0, CW - 8, 0); for (var k = 0; k <= 16; k++) { var j = Math.round(k / 16 * 255) * 3; g.addColorStop(k / 16, 'rgb(' + L[j] + ',' + L[j + 1] + ',' + L[j + 2] + ')'); }
        cx.fillStyle = g; cx.fillRect(8, fh + 8, CW - 16, 9); cx.fillStyle = '#cbd5e1'; cx.font = '12px "STIX Two Math","Times New Roman",serif'; cx.textAlign = 'left'; cx.fillText(v.bar[0], 8, fh + 34); cx.textAlign = 'center'; cx.fillText(v.bar[1], CW / 2, fh + 34); cx.textAlign = 'right'; cx.fillText(v.bar[2], CW - 8, fh + 34);
      }
      function show() {
        var v = V(); rs.max = v.n - 1; fi = Math.min(fi, v.n - 1); rs.value = fi; [].forEach.call(tabs.children, function (b, i) { b.setAttribute('aria-pressed', i === vi ? 'true' : 'false'); });
        if (rtabs) [].forEach.call(rtabs.children, function (b, i) { b.setAttribute('aria-pressed', i === ri ? 'true' : 'false'); });
        if (sel.dataset.fam !== v.fam) { sel.dataset.fam = v.fam; fillSel(); } else sel.value = chosen[v.fam];
        var I = cfg.info(v, ri, fi); lab.textContent = 't = ' + I.t.toFixed(2); read.textContent = I.text;
        draw(); for (var k = 1; k < v.n; k++) { frame(k, ri); if (cmp >= 0) frame(k, cmp); }
      }
      function stop() { playing = false; cancelAnimationFrame(raf); play.textContent = 'Play ▶'; }
      function tick(ts) { if (!playing) return; acc += Math.max(0, Math.min(60, ts - last)); last = ts; var step = 1000 / 14; if (acc >= step) { var m = Math.floor(acc / step); acc -= m * step; fi += m; if (fi >= V().n - 1) { fi = V().n - 1; show(); stop(); return; } show(); } raf = requestAnimationFrame(tick); }
      play.addEventListener('click', function () { if (playing) { stop(); return; } if (fi >= V().n - 1) fi = 0; playing = true; play.textContent = 'Pause ❚❚'; last = performance.now(); acc = 0; raf = requestAnimationFrame(tick); });
      rs.addEventListener('input', function () { stop(); fi = +rs.value; show(); });
      rst.addEventListener('click', function () { stop(); vi = 0; ri = cfg.defRun || 0; cmp = -1; if (csel) csel.value = -1; fi = 0; chosen.scalar = dflt.scalar; chosen.div = dflt.div; LUTS.scalar = LUT('scalar'); LUTS.div = LUT('div'); sel.dataset.fam = ''; show(); });
      show(); watchWidth(root, draw);
    });
  }
  function salt(root) {
    viewer(root, {
      head: 'Double-diffusive salt fingers: pseudo-spectral simulations (<i>τ</i> = 0.1)', views: SALT.views,
      load: loadSalt, base: function (v) { return SALT.base + v.id + '/'; },
      info: function (v, ri, fi) { var J = saltJSON, D = J.diag[v.run], di = Math.round(fi * (D.n - 1) / (v.n - 1)); return { t: D.t[di], text: v.sub + '\nmixing-layer thickness h = ' + D.h[di].toFixed(3) + '   growth rate dh/dt = ' + D.g[di].toFixed(3) + '\n' + D.gpu + ', ' + D.prec + ', ' + D.grid + '² grid' }; },
      note: 'Frames are produced by <code>salt_finger_solver.py</code> (Module 10 of the <a href="https://waqasrasul.github.io/fluid-research/" target="_blank" rel="noopener">fluid-research</a> repository): a 2-D vorticity–temperature–salinity (Boussinesq) model on a doubly periodic box with an integrating-factor Heun (RK2) stepper, 2/3 de-aliasing and sponge layers, with warm, salty water above cold, fresh water. Salinity, temperature and vorticity come from the same 768² CPU run; the T4, L4 and A100 views are separate salinity runs at 512², 1024² and 2048². Temperature and vorticity were not stored for the GPU runs, so they are not shown. Colours are applied to the stored 8-bit frames; the mixing-layer thickness and growth rate are read from the run’s diagnostics.' });
  }
  function saltrot(root) {
    viewer(root, {
      head: 'Rotating double-diffusive salt fingers: 2-D, three-component Boussinesq model (<i>τ</i> = 0.1, <i>Pr</i> = 1)', views: ROT.views, runs: ROT.runs, defRun: ROT.def,
      caption: function (v, r, fi) { var M = saltRot[r], d = M.diag[fi], c = { text: 'f = ' + M.f }; if (v.id === 'V') { c.text += '   w range ±' + (d.vl ? d.vl.toPrecision(2) : '0'); if (!d.vl) c.flat = 'w ≡ 0 (no rotation: w is not forced)'; } else if (v.id === 'W') c.text += '   ω range ±' + d.wl.toPrecision(3); return c; },
      load: function (cb) { Promise.all([new Promise(loadSalt), new Promise(loadRot)]).then(function (a) { cb(a[0] && a[1] ? { sch: a[0].sch } : null); }); },
      base: function (v, ri) { return 'media/saltrot/' + ROT.runs[ri].id + '/' + v.id + '/'; },
      info: function (v, ri, fi) { var M = saltRot[ri], d = M.diag[fi]; return { t: d.t, text: (M.f === 0 ? 'Control run (no rotation)' : 'Rotating run, f = 2Ω = ' + M.f) + ', ' + M.grid + '² grid, float32, CPU (NumPy)\nmixing-layer thickness h = ' + d.h.toFixed(3) + '   growth rate dh/dt = ' + d.g.toFixed(3) + '\npeak in-plane speed = ' + d.umax.toFixed(3) + '   peak out-of-plane speed = ' + d.wmax.toFixed(3) }; },
      note: 'Frames come from <code>code/salt_finger_rotating.py</code>, which extends <code>salt_finger_solver.py</code> with the Coriolis terms; all runs use the same 512² grid, the same initial perturbation and the same diffusivities, so the only difference is <i>f</i>. Temperature and salinity are shown as total fields (base profile plus departure); vorticity and out-of-plane velocity are scaled in every frame to that frame’s 99.7th-percentile magnitude (the range is printed on the panel), so the weak early fields remain visible; compare amplitudes through the printed range and the peak speeds below, not through the colours alone. The runs are illustrative single realisations on a doubly periodic box and are not a calibrated ocean model.' });
  }

  /* ---------------- registry ---------------- */
  var F = {
    f1: function (r) { boundary(r, { heading: 'Stability boundary without rotation (<i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs with no rotation', Pr: 7, tau: .1, Ta: 0, cubic: true, xr: [-1, 1], yr: [-5, 5], note: 'Rescaled variables (150), cubic (43) with <i>k</i><sub>H</sub> eliminated. The coloured lines are the stationary line (<i>a</i>₀ = 0) and the oscillatory line <i>a</i>₁<i>a</i>₂ = <i>a</i>₀; each point is coloured from the roots of the cubic at that point.' }); },
    f2: function (r) { boundary(r, { heading: 'Stability boundary, no rotation (<i>Ta</i>′ = 0, <i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs for Ta = 0', Pr: 7, tau: .1, Ta: 0, xr: [-200, 200], yr: [-300, 300], note: 'Solutions of the stationary line (151) and of the quadratic (153), with the roots of the quartic (188) found numerically at every point (variables rescaled as in (150)).' }); },
    f3: function (r) { boundary(r, { heading: 'Stability boundary for <i>Ta</i>′ = 10<sup>5</sup> (<i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs for Ta = 1e5', Pr: 7, tau: .1, Ta: 1e5, xr: [-1e7, 1e7], yr: [-3e7, 3e7], xs: 1e7, ys: 1e7, note: 'As Figure 2 but with rotation; where the two solutions of (153) meet there is a transition in stability.' }); },
    f4: function (r) { kHsweep(r, { Rs: 0, heading: 'Critical wavenumber curves, <i>Rs</i> = 0, <i>Ta</i> from 0 to 10<sup>6</sup>', title: 'Ra against kH for Rs = 0' }); },
    f5: function (r) { critical(r, { Rs: 0, yr: [6, 24], heading: 'ln <i>Ra</i><sub>c</sub> against ln <i>Ta</i>, <i>Rs</i> = 0', title: 'log Rac against log Ta, Rs = 0', note: 'Pr = 0.025, τ = 0.1. The Ta axis starts where the oscillatory onset first lies within 30% of the stationary onset (ln Ta ≈ 5.8): just above its first appearance (ln Ta ≈ 4.8) the oscillatory branch is a rapidly varying near-threshold transient and is not drawn. Each dot is the minimum over <i>k</i><sub>H</sub> of (92) (stationary) or (136) (oscillatory) at <i>Ta</i> = 10<sup>1</sup>, 10<sup>1.5</sup>, …, 10<sup>13</sup>; the original figure is built from Tables 1 and 2. For <i>Ta</i> ≲ 10<sup>2</sup> the oscillatory points are omitted: with σ² > 0 required, (136) has no oscillatory onset near <i>k</i><sub>H</sub> ≈ 2 there (the root that gives Ra ≈ 1.3×10<sup>3</sup> has σ² < 0, so it is not an oscillatory solution, and the only valid solution is an isolated branch at <i>k</i><sub>H</sub> ≈ 41, far above the stationary onset). The first three oscillatory points of the original figure appear to use that σ² < 0 root.' }); },
    f6: function (r) { critical(r, { Rs: 0, yr: [0, 60], y: 'k', heading: 'Critical wavenumber against ln <i>Ta</i>, <i>Rs</i> = 0', title: 'log Ta against kHc, Rs = 0', note: 'Same minimisation as Figure 5 (and, as there, the series starts where the oscillatory onset first lies within 30% of the stationary one, avoiding the near-threshold transient), showing the wavenumber at which each minimum occurs. The vertical axis rescales as the series grows, so the largest wavenumbers stay on the chart (no fixed cap); the omitted low-<i>Ta</i> oscillatory points are explained under Figure 5.' }); },
    f7: function (r) { kHsweep(r, { Rs: 1000, heading: 'Critical wavenumber curves, <i>Rs</i> = 1000, <i>Ta</i> from 0 to 10<sup>6</sup>', title: 'Ra against kH for Rs = 1000' }); },
    f8: function (r) { critical(r, { Rs: 2e4, yr: [8, 24], heading: 'ln <i>Ra</i><sub>c</sub> against ln <i>Ta</i>, <i>Rs</i> = 2×10<sup>4</sup>', title: 'log Ta against log Rac, Rs = 20000', note: 'Plotted for <i>Rs</i> = 2×10<sup>4</sup>, the value in the original plot’s title (the caption quotes <i>Rs</i> = 2000). The oscillatory onset lies below the stationary one throughout.' }); },
    f9: function (r) { prSweep(r, { Ta: 1e4, Rs: 0, Pc: 0.51186, xr: [0, 10], heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>4</sup>, <i>Rs</i> = 0)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e4, Rs 0', note: 'At the critical <i>Pr</i> = 0.51186 the oscillatory and stationary minima coincide; for smaller <i>Pr</i> the onset is oscillatory.' }); },
    f10: function (r) { prSweep(r, { Ta: 1e4, Rs: 1e4, prs: [0.1, 0.2, 0.4, 0.8, 1.6, 3.2], xr: [0, 13], heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>4</sup>, <i>Rs</i> = 10<sup>4</sup>)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e4, Rs 1e4', note: 'Ta and Rs as stated; the stationary curve is clipped by the vertical axis so that every oscillatory curve stays in frame.' }); },
    f11: function (r) { prSweep(r, { Ta: 1e13, Rs: 1e4, Pc: 0.67659, xr: [80, 200], heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>13</sup>, <i>Rs</i> = 10<sup>4</sup>)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e13, Rs 1e4', note: 'Same construction as Figures 9 and 10; here the critical value is <i>Pr</i> = 0.67659.' }); },
    salt: salt,
    saltrot: saltrot
  };
  window.__p1 = { classify: classify, polyRoots: polyRoots, stat: stat, osc: osc, minimise: minimise };
  function init() { [].forEach.call(document.querySelectorAll('[data-p1]'), function (r) { var f = F[r.getAttribute('data-p1')]; if (f) f(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
