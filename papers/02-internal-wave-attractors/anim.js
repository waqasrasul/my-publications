/* numerics shared by the wave-attractor figures */
var WA = (function () {
  var EPS = 1e-9;
  function parabola(tau) {
    return {
      kind: 'parabola', tau: tau,
      zb: function (X) { return -tau * (1 - X * X); },
      hit: function (X0, Z0, dx, dz) {
        var best = Infinity, kind = 's', slope = 0;
        if (dz > 0) { best = -Z0 / dz; }
        var A = tau, B = 2 * tau * X0 * dx - dz, C = tau * (X0 * X0 - 1) - Z0, disc = B * B - 4 * A * C;
        if (disc >= 0) { var sq = Math.sqrt(disc), r1 = (-B - sq) / (2 * A), r2 = (-B + sq) / (2 * A);
          [r1, r2].forEach(function (u) { if (u > EPS && u < best - EPS) { var X = X0 + dx * u; if (Math.abs(X) <= 1 + 1e-12) { best = u; kind = 'w'; slope = 2 * tau * X; } } }); }
        return { t: best, kind: kind, slope: slope };
      }
    };
  }
  function bucket(mu, d) {
    var segs = [[-1, -d, -mu, -mu], [-d, d, -mu * (1 - d), 0], [d, 1, -mu, mu]];
    return {
      kind: 'bucket', mu: mu, d: d, tau: mu * (1 - d),
      zb: function (X) { return X > d ? -mu * (1 - X) : X < -d ? -mu * (1 + X) : -mu * (1 - d); },
      hit: function (X0, Z0, dx, dz) {
        var best = dz > 0 ? -Z0 / dz : Infinity, kind = 's', slope = 0;
        for (var i = 0; i < 3; i++) { var g = segs[i], den = dz - g[3] * dx; if (Math.abs(den) < 1e-14) continue; var u = (g[2] + g[3] * X0 - Z0) / den;
          if (u > EPS && u < best - EPS) { var X = X0 + dx * u; if (X >= g[0] - 1e-12 && X <= g[1] + 1e-12) { best = u; kind = 'w'; slope = g[3]; } } }
        return { t: best, kind: kind, slope: slope };
      }
    };
  }
  /* follow one characteristic from the surface point (x,0) leaving in horizontal direction s; returns next surface point */
  function trace(B, x, s, pts) {
    var X = x, Z = 0, dx = s, dz = -1, n = 0;
    if (pts) pts.push([X, Z]);
    while (n++ < 12) {
      var h = B.hit(X, Z, dx, dz); if (!isFinite(h.t)) return null;
      X += dx * h.t; Z += dz * h.t; if (pts) pts.push([X, h.kind === 's' ? 0 : Z]);
      if (h.kind === 's') return { x: X, s: dx };
      var m = Math.abs(h.slope);
      if (m < 1 - 1e-12) dz = -dz; else if (m > 1 + 1e-12) dx = -dx; else { dx = -dx; dz = -dz; }
    }
    return null;
  }
  /* closed-form bi-modal map of the parabolic basin (as in fluid-research bimodal_forward) */
  function stepP(x, s, tau) {
    var xs = 2 / tau - 3, a, b;
    if (s === 1) {
      a = 4 * x / tau + 4 + 1 / (tau * tau); if (a < 0) a = 0; b = -x - 1 / tau + Math.sqrt(a);
      return x <= xs ? [b, 1] : [2 / tau - x - 2 * b, -1];
    }
    a = -4 * x / tau + 4 + 1 / (tau * tau); if (a < 0) a = 0; b = x - 1 / tau + Math.sqrt(a);
    return x >= -xs ? [-b, -1] : [-2 / tau - x + 2 * b, 1];
  }
  function lyapP(tau, iters, x0) {
    var xs = 2 / tau - 3, x = x0, s = 1, sum = 0, term, dxx, der, xn;
    for (var i = 0; i < iters; i++) {
      if (s === 1) { term = 4 * x / tau + 4 + 1 / (tau * tau); if (term <= 1e-12) term = 1e-12; dxx = -1 + 2 / (tau * Math.sqrt(term));
        if (x >= -1 && x <= xs) { der = dxx; x = -x - 1 / tau + Math.sqrt(term); } else { der = -1 - 2 * dxx; xn = -x - 1 / tau + Math.sqrt(term); x = 2 / tau - x - 2 * xn; s = -1; } }
      else { term = -4 * x / tau + 4 + 1 / (tau * tau); if (term <= 1e-12) term = 1e-12; dxx = -1 + 2 / (tau * Math.sqrt(term));
        if (x >= -xs && x <= 1) { der = dxx; x = -(x - 1 / tau + Math.sqrt(term)); } else { der = -1 - 2 * dxx; xn = x - 1 / tau + Math.sqrt(term); x = -2 / tau - x + 2 * xn; s = 1; } }
      var ad = Math.abs(der); if (ad < 1e-10) ad = 1e-10; sum += Math.log(ad);
    }
    return sum / iters;
  }
  function lyapGeneric(B, iters, x0) {
    var x = x0, s = 1, sum = 0, h = 1e-7;
    for (var i = 0; i < iters; i++) { var r = trace(B, x, s); if (!r) return NaN; var a = trace(B, x + h, s), b = trace(B, x - h, s), der;
      if (a && b && a.s === r.s && b.s === r.s) der = (a.x - b.x) / (2 * h); else if (a && a.s === r.s) der = (a.x - r.x) / h; else if (b && b.s === r.s) der = (r.x - b.x) / h; else der = 1;
      var ad = Math.abs(der); if (ad < 1e-10) ad = 1e-10; sum += Math.log(ad); x = r.x; s = r.s; }
    return sum / iters;
  }
  return { parabola: parabola, bucket: bucket, trace: trace, stepP: stepP, lyapP: lyapP, lyapGeneric: lyapGeneric };
})();
/* ---------- interface layer: canvas figures with play / scrub controls, theme aware, math typography ---------- */
(function () {
  var instances = [];
  var SERIF = '"STIX Two Text","STIX Two Math","Cambria Math","Latin Modern Math","Times New Roman",Georgia,serif';
  function cssv(n, d) { var v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return v || d; }
  function colours() { return { ink: cssv('--ink', '#1c1917'), muted: cssv('--muted', '#57534e'), line: cssv('--line', '#e7e5e4'), surface: cssv('--surface', '#fff'), c1: cssv('--viz-1', '#0072b2'), c2: cssv('--viz-2', '#d55e00'), mark: cssv('--viz-mark', '#d55e00'), accent: cssv('--accent', '#1e3a8a') }; }
  function h(tag, cls, html, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (par) par.appendChild(e); return e; }
  function fmt(v, d) { var s = (Math.abs(v) < 5e-13 ? 0 : v).toFixed(d == null ? 2 : d); return s.replace('-', '−'); }
  function ticks(a, b, n) { var st = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(st))), f = st / p; st = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; var r = []; for (var v = Math.ceil(a / st - 1e-9) * st; v <= b + 1e-9; v += st) r.push(+v.toFixed(10)); return r; }
  /* tiny math markup: *italic*  _{sub}  ^{sup}  (single char after _ or ^ also works) */
  function parse(str) {
    var segs = [], i = 0, ital = false, cur = '';
    function flush(k) { if (cur) segs.push({ t: cur, i: ital, k: k || 0 }); cur = ''; }
    while (i < str.length) {
      var c = str[i];
      if (c === '*') { flush(); ital = !ital; i++; }
      else if (c === '_' || c === '^') { flush(); var k = c === '_' ? 1 : 2, body; i++; if (str[i] === '{') { var j = str.indexOf('}', i); body = str.slice(i + 1, j); i = j + 1; } else { body = str[i]; i++; } segs.push({ t: body, i: ital, k: k }); }
      else { cur += c; i++; }
    }
    flush(); return segs;
  }
  function mw(ctx, str, size) { var w = 0; parse(str).forEach(function (s) { ctx.font = (s.i ? 'italic ' : '') + (s.k ? size * .72 : size) + 'px ' + SERIF; w += ctx.measureText(s.t).width; }); return w; }
  function mt(ctx, str, x, y, o) {
    o = o || {}; var size = o.size || 13, segs = parse(str), W = mw(ctx, str, size), x0 = o.align === 'center' ? x - W / 2 : o.align === 'right' ? x - W : x;
    ctx.save(); ctx.fillStyle = o.col || ctx.fillStyle; ctx.textBaseline = o.base || 'middle'; ctx.textAlign = 'left';
    segs.forEach(function (s) { ctx.font = (o.bold ? 'bold ' : '') + (s.i ? 'italic ' : '') + (s.k ? size * .72 : size) + 'px ' + SERIF; var yy = y + (s.k === 1 ? size * .22 : s.k === 2 ? -size * .32 : 0); ctx.fillText(s.t, x0, yy); x0 += ctx.measureText(s.t).width; });
    ctx.restore(); return W;
  }
  /* axes without any grid lines */
  function axes(ctx, box, xl, yl, o, C) {
    o = o || {}; var fs = (o.fs || 11) + 1.5;
    var X = function (v) { return box.x + (v - xl[0]) / (xl[1] - xl[0]) * box.w; }, Y = function (v) { return box.y + box.h * (1 - (v - yl[0]) / (yl[1] - yl[0])); };
    ctx.save(); ctx.fillStyle = C.ink; ctx.strokeStyle = C.muted; ctx.lineWidth = 1;
    var xt = o.xt || ticks(xl[0], xl[1], o.nx || 6), yt = o.yt || ticks(yl[0], yl[1], o.ny || 5);
    xt.forEach(function (v) { var x = X(v); ctx.beginPath(); ctx.moveTo(x, box.y + box.h); ctx.lineTo(x, box.y + box.h + 4); ctx.stroke(); mt(ctx, o.xf ? o.xf(v) : fmt(v, o.xd == null ? 2 : o.xd), x, box.y + box.h + 6 + fs * .6, { align: 'center', size: fs, col: C.ink }); });
    yt.forEach(function (v) { var y = Y(v); ctx.beginPath(); ctx.moveTo(box.x - 4, y); ctx.lineTo(box.x, y); ctx.stroke(); mt(ctx, o.yf ? o.yf(v) : fmt(v, o.yd == null ? 2 : o.yd), box.x - 7, y, { align: 'right', size: fs, col: C.ink }); });
    ctx.strokeStyle = C.muted; ctx.strokeRect(box.x, box.y, box.w, box.h);
    if (o.xlab) mt(ctx, o.xlab, box.x + box.w / 2, box.y + box.h + fs + 20, { align: 'center', size: fs + 1.5, col: C.ink });
    if (o.ylab) { ctx.save(); ctx.translate(box.x - (o.yo || 40), box.y + box.h / 2); ctx.rotate(-Math.PI / 2); mt(ctx, o.ylab, 0, 0, { align: 'center', size: fs + 1.5, col: C.ink }); ctx.restore(); }
    if (o.title) mt(ctx, o.title, box.x + box.w / 2, box.y - 10, { align: 'center', size: fs + 1, col: C.ink, bold: true });
    ctx.restore(); return { X: X, Y: Y };
  }
  /* horizontal legend that wraps to the width available; returns its height. Draw only when draw=true */
  function hlegend(ctx, items, x, y, maxW, C, draw, fs) {
    fs = fs || 12.5; var rows = [[]], rw = 0, gap = 18; items.forEach(function (it) { var w = 30 + mw(ctx, it.name, fs); if (rw + w > maxW && rows[rows.length - 1].length) { rows.push([]); rw = 0; } rows[rows.length - 1].push({ it: it, w: w }); rw += w + gap; });
    if (draw) rows.forEach(function (r, k) { var xx = x, yy = y + k * (fs + 8); r.forEach(function (q) { ctx.save(); ctx.strokeStyle = q.it.col; ctx.lineWidth = 2; ctx.setLineDash(q.it.dash || []); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 22, yy); ctx.stroke(); ctx.restore(); mt(ctx, q.it.name, xx + 28, yy, { size: fs, col: C.ink }); xx += q.w + gap; }); });
    return rows.length * (fs + 8);
  }
  function wrap(ctx, str, x, y, maxW, C, fs, align) {
    var words = str.split(' '), line = '', yy = y; fs = fs || 12;
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (mw(ctx, t, fs) > maxW && line) { mt(ctx, line, x, yy, { size: fs, col: C.muted, align: align || 'left' }); yy += fs + 5; line = w; } else line = t; });
    if (line) mt(ctx, line, x, yy, { size: fs, col: C.muted, align: align || 'left' }); return yy + fs + 5 - y;
  }
  function build(host, o) {
    host.innerHTML = '';
    var wrapEl = h('div', 'wa-box', null, host); if (o.title) h('p', 'wa-title', o.title, wrapEl);
    var cvw = h('div', 'wa-cv', null, wrapEl), cv = h('canvas', null, null, cvw); cv.setAttribute('role', 'img'); if (o.label) cv.setAttribute('aria-label', o.label);
    var ctl = h('div', 'wa-ctl', null, wrapEl), play = h('button', 'wa-play', '&#9654; Play', ctl), reset = h('button', 'wa-reset', 'Reset', ctl), sc = h('input', 'wa-scrub', null, ctl); sc.type = 'range'; sc.min = 0; sc.max = 1000; sc.value = 1000; sc.setAttribute('aria-label', o.scrubLabel || 'Time');
    var ro = h('output', 'wa-ro', '', ctl); play.type = reset.type = 'button';
    var extra = h('div', 'wa-params', null, wrapEl), st = { p: o.start == null ? 1 : o.start, playing: false }, defs = [];
    (o.controls || []).forEach(function (c) {
      var lab = h('label', null, null, extra); var txt = h('span', 'wa-lab', c.label + ' ', lab);
      if (c.type === 'check') { var cb = h('input', null, null, lab); cb.type = 'checkbox'; cb.checked = !!c.val; st[c.id] = !!c.val; lab.insertBefore(cb, txt); cb.addEventListener('change', function () { st[c.id] = cb.checked; changed(); }); defs.push(function () { cb.checked = !!c.val; st[c.id] = !!c.val; }); }
      else { var r = h('input', null, null, lab); r.type = 'range'; r.min = c.min; r.max = c.max; r.step = c.step; r.value = c.val; st[c.id] = +c.val; var out = h('output', 'wa-val', '', lab); var upd = function () { out.textContent = (c.fmt ? c.fmt(+r.value) : r.value); }; upd(); r.addEventListener('input', function () { st[c.id] = +r.value; upd(); changed(); }); defs.push(function () { r.value = c.val; st[c.id] = +c.val; upd(); }); }
    });
    var ctx = cv.getContext('2d'), W = 0, H = 0, last = 0, raf = 0, inst = { draw: draw, el: host };
    function size() {
      var w = Math.max(240, Math.floor(cvw.clientWidth || host.clientWidth || 600)); var a = typeof o.aspect === 'function' ? o.aspect(w, st) : (w < 520 ? (o.aspect ? o.aspect[1] : 1) : (o.aspect ? o.aspect[0] : 1.6));
      var hh = Math.round(w / a), cap = Math.max(250, Math.floor((window.innerHeight || 800) * .8)); hh = Math.min(hh, cap);
      var dpr = Math.min(window.devicePixelRatio || 1, 3); if (w !== W || hh !== H || cv._d !== dpr) { W = w; H = hh; cv._d = dpr; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    }
    function draw() { size(); ctx.clearRect(0, 0, W, H); var C = colours(); try { o.draw(ctx, W, H, st.p, C, st); } catch (e) { if (window.console) console.error(e); } ro.innerHTML = o.ro ? o.ro(st.p, st) : ''; sc.value = Math.round(st.p * 1000); }
    function changed() { if (o.onparam) o.onparam(st); draw(); }
    function tick(t) { if (!st.playing) return; var dt = Math.max(0, Math.min((t - last) / 1000, .1)); last = t; st.p = Math.min(1, st.p + dt / (o.dur || 8)); draw(); if (st.p >= 1) stop(); else raf = requestAnimationFrame(tick); }
    function stop() { st.playing = false; play.innerHTML = '&#9654; Play'; cancelAnimationFrame(raf); }
    play.addEventListener('click', function () { if (st.playing) { stop(); return; } if (st.p >= 1) st.p = 0; st.playing = true; play.innerHTML = '&#10073;&#10073; Pause'; last = performance.now(); raf = requestAnimationFrame(tick); });
    reset.addEventListener('click', function () { stop(); defs.forEach(function (f) { f(); }); st.p = 0; if (o.onparam) o.onparam(st); draw(); });
    sc.addEventListener('input', function () { stop(); st.p = sc.value / 1000; draw(); });
    if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(cvw); else window.addEventListener('resize', draw);
    window.addEventListener('orientationchange', function () { setTimeout(draw, 200); });
    instances.push(inst); draw(); inst.st = st; inst.stop = stop; return inst;
  }
  new MutationObserver(function () { instances.forEach(function (i) { i.draw(); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', function () { instances.forEach(function (i) { i.draw(); }); }); }
  function lazy(host, fn) { if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '300px' }); io.observe(host); } else fn(); }
  window.WAUI = { build: build, axes: axes, hlegend: hlegend, ticks: ticks, fmt: fmt, lazy: lazy, h: h, mt: mt, mw: mw, wrap: wrap, SERIF: SERIF };
})();
/* ---------- figure components for papers 02 and 02b ---------- */
(function () {
  var U = window.WAUI, A = U.axes, mt = U.mt, REG = {};
  function num(el, k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  var M = U.fmt;
  function pad(s, n) { return String(s).padStart(n, ' '); }

  /* ===== cobweb of the bi-modal map (Figures 3, 4, 6, 7) ===== */
  REG.cobweb = function (host) {
    var sub = host.getAttribute('data-mode') === 'sub', both = host.getAttribute('data-dirs') === 'rl', tau0 = num(host, 'tau', .7), x00 = num(host, 'x0', 0), N0 = num(host, 'n', 4);
    function curve(tau, s) { var pts = [], n = 500; for (var i = 0; i <= n; i++) { var x = -1 + 2 * i / n, r = WA.stepP(x, s, tau); pts.push([x, r[0]]); } return pts; }
    var cache = {};
    function path(tau, x0, s0, N) { var V = [[x0, x0]], x = x0, s = s0; for (var i = 0; i < N; i++) { var r = WA.stepP(x, s, tau); V.push([x, r[0]]); V.push([r[0], r[0]]); x = r[0]; s = r[1]; } return V; }
    var ctrl = [{ id: 'tau', label: 'Depth <i>τ</i>', min: sub ? .2 : .5, max: sub ? .499 : 1, step: .001, val: tau0, fmt: function (v) { return v.toFixed(3); } }, { id: 'x0', label: '<i>x</i><sub>0</sub>', min: -1, max: 1, step: .005, val: x00, fmt: function (v) { return M(v, 3); } }, { id: 'n', label: 'Iterates', min: 1, max: 60, step: 1, val: N0, fmt: function (v) { return v; } }];
    return U.build(host, {
      aspect: [1.45, 1], dur: 7, controls: ctrl, label: 'Cobweb diagram of the bi-modal map of successive surface intersections',
      ro: function (p, st) { var k = Math.min(st.n, Math.floor(p * st.n + 1e-9)); return '<i class="m">n</i> = ' + pad(k, 2) + ' / ' + st.n; },
      draw: function (ctx, w, h, p, C, st) {
        var items = both ? [{ col: C.c1, name: 'initially rightward (*s*_{0} = +1)' }, { col: C.c2, name: 'initially leftward (*s*_{0} = −1)', dash: [5, 4] }] : [{ col: C.c2, name: 'iterates, *s*_{0} = +1' }];
        var L = w < 420 ? 50 : 58, R = 14, lh = U.hlegend(ctx, items, 0, 0, w - L - R, C, false), T = lh + 14, B = 50, box = { x: L, y: T, w: w - L - R, h: Math.max(120, h - T - B) };
        U.hlegend(ctx, items, L, 10, w - L - R, C, true);
        var ax = A(ctx, box, [-1, 1], [-1, 1], { xlab: '*x*', ylab: '*T*(*x*, *s*)', xt: [-1, -.5, 0, .5, 1], yt: [-1, -.5, 0, .5, 1], xd: 1, yd: 1, fs: w < 420 ? 10.5 : 11.5 }, C);
        ctx.save(); ctx.beginPath(); ctx.rect(box.x - 1, box.y - 1, box.w + 2, box.h + 2); ctx.clip();
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ax.X(-1), ax.Y(-1)); ctx.lineTo(ax.X(1), ax.Y(1)); ctx.stroke();
        [1, -1].forEach(function (s) { var key = st.tau + '|' + s; var c = cache[key] || (cache[key] = curve(st.tau, s)); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); var pen = false; c.forEach(function (q, i) { if (i && Math.abs(q[1] - c[i - 1][1]) > .8) pen = false; if (!pen) ctx.moveTo(ax.X(q[0]), ax.Y(q[1])); else ctx.lineTo(ax.X(q[0]), ax.Y(q[1])); pen = true; }); ctx.stroke(); });
        if (Object.keys(cache).length > 12) cache = {};
        var dirs = both ? [[1, C.c1, []], [-1, C.c2, [5, 4]]] : [[1, C.c2, []]];
        dirs.forEach(function (d) {
          var V = path(st.tau, st.x0, d[0], st.n), segs = V.length - 1, upto = p * segs; ctx.strokeStyle = d[1]; ctx.lineWidth = 1.6; ctx.setLineDash(d[2]); ctx.beginPath(); ctx.moveTo(ax.X(V[0][0]), ax.Y(V[0][1]));
          var hx = V[0][0], hy = V[0][1];
          for (var i = 0; i < segs; i++) { var f = Math.min(1, Math.max(0, upto - i)); if (f <= 0) break; hx = lerp(V[i][0], V[i + 1][0], f); hy = lerp(V[i][1], V[i + 1][1], f); ctx.lineTo(ax.X(hx), ax.Y(hy)); }
          ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = d[1]; ctx.beginPath(); ctx.arc(ax.X(hx), ax.Y(hy), 3.4, 0, 6.2832); ctx.fill();
        });
        ctx.restore();
      }
    });
  };

  /* ===== rays in a basin (Figure 5) ===== */
  function rayPaths(B, x0, N) {
    return [[1, 'c1', []], [-1, 'c2', [5, 4]]].map(function (d) { var x = x0, s = d[0], all = []; for (var i = 0; i < N; i++) { var seg = []; var r = WA.trace(B, x, s, seg); if (!r) break; seg.forEach(function (q, j) { if (!(i && j === 0)) all.push(q); }); x = r.x; s = r.s; } return { pts: all, col: d[1], dash: d[2] }; });
  }
  REG.web = function (host) {
    var ctrl = [{ id: 'tau', label: 'Depth <i>τ</i>', min: .5, max: 1, step: .005, val: num(host, 'tau', .9), fmt: function (v) { return v.toFixed(3); } }, { id: 'x0', label: '<i>x</i><sub>0</sub>', min: -1, max: 1, step: .01, val: num(host, 'x0', .15), fmt: function (v) { return v.toFixed(2); } }, { id: 'n', label: 'Surface reflections', min: 2, max: 60, step: 1, val: num(host, 'n', 30), fmt: function (v) { return v; } }];
    var cache = null, ck = '';
    return U.build(host, {
      aspect: [1.75, 1.1], dur: 14, controls: ctrl, label: 'Characteristics reflecting in a parabolic basin and contracting onto a limit cycle',
      ro: function (p, st) { var k = Math.min(st.n, Math.floor(p * st.n + 1e-9)); return 'reflection ' + pad(k, 2) + ' / ' + st.n; },
      draw: function (ctx, w, h, p, C, st) {
        var k = st.tau + '|' + st.x0 + '|' + st.n; if (k !== ck) { cache = rayPaths(WA.parabola(st.tau), st.x0, st.n); ck = k; }
        var items = [{ col: C.c1, name: 'initially rightward' }, { col: C.c2, name: 'initially leftward', dash: [5, 4] }];
        var L = 56, R = 24, lh = U.hlegend(ctx, items, 0, 0, w - L - R, C, false), T = lh + 40, B = 52;
        var bw = w - L - R, sc = Math.min(bw / 2, (h - T - B) / (st.tau + .02)), bx = L + (bw - 2 * sc) / 2, by = T;
        var X = function (v) { return bx + (v + 1) * sc; }, Z = function (v) { return by - v * sc; };
        U.hlegend(ctx, items, L, 12, w - L - R, C, true);
        ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(-1), Z(0)); ctx.lineTo(X(1), Z(0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath(); for (var i = 0; i <= 200; i++) { var x = -1 + i / 100, z = -st.tau * (1 - x * x); if (i) ctx.lineTo(X(x), Z(z)); else ctx.moveTo(X(x), Z(z)); } ctx.stroke();
        var fs = 12; [-1, -.5, 0, .5, 1].forEach(function (v) { mt(ctx, M(v, v === 0 ? 0 : 1), X(v), Z(-st.tau) + 14, { align: 'center', size: fs, col: C.ink }); }); mt(ctx, '*x*', X(0), Z(-st.tau) + 32, { align: 'center', size: fs + 2, col: C.ink });
        [0, -.4, -.8].filter(function (v) { return v >= -st.tau; }).forEach(function (v) { mt(ctx, M(v, v === 0 ? 0 : 1), X(-1) - 8, Z(v), { align: 'right', size: fs, col: C.ink }); }); ctx.save(); ctx.translate(X(-1) - 40, Z(-st.tau / 2)); ctx.rotate(-Math.PI / 2); mt(ctx, '*z*', 0, 0, { align: 'center', size: fs + 2, col: C.ink }); ctx.restore();
        /* x0 marker */
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(X(st.x0), Z(0) - 4); ctx.lineTo(X(st.x0) - 5, Z(0) - 13); ctx.lineTo(X(st.x0) + 5, Z(0) - 13); ctx.closePath(); ctx.fill(); mt(ctx, '*x*_{0}', X(st.x0), Z(0) - 24, { align: 'center', size: 13, col: C.ink });
        ctx.beginPath(); ctx.rect(X(-1) - 14, Z(0) - 10, 2 * sc + 28, (st.tau + .02) * sc + 22); ctx.clip();
        cache.forEach(function (R) {
          var pts = R.pts, segs = pts.length - 1; if (segs < 1) return; var col = C[R.col];
          var seglen = [], tot = 0; for (var i = 0; i < segs; i++) { seglen.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])); tot += seglen[i]; }
          var target = p * tot, acc = 0, hx = pts[0][0], hz = pts[0][1]; ctx.lineWidth = 1.2; ctx.setLineDash(R.dash);
          for (var j = 0; j < segs; j++) { var f = Math.min(1, Math.max(0, (target - acc) / (seglen[j] || 1))); if (f <= 0) break; var ex = lerp(pts[j][0], pts[j + 1][0], f), ez = lerp(pts[j][1], pts[j + 1][1], f); ctx.globalAlpha = .35 + .65 * Math.max(0, 1 - Math.max(0, (p - (acc / tot)) * 3)); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(X(pts[j][0]), Z(pts[j][1])); ctx.lineTo(X(ex), Z(ez)); ctx.stroke(); hx = ex; hz = ez; acc += seglen[j]; }
          ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(hx), Z(hz), 3.8, 0, 6.2832); ctx.fill();
        });
        ctx.restore();
      }
    });
  };

  /* ===== Poincare plots of the parabolic basin (Figures 8, 9; Figure 7 of 02b) ===== */
  function poincare(lo, hi, cols, iters, keep, x0) {
    var D = new Float32Array(cols * keep), per = new Uint8Array(cols);
    for (var c = 0; c < cols; c++) { var tau = lo + (hi - lo) * c / (cols - 1), x = x0, s = 1;
      for (var i = 0; i < iters; i++) { var r = WA.stepP(x, s, tau); x = r[0]; s = r[1]; if (i >= iters - keep) D[c * keep + i - (iters - keep)] = x; }
      var seen = []; for (var q = 0; q < keep; q++) { var v = D[c * keep + q], f = false; for (var m = 0; m < seen.length; m++) if (Math.abs(seen[m] - v) < 1e-5) { f = true; break; } if (!f) { seen.push(v); if (seen.length > 60) break; } } per[c] = seen.length; }
    return { D: D, per: per, cols: cols, keep: keep, lo: lo, hi: hi };
  }
  REG.poincare = function (host) {
    var zoom = host.getAttribute('data-mode') === 'zoom', LO9 = 2 / 3, HI9 = Math.sqrt(5) - 1.5, full = null, inst;
    function get(lo, hi, cols, iters) { return poincare(lo, hi, cols, iters, 200, 0.123456789); }
    if (!zoom) full = get(.5, 1, 1600, 1100);
    inst = U.build(host, {
      aspect: [1.5, 1.05], dur: zoom ? 9 : 12, start: 1, label: zoom ? 'Poincaré plot zooming from the full range of tau to the window 2/3 to sqrt(5) minus 3/2' : 'Poincaré plot of the parabolic basin, dots accumulating as tau increases',
      ro: function (p) { if (zoom) { var e = ease(p); return '<i class="m">τ</i> ∈ [' + lerp(.5, LO9, e).toFixed(3) + ', ' + lerp(1, HI9, e).toFixed(3) + ']'; } var tot = full.cols * full.keep, n = Math.min(tot, Math.floor(p * tot)), c = Math.min(full.cols - 1, Math.floor(n / full.keep)); return '<i class="m">τ</i> = ' + lerp(.5, 1, c / (full.cols - 1)).toFixed(3) + '  period ≈ ' + (full.per[c] >= 60 ? '>60' : pad(full.per[c], 2)); },
      draw: function (ctx, w, h, p, C) {
        var L = 58, R = 14, T = 14, B = 52, box = { x: L, y: T, w: w - L - R, h: h - T - B }, lo, hi, dat, e = ease(p);
        if (zoom) { lo = lerp(.5, LO9, e); hi = lerp(1, HI9, e); var moving = inst && inst.st.playing, cols = moving ? 420 : 1200, iters = moving ? 600 : 800; dat = get(lo, hi, cols, iters); } else { lo = .5; hi = 1; dat = full; }
        var ax = A(ctx, box, [lo, hi], [-1, 1], { xlab: '*τ*', ylab: '*x*', yt: [-1, -.5, 0, .5, 1], yd: 1, xd: zoom && e > .5 ? 3 : 2, nx: w < 420 ? 4 : 6, fs: w < 420 ? 10.5 : 11.5 }, C);
        ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip(); ctx.fillStyle = C.c1; var tot = dat.cols * dat.keep, lim = zoom ? tot : Math.floor(p * tot), sz = Math.max(1, Math.min(1.7, box.w / dat.cols * 1.1));
        for (var n = 0; n < lim; n++) { var c = (n / dat.keep) | 0, q = n - c * dat.keep; ctx.fillRect(ax.X(dat.lo + (dat.hi - dat.lo) * c / (dat.cols - 1)), ax.Y(dat.D[n]), sz, sz); }
        if (!zoom && lim > 0 && lim < tot) { var cc = ((lim - 1) / dat.keep) | 0; ctx.fillStyle = C.c2; ctx.beginPath(); ctx.arc(ax.X(dat.lo + (dat.hi - dat.lo) * cc / (dat.cols - 1)), ax.Y(dat.D[lim - 1]), 3.4, 0, 6.2832); ctx.fill(); }
        ctx.restore();
      }
    });
    return inst;
  };

  /* ===== Lyapunov exponent, three nested windows (Module 15 of fluid-research) ===== */
  REG.lyap = function (host) {
    var only = host.getAttribute('data-panels'), LO9 = 2 / 3, HI9 = Math.sqrt(5) - 1.5;
    var P = [{ lo: .5, hi: 1, yl: [-1.3, .05], t0: 0, t1: .578, yt: [-1.2, -.9, -.6, -.3, 0], xd: 2, lab: '(a)' }, { lo: LO9, hi: HI9, yl: [-.6, .02], t0: .193, t1: .771, yt: [-.6, -.4, -.2, 0], xd: 3, lab: '(b)' }, { lo: .695, hi: .7012, yl: [-.25, .01], t0: .422, t1: 1, yt: [-.25, -.2, -.15, -.1, -.05, 0], xd: 4, lab: '(c)' }];
    if (only === 'b') { P = [P[1]]; P[0].t0 = 0; P[0].t1 = 1; P[0].lab = ''; } else if (only === 'a') { P = [P[0]]; P[0].t0 = 0; P[0].t1 = 1; P[0].lab = ''; }
    P.forEach(function (q) { q.t = []; q.y = []; for (var i = 0; i < 1000; i++) { var t = q.lo + (q.hi - q.lo) * i / 999; q.t.push(t); q.y.push(WA.lyapP(t, 600, 0.123456789)); } });
    return U.build(host, {
      aspect: [P.length > 1 ? 1.05 : 1.7, P.length > 1 ? .6 : 1.2], dur: P.length > 1 ? 14 : 8, start: 1, label: 'Lyapunov exponent against tau, revealed progressively',
      ro: function (p) { return 'reveal ' + pad(Math.round(p * 100), 3) + '%'; },
      draw: function (ctx, w, h, p, C) {
        var n = P.length, L = 58, R = 14, gap = 52, T = n > 1 ? 26 : 14, ph = (h - T - gap * (n - 1) - 46) / n;
        P.forEach(function (q, k) {
          var box = { x: L, y: T + k * (ph + gap), w: w - L - R, h: ph }, ax = A(ctx, box, [q.lo, q.hi], q.yl, { xlab: '*τ*', ylab: '*λ*_{+}', yt: q.yt, yd: 2, xd: q.xd, nx: w < 420 ? 4 : 5, fs: w < 420 ? 10.5 : 11.5 }, C);
          if (q.lab) mt(ctx, q.lab, box.x - 4, box.y - 12, { size: 14, col: C.ink, bold: true });
          var f = ease((p - q.t0) / (q.t1 - q.t0)), idx = Math.floor(f * 999);
          ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
          if (idx >= 1) { ctx.strokeStyle = C.c1; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath(); for (var i = 0; i <= idx; i++) { var X = ax.X(q.t[i]), Y = ax.Y(q.y[i]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); if (f < 1) { ctx.fillStyle = C.c2; ctx.beginPath(); ctx.arc(ax.X(q.t[idx]), ax.Y(Math.max(q.y[idx], q.yl[0])), 3.6, 0, 6.2832); ctx.fill(); } }
          ctx.restore();
        });
      }
    });
  };

  /* ===== bucket-shaped basin (02b Figures 1-6) ===== */
  REG.bucket = function (host) {
    var d0 = num(host, 'd', .8), kind = host.getAttribute('data-kind'), lyap = kind === 'lyap', cols0 = num(host, 'cols', 300), X0 = .15, data = null, inst, timer = 0;
    function mmax(d) { return 1 / (1 - d) - 1e-4; }
    function compute(d, q) {
      var cols = q ? cols0 : Math.round(cols0 / 2.5), ITER = q ? 1100 : 400, KEEP = q ? 200 : 100, mhi = mmax(d);
      var D = new Float32Array(cols * KEEP), Ly = new Float32Array(cols), Pr = new Uint8Array(cols);
      for (var c = 0; c < cols; c++) { var mu = 1 + (mhi - 1) * c / (cols - 1), B = WA.bucket(mu, d);
        if (lyap) { Ly[c] = WA.lyapGeneric(B, ITER, X0); continue; }
        var x = X0, s = 1; for (var i = 0; i < ITER; i++) { var r = WA.trace(B, x, s); if (!r) break; x = r.x; s = r.s; if (i >= ITER - KEEP) D[c * KEEP + i - (ITER - KEEP)] = x; }
        var seen = []; for (var qq = 0; qq < KEEP; qq++) { var v = D[c * KEEP + qq], f = false; for (var m = 0; m < seen.length; m++) if (Math.abs(seen[m] - v) < 1e-5) { f = true; break; } if (!f) { seen.push(v); if (seen.length > 60) break; } } Pr[c] = seen.length; }
      data = { D: D, Ly: Ly, Pr: Pr, cols: cols, KEEP: KEEP, d: d, full: !!q };
    }
    function orbit(mu, d) { var B = WA.bucket(mu, d), x = X0, s = 1; for (var i = 0; i < 600; i++) { var r = WA.trace(B, x, s); if (!r) return []; x = r.x; s = r.s; } var pts = []; for (var j = 0; j < 4; j++) { var q = []; var r2 = WA.trace(B, x, s, q); if (!r2) break; q.forEach(function (z, i2) { if (!(j && i2 === 0)) pts.push(z); }); x = r2.x; s = r2.s; } return pts; }
    var ctrl = [{ id: 'd', label: 'Basin parameter <i>d</i>', min: .3, max: .95, step: .01, val: d0, fmt: function (v) { return v.toFixed(2); } }];
    inst = U.build(host, {
      aspect: [1.1, .9], dur: 12, start: 1, controls: ctrl, label: (lyap ? 'Lyapunov plot' : 'Poincaré plot') + ' of the bucket-shaped basin against mu, with the basin and its attractor',
      onparam: function (st) { compute(st.d, false); clearTimeout(timer); timer = setTimeout(function () { compute(st.d, true); inst.draw(); }, 350); },
      ro: function (p, st) { if (!data) return 'computing…'; var mhi = mmax(st.d), mu = lerp(1, mhi, p), c = Math.min(data.cols - 1, Math.round(p * (data.cols - 1))); return '<i class="m">μ</i> = ' + mu.toFixed(3) + (lyap ? '  <i class="m">λ</i><sub>+</sub> = ' + (data.Ly[c] < 0 ? '−' : ' ') + Math.abs(data.Ly[c]).toFixed(3) : '  period ≈ ' + (data.Pr[c] >= 60 ? '>60' : pad(data.Pr[c], 2))); },
      draw: function (ctx, w, h, p, C, st) {
        if (!data || data.d !== st.d) { ctx.fillStyle = C.muted; ctx.font = '13px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Computing…', w / 2, h / 2); return; }
        var d = st.d, mhi = mmax(d), L = 58, R = 14, T = 14, plotH = Math.max(150, h * .6), box = { x: L, y: T, w: w - L - R, h: plotH - 52 };
        var fin = Array.prototype.filter.call(data.Ly, isFinite), yl = lyap ? [Math.min(-1.2, Math.floor(Math.min.apply(null, fin.concat([0])) * 2) / 2), .1] : [-1, 1];
        var ax = A(ctx, box, [1, mhi], yl, { xlab: '*μ*', ylab: lyap ? '*λ*_{+}' : '*x*', yt: lyap ? undefined : [-1, -.5, 0, .5, 1], yd: 1, xd: 1, nx: 6, fs: w < 420 ? 10.5 : 11.5 }, C);
        ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip(); var cols = data.cols, KEEP = data.KEEP, tot = cols * KEEP, lim;
        if (lyap) { lim = Math.floor(p * (cols - 1)) + 1; ctx.strokeStyle = C.c1; ctx.lineWidth = 1.5; ctx.beginPath(); var lastC = -1; for (var c = 0; c < lim; c++) { if (!isFinite(data.Ly[c])) continue; var X = ax.X(1 + (mhi - 1) * c / (cols - 1)), Y = ax.Y(data.Ly[c]); if (lastC === c - 1 && c) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); lastC = c; } ctx.stroke();
          if (p < 1 && lastC >= 0) { ctx.fillStyle = C.c2; ctx.beginPath(); ctx.arc(ax.X(1 + (mhi - 1) * lastC / (cols - 1)), ax.Y(data.Ly[lastC]), 3.6, 0, 6.2832); ctx.fill(); } }
        else { lim = Math.floor(p * tot); ctx.fillStyle = C.c1; var sz = Math.max(1, Math.min(1.7, box.w / cols * 1.2)); for (var n = 0; n < lim; n++) { var cc = (n / KEEP) | 0; ctx.fillRect(ax.X(1 + (mhi - 1) * cc / (cols - 1)), ax.Y(data.D[n]), sz, sz); }
          if (lim > 0 && lim < tot) { var c3 = ((lim - 1) / KEEP) | 0; ctx.fillStyle = C.c2; ctx.beginPath(); ctx.arc(ax.X(1 + (mhi - 1) * c3 / (cols - 1)), ax.Y(data.D[lim - 1]), 3.4, 0, 6.2832); ctx.fill(); } }
        ctx.restore();
        /* basin at the current mu */
        var mu = lerp(1, mhi, p), by0 = plotH + 16, avail = h - by0 - 52, sc = Math.min((w - 2 * L) / 2, Math.max(40, avail) / 1.05), bx = (w - 2 * sc) / 2, X2 = function (v) { return bx + (v + 1) * sc; }, Zp = function (v) { return by0 + (-v) * sc; };
        ctx.save(); ctx.strokeStyle = C.muted; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X2(-1), Zp(0)); ctx.lineTo(X2(1), Zp(0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath(); [[-1, 0], [-d, -mu * (1 - d)], [d, -mu * (1 - d)], [1, 0]].forEach(function (q, i) { if (i) ctx.lineTo(X2(q[0]), Zp(q[1])); else ctx.moveTo(X2(q[0]), Zp(q[1])); }); ctx.stroke();
        var pts = orbit(mu, d); if (pts.length > 1) { ctx.strokeStyle = C.c2; ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach(function (q, i) { if (i) ctx.lineTo(X2(q[0]), Zp(q[1])); else ctx.moveTo(X2(q[0]), Zp(q[1])); }); ctx.stroke(); }
        ctx.restore();
        U.wrap(ctx, 'Basin at the marked *μ* (*d* = ' + d.toFixed(2) + '); orange: four successive reflections of the attractor.', 14, Zp(-mu * (1 - d)) + 22, w - 28, C, 12.5);
      }
    });
    inst.stop(); setTimeout(function () { compute(d0, true); inst.draw(); }, 30);
    return inst;
  };
  var origBucket = REG.bucket;
  REG.bucket = function (host) { host.innerHTML = '<p class="wa-loading">Computing…</p>'; U.lazy(host, function () { setTimeout(function () { origBucket(host); }, 20); }); };

  /* ===== streamfunction of the rectangular basin (02a Figure 2) ===== */
  REG.stream = function (host) {
    var GW = 240, off = document.createElement('canvas'), octx = off.getContext('2d');
    var nodes = [[0, .55, 0, .55], [.25, 0, .45, .93], [.5, 1, 1, 1], [.75, 1, .8, .3], [1, .86, .15, .15]];
    function cmap(v) { var t = Math.max(0, Math.min(1, (v + 1) / 2)); for (var i = 0; i < 4; i++) if (t <= nodes[i + 1][0]) { var a = nodes[i], b = nodes[i + 1], f = (t - a[0]) / (b[0] - a[0]); return [255 * lerp(a[1], b[1], f), 255 * lerp(a[2], b[2], f), 255 * lerp(a[3], b[3], f)]; } return [219, 38, 38]; }
    var ctrl = [{ id: 'n', label: 'Horizontal modes <i>n</i>', min: 1, max: 8, step: 1, val: num(host, 'n', 3), fmt: function (v) { return v; } }, { id: 'm', label: 'Vertical modes <i>m</i>', min: 1, max: 4, step: 1, val: num(host, 'm', 1), fmt: function (v) { return v; } }];
    return U.build(host, {
      aspect: function (w, st) { var tau = 2 * st.m / st.n; return w / (30 + 52 + tau * (w - 56 - 78) / 2); }, dur: 8, start: 1, controls: ctrl, label: 'Streamfunction of the rectangular basin as colour, oscillating in time',
      ro: function (p, st) { return '<i class="m">τ</i> = 2<i class="m">m</i>/<i class="m">n</i> = ' + (2 * st.m / st.n).toFixed(3); },
      draw: function (ctx, w, h, p, C, st) {
        var n = st.n, m = st.m, tau = 2 * m / n, ph = Math.cos(2 * Math.PI * p), GH = Math.max(8, Math.round(GW * tau / 2)); off.width = GW; off.height = GH; var img = octx.createImageData(GW, GH), d = img.data;
        for (var j = 0; j < GH; j++) { var zp = -(j + .5) / GH; for (var i = 0; i < GW; i++) { var xp = (i + .5) / GW, v = Math.sin(n * Math.PI * xp) * Math.sin(m * Math.PI * zp) * ph, c = cmap(v), o = 4 * (j * GW + i); d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; } }
        octx.putImageData(img, 0, 0);
        var L = 56, R = 78, T = 30, B = 52, bw = w - L - R, sc = Math.min(bw / 2, (h - T - B) / tau), bwid = 2 * sc, bx = L + (bw - bwid) / 2, box = { x: bx, y: T, w: bwid, h: tau * sc };
        ctx.imageSmoothingEnabled = true; ctx.drawImage(off, box.x, box.y, box.w, box.h);
        var ax = A(ctx, box, [-1, 1], [-tau, 0], { xlab: '*x*', ylab: '*z*', xt: [-1, -.5, 0, .5, 1], yt: U.ticks(-tau, 0, 4), xd: 1, yd: 2, fs: w < 420 ? 10.5 : 11.5 }, C);
        ctx.save(); ctx.strokeStyle = C.ink; ctx.globalAlpha = .55; ctx.lineWidth = 1; for (var a = 1; a < n; a++) { var x = -1 + 2 * a / n; ctx.beginPath(); ctx.moveTo(ax.X(x), box.y); ctx.lineTo(ax.X(x), box.y + box.h); ctx.stroke(); } for (var b = 1; b < m; b++) { var z = -tau * b / m; ctx.beginPath(); ctx.moveTo(box.x, ax.Y(z)); ctx.lineTo(box.x + box.w, ax.Y(z)); ctx.stroke(); } ctx.restore();
        /* colour bar */
        var cbx = box.x + box.w + 22, cbw = 14, cbh = box.h, grad = ctx.createLinearGradient(0, box.y + cbh, 0, box.y); for (var q = 0; q <= 20; q++) { var cc = cmap(-1 + q / 10); grad.addColorStop(q / 20, 'rgb(' + cc.map(Math.round).join(',') + ')'); }
        ctx.fillStyle = grad; ctx.fillRect(cbx, box.y, cbw, cbh); ctx.strokeStyle = C.muted; ctx.strokeRect(cbx, box.y, cbw, cbh);
        [-1, -.5, 0, .5, 1].forEach(function (v) { var y = box.y + cbh * (1 - (v + 1) / 2); ctx.beginPath(); ctx.moveTo(cbx + cbw, y); ctx.lineTo(cbx + cbw + 4, y); ctx.stroke(); mt(ctx, M(v, v === 0 ? 0 : 1), cbx + cbw + 7, y, { size: 12, col: C.ink }); });
        mt(ctx, '*Ψ*/*Ψ*_{max}', cbx + cbw / 2 + 8, box.y - 12, { align: 'center', size: 13, col: C.ink });
      }
    });
  };

  /* ===== caustic streamfunction beside the experimental photograph (Module 23, stream-function panel) ===== */
  REG.caustic = function (host) {
    var GW = 190, GH = 142, XL = [-1.05, 1.05], ZL = [-1.55, .05];
    var nodes = [[0, .55, 0, .55], [.33, 0, .45, .93], [.67, 1, 1, 1], [1, .86, .15, .15]];
    function cmap(v) { var t = Math.max(0, Math.min(1, (v + 2) / 3)); for (var i = 0; i < 3; i++) if (t <= nodes[i + 1][0]) { var a = nodes[i], b = nodes[i + 1], f = (t - a[0]) / (b[0] - a[0]); return [255 * lerp(a[1], b[1], f), 255 * lerp(a[2], b[2], f), 255 * lerp(a[3], b[3], f)]; } return [219, 38, 38]; }
    var off = document.createElement('canvas'); off.width = GW; off.height = GH; var octx = off.getContext('2d'), img = octx.createImageData(GW, GH);
    var ctrl = [{ id: 'k', label: 'Wavenumber <i>k</i>', min: 6, max: 12, step: .1, val: 9, fmt: function (v) { return v.toFixed(1); } }, { id: 'att', label: 'Show the attractor loop', type: 'check', val: true }];
    var AX = [-.25, -1, -.25, .5, -.25], AZ = [0, -.75, -1.5, -.75, 0];
    return U.build(host, {
      title: 'Idealised caustic streamfunction <i>ψ</i>(<i>x</i>, <i>z</i>, <i>t</i>) — an analytical model, not the experiment',
      aspect: function (w) { return w / (12 + 52 + (w - 62) * 1.6 / 2.1); }, dur: 12, start: 0, controls: ctrl, label: 'Idealised caustic streamfunction in a trapezoidal tank, shown as colour',
      ro: function (p) { return '<i class="m">t</i> = ' + pad((p * 24).toFixed(1), 5); },
      draw: function (ctx, w, h, p, C, st) {
        var t = p * 24, k = st.k, d = img.data;
        for (var j = 0; j < GH; j++) { var z = ZL[1] - (ZL[1] - ZL[0]) * (j + .5) / GH; for (var i = 0; i < GW; i++) { var x = XL[0] + (XL[1] - XL[0]) * (i + .5) / GW, o = 4 * (j * GW + i);
          var inside = z <= 0 && x >= -1 && z >= -1.5 && (x <= 0 || z >= 1.5 * (x - 1)); if (!inside) { d[o + 3] = 0; continue; }
          var xi = x - z, eta = x + z, d1 = xi + .25, d2 = eta + 1.75, d3 = xi - 1.25, d4 = eta + .25;
          var wx = Math.min(x + 1, 1 - x), wz = Math.min(-z, 1.5 + z), taper = Math.max(0, Math.min(1, wx * wz * 10));
          var lobeR = 2.4 * Math.exp(-((x - .65) * (x - .65) + (z + .2) * (z + .2)) / .035) * Math.cos(.5 * t), lobeL = -2.4 * Math.exp(-((x + .65) * (x + .65) + (z + .2) * (z + .2)) / .035) * Math.cos(.5 * t);
          var core = .6 * Math.sin(1.5 * Math.PI * x - .5 * t) * Math.cos(1.5 * Math.PI * z / 1.5);
          var inter = -1.5 * Math.exp(-((x + .28) * (x + .28) + (z + .7) * (z + .7)) / .07) * Math.cos(.5 * t) + 1.5 * Math.exp(-((x - .18) * (x - .18) + (z + .7) * (z + .7)) / .07) * Math.sin(.5 * t) + 1.2 * Math.sin(4.5 * Math.PI * xi - t) * Math.cos(4.5 * Math.PI * eta + .5 * t);
          var shear = 2.5 * (Math.sin(k * Math.PI * d1 - t) * Math.exp(-50 * d1 * d1) + Math.sin(k * Math.PI * d2 - t) * Math.exp(-50 * d2 * d2) + Math.sin(k * Math.PI * d3 - t) * Math.exp(-50 * d3 * d3) + Math.sin(k * Math.PI * d4 - t) * Math.exp(-50 * d4 * d4));
          var occ = Math.exp(-20 * d1 * d1) + Math.exp(-20 * d2 * d2) + Math.exp(-20 * d3 * d3) + Math.exp(-20 * d4 * d4), mask = 1 - Math.min(.85, occ);
          var psi = (core + inter * mask + lobeR + lobeL + shear) * (.001 + .999 * taper), c = cmap(psi); d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; } }
        octx.putImageData(img, 0, 0);
        var L = 50, R = 12, T = 12, B = 52, bw = w - L - R, sc = Math.min(bw / (XL[1] - XL[0]), (h - T - B) / (ZL[1] - ZL[0])), bx = L + (bw - (XL[1] - XL[0]) * sc) / 2;
        var box = { x: bx, y: T, w: (XL[1] - XL[0]) * sc, h: (ZL[1] - ZL[0]) * sc }; ctx.imageSmoothingEnabled = true; ctx.drawImage(off, box.x, box.y, box.w, box.h);
        var ax = A(ctx, box, XL, ZL, { xlab: '*x*', ylab: '*z*', xt: [-1, -.5, 0, .5, 1], yt: [-1.5, -1, -.5, 0], xd: 1, yd: 1, fs: 11, yo: 38 }, C);
        if (st.att) { ctx.strokeStyle = C.ink; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); AX.forEach(function (x, i) { if (i) ctx.lineTo(ax.X(x), ax.Y(AZ[i])); else ctx.moveTo(ax.X(x), ax.Y(AZ[i])); }); ctx.stroke(); ctx.setLineDash([]); }
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(ax.X(-1), ax.Y(0)); ctx.lineTo(ax.X(-1), ax.Y(-1.5)); ctx.lineTo(ax.X(0), ax.Y(-1.5)); ctx.lineTo(ax.X(1), ax.Y(0)); ctx.stroke();
      }
    });
  };

  function init() { [].forEach.call(document.querySelectorAll('.wa[data-wa]'), function (el) { var f = REG[el.getAttribute('data-wa')]; if (f && !el._wa) { el._wa = 1; try { f(el); } catch (e) { if (window.console) console.error(e); } } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
