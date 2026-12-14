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
/* ---------- interface layer: canvas figures with play / scrub controls, theme aware ---------- */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var instances = [];
  function cssv(n, d) { var v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return v || d; }
  function colours() { return { ink: cssv('--ink', '#1c1917'), muted: cssv('--muted', '#57534e'), line: cssv('--line', '#e7e5e4'), surface: cssv('--surface', '#fff'), c1: cssv('--viz-1', '#0072b2'), c2: cssv('--viz-2', '#d55e00'), mark: cssv('--viz-mark', '#d55e00'), accent: cssv('--accent', '#1e3a8a') }; }
  function h(tag, cls, html, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (par) par.appendChild(e); return e; }
  function fmt(v, d) { return (Math.abs(v) < 5e-13 ? 0 : v).toFixed(d == null ? 2 : d); }
  function ticks(a, b, n) { var st = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(st))), f = st / p; st = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; var r = []; for (var v = Math.ceil(a / st - 1e-9) * st; v <= b + 1e-9; v += st) r.push(+v.toFixed(10)); return r; }
  /* axes: returns mapping helpers */
  function axes(ctx, box, xl, yl, o, C) {
    o = o || {}; var fs = o.fs || 11;
    var X = function (v) { return box.x + (v - xl[0]) / (xl[1] - xl[0]) * box.w; }, Y = function (v) { return box.y + box.h * (1 - (v - yl[0]) / (yl[1] - yl[0])); };
    ctx.save(); ctx.font = fs + 'px system-ui,sans-serif'; ctx.fillStyle = C.ink; ctx.strokeStyle = C.muted; ctx.lineWidth = 1;
    var xt = o.xt || ticks(xl[0], xl[1], o.nx || 6), yt = o.yt || ticks(yl[0], yl[1], o.ny || 5);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; xt.forEach(function (v) { var x = X(v); ctx.beginPath(); ctx.moveTo(x, box.y + box.h); ctx.lineTo(x, box.y + box.h + 4); ctx.stroke(); ctx.fillText(o.xf ? o.xf(v) : fmt(v, o.xd == null ? 2 : o.xd).replace(/\.?0+$/, function (m) { return m.indexOf('.') === 0 ? '' : m; }), x, box.y + box.h + 6); });
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; yt.forEach(function (v) { var y = Y(v); ctx.beginPath(); ctx.moveTo(box.x - 4, y); ctx.lineTo(box.x, y); ctx.stroke(); ctx.fillText(o.yf ? o.yf(v) : fmt(v, o.yd == null ? 2 : o.yd).replace(/\.?0+$/, function (m) { return m.indexOf('.') === 0 ? '' : m; }), box.x - 7, y); });
    ctx.strokeStyle = C.muted; ctx.strokeRect(box.x, box.y, box.w, box.h);
    ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    if (o.xlab) ctx.fillText(o.xlab, box.x + box.w / 2, box.y + box.h + fs + 10);
    if (o.ylab) { ctx.save(); ctx.translate(box.x - (o.yo || 38), box.y + box.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'bottom'; ctx.fillText(o.ylab, 0, 0); ctx.restore(); }
    if (o.title) { ctx.textBaseline = 'bottom'; ctx.font = '600 ' + fs + 'px system-ui,sans-serif'; ctx.fillText(o.title, box.x + box.w / 2, box.y - 4); }
    ctx.restore(); return { X: X, Y: Y };
  }
  function legend(ctx, items, x, y, C, fs) {
    ctx.save(); ctx.font = (fs || 11) + 'px system-ui,sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    items.forEach(function (it, i) { var yy = y + i * (fs || 11) * 1.5; ctx.strokeStyle = it.col; ctx.lineWidth = 2; ctx.setLineDash(it.dash || []); ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 22, yy); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = C.ink; ctx.fillText(it.name, x + 28, yy); });
    ctx.restore();
  }
  /* Build a figure. o = {aspect:[wide,narrow], dur:seconds, controls:[], draw(ctx,w,h,p,C,st), ro(p,st), onparam(st), lazy(fn), start:0..1} */
  function build(host, o) {
    host.innerHTML = '';
    var wrap = h('div', 'wa-box', null, host), cvw = h('div', 'wa-cv', null, wrap), cv = h('canvas', null, null, cvw); cv.setAttribute('role', 'img'); if (o.label) cv.setAttribute('aria-label', o.label);
    var ctl = h('div', 'wa-ctl', null, wrap), play = h('button', 'wa-play', '&#9654; Play', ctl), reset = h('button', 'wa-reset', 'Reset', ctl), sc = h('input', 'wa-scrub', null, ctl); sc.type = 'range'; sc.min = 0; sc.max = 1000; sc.value = 1000; sc.setAttribute('aria-label', o.scrubLabel || 'Time');
    var ro = h('output', 'wa-ro', '', ctl); play.type = reset.type = 'button';
    var extra = h('div', 'wa-params', null, wrap), st = { p: o.start == null ? 1 : o.start, playing: false }; (o.controls || []).forEach(function (c) {
      var lab = h('label', null, null, extra); lab.appendChild(document.createTextNode(c.label + ' ')); var out;
      if (c.type === 'check') { var cb = h('input', null, null, lab); cb.type = 'checkbox'; cb.checked = !!c.val; st[c.id] = !!c.val; cb.addEventListener('change', function () { st[c.id] = cb.checked; changed(); }); lab.insertBefore(cb, lab.firstChild); }
      else if (c.type === 'select') { var se = h('select', null, null, lab); c.options.forEach(function (op) { var oe = h('option', null, op[1], se); oe.value = op[0]; }); se.value = c.val; st[c.id] = c.val; se.addEventListener('change', function () { st[c.id] = se.value; changed(); }); }
      else { var r = h('input', null, null, lab); r.type = 'range'; r.min = c.min; r.max = c.max; r.step = c.step; r.value = c.val; st[c.id] = +c.val; out = h('output', 'wa-val', '', lab); var upd = function () { out.textContent = (c.fmt ? c.fmt(+r.value) : r.value); }; upd(); r.addEventListener('input', function () { st[c.id] = +r.value; upd(); changed(); }); }
    });
    var ctx = cv.getContext('2d'), W = 0, H = 0, last = 0, raf = 0, inst = { draw: draw, el: host };
    function size() { var w = Math.max(240, Math.floor(cvw.clientWidth || host.clientWidth || 600)); var a = w < 520 ? (o.aspect ? o.aspect[1] : 1) : (o.aspect ? o.aspect[0] : 1.6); var hh = Math.round(w / a); var dpr = Math.min(window.devicePixelRatio || 1, 3); if (w !== W || hh !== H || cv._d !== dpr) { W = w; H = hh; cv._d = dpr; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); } }
    function draw() { size(); ctx.clearRect(0, 0, W, H); var C = colours(); try { o.draw(ctx, W, H, st.p, C, st); } catch (e) { if (window.console) console.error(e); } ro.textContent = o.ro ? o.ro(st.p, st) : ''; sc.value = Math.round(st.p * 1000); }
    function changed() { if (o.onparam) o.onparam(st); draw(); }
    function tick(t) { if (!st.playing) return; var dt = Math.min((t - last) / 1000, .1); last = t; st.p = Math.min(1, st.p + dt / (o.dur || 8)); draw(); if (st.p >= 1) { stop(); } else raf = requestAnimationFrame(tick); }
    function stop() { st.playing = false; play.innerHTML = '&#9654; Play'; cancelAnimationFrame(raf); }
    play.addEventListener('click', function () { if (st.playing) { stop(); return; } if (st.p >= 1) st.p = 0; st.playing = true; play.innerHTML = '&#10073;&#10073; Pause'; last = performance.now(); raf = requestAnimationFrame(tick); });
    reset.addEventListener('click', function () { stop(); st.p = 0; draw(); });
    sc.addEventListener('input', function () { stop(); st.p = sc.value / 1000; draw(); });
    if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(cvw); else window.addEventListener('resize', draw);
    instances.push(inst); draw(); inst.st = st; inst.stop = stop; return inst;
  }
  new MutationObserver(function () { instances.forEach(function (i) { i.draw(); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); (mq.addEventListener ? mq.addEventListener('change', function () { instances.forEach(function (i) { i.draw(); }); }) : 0); }
  function lazy(host, fn) { if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '300px' }); io.observe(host); } else fn(); }
  window.WAUI = { build: build, axes: axes, legend: legend, ticks: ticks, fmt: fmt, lazy: lazy, h: h, reduce: reduce };
})();
/* ---------- figure components for papers 02 and 02b ---------- */
(function () {
  var U = window.WAUI, A = U.axes, REG = {};
  function num(el, k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }

  /* ===== cobweb of the bi-modal map (Figures 3, 4, 6, 7) ===== */
  REG.cobweb = function (host) {
    var sub = host.getAttribute('data-mode') === 'sub', both = host.getAttribute('data-dirs') === 'rl', tau0 = num(host, 'tau', .7), x00 = num(host, 'x0', 0), N0 = num(host, 'n', 4);
    function curve(tau, s) { var pts = [], n = 500; for (var i = 0; i <= n; i++) { var x = -1 + 2 * i / n, r = WA.stepP(x, s, tau); pts.push([x, r[0]]); } return pts; }
    var cache = {};
    function path(tau, x0, s0, N) { var V = [[x0, x0]], x = x0, s = s0; for (var i = 0; i < N; i++) { var r = WA.stepP(x, s, tau); V.push([x, r[0]]); V.push([r[0], r[0]]); x = r[0]; s = r[1]; } return V; }
    var ctrl = [{ id: 'tau', label: 'Depth τ', min: sub ? .2 : .5, max: sub ? .499 : 1, step: .001, val: tau0, fmt: function (v) { return v.toFixed(3); } }, { id: 'x0', label: 'x₀', min: -1, max: 1, step: .005, val: x00, fmt: function (v) { return v.toFixed(3); } }, { id: 'n', label: 'Iterates', min: 1, max: 60, step: 1, val: N0, fmt: function (v) { return v; } }];
    return U.build(host, {
      aspect: [1.45, 1], dur: 7, controls: ctrl, label: 'Cobweb diagram of the bi-modal map of successive surface intersections',
      ro: function (p, st) { var tot = st.n, k = Math.min(tot, Math.floor(p * tot + 1e-9)); return 'n = ' + String(k).padStart(2, ' ') + ' / ' + st.n; },
      draw: function (ctx, w, h, p, C, st) {
        var L = 52, R = 12, T = 14, B = 44, box = { x: L, y: T, w: w - L - R, h: h - T - B };
        var ax = A(ctx, box, [-1, 1], [-1, 1], { xlab: 'x', ylab: 'T(x, s)', xt: [-1, -.5, 0, .5, 1], yt: [-1, -.5, 0, .5, 1], xd: 1, yd: 1, fs: w < 420 ? 10 : 11 }, C);
        ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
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
        U.legend(ctx, both ? [{ col: C.c1, name: 'initially rightward' }, { col: C.c2, name: 'initially leftward', dash: [5, 4] }] : [{ col: C.c2, name: 'iterates, s₀ = +1' }], box.x + 8, box.y + 12, C, 11);
      }
    });
  };

  /* ===== rays in the parabolic basin (Figure 5) and bucket-shaped basin ===== */
  function rayPaths(B, x0, N) {
    return [[1, 'c1', []], [-1, 'c2', [5, 4]]].map(function (d) { var pts = [], x = x0, s = d[0], all = []; for (var i = 0; i < N; i++) { var seg = []; var r = WA.trace(B, x, s, seg); if (!r) break; seg.forEach(function (q, j) { if (!(i && j === 0)) all.push(q); }); x = r.x; s = r.s; } return { pts: all, col: d[1], dash: d[2], name: d[0] > 0 ? 'initially rightward' : 'initially leftward' }; });
  }
  REG.web = function (host) {
    var ctrl = [{ id: 'tau', label: 'Depth τ', min: .5, max: 1, step: .005, val: num(host, 'tau', .9), fmt: function (v) { return v.toFixed(3); } }, { id: 'x0', label: 'x₀', min: -1, max: 1, step: .01, val: num(host, 'x0', .15), fmt: function (v) { return v.toFixed(2); } }, { id: 'n', label: 'Surface reflections', min: 2, max: 60, step: 1, val: num(host, 'n', 30), fmt: function (v) { return v; } }];
    var cache = null, ck = '';
    return U.build(host, {
      aspect: [1.9, 1.15], dur: 14, controls: ctrl, label: 'Characteristics reflecting in a parabolic basin and contracting onto a limit cycle',
      ro: function (p, st) { var k = Math.min(st.n, Math.floor(p * st.n + 1e-9)); return 'reflection ' + String(k).padStart(2, ' ') + ' / ' + st.n; },
      draw: function (ctx, w, h, p, C, st) {
        var k = st.tau + '|' + st.x0 + '|' + st.n; if (k !== ck) { cache = rayPaths(WA.parabola(st.tau), st.x0, st.n); ck = k; }
        var L = 46, R = 12, T = 14, B = 46, bw = w - L - R, sc = Math.min(bw / 2, (h - T - B) / (st.tau + .06)), bx = L + (bw - 2 * sc) / 2, by = T + 6;
        var X = function (v) { return bx + (v + 1) * sc; }, Z = function (v) { return by - v * sc; };
        var box = { x: bx, y: by - 6, w: 2 * sc, h: (st.tau + .06) * sc };
        ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(-1), Z(0)); ctx.lineTo(X(1), Z(0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath(); for (var i = 0; i <= 200; i++) { var x = -1 + i / 100, z = -st.tau * (1 - x * x); if (i) ctx.lineTo(X(x), Z(z)); else ctx.moveTo(X(x), Z(z)); } ctx.stroke();
        ctx.fillStyle = C.ink; ctx.font = '11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; [-1, -.5, 0, .5, 1].forEach(function (v) { ctx.fillText(v === 0 ? '0' : v.toFixed(1).replace('-0.', '−0.').replace('-1.0', '−1'), X(v), Z(-st.tau) + 6); }); ctx.fillText('x', X(0), Z(-st.tau) + 22);
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; [0, -.4, -.8].filter(function (v) { return v >= -st.tau; }).forEach(function (v) { ctx.fillText(v === 0 ? '0' : '−0.' + (-v * 10), X(-1) - 6, Z(v)); }); ctx.save(); ctx.translate(X(-1) - 34, Z(-st.tau / 2)); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('z', 0, 0); ctx.restore();
        ctx.beginPath(); ctx.rect(X(-1) - 1, Z(0) - 3, 2 * sc + 2, (st.tau + .1) * sc); ctx.clip();
        cache.forEach(function (R) {
          var pts = R.pts, segs = pts.length - 1; if (segs < 1) return; var upto = p * segs; var col = C[R.col];
          var seglen = []; var tot = 0; for (var i = 0; i < segs; i++) { seglen.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])); tot += seglen[i]; }
          var target = p * tot, acc = 0, hx = pts[0][0], hz = pts[0][1]; ctx.lineWidth = 1.2; ctx.setLineDash(R.dash);
          for (var j = 0; j < segs; j++) { var f = Math.min(1, Math.max(0, (target - acc) / (seglen[j] || 1))); if (f <= 0) break; var ex = lerp(pts[j][0], pts[j + 1][0], f), ez = lerp(pts[j][1], pts[j + 1][1], f); var age = (target - acc) / tot; ctx.globalAlpha = .35 + .65 * Math.max(0, 1 - Math.max(0, (p - (acc / tot)) * 3)); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(X(pts[j][0]), Z(pts[j][1])); ctx.lineTo(X(ex), Z(ez)); ctx.stroke(); hx = ex; hz = ez; acc += seglen[j]; }
          ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(hx), Z(hz), 3.6, 0, 6.2832); ctx.fill();
        });
        ctx.restore(); ctx.fillStyle = C.surface; ctx.restore();
        U.legend(ctx, [{ col: C.c1, name: 'initially rightward' }, { col: C.c2, name: 'initially leftward', dash: [5, 4] }], X(-1) + 12, Z(-st.tau) - 26, C, 11);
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
    var zoom = host.getAttribute('data-mode') === 'zoom', LO9 = 2 / 3, HI9 = Math.sqrt(5) - 1.5, full = null;
    var inst;
    function get(lo, hi, cols, iters) { return poincare(lo, hi, cols, iters, 200, 0.123456789); }
    if (!zoom) full = get(.5, 1, 1600, 1100);
    var cache = null, ckey = '';
    inst = U.build(host, {
      aspect: [1.5, 1.05], dur: zoom ? 9 : 10, start: 1, label: zoom ? 'Poincaré plot zooming from the full range of tau to the window 2/3 to sqrt(5) minus 3/2' : 'Poincaré plot of the parabolic basin built up as tau increases',
      ro: function (p, st) { if (zoom) { var e = ease(p); return 'τ ∈ [' + lerp(.5, LO9, e).toFixed(3) + ', ' + lerp(1, HI9, e).toFixed(3) + ']'; } var t = lerp(.5, 1, p); var c = Math.min(full.cols - 1, Math.round(p * (full.cols - 1))); return 'τ = ' + t.toFixed(3) + '   period ≈ ' + (full.per[c] >= 60 ? '>60' : String(full.per[c]).padStart(2, ' ')); },
      draw: function (ctx, w, h, p, C, st) {
        var L = 56, R = 14, T = 14, B = 46, box = { x: L, y: T, w: w - L - R, h: h - T - B }, lo, hi, dat, e = ease(p);
        if (zoom) { lo = lerp(.5, LO9, e); hi = lerp(1, HI9, e); var moving = inst && inst.st.playing, cols = moving ? 420 : 1200, iters = moving ? 600 : 800; dat = get(lo, hi, cols, iters); }
        else { lo = .5; hi = 1; dat = full; }
        var ax = A(ctx, box, [lo, hi], [-1, 1], { xlab: 'τ', ylab: 'x', yt: [-1, -.5, 0, .5, 1], yd: 1, xd: zoom && e > .5 ? 3 : 2, nx: w < 420 ? 4 : 6, fs: w < 420 ? 10 : 11 }, C);
        ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip(); ctx.fillStyle = C.c1; var lim = zoom ? dat.cols : Math.floor(p * (dat.cols - 1)) + 1, sz = Math.max(1, Math.min(1.6, box.w / dat.cols * 1.1));
        for (var c = 0; c < lim; c++) { var px = ax.X(dat.lo + (dat.hi - dat.lo) * c / (dat.cols - 1)); for (var q = 0; q < dat.keep; q++) ctx.fillRect(px, ax.Y(dat.D[c * dat.keep + q]), sz, sz); }
        if (!zoom && p < 1) { var cx = ax.X(lerp(.5, 1, p)); ctx.strokeStyle = C.c2; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cx, box.y); ctx.lineTo(cx, box.y + box.h); ctx.stroke(); }
        ctx.restore();
      }
    });
    return inst;
  };

  /* ===== Lyapunov exponent, three nested windows (Module 15 of fluid-research) ===== */
  REG.lyap = function (host) {
    var only = host.getAttribute('data-panels'), LO9 = 2 / 3, HI9 = Math.sqrt(5) - 1.5;
    var P = [{ lo: .5, hi: 1, yl: [-1.3, .05], t0: 0, t1: .578, yt: [-1.2, -.9, -.6, -.3, 0], xd: 2, lab: '(a)' }, { lo: LO9, hi: HI9, yl: [-.6, .02], t0: .193, t1: .771, yt: [-.6, -.4, -.2, 0], xd: 3, lab: '(b)' }, { lo: .695, hi: .7012, yl: [-.25, .01], t0: .422, t1: 1, yt: [-.25, -.2, -.15, -.1, -.05, 0], xd: 4, lab: '(c)' }];
    if (only === 'b') { P = [P[1]]; P[0].t0 = 0; P[0].t1 = 1; P[0].lab = ''; }
    else if (only === 'a') { P = [P[0]]; P[0].t0 = 0; P[0].t1 = 1; P[0].lab = ''; }
    P.forEach(function (q) { q.t = []; q.y = []; for (var i = 0; i < 1000; i++) { var t = q.lo + (q.hi - q.lo) * i / 999; q.t.push(t); q.y.push(WA.lyapP(t, 600, 0.123456789)); } });
    return U.build(host, {
      aspect: [P.length > 1 ? 1.1 : 1.7, P.length > 1 ? .62 : 1.2], dur: P.length > 1 ? 14 : 8, start: 1, label: 'Lyapunov exponent against tau, revealed progressively',
      ro: function (p) { return 'reveal ' + String(Math.round(p * 100)).padStart(3, ' ') + '%'; },
      draw: function (ctx, w, h, p, C) {
        var n = P.length, L = 54, R = 14, gap = 40, T = 16, ph = (h - T - gap * (n - 1) - 40) / n;
        P.forEach(function (q, k) {
          var box = { x: L, y: T + k * (ph + gap), w: w - L - R, h: ph }, ax = A(ctx, box, [q.lo, q.hi], q.yl, { xlab: 'τ', ylab: 'λ₊', yt: q.yt, yd: 2, xd: q.xd, nx: w < 420 ? 4 : 5, fs: w < 420 ? 10 : 11 }, C);
          var f = ease((p - q.t0) / (q.t1 - q.t0)), idx = Math.floor(f * 999);
          ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
          var nx = P[k + 1]; if (nx && p > nx.t0) { ctx.strokeStyle = C.muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1; ctx.strokeRect(ax.X(nx.lo), box.y + 1, ax.X(nx.hi) - ax.X(nx.lo), box.h - 2); ctx.setLineDash([]); }
          if (idx >= 1) { ctx.strokeStyle = C.c1; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath(); for (var i = 0; i <= idx; i++) { var X = ax.X(q.t[i]), Y = ax.Y(q.y[i]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); if (f < 1) { ctx.fillStyle = C.c2; ctx.beginPath(); ctx.arc(ax.X(q.t[idx]), ax.Y(Math.max(q.y[idx], q.yl[0])), 3.6, 0, 6.2832); ctx.fill(); } }
          ctx.restore(); if (q.lab) { ctx.fillStyle = C.ink; ctx.font = '600 12px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(q.lab, box.x + 6, box.y + 4); }
        });
      }
    });
  };

  /* ===== bucket-shaped basin (02b Figures 1-6): sweep of mu with the basin and its orbit ===== */
  REG.bucket = function (host) {
    var d = num(host, 'd', .8), mlo = 1, mhi = Math.min(1 / (1 - d), num(host, 'mu-max', 1 / (1 - d))) - 1e-4, cols = num(host, 'cols', 300), kind = host.getAttribute('data-kind'), lyap = kind === 'lyap';
    var data = null, per = null, pending = false, inst;
    var ITER = 1100, KEEP = 200, X0 = .15;
    function compute() {
      var D = new Float32Array(cols * KEEP), Ly = new Float32Array(cols), Pr = new Uint8Array(cols);
      for (var c = 0; c < cols; c++) { var mu = mlo + (mhi - mlo) * c / (cols - 1), B = WA.bucket(mu, d);
        if (lyap) { Ly[c] = WA.lyapGeneric(B, ITER, X0); continue; }
        var x = X0, s = 1; for (var i = 0; i < ITER; i++) { var r = WA.trace(B, x, s); if (!r) break; x = r.x; s = r.s; if (i >= ITER - KEEP) D[c * KEEP + i - (ITER - KEEP)] = x; }
        var seen = []; for (var q = 0; q < KEEP; q++) { var v = D[c * KEEP + q], f = false; for (var m = 0; m < seen.length; m++) if (Math.abs(seen[m] - v) < 1e-5) { f = true; break; } if (!f) { seen.push(v); if (seen.length > 60) break; } } Pr[c] = seen.length; }
      data = { D: D, Ly: Ly, Pr: Pr };
    }
    function orbit(mu) { var B = WA.bucket(mu, d), x = X0, s = 1; for (var i = 0; i < 600; i++) { var r = WA.trace(B, x, s); if (!r) return []; x = r.x; s = r.s; } var out = [], pts = []; var seg = []; for (var j = 0; j < 4; j++) { var q = []; var r2 = WA.trace(B, x, s, q); if (!r2) break; q.forEach(function (z, i2) { if (!(j && i2 === 0)) pts.push(z); }); x = r2.x; s = r2.s; } return pts; }
    inst = U.build(host, {
      aspect: [1.15, .85], dur: 10, start: 1, label: (lyap ? 'Lyapunov plot' : 'Poincaré plot') + ' of the bucket-shaped basin against mu, with the basin and its attractor',
      ro: function (p) { var mu = lerp(mlo, mhi, p); if (!data) return 'computing…'; var c = Math.min(cols - 1, Math.round(p * (cols - 1))); return 'μ = ' + mu.toFixed(3) + (lyap ? '   λ₊ = ' + (data.Ly[c] < 0 ? '−' : '') + Math.abs(data.Ly[c]).toFixed(3) : '   period ≈ ' + (data.Pr[c] >= 60 ? '>60' : String(data.Pr[c]).padStart(2, ' '))); },
      draw: function (ctx, w, h, p, C, st) {
        if (!data) { ctx.fillStyle = C.muted; ctx.font = '13px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Computing…', w / 2, h / 2); return; }
        var L = 56, R = 14, T = 14, plotH = h * .62 - T, box = { x: L, y: T, w: w - L - R, h: plotH - 40 };
        var yl = lyap ? [Math.min(-1.2, Math.floor(Math.min.apply(null, Array.prototype.filter.call(data.Ly, isFinite)) * 2) / 2), .1] : [-1, 1];
        var ax = A(ctx, box, [mlo, mhi], yl, { xlab: 'μ', ylab: lyap ? 'λ₊' : 'x', yt: lyap ? undefined : [-1, -.5, 0, .5, 1], yd: 1, xd: 1, nx: 6, fs: w < 420 ? 10 : 11 }, C);
        ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip(); var lim = Math.floor(p * (cols - 1)) + 1;
        if (lyap) { ctx.strokeStyle = C.c1; ctx.lineWidth = 1.5; ctx.beginPath(); for (var c = 0; c < lim; c++) { if (!isFinite(data.Ly[c])) continue; var X = ax.X(mlo + (mhi - mlo) * c / (cols - 1)), Y = ax.Y(data.Ly[c]); if (c && isFinite(data.Ly[c - 1])) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); }
        else { ctx.fillStyle = C.c1; var sz = Math.max(1, Math.min(1.7, box.w / cols * 1.2)); for (var c2 = 0; c2 < lim; c2++) { var px = ax.X(mlo + (mhi - mlo) * c2 / (cols - 1)); for (var q = 0; q < KEEP; q++) ctx.fillRect(px, ax.Y(data.D[c2 * KEEP + q]), sz, sz); } }
        var cx = ax.X(lerp(mlo, mhi, p)); ctx.strokeStyle = C.c2; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(cx, box.y); ctx.lineTo(cx, box.y + box.h); ctx.stroke(); ctx.restore();
        /* basin sketch at the current mu */
        var mu = lerp(mlo, mhi, p), B = WA.bucket(mu, d), by0 = h * .62 + 18, avail = h - by0 - 8, sc = Math.min((w - 2 * L) / 2, avail / 1.05), bx = (w - 2 * sc) / 2;
        var X2 = function (v) { return bx + (v + 1) * sc; }, Z2 = function (v) { return by0 - v * sc * 0 + (v) * sc * -1 * -1 - 0; };
        var Zp = function (v) { return by0 + (-v) * sc; };
        ctx.save(); ctx.strokeStyle = C.muted; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X2(-1), Zp(0)); ctx.lineTo(X2(1), Zp(0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath(); [[-1, 0], [-d, -mu * (1 - d)], [d, -mu * (1 - d)], [1, 0]].forEach(function (q, i) { if (i) ctx.lineTo(X2(q[0]), Zp(q[1])); else ctx.moveTo(X2(q[0]), Zp(q[1])); }); ctx.stroke();
        var pts = orbit(mu); if (pts.length > 1) { ctx.strokeStyle = C.c2; ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach(function (q, i) { if (i) ctx.lineTo(X2(q[0]), Zp(q[1])); else ctx.moveTo(X2(q[0]), Zp(q[1])); }); ctx.stroke(); }
        ctx.fillStyle = C.muted; ctx.font = '11px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('basin at the marked μ (d = ' + d + '); orange: 4 reflections', bx, Zp(-mu * (1 - d)) + 6);
        ctx.restore();
      }
    });
    setTimeout(function () { compute(); inst.draw(); }, 30);
    return inst;
  };
  var origBucket = REG.bucket;
  REG.bucket = function (host) { host.innerHTML = '<p class="wa-loading">Computing…</p>'; U.lazy(host, function () { setTimeout(function () { origBucket(host); }, 20); }); };

  /* ===== caustic streamfunction beside the experimental photograph (Module 23, stream-function panel) ===== */
  REG.caustic = function (host) {
    var GW = 190, GH = 142, XL = [-1.05, 1.05], ZL = [-1.55, .05];
    var nodes = [[0, .55, 0, .55], [.33, 0, .45, .93], [.67, 1, 1, 1], [1, .86, .15, .15]];
    function cmap(v) { var t = (v + 2) / 3; t = Math.max(0, Math.min(1, t)); for (var i = 0; i < 3; i++) if (t <= nodes[i + 1][0]) { var a = nodes[i], b = nodes[i + 1], f = (t - a[0]) / (b[0] - a[0]); return [255 * lerp(a[1], b[1], f), 255 * lerp(a[2], b[2], f), 255 * lerp(a[3], b[3], f)]; } return [219, 38, 38]; }
    var off = document.createElement('canvas'); off.width = GW; off.height = GH; var octx = off.getContext('2d'), img = octx.createImageData(GW, GH);
    var ctrl = [{ id: 'k', label: 'Wavenumber k', min: 6, max: 12, step: .1, val: 9, fmt: function (v) { return v.toFixed(1); } }, { id: 'att', label: 'Show the attractor loop', type: 'check', val: true }];
    var AX = [-.25, -1, -.25, .5, -.25], AZ = [0, -.75, -1.5, -.75, 0];
    return U.build(host, {
      aspect: [1.3, 1.1], dur: 12, start: 0, controls: ctrl, label: 'Idealised caustic streamfunction in a trapezoidal tank, shown as colour',
      ro: function (p) { return 't = ' + (p * 24).toFixed(1).padStart(5, ' '); },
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
        var L = 44, R = 10, T = 12, B = 44, bw = w - L - R, sc = Math.min(bw / (XL[1] - XL[0]), (h - T - B) / (ZL[1] - ZL[0])), bx = L + (bw - (XL[1] - XL[0]) * sc) / 2, by = T;
        var box = { x: bx, y: by, w: (XL[1] - XL[0]) * sc, h: (ZL[1] - ZL[0]) * sc }; ctx.imageSmoothingEnabled = true; ctx.drawImage(off, box.x, box.y, box.w, box.h);
        var ax = A(ctx, box, XL, ZL, { xlab: 'x', ylab: 'z', xt: [-1, -.5, 0, .5, 1], yt: [-1.5, -1, -.5, 0], xd: 1, yd: 1, fs: 11, yo: 34 }, C);
        if (st.att) { ctx.strokeStyle = C.ink; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); AX.forEach(function (x, i) { if (i) ctx.lineTo(ax.X(x), ax.Y(AZ[i])); else ctx.moveTo(ax.X(x), ax.Y(AZ[i])); }); ctx.stroke(); ctx.setLineDash([]); }
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(ax.X(-1), ax.Y(0)); ctx.lineTo(ax.X(-1), ax.Y(-1.5)); ctx.lineTo(ax.X(0), ax.Y(-1.5)); ctx.lineTo(ax.X(1), ax.Y(0)); ctx.stroke();
      }
    });
  };

  function init() { [].forEach.call(document.querySelectorAll('.wa[data-wa]'), function (el) { var f = REG[el.getAttribute('data-wa')]; if (f && !el._wa) { el._wa = 1; try { f(el); } catch (e) { if (window.console) console.error(e); } } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
