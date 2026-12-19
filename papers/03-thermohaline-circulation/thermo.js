/* Animated, theme-aware figures for Paper 03 (thermohaline circulation).
   Bifurcation data: data/bif.json (code/thermohaline_data.py). RK4 series are integrated here with the paper's scheme (eqs 17-22). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', S2 = Math.SQRT2;
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function el(n, a, p, t) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; }
  function h(tag, cls, html, p) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (p) p.appendChild(e); return e; }
  function fmt(v, d) { var s = (+v).toFixed(d == null ? 2 : d); if (s.indexOf('-') === 0 && +s === 0) s = s.slice(1); return s.replace('-', '−'); }
  function nice(a, b, n) { var st = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(st))), f = st / p; st = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; var r = []; for (var v = Math.ceil(a / st - 1e-9) * st; v <= b + 1e-9; v += st) r.push(+v.toFixed(10)); return r; }
  function watchWidth(root, fn) { var w = root.clientWidth; if (window.ResizeObserver) { var t; new ResizeObserver(function () { var nw = root.clientWidth; if (Math.abs(nw - w) > 6) { w = nw; clearTimeout(t); t = setTimeout(fn, 80); } }).observe(root); } }
  function onVisible(root, fn) { if (reduce || !window.IntersectionObserver) return; var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .5 }); io.observe(root); }

  /* ---- mini maths markup: *italic*, _{sub}, ^{sup}, _{sub}^{sup} (stacked) ---- */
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
  function textW(str, fs) { return str.replace(/[*_^{}]/g, '').length * fs * .55; }

  /* ---- axes: frame + outward tick marks, NO grid ---- */
  function axes(svg, W, H, m, xr, yr, xt, yt, o) {
    o = o || {}; var X = function (v) { return m.l + (v - xr[0]) / (xr[1] - xr[0]) * (W - m.l - m.r); }, Y = function (v) { return H - m.b - (v - yr[0]) / (yr[1] - yr[0]) * (H - m.b - m.t); };
    yt.forEach(function (v) { el('line', { x1: m.l - 4, x2: m.l, y1: Y(v), y2: Y(v), 'class': 'ax' }, svg); el('text', { x: m.l - 7, y: Y(v) + 3.5, 'text-anchor': 'end', 'font-size': 11, 'class': 'tk' }, svg, fmt(v, Math.abs(v) < 10 && v % 1 ? 1 : 0)); });
    xt.forEach(function (v) { el('line', { x1: X(v), x2: X(v), y1: H - m.b, y2: H - m.b + 4, 'class': 'ax' }, svg); if (o.xlabels !== false) el('text', { x: X(v), y: H - m.b + 16, 'text-anchor': 'middle', 'font-size': 11, 'class': 'tk' }, svg, fmt(v, v % 1 ? 1 : 0)); });
    el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, 'class': 'ax' }, svg);
    if (o.xl) mtSVG(svg, o.xl, { x: (m.l + W - m.r) / 2, y: H - 4, 'text-anchor': 'middle', 'font-size': 13, 'class': 'tk' });
    if (o.yl) mtSVG(svg, o.yl, { transform: 'translate(12 ' + (m.t + (H - m.t - m.b) / 2) + ') rotate(-90)', 'text-anchor': 'middle', 'font-size': 13, 'class': 'tk' });
    return { X: X, Y: Y };
  }
  function polyRoots(c, lo, hi) { var f = function (w) { var s = 0; for (var i = 0; i < c.length; i++) s = s * w + c[i]; return s; }, r = [], N = 400, pw = lo, pf = f(lo); for (var i = 1; i <= N; i++) { var w = lo + (hi - lo) * i / N, fw = f(w); if (pf * fw < 0) { var a = pw, b = w; for (var k = 0; k < 50; k++) { var mm = (a + b) / 2; if (f(a) * f(mm) <= 0) b = mm; else a = mm; } r.push((a + b) / 2); } pw = w; pf = fw; } return r; }
  function marker(g, x, y, stable, r) { return stable ? el('circle', { cx: x, cy: y, r: r, 'class': 'st' }, g) : el('path', { d: 'M' + x + ' ' + (y - r * 1.3) + 'L' + (x + r * 1.3) + ' ' + y + 'L' + x + ' ' + (y + r * 1.3) + 'L' + (x - r * 1.3) + ' ' + y + 'Z', 'class': 'un' }, g); }

  /* reference-line label placed where it collides with the fewest data points */
  function refLabel(svg, geo, W, m, text, yv, pts, fs) {
    var y = geo.Y(yv), tw = textW(text, fs), cands = [], i;
    var xs = [{ x: W - m.r - 6, a: 'end' }, { x: m.l + 6, a: 'start' }, { x: m.l + (W - m.l - m.r) * .75, a: 'middle' }, { x: m.l + (W - m.l - m.r) * .5, a: 'middle' }, { x: m.l + (W - m.l - m.r) * .25, a: 'middle' }, { x: m.l + (W - m.l - m.r) * .9, a: 'middle' }];
    xs.forEach(function (c) { [-6, fs + 4].forEach(function (dy) { var x0 = c.a === 'end' ? c.x - tw : c.a === 'start' ? c.x : c.x - tw / 2, x1 = x0 + tw, yt = y + dy - fs, yb = y + dy + 3, n = 0; for (i = 0; i < pts.length; i++) { var px = geo.X(pts[i][0]), py = geo.Y(pts[i][1]); if (px > x0 - 4 && px < x1 + 4 && py > yt - 4 && py < yb + 4) n++; } cands.push({ n: n, x: c.x, a: c.a, y: y + dy - (dy > 0 ? 0 : 0) }); }); });
    var best = cands[0]; cands.forEach(function (c) { if (c.n < best.n) best = c; });
    mtSVG(svg, text, { x: best.x, y: best.y, 'text-anchor': best.a, 'font-size': fs, 'class': 'tk ref' });
  }

  /* ---------------- bifurcation sweeps ---------------- */
  var DATA = null, DQ = [];
  function withData(cb) { if (DATA) return cb(DATA); DQ.push(cb); if (DQ.length > 1) return; fetch('data/bif.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; DQ.splice(0).forEach(function (f) { f(d); }); }).catch(function (e) { DQ = []; console.warn('bif.json', e); }); }

  function bif(root, S) {
    withData(function (D) {
      var choices = S.choices ? S.choices.map(function (c) { return { label: c[0], pts: S.pick(D, c[1]), arg: c[1] }; }) : [{ label: '', pts: S.pick(D), arg: null }];
      var def = S.def || 0, ci = def, rcur = 0, playing = false, raf = 0, last = 0, cyc = false, els = [], R = [], ptr = 0, geo, cub, W, cbx;
      root.innerHTML = '';
      if (S.heading) h('p', 'thx-head', mtHTML(S.heading), root);
      var ctl = h('div', 'thx-ctl', null, root), play = h('button', null, 'Play ▶', ctl), rs = h('input', null, null, ctl); rs.type = 'range'; rs.min = 0; rs.max = 1000; rs.value = 0; rs.setAttribute('aria-label', 'inverse Rayleigh number R');
      var rst = h('button', null, 'Reset', ctl), lab = h('span', 'thx-rl', '', ctl);
      var tabs = null;
      if (S.choices) { tabs = h('div', 'thx-tabs', null, root); choices.forEach(function (c, i) { var b = h('button', null, mtHTML(c.label), tabs); b.type = 'button'; b.addEventListener('click', function () { stop(); ci = i; build(); setR(0, true); }); }); var cl = h('label', null, '<input type="checkbox"> step through all and replay', tabs); cbx = cl.querySelector('input'); cbx.addEventListener('change', function (e) { cyc = e.target.checked; }); }
      h('div', 'thx-leg c', '<span><b class="lg-st"></b> stable</span><span><b class="lg-un"></b> unstable</span>', root);
      var host = h('div', null, null, root), chost = S.cubic ? h('div', null, null, root) : null, read = h('div', 'thx-read', '', root);
      if (S.note) h('p', 'thx-note', S.note, root);
      play.type = rst.type = 'button';
      function build() {
        W = Math.max(290, Math.min(640, root.clientWidth || 600)); var narrow = W < 460, Hh = narrow ? 250 : 300, m = { l: 46, r: 10, t: 12, b: 40 };
        host.innerHTML = ''; var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': S.title }, host);
        geo = axes(svg, W, Hh, m, S.xr, S.yr, S.xt || nice(S.xr[0], S.xr[1], 6), S.yt || nice(S.yr[0], S.yr[1], 6), { xl: '*R*', yl: '*w*' });
        var pts = choices[ci].pts; (S.lines || []).forEach(function (L) { el('line', { x1: m.l, x2: W - m.r, y1: geo.Y(L.y), y2: geo.Y(L.y), stroke: 'currentColor', 'stroke-width': 1, 'stroke-dasharray': L.dash || '5 4', opacity: .55 }, svg); if (L.t) refLabel(svg, geo, W, m, L.t, L.y, pts, 11); });
        var g = el('g', {}, svg); R = []; els = [];
        pts.forEach(function (p) { var e = marker(g, geo.X(p[0]), geo.Y(p[1]), p[2], narrow ? 2.5 : 3); e.setAttribute('visibility', 'hidden'); els.push(e); R.push(p[0]); });
        ptr = 0; geo.mk = el('g', {}, svg); geo.m = m; geo.H = Hh;
        if (S.cubic) buildCubic();
        tabs && [].forEach.call(tabs.querySelectorAll('button'), function (b, i) { b.setAttribute('aria-pressed', i === ci ? 'true' : 'false'); });
      }
      function buildCubic() {
        chost.innerHTML = ''; var Hh = W < 460 ? 175 : 195, m = { l: 46, r: 10, t: 10, b: 40 }, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': 'cubic polynomial against w at the current R' }, chost);
        var wr = S.cubic.wr; cub = axes(svg, W, Hh, m, wr, [-3, 3], nice(wr[0], wr[1], 6), [-3, -2, -1, 0, 1, 2, 3], { xl: '*w*', yl: 'cubic ÷ (1+*R*^{2})' });
        var id = 'cp' + (root.__id = root.__id || Math.random().toString(36).slice(2)); el('clipPath', { id: id }, svg).appendChild(el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: Hh - m.t - m.b }));
        cub.path = el('path', { 'class': 'ln', stroke: 'var(--ink)', 'clip-path': 'url(#' + id + ')' }, svg); el('line', { x1: m.l, x2: W - m.r, y1: cub.Y(0), y2: cub.Y(0), stroke: 'currentColor', 'stroke-opacity': .5, 'stroke-dasharray': '3 3' }, svg); cub.g = el('g', {}, svg); cub.wr = wr;
      }
      function nearest(r) { var lo = 0, hi = R.length - 1; while (lo < hi) { var mid = (lo + hi) >> 1; if (R[mid] < r) lo = mid + 1; else hi = mid; } return lo; }
      function setR(r, force) {
        rcur = Math.max(0, Math.min(S.rmax, r)); rs.value = Math.round(rcur / S.rmax * 1000);
        var n = 0; while (n < R.length && R[n] <= rcur + 1e-9) n++;
        if (force) { for (var i = 0; i < els.length; i++) els[i].setAttribute('visibility', i < n ? 'visible' : 'hidden'); } else { while (ptr < n) els[ptr++].setAttribute('visibility', 'visible'); while (ptr > n) els[--ptr].setAttribute('visibility', 'hidden'); }
        ptr = n;
        var pts = choices[ci].pts, k = nearest(rcur), r0 = R[Math.max(0, Math.min(R.length - 1, k))], here = []; if (k > 0 && Math.abs(R[k - 1] - rcur) < Math.abs(R[k] - rcur)) r0 = R[k - 1];
        pts.forEach(function (p) { if (p[0] === r0) here.push(p); });
        geo.mk.innerHTML = ''; here.forEach(function (p) { el('circle', { cx: geo.X(p[0]), cy: geo.Y(p[1]), r: 7, 'class': 'ring' }, geo.mk); });
        lab.textContent = 'R = ' + fmt(rcur, 2);
        read.textContent = (here.length ? 'R = ' + fmt(r0, 3) : 'R = ' + fmt(rcur, 3)) + '   ' + (S.extra ? S.extra(r0, choices[ci].arg) + '\n' : '') + (here.length ? here.map(function (p) { return 'w = ' + fmt(p[1], 3) + ' (' + (p[2] ? 'stable' : 'unstable') + ')'; }).join('\n') : 'no real fixed point in range');
        if (S.cubic) { var c = S.cubic.f(r0, choices[ci].arg), wr = cub.wr, d = ''; for (var j = 0; j <= 160; j++) { var w = wr[0] + (wr[1] - wr[0]) * j / 160, v = 0; for (var q = 0; q < c.length; q++) v = v * w + c[q]; v /= (1 + r0 * r0); d += (j ? 'L' : 'M') + cub.X(w).toFixed(1) + ' ' + cub.Y(Math.max(-9, Math.min(9, v))).toFixed(1); } cub.path.setAttribute('d', d); cub.g.innerHTML = ''; here.forEach(function (p) { marker(cub.g, cub.X(p[1]), cub.Y(0), p[2], 4.5); }); }
      }
      function frame(now) { if (!playing) return; var dt = Math.max(0, Math.min((now - last) / 1000, .1)); last = now; var nr = rcur + S.rmax * dt / (S.dur || 7); if (nr >= S.rmax) { setR(S.rmax); stop(); if (cyc) { ci = (ci + 1) % choices.length; build(); setR(0, true); start(); } return; } setR(nr); raf = requestAnimationFrame(frame); }
      function start() { if (rcur >= S.rmax - 1e-6) setR(0, true); playing = true; play.textContent = 'Pause ❚❚'; last = performance.now(); raf = requestAnimationFrame(frame); }
      function stop() { playing = false; play.textContent = 'Play ▶'; cancelAnimationFrame(raf); }
      play.addEventListener('click', function () { playing ? stop() : start(); });
      rst.addEventListener('click', function () { stop(); cyc = false; if (cbx) cbx.checked = false; var chg = ci !== def; ci = def; if (chg || true) build(); setR(0, true); });
      rs.addEventListener('input', function () { stop(); setR(rs.value / 1000 * S.rmax, true); });
      build(); setR(S.rmax, true);
      watchWidth(root, function () { var r = rcur; build(); setR(r, true); });
      onVisible(root, function () { if (S.autoplay !== false && !playing) { setR(0, true); start(); } });
    });
  }

  /* ---------------- RK4 time series: stacked panels sharing one t-axis ---------------- */
  function rhs(x, t, p) { var w = x[0], Ts = x[1], Tc = x[2], Ss = x[3], Sc = x[4], hS = t >= p.tc ? 1 : 0, g = p.g; return [(p.D * Ss - Ts - 2 * w + 2 * p.tau) / (2 * p.F), w * Tc - (p.R + g) * Ts + 2 * S2 + g, -w * Ts - (p.R + g) * Tc, w * Sc - p.R * Ss + 2 * S2 * hS, -w * Ss - p.R * Sc]; }
  function add(x, k, s) { return x.map(function (v, i) { return v + k[i] * s; }); }
  function stepK(x, t, p, dt) { var sc = function (a) { return a.map(function (v) { return v * dt; }); }, k1 = sc(rhs(x, t, p)), k2 = sc(rhs(add(x, k1, .5), t + dt / 2, p)), k3 = sc(rhs(add(x, k2, .5), t + dt / 2, p)), k4 = sc(rhs(add(x, k3, 1), t + dt, p)); return [k1, k2, k3, k4]; }
  function integrate(p, N, dt) { var st = new Float64Array((N + 1) * 5), x = [0, 0, 0, 0, 0]; for (var n = 0; n < N; n++) { var K = stepK(x, n * dt, p, dt); for (var i = 0; i < 5; i++) { x[i] += (K[0][i] + 2 * K[1][i] + 2 * K[2][i] + K[3][i]) / 6; st[(n + 1) * 5 + i] = x[i]; } } return st; }

  function rk4(root, S) {
    var dt = S.dt || .01, N = Math.round(S.T / dt), sim = S.panels.map(function (p) { return integrate(p, N, dt); });
    var n = reduce ? N : 0, playing = false, raf = 0, last = 0, speed = 1, W, cells = [];
    root.innerHTML = '';
    var ctl = h('div', 'thx-ctl', null, root), play = h('button', null, 'Play ▶', ctl), sl = h('input', null, null, ctl); sl.type = 'range'; sl.min = 0; sl.max = N; sl.value = n; sl.setAttribute('aria-label', 'RK4 step');
    var rst = h('button', null, 'Reset', ctl), sp = h('select', null, '<option value="1">1×</option><option value="2">2×</option><option value="0.25">0.25×</option>', ctl); sp.setAttribute('aria-label', 'speed'); play.type = rst.type = 'button';
    if (S.series.length > 1) h('div', 'thx-leg c', S.series.map(function (s) { return '<span style="color:var(' + s.v + ')"><span class="sw"></span><em class="lt">' + mtHTML(s.html) + '</em></span>'; }).join(''), root);
    var host = h('div', null, null, root), info = h('div', 'thx-read', '', root); if (S.note) h('p', 'thx-note', S.note, root);
    function build() {
      host.innerHTML = ''; cells = []; W = Math.max(290, Math.min(720, root.clientWidth || 600)); var np = S.panels.length, narrow = W < 460, ph = np > 2 ? (narrow ? 104 : 120) : (narrow ? 130 : 150), tT = 20, bB = 42, gap = 6, m = { l: 48, r: 10 };
      var H = np * (tT + ph) + (np - 1) * gap + bB, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': S.aria }, host), xt = nice(0, S.T, 5);
      S.panels.forEach(function (p, pi) {
        var top = pi * (tT + ph + gap), lo = 1e9, hi = -1e9; for (var i = 0; i <= N; i += 5) S.series.forEach(function (s) { var v = sim[pi][i * 5 + s.i]; lo = Math.min(lo, v); hi = Math.max(hi, v); }); var pad = (hi - lo) * .08 || .5; lo -= pad; hi += pad;
        var g = el('g', { transform: 'translate(0 ' + top + ')' }, svg), last = pi === np - 1, yt = nice(lo, hi, narrow || np > 2 ? 3 : 4);
        var ax = axes(g, W, tT + ph, { l: m.l, r: m.r, t: tT, b: 0 }, [0, S.T], [lo, hi], xt, yt, { yl: S.ylabel, xlabels: false });
        if (last) { xt.forEach(function (v) { el('text', { x: ax.X(v), y: tT + ph + 16, 'text-anchor': 'middle', 'font-size': 11, 'class': 'tk' }, g, fmt(v, v % 1 ? 1 : 0)); }); mtSVG(g, '*t*', { x: (m.l + W - m.r) / 2, y: tT + ph + 36, 'text-anchor': 'middle', 'font-size': 13, 'class': 'tk' }); }
        mtSVG(g, p.title, { x: m.l, y: 14, 'font-size': 12, 'class': 'tk pt' });
        if (p.tc > 0) { el('line', { x1: ax.X(p.tc), x2: ax.X(p.tc), y1: tT, y2: tT + ph, stroke: 'currentColor', 'stroke-dasharray': '1.5 3.5', 'stroke-width': 1.4, opacity: .8 }, g); mtSVG(g, 'salt on', { x: ax.X(p.tc) + 4, y: tT + 11, 'font-size': 10.5, 'class': 'tk' }); }
        var skip = Math.max(1, Math.round(N / 600)), lines = [];
        S.series.forEach(function (s) { var d = ''; for (var i = 0; i <= N; i += skip) d += (i ? 'L' : 'M') + ax.X(i * dt).toFixed(1) + ' ' + ax.Y(sim[pi][i * 5 + s.i]).toFixed(1); el('path', { d: d, 'class': 'ln ghost', stroke: 'var(' + s.v + ')' }, g); lines.push({ s: s, el: el('path', { 'class': 'ln', stroke: 'var(' + s.v + ')' }, g) }); });
        var dots = S.series.map(function (s) { return el('circle', { r: 3.8, fill: 'var(' + s.v + ')', stroke: 'var(--surface)', 'stroke-width': 1.2 }, g); });
        cells.push({ ax: ax, lines: lines, dots: dots, pi: pi, skip: skip });
      });
    }
    function draw() {
      var e = Math.floor(n);
      cells.forEach(function (c) { c.lines.forEach(function (L) { var s = ''; for (var i = 0; i <= e; i += c.skip) s += (i ? 'L' : 'M') + c.ax.X(i * dt).toFixed(1) + ' ' + c.ax.Y(sim[c.pi][i * 5 + L.s.i]).toFixed(1); s += 'L' + c.ax.X(e * dt).toFixed(1) + ' ' + c.ax.Y(sim[c.pi][e * 5 + L.s.i]).toFixed(1); L.el.setAttribute('d', s); }); var x = c.ax.X(e * dt); c.dots.forEach(function (dot, k) { dot.setAttribute('cx', x); dot.setAttribute('cy', c.ax.Y(sim[c.pi][e * 5 + S.series[k].i])); }); });
      var p = S.panels[0], st = Array.prototype.slice.call(sim[0], e * 5, e * 5 + 5), K = e < N ? stepK(st, e * dt, p, dt) : null, pad = function (s, k) { s = String(s); while (s.length < k) s = ' ' + s; return s; };
      info.textContent = 'step n = ' + pad(e, 5) + '/' + N + '  t = ' + pad((e * dt).toFixed(2), 6) + '\n' + S.series.map(function (s) { return s.plain + ' = ' + pad(fmt(sim[0][e * 5 + s.i], 3), 7); }).join('   ') + (S.panels.length > 1 ? '   (top panel)' : '') + '\n' + (K ? 'RK4 increments for w:  K1 ' + pad(fmt(K[0][0], 5), 9) + '  K2 ' + pad(fmt(K[1][0], 5), 9) + '  K3 ' + pad(fmt(K[2][0], 5), 9) + '  K4 ' + pad(fmt(K[3][0], 5), 9) + '\nnext w = w + (K1 + 2K2 + 2K3 + K4)/6 = ' + fmt(sim[0][(e + 1) * 5], 5) : 'final step reached');
      sl.value = e;
    }
    function frame(now) { if (!playing) return; var dtm = Math.max(0, Math.min((now - last) / 1000, .1)); last = now; n += N / (S.dur || 9) * speed * dtm; if (n >= N) { n = N; draw(); stop(); return; } draw(); raf = requestAnimationFrame(frame); }
    function start() { if (n >= N) n = 0; playing = true; play.textContent = 'Pause ❚❚'; last = performance.now(); raf = requestAnimationFrame(frame); }
    function stop() { playing = false; play.textContent = 'Play ▶'; cancelAnimationFrame(raf); }
    play.addEventListener('click', function () { playing ? stop() : start(); });
    rst.addEventListener('click', function () { stop(); speed = 1; sp.value = '1'; n = 0; draw(); });
    sl.addEventListener('input', function () { stop(); n = +sl.value; draw(); });
    sp.addEventListener('change', function () { speed = +sp.value; });
    build(); draw(); watchWidth(root, function () { build(); draw(); });
    onVisible(root, function () { if (!playing) { n = 0; start(); } });
  }

  /* ---------------- figure specifications ---------------- */
  var cub57 = function (R) { return [1, 0, R * R, S2 * R]; };
  var SPEC = {
    fig2: { kind: 'bif', title: 'Pitchfork bifurcation of the type 1 loop', xr: [0, 2.05], yr: [-1.7, 1.7], xt: [0, .5, 1, 1.5, 2], yt: [-1.5, -1, -.5, 0, .5, 1, 1.5], rmax: 2, dur: 6, pick: function (D) { return D.fig2; }, lines: [{ y: 0, t: '*w* = 0', dash: '2 4' }], extra: function (R) { return R < S2 ? 'three fixed points: w = 0 and w = ±√(2 − R²) = ±' + fmt(Math.sqrt(2 - R * R), 3) : 'only w = 0 remains (R ≥ √2 ≈ 1.414)'; }, note: 'F = 0.1. Fixed points (38)–(40); stability from the eigenvalues of the Jacobian (41) at each point. The ± branches become stable at R ≈ 5/26 ≈ 0.19 (eq. 54) and vanish at R = √2.' },
    fig3: { kind: 'bif', title: 'Type 3 convection: real root of the cubic', xr: [-.3, 15.3], yr: [-.95, .05], xt: [0, 3, 6, 9, 12, 15], yt: [-.8, -.6, -.4, -.2, 0], rmax: 15, dur: 8, pick: function (D) { return D.fig3; }, lines: [{ y: 0, t: '*w* = 0' }], cubic: { f: cub57, wr: [-1.6, 1] }, extra: function () { return 'cubic (57): w³ + R²w + √2 R = 0'; }, note: 'Upper plot: the single real root w* against R (F = 0.1 for the stability test). Lower plot: the cubic at the current R divided by 1 + R² (this keeps its shape readable and does not move the zero); its zero crossing is the root.' },
    fig5: { kind: 'bif', title: 'Roots of the stress cubic', xr: [-.3, 15.3], yr: [-1.8, 2.2], xt: [0, 3, 6, 9, 12, 15], yt: [-1.5, -1, -.5, 0, .5, 1, 1.5, 2], rmax: 15, dur: 8, def: 0, pick: function (D, k) { return D.fig5[k]; }, choices: [['*τ* = −1', '-1'], ['*τ* = −0.5', '-0.5'], ['*τ* = 0', '0'], ['*τ* = 0.5', '0.5'], ['*τ* = 1', '1'], ['*τ* = 2', '2']], lines: [{ y: 0, t: '*w* = 0' }], cubic: { f: function (R, t) { t = +t; return [1, -t, R * R, -R * R * t + S2 * R]; }, wr: [-2.5, 2.5] }, extra: function (R, t) { return 'cubic (61), τ = ' + fmt(+t, 1) + ': w³ − τw² + R²w − τR² + √2R = 0'; }, note: 'F = 1 for the stability test. All six cases tend to w = τ as R → ∞.' },
    fig6: { kind: 'bif', title: 'Roots under salt forcing', xr: [-.3, 15.3], yr: [-.5, 2.1], xt: [0, 3, 6, 9, 12, 15], yt: [-.5, 0, .5, 1, 1.5, 2], rmax: 15, dur: 8, def: 5, pick: function (D, k) { return D.fig6[k]; }, choices: [['*D* = 0', '0'], ['*D* = 0.5', '0.5'], ['*D* = 0.75', '0.75'], ['*D* = 1', '1'], ['*D* = 1.25', '1.25'], ['*D* = 1.5 (Figure 6)', '1.5'], ['*D* = 2', '2'], ['*D* = 3', '3']], lines: [{ y: 0, t: '*w* = 0' }], cubic: { f: function (R, D) { return [1, 0, R * R, -(+D - 1) * S2 * R]; }, wr: [-1.8, 2.2] }, extra: function (R, D) { return 'w(w² + R²) = (D − 1)√2 R, D = ' + D; }, note: 'Salt forcing only (γ = τ = 0, Rₛ = R). D < 1 reproduces the thermally dominated branch (w < 0), D = 1 gives w = 0, and D > 1 flips the circulation (Figure 6 is D = 1.5). F = 0.1 for the stability test.' },
    fig7a: { kind: 'bif', heading: '(a) *τ* = 0, *P*_{r} = 10', title: 'Quintic roots, tau = 0, Pr = 10', xr: [-.1, 2.4], yr: [-1.8, .6], xt: [0, .5, 1, 1.5, 2], yt: [-1.5, -1, -.5, 0, .5], rmax: 2.4, dur: 7, pick: function (D) { return D.fig7['0_10']; }, lines: [{ y: 0, t: '*w* = 0' }], extra: function () { return 'τ = 0, γ = 1, D = 1, Pr = 10 (F = 1/(R Pr))'; } },
    fig7b: { kind: 'bif', heading: '(b) *τ* = −1, *P*_{r} = 10', title: 'Quintic roots, tau = -1, Pr = 10', xr: [-.1, 2.4], yr: [-1.8, .6], xt: [0, .5, 1, 1.5, 2], yt: [-1.5, -1, -.5, 0, .5], rmax: 2.4, dur: 7, pick: function (D) { return D.fig7['-1_10']; }, lines: [{ y: 0, t: '*w* = 0' }, { y: -1, dash: '2 4', t: '*w* = *τ*' }], extra: function () { return 'τ = −1, γ = 1, D = 1, Pr = 10 (F = 1/(R Pr))'; } },
    fig8a: { kind: 'bif', heading: '(a) *τ* = 0, *P*_{r} = 1', title: 'Quintic roots, tau = 0, Pr = 1', xr: [-.1, 2.4], yr: [-1.8, .6], xt: [0, .5, 1, 1.5, 2], yt: [-1.5, -1, -.5, 0, .5], rmax: 2.4, dur: 7, pick: function (D) { return D.fig7['0_1']; }, lines: [{ y: 0, t: '*w* = 0' }], extra: function () { return 'τ = 0, γ = 1, D = 1, Pr = 1 (F = 1/R)'; } },
    fig8b: { kind: 'bif', heading: '(b) *τ* = −1, *P*_{r} = 1', title: 'Quintic roots, tau = -1, Pr = 1', xr: [-.1, 2.4], yr: [-1.8, .6], xt: [0, .5, 1, 1.5, 2], yt: [-1.5, -1, -.5, 0, .5], rmax: 2.4, dur: 7, pick: function (D) { return D.fig7['-1_1']; }, lines: [{ y: 0, t: '*w* = 0' }, { y: -1, dash: '2 4', t: '*w* = *τ*' }], extra: function () { return 'τ = −1, γ = 1, D = 1, Pr = 1 (F = 1/R)'; } },
    rk4a: { kind: 'rk4', aria: 'Temporal response for R = 0.1, 1 and 10', T: 10, dur: 8, ylabel: '*w*, *T*_{1}^{s}, *T*_{1}^{c}', series: [{ i: 0, v: '--c-w', html: '*w*', plain: 'w' }, { i: 1, v: '--c-ts', html: '*T*_{1}^{s}', plain: 'Ts' }, { i: 2, v: '--c-tc', html: '*T*_{1}^{c}', plain: 'Tc' }], panels: [0.1, 1, 10].map(function (R) { return { title: '*R* = ' + R + ',  *F* = 1', R: R, F: 1, D: 0, g: 0, tau: 0, tc: 1e9 }; }), note: 'Pure thermal driving (no salt, no restoring, no stress): eqs (29)–(31) integrated with the RK4 scheme (17)–(22), step 0.01. The three panels share one time axis.' },
    rk9: { kind: 'rk4', aria: 'Delayed salinity forcing for D = 1 and D = 5', T: 100, dur: 11, ylabel: '*w*', series: [{ i: 0, v: '--c-w', html: '*w*', plain: 'w' }], panels: [{ title: '*R* = 0.1,  *F* = 10,  *D* = 1', R: .1, F: 10, D: 1, g: 1, tau: -1, tc: 50 }, { title: '*R* = 0.1,  *F* = 10,  *D* = 5', R: .1, F: 10, D: 5, g: 1, tau: -1, tc: 50 }], note: 'Salt forcing switched on at t = 50 (dotted line, Heaviside). τ = −1, γ = 1. Top D = 1 (the flow stays in a strong thermal mode with small oscillations); bottom D = 5 (the flow is driven into a weak salinity mode). The step detail follows the top panel.' },
    rk10: { kind: 'rk4', aria: 'Salinity forcing from the start, D = 1', T: 100, dur: 11, ylabel: '*w*', series: [{ i: 0, v: '--c-w', html: '*w*', plain: 'w' }], panels: [{ title: '*R* = 0.1,  *F* = 10,  *D* = 1', R: .1, F: 10, D: 1, g: 1, tau: -1, tc: 0 }], note: 'Salt forcing present from t = 0; τ = −1, γ = 1, D = 1. The oscillation decays to the weak salinity mode w ≈ 0.197.' }
  };
  function init() { [].forEach.call(document.querySelectorAll('.thx[data-th]'), function (r) { var S = SPEC[r.getAttribute('data-th')]; if (!S) return; try { (S.kind === 'bif' ? bif : rk4)(r, S); } catch (e) { console.error(e); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.__thx = { integrate: integrate, SPEC: SPEC };
})();
