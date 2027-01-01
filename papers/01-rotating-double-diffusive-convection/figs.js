/* Paper 01 interactive figures (figs.js).
   Every curve is computed here from the paper's own equations: the quartic dispersion relation (86)/(185), the stationary onset (91)/(92)/(148)
   and the oscillatory condition (132)/(133)/(150) (a1^2 - a3 a2 a1 + a3^2 a0 = 0, quadratic in Ra). No data are digitised.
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
    xt.forEach(function (v) { el('line', { x1: X(v), x2: X(v), y1: H - m.b, y2: H - m.b + 4, 'class': 'ax' }, svg); if (o.xlabels !== false) el('text', { x: X(v), y: H - m.b + 16, 'text-anchor': 'middle', 'font-size': 11, 'class': 'tk' }, svg, o.xfmt ? o.xfmt(v / xs) : fmtN(v / xs)); });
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

  /* (86): coefficients for unscaled Ra, Rs, Ta, wavenumber kH^2 = k2 */
  function co87(Ra, Rs, Ta, Pr, tau, k2) {
    var K = k2 + PI2;
    return [(2 * Pr + tau + 1) * K,
      K * K * (Pr * Pr + 2 * Pr + tau * (2 * Pr + 1)) + k2 / K * (Rs - Ra) * Pr + PI2 / K * Pr * Pr * Ta,
      Math.pow(K, 3) * (Pr * Pr + tau * (Pr * Pr + 2 * Pr)) + k2 * (Rs - Ra) * Pr * Pr + k2 * (Rs - tau * Ra) * Pr + PI2 * (1 + tau) * Pr * Pr * Ta,
      K * (k2 * (Rs - tau * Ra) * Pr * Pr + PI2 * Pr * Pr * tau * Ta + Math.pow(K, 3) * Pr * Pr * tau)];
  }
  function stat(k2, Rs, Ta, tau) { return (Math.pow(k2 + PI2, 3) + PI2 * Ta) / k2 + Rs / tau; }          /* (91) */
  function osc(k2, Rs, Ta, Pr, tau) {                                                                      /* smallest valid root of (133): need a1>0 so that sigma^2=a1/a3>0 */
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
  /* One floating tooltip for all interactive figures, outside clipped plot containers. */
  var floatingTip = null, floatingOwner = null, tipObserver = null;
  function hideFloatingTip() {
    if (floatingTip) floatingTip.hidden = true;
    floatingOwner = null;
  }
  function showFloatingTip(owner, txt, x, y) {
    if (!floatingTip) {
      floatingTip = document.createElement('div');
      floatingTip.className = 'p1-floating-tip';
      floatingTip.setAttribute('role', 'tooltip');
      document.body.appendChild(floatingTip);
      window.addEventListener('scroll', hideFloatingTip, true);
      window.addEventListener('resize', hideFloatingTip);
      document.addEventListener('pointerdown', function (e) {
        if (floatingOwner && !floatingOwner.parentNode.contains(e.target)) hideFloatingTip();
      });
    }
    if (tipObserver) tipObserver.disconnect();
    floatingOwner = owner;
    floatingTip.textContent = txt;
    floatingTip.hidden = false;
    var vv = window.visualViewport;
    var left = vv ? vv.offsetLeft : 0, top = vv ? vv.offsetTop : 0;
    var right = left + (vv ? vv.width : document.documentElement.clientWidth);
    var bottom = top + (vv ? vv.height : document.documentElement.clientHeight);
    var margin = 8, gap = 12;
    floatingTip.style.maxWidth = Math.max(0, right - left - 2 * margin) + 'px';
    var q = floatingTip.getBoundingClientRect();
    var tx = x + gap, ty = y - q.height - gap;
    if (tx + q.width > right - margin) tx = x - q.width - gap;
    if (ty < top + margin) ty = y + gap;
    tx = Math.max(left + margin, Math.min(tx, right - margin - q.width));
    ty = Math.max(top + margin, Math.min(ty, bottom - margin - q.height));
    floatingTip.style.left = tx + 'px';
    floatingTip.style.top = ty + 'px';

    tipObserver = new MutationObserver(function () {
      if (!owner.isConnected || !owner.firstChild) {
        if (floatingOwner === owner) hideFloatingTip();
      }
    });
    tipObserver.observe(owner, { childList: true });
    var svg = owner.ownerSVGElement;
    if (svg && !svg.__floatingTipLeave) {
      svg.__floatingTipLeave = true;
      svg.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'mouse' && floatingOwner && floatingOwner.ownerSVGElement === svg) hideFloatingTip();
      });
    }
  }

  function make(root, S) {
    var D = S.compute ? S.compute() : null, p = S.def == null ? 1 : S.def, mode = 0, view = 0, vb = [], playing = false, raf = 0, last = 0, W, geo, gax, g, svgEl, p0 = 0, t0play = 0;
    root.innerHTML = ''; root.classList.add('p1');
    var modern = !S.legacy, axKey = '', legKey = ''; /* S.legacy keeps Figure 9 exactly as it was */
    if (modern) root.classList.add('p1v');
    if (S.heading) h('p', 'p1-head', mtHTML(S.heading), root);
    var ctl = h('div', 'p1-ctl', null, root), play = h('button', null, 'Play \u25b6', ctl), rs = h('input', null, null, ctl), rst = h('button', null, 'Reset', ctl), lab = h('span', 'p1-rl', '', ctl), mb = [];
    play.type = rst.type = 'button'; rs.type = 'range'; rs.min = 0; rs.max = 1000; rs.value = 1000; rs.setAttribute('aria-label', S.sliderLabel || 'sweep parameter');
    if (S.modes) { var mw = h('div', 'p1-modes', null, root); mw.setAttribute('role', 'group'); mw.setAttribute('aria-label', 'curve style'); S.modes.forEach(function (t, i) { var b = h('button', null, t, mw); b.type = 'button'; b.addEventListener('click', function () { mode = i; draw(); }); mb.push(b); }); }
    if (S.alts) { var vw = h('div', 'p1-modes p1-views', null, root); vw.setAttribute('role', 'group'); vw.setAttribute('aria-label', 'alternative view'); h('span', 'p1-vl', 'View:', vw); ['Standard'].concat(S.alts).forEach(function (t, i) { var b = h('button', null, t, vw); b.type = 'button'; b.addEventListener('click', function () { view = i; draw(); }); vb.push(b); }); }
    if (S.chips) {
      var cw = h('div', 'p1-modes p1-chips', null, root); cw.setAttribute('role', 'group'); cw.setAttribute('aria-label', 'curves shown'); h('span', 'p1-vl', S.chips.label, cw);
      var cb = [];
      (function mk() { S.chips.items().forEach(function (it, i) { var b = h('button', null, '<svg width="12" height="12" aria-hidden="true"><circle class="f-' + it.cls + '" cx="6" cy="6" r="5"/></svg><span>' + it.t + '</span>', cw); b.type = 'button'; b.setAttribute('aria-pressed', it.on ? 'true' : 'false'); b.addEventListener('click', function () { if (!S.chips.toggle(i)) return; cb.forEach(function (x, j) { x.setAttribute('aria-pressed', S.chips.items()[j].on ? 'true' : 'false'); }); draw(); }); cb.push(b); }); })();
      var ba = h('button', null, 'All', cw); ba.type = 'button'; ba.addEventListener('click', function () { S.chips.all(true); cb.forEach(function (x) { x.setAttribute('aria-pressed', 'true'); }); draw(); });
    }
    if (S.legend) h('div', 'p1-leg c', S.legend, root);
    var legEl = null;
    /* the legend above the chart is removed; its entries become the key inside the notes below the chart */
    /* fixed set of legend entries for the whole sweep; only the swatch colour may follow its line */
    var keyKey = '';
    function keyLegend(items) {
      var k = items.map(function (i) { return i.c + (i.dash ? 'd' : '') + i.t + (i.brk ? 'b' : ''); }).join('|');
      if (k === keyKey) return; keyKey = k; keyEl.innerHTML = '';
      items.forEach(function (i) {
        var s = h('span', 'ki' + (i.brk ? ' brk' : ''), null, keyEl); s.setAttribute('role', 'listitem');
        var b = h('b', 'sw ' + i.c + (i.dash ? ' dash' : ''), null, s); b.setAttribute('aria-hidden', 'true');
        h('em', null, i.t, s);
      });
    }
    function setLegend() {
      if (keyEl && S.key) keyLegend(S.key(p, D));
      if (!legEl) return; var items = S.legendAt(p, D), key = items.map(function (i) { return i.t; }).join('|');
      if (key !== legKey) { legKey = key; legEl.innerHTML = ''; items.forEach(function (i) { if (i.brk) h('div', 'brk', null, legEl).setAttribute('aria-hidden', 'true'); var s = h('span', 'li', null, legEl); s.setAttribute('role', 'listitem'); h('b', 'sw', null, s).setAttribute('aria-hidden', 'true'); h('em', null, i.t, s); }); }
      items.forEach(function (i, n) { var b = legEl.querySelectorAll('.sw')[n], c = 'sw ' + i.c + (i.dash ? ' dash' : ''); if (b.className !== c) b.className = c; });
    }
    var pui = [];
    function paramControls() {
      /* one row per parameter: label, slider and number input, kept in sync; laid out to wrap on phones */
      var box = h('div', 'p1-params', null, root); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'parameters');
      S.params.forEach(function (P) {
        var row = h('label', 'p1-param', null, box), lg = !!P.log;
        h('span', 'p1-pl', P.label, row);
        var rg = h('input', null, null, row), num = h('input', null, null, row);
        rg.type = 'range'; num.type = 'number'; num.inputMode = 'decimal';
        var lo = P.min, hi = P.max;
        if (lg) { rg.min = 0; rg.max = 1000; rg.step = 1; } else { rg.min = lo; rg.max = hi; rg.step = P.step || 'any'; }
        num.min = lo; num.max = hi; num.step = 'any';
        rg.setAttribute('aria-label', P.name + ' slider'); num.setAttribute('aria-label', P.name);
        function toSlider(v) { return lg ? Math.round(1000 * Math.log(v / lo) / Math.log(hi / lo)) : v; }
        function fromSlider(v) { return lg ? lo * Math.pow(hi / lo, v / 1000) : +v; }
        function show(v) { rg.value = toSlider(v); num.value = +(+v).toPrecision(4); }
        function commit(v, fromNum) {
          if (!isFinite(v)) { show(P.get()); return; }
          v = Math.max(lo, Math.min(hi, v));
          P.set(v); show(v); if (fromNum) num.value = +(+v).toPrecision(6);
          changed();
        }
        rg.addEventListener('input', function () { commit(fromSlider(rg.value)); });
        num.addEventListener('change', function () { commit(parseFloat(num.value), true); });
        num.addEventListener('keydown', function (e) { if (e.key === 'Enter') { commit(parseFloat(num.value), true); } });
        pui.push({ P: P, show: show }); show(P.get());
      });
    }
    function syncParams() { pui.forEach(function (u) { u.show(u.P.get()); }); }
    function changed() {
      stop();
      if (S.recompute) { S.recompute(); D = S.compute ? S.compute() : null; }
      axKey = ''; legKey = ''; keyKey = '';
      build();
    }
    if (S.params) paramControls();
    var host = h('div', null, null, root), read = h('div', 'p1-read', '', root);
    var noteEl = null, keyEl = null;
    if (S.note || S.key) { noteEl = h('p', 'p1-note', null, root); if (S.key) { keyEl = h('span', 'p1-key', null, noteEl); keyEl.setAttribute('role', 'list'); keyEl.setAttribute('aria-label', 'key'); } if (S.note) h('span', 'p1-notetxt', S.note, noteEl); }
    var panels = [];
    function build() {
      W = Math.max(290, Math.min(660, root.clientWidth || 600)); var narrow = W < 470, Hh = Math.round(W * (S.aspect || (narrow ? .78 : .62))), m = narrow ? { l: 46, r: 10, t: 10, b: 38 } : { l: 52, r: 14, t: 12, b: 42 };
      axKey = ''; host.innerHTML = ''; panels = [];
      if (!S.split) {
        svgEl = el('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': S.title || S.heading }, host);
        geo = { W: W, H: Hh, m: m, narrow: narrow, clip: clipRect(svgEl, m, W, Hh) }; gax = el('g', {}, svgEl); g = el('g', {}, svgEl); gtip = el('g', { 'class': 'tip' }, svgEl); svgEl.addEventListener('pointerdown', tipAt); svgEl.addEventListener('pointermove', function (e) { if (e.buttons || e.pointerType === 'mouse') tipAt(e); });
        panels.push({ svg: svgEl, geo: geo, gax: gax, g: g, gtip: gtip, axKey: '' });
      } else {
        /* two stacked subplots, each its own svg with the same width and styling */
        S.split.forEach(function (pn, pi) {
          var sub = h('div', 'p1-sub', pn.title, host), sv = el('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': pn.title }, host);
          var ge = { W: W, H: Hh, m: m, narrow: narrow, clip: clipRect(sv, m, W, Hh), panel: pi, kind: pn.kind };
          var ga = el('g', {}, sv), gg = el('g', {}, sv), gt = el('g', { 'class': 'tip' }, sv);
          sv.addEventListener('pointerdown', tipAt); sv.addEventListener('pointermove', function (e) { if (e.buttons || e.pointerType === 'mouse') tipAt(e); });
          panels.push({ svg: sv, geo: ge, gax: ga, g: gg, gtip: gt, axKey: '' });
        });
        svgEl = panels[0].svg; geo = panels[0].geo; gax = panels[0].gax; g = panels[0].g; gtip = panels[0].gtip;
      }
      reserve(); draw();
    }
    var gtip = null;
    function defName(c) { return { k: 'stationary', r: 'oscillatory' }[c.replace(/^c-/, '')] || c; }
    function tipAt(ev) {
      /* tap or drag on a curve: reveal its name and the value under the finger */
      var pn = panels.filter(function (q) { return q.svg === ev.currentTarget; })[0] || panels[0]; if (!pn) return;
      var svgEl = pn.svg, geo = pn.geo, g = pn.g, gtip = pn.gtip;
      if (!gtip || !geo.X) return; if (playing) stop();
      var r = svgEl.getBoundingClientRect(), sc = geo.W / r.width, px = (ev.clientX - r.left) * sc, py = (ev.clientY - r.top) * sc, m = geo.m, best = null;
      gtip.textContent = '';
      if (px < m.l - 4 || px > geo.W - m.r + 4 || py < m.t - 4 || py > geo.H - m.b + 4) { hideFloatingTip(); return; }
      g.querySelectorAll('path.ln').forEach(function (pa) {
        if (/ghost/.test(pa.getAttribute('class'))) return; var len; try { len = pa.getTotalLength(); } catch (e) { return; } if (!(len > 0) || !isFinite(len)) return;
        var stp = Math.max(2, len / 900), cls = (pa.getAttribute('class').match(/c-\w+/) || ['c-k'])[0];
        for (var l = 0; l <= len; l += stp) { var q; try { q = pa.getPointAtLength(l); } catch (e) { return; } if (q.x < m.l || q.x > geo.W - m.r || q.y < m.t || q.y > geo.H - m.b) continue; var d = Math.hypot(q.x - px, q.y - py); if (d < 26 && (!best || d < best.d)) best = { d: d, x: q.x, y: q.y, cls: cls }; }
      });
      if (!best) { hideFloatingTip(); return; }
      var xr = geo.xr, yr = geo.yr, x0 = geo.X(xr[0]), x1 = geo.X(xr[1]), y0 = geo.Y(yr[0]), y1 = geo.Y(yr[1]);
      var xv = xr[0] + (best.x - x0) / (x1 - x0) * (xr[1] - xr[0]), yv = yr[0] + (best.y - y0) / (y1 - y0) * (yr[1] - yr[0]);
      function f(v) { var a = Math.abs(v); return a !== 0 && (a >= 1e5 || a < 1e-3) ? v.toExponential(3) : String(+v.toPrecision(4)); }
      var ytxt = geo.yfmt ? geo.yfmt(yv) : f(yv), txt = 'x = ' + f(xv) + ', y = ' + ytxt;
      el('circle', { cx: best.x, cy: best.y, r: 6, 'class': 'tipc' }, gtip);
      showFloatingTip(gtip, txt, ev.clientX, ev.clientY);
    }
    /* readout lines are coloured to match the curves they describe (update22) */
    function setRead(txt, pp) {
      var cl = S.readCls ? S.readCls(pp, D) : null; if (!cl) { read.textContent = txt; return; }
      if (modern) { /* text keeps its own theme colour; only a swatch carries the line colour */
        var html = txt.split('\n').map(function (l, i) { var e = l.replace(/&/g, '&amp;').replace(/</g, '&lt;'); return cl[i] ? '<b class="rsw ' + cl[i] + '" aria-hidden="true"></b>' + e : e; }).join('\n');
        if (read.__h !== html) { read.__h = html; read.innerHTML = html; } return;
      }
      read.innerHTML = txt.split('\n').map(function (l, i) { var e = l.replace(/&/g, '&amp;').replace(/</g, '&lt;'); return cl[i] ? '<span class="' + cl[i] + '">' + e + '</span>' : e; }).join('\n');
    }
    function reserve() {
      /* reserve the height of the longest readout over the whole sweep so nothing below the chart moves during playback */
      if (!S.readout) return; var keep = read.textContent, mx = 0; read.style.minHeight = '0';
      for (var i = 0; i <= 40; i++) { read.textContent = S.readout(i / 40, D); mx = Math.max(mx, read.offsetHeight); }
      read.textContent = keep; read.__h = null; read.style.minHeight = (modern ? mx + 2 : mx) + 'px';
    }
    function draw() {
      p = Math.max(0, Math.min(1, p || 0));
      panels.forEach(function (pn) { drawPanel(pn); });
      rs.value = Math.round(p * 1000); lab.textContent = S.label(p, D); setRead(S.readout ? S.readout(p, D) : '', p); setLegend();
      mb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); }); vb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === view ? 'true' : 'false'); });
    }
    function drawPanel(pn) {
      var gax = pn.gax, g = pn.g, geo = pn.geo, gtip = pn.gtip;
      if (!modern) while (gax.firstChild) gax.removeChild(gax.firstChild); while (g.firstChild) g.removeChild(g.firstChild);
      var vc = view && S.vcfg ? S.vcfg(view, p, D) : {}, xr = vc.xr || S.xr, yr = vc.yr || (S.dyn ? S.dyn(p, D, geo.kind) : S.yr), ys = vc.yr ? vc.ys : S.ys, yl = vc.yl || S.yl;
      if (S.split && S.dynPanel) yr = S.dynPanel(geo.kind, p, D);
      if (!vc.yr && S.dyn && S.dynUnit) { var e = Math.floor(Math.log10(yr[1])); ys = Math.pow(10, e); yl = S.yl + (e ? ' (\u00d710' + sup(e) + ')' : ''); }
      var a, nk = modern ? [xr, yr, ys, yl, vc.xl, vc.xs].join('|') : '';
      if (modern && nk === pn.axKey) a = gax.__a; else { if (modern) while (gax.firstChild) gax.removeChild(gax.firstChild); a = axes(gax, W, geo.H, geo.m, xr, yr, vc.xt || S.xt || nice(xr[0], xr[1], 6), (vc.yt || S.yt || nice(yr[0], yr[1], 6)).filter(function (v) { return v >= yr[0] - 1e-9 && v <= yr[1] + 1e-9; }), { xl: vc.xl || S.xl, yl: yl, xs: vc.xs !== undefined ? vc.xs : S.xs, ys: ys, yfmt: vc.yr ? vc.yfmt : S.yfmt, xfmt: S.xfmt }); pn.axKey = nk; gax.__a = a; } geo.X = a.X; geo.Y = a.Y; geo.yr = yr; geo.xr = xr; geo.yfmt = vc.yr ? vc.yfmt : S.yfmt; if (gtip) gtip.textContent = '';
      geo.playing = playing; S.paint(g, geo, p, D, mode, view);
    }
    function stop() { var was = playing; playing = false; cancelAnimationFrame(raf); play.textContent = 'Play \u25b6'; if (was && geo) draw(); }
    function tick(ts) { if (!playing) return; var dt = Math.max(0, Math.min(60, ts - last)); last = ts; if (S.durOf) p = p0 + (ts - t0play) / S.durOf(); else if (modern) p = Math.max(p0, p0 + (ts - t0play) / (S.dur || 7000)); else p += dt / (S.dur || 7000); if (p >= 1) { p = 1; stop(); return; } draw(); raf = requestAnimationFrame(tick); }
    function start() { if (p >= 1) p = 0; p0 = p; t0play = performance.now(); playing = true; play.textContent = 'Pause \u275a\u275a'; last = performance.now(); raf = requestAnimationFrame(tick); }
    play.addEventListener('click', function () { playing ? stop() : start(); });
    rs.addEventListener('input', function () { stop(); p = rs.value / 1000; draw(); });
    rst.addEventListener('click', function () {
      stop(); p = S.def == null ? 1 : S.def; mode = 0; view = 0;
      if (S.resetParams) { S.resetParams(); if (S.recompute) { S.recompute(); D = S.compute ? S.compute() : null; } syncParams(); axKey = ''; legKey = ''; keyKey = ''; build(); }
      else draw();
      if (!reduce) start(); /* replay the original animation from its beginning */
    });
    build(); watchWidth(root, function () { build(); });
    onVisible(root, function () { if (!reduce) { p = 0; start(); } });
  }
  function leg(items) { return items.map(function (i) { return '<span><b class="' + (i.dot ? 'dot ' : 'sw ') + i.c + '"></b><em class="' + i.c + '">' + i.t + '</em></span>'; }).join(''); }
  /* Liang-Barsky clip of one segment to a pixel box; returns null when fully outside */
  function clipSeg(x0, y0, x1, y1, box) {
    var t0 = 0, t1 = 1, dx = x1 - x0, dy = y1 - y0;
    var p = [-dx, dx, -dy, dy], q = [x0 - box[0], box[2] - x0, y0 - box[1], box[3] - y0];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; }
      else { var t = q[i] / p[i]; if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; } }
    }
    return [x0 + t0 * dx, y0 + t0 * dy, x0 + t1 * dx, y0 + t1 * dy, t0, t1];
  }
  /* path of pts clipped to the plot frame (plus a small margin). Curves such as Ra ~ 1/kH^2 near kH = 0
     reach pixel coordinates of 1e13 and more; left unclipped those overflow the rasteriser and the
     stroke disappears or leaks outside the frame. */
  function pathClip(pts, X, Y, geo) {
    var m = geo.m, box = [m.l - 2, m.t - 2, geo.W - m.r + 2, geo.H - m.b + 2], d = '', prev = null, penEnd = false;
    for (var i = 0; i < pts.length; i++) {
      var v = pts[i];
      if (v == null || !isFinite(v[1]) || !isFinite(v[0])) { prev = null; penEnd = false; continue; }
      var cur = [X(v[0]), Y(v[1])];
      if (!isFinite(cur[0]) || !isFinite(cur[1])) { prev = null; penEnd = false; continue; }
      if (prev) {
        var c = clipSeg(prev[0], prev[1], cur[0], cur[1], box);
        if (c) {
          if (!(penEnd && c[4] === 0)) d += 'M' + c[0].toFixed(1) + ' ' + c[1].toFixed(1);
          d += 'L' + c[2].toFixed(1) + ' ' + c[3].toFixed(1);
          penEnd = c[5] === 1;
        } else penEnd = false;
      }
      prev = cur;
    }
    return d;
  }
  function pathOf(pts, X, Y, upto) { var d = '', pen = false; for (var i = 0; i < pts.length && i <= upto; i++) { var v = pts[i]; if (v == null || !isFinite(v[1])) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(v[0]).toFixed(1) + ' ' + Y(v[1]).toFixed(1); pen = true; } return d; }
  function niceMax(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), f = v / e; return (f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * e; }
  /* direct on-chart labels: items {x, y, t, c, a} in pixel coordinates; nudged apart vertically and kept inside the plot frame */
  function ann(g, geo, items) {
    /* labels appear only while the figure is at rest (paused, scrubbed or finished) and are placed in open space, clear of every drawn curve and marker */
    return; /* update22: inline plot labels removed; names live in the colour-matched legend below the chart and in the tap-to-reveal tooltip */
    if (geo.playing || !items.length) return;
    var m = geo.m, L = m.l + 3, R = geo.W - m.r - 3, T = m.t + 4, B = geo.H - m.b - 3, ob = [], placed = [];
    g.querySelectorAll('path').forEach(function (pa) { var len; try { len = pa.getTotalLength(); } catch (e) { return; } if (!(len > 0) || !isFinite(len)) return; var stp = Math.max(3, len / 900); for (var l = 0; l <= len; l += stp) { var q; try { q = pa.getPointAtLength(l); } catch (e) { return; } if (q.x >= L - 6 && q.x <= R + 6 && q.y >= T - 6 && q.y <= B + 6) ob.push(q); } });
    g.querySelectorAll('line').forEach(function (ln) { var x1 = +ln.getAttribute('x1'), x2 = +ln.getAttribute('x2'), y1 = +ln.getAttribute('y1'), y2 = +ln.getAttribute('y2'); if (![x1, x2, y1, y2].every(isFinite)) return; for (var t = 0; t <= 1; t += .01) ob.push({ x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1) }); });
    g.querySelectorAll('circle').forEach(function (c) { var cx = +c.getAttribute('cx'), cy = +c.getAttribute('cy'), r = +c.getAttribute('r') || 4; for (var a = 0; a < 6.3; a += 1.05) ob.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }); ob.push({ x: cx, y: cy }); });
    function hits(x0, x1, y0, y1) { var n = 0; for (var i = 0; i < ob.length; i++) { var q = ob[i]; if (q.x > x0 - 4 && q.x < x1 + 4 && q.y > y0 - 4 && q.y < y1 + 4) n++; } return n; }
    function overlaps(x0, x1, y0, y1) { return placed.some(function (q) { return q.x0 < x1 + 4 && x0 < q.x1 + 4 && q.y0 < y1 + 2 && y0 < q.y1 + 2; }); }
    var order = items.slice().sort(function (a, b) { return a.y - b.y; });
    order.forEach(function (it) {
      var w = it.t.length * 7.0 + 4, best = null;
      for (var r = 0; r <= 150 && !(best && best.n === 0); r += (r < 30 ? 8 : 14)) {
        for (var k = 0; k < (r ? 16 : 1); k++) {
          var ang = k * Math.PI / 8, ex = it.x + r * Math.cos(ang), ey = it.y + r * Math.sin(ang);
          [it.a || 'start', (it.a === 'end' ? 'start' : 'end')].forEach(function (an) {
            var x0 = an === 'end' ? ex - w : ex, x1 = x0 + w, y0 = ey - 11, y1 = ey + 3;
            if (x0 < L || x1 > R || y0 < T || y1 > B || overlaps(x0, x1, y0, y1)) return;
            var n = hits(x0, x1, y0, y1), sc = n * 1000 + r + (an === it.a ? 0 : 6);
            if (!best || sc < best.sc) best = { sc: sc, n: n, x0: x0, y: ey, x1: x1, y0: y0, y1: y1 };
          });
        }
      }
      if (!best) return;
      placed.push(best);
      var tx = el('text', { x: best.x0, y: best.y, 'class': 'dl f-' + it.c }, g); tx.textContent = it.t;
    });
  }
  function ease(t) { return t * t * (3 - 2 * t); }

  /* ---------------- Figures 1-3: stability boundary in the (Rs', Ra') plane ---------------- */
  var CLS = ['k', 'r', 'g', 'b'], CNAME = ['zero growth rate, other roots stable', 'zero growth rate, an unstable root present', 'two real and two complex roots, growth rate non-zero', 'all roots real'];
  function boundary(root, o) {
    var Pr = o.Pr, tau = o.tau, Ta = o.Ta || 0, quartic = !o.cubic, nl = quartic ? 3 : 2;
    var DEF = { Pr: Pr, tau: tau, Ta: Ta }, ranges = {};
    function setParam(k) { return function (v) { if (k === 'Pr') Pr = v; else if (k === 'tau') tau = v; else Ta = v; memo = {}; memoX = null; }; }
    function getParam(k) { return function () { return k === 'Pr' ? Pr : k === 'tau' ? tau : Ta; }; }
    var PARAMS = [
      { name: 'Prandtl number Pr', label: '<i>Pr</i>', min: 0.05, max: 20, log: true, get: getParam('Pr'), set: setParam('Pr') },
      { name: 'diffusivity ratio tau', label: '<i>τ</i>', min: 0.01, max: 1, log: true, get: getParam('tau'), set: setParam('tau') }];
    if (!o.cubic && o.Ta) PARAMS.push({ name: 'Taylor number Ta prime', label: '<i>Ta</i>′', min: 1e3, max: 1e7, log: true, get: getParam('Ta'), set: setParam('Ta') });
    function isDefault() { return Pr === DEF.Pr && tau === DEF.tau && Ta === DEF.Ta; }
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
    var LN = o.cubic ? ['stationary line', 'oscillatory line'] : ['stationary line', 'oscillatory line 1', 'oscillatory line 2'];
    var memo = {}, memoX = null;
    function pointAt(k, Rs) { if (Rs !== memoX) { memoX = Rs; memo = {}; } if (k in memo) return memo[k]; var Ra = linesAt(Rs)[k]; if (Ra == null) return (memo[k] = null); var rts = polyRoots(polyAt(Ra, Rs)); return (memo[k] = { x: Rs, y: Ra, c: classify(rts), mr: maxRe(rts) }); }
    make(root, {
      heading: o.heading, title: o.title, xr: o.xr, yr: o.yr, xs: o.xs, ys: o.ys, xl: '*Rs*\u2032' + (o.xs ? ' (\u00d710' + sup(Math.round(Math.log10(o.xs))) + ')' : ''), yl: '*Ra*\u2032' + (o.ys ? ' (\u00d710' + sup(Math.round(Math.log10(o.ys))) + ')' : ''), sliderLabel: 'Rs prime', dur: 7500,
      params: PARAMS,
      resetParams: function () { Pr = DEF.Pr; tau = DEF.tau; Ta = DEF.Ta; memo = {}; memoX = null; },
      recompute: function () {},
      key: function (p, D) {
        /* the key lives in the notes: one marker per line drawn (its swatch follows that line's colour at the sweep position), then every colour class that occurs */
        var xc = o.xr[0] + (o.xr[1] - o.xr[0]) * p, out = [];
        for (var k = 0; k < nl; k++) { var pt = pointAt(k, xc); if (pt) D.last[k] = pt.c; out.push({ c: CLS[D.last[k]], t: LN[k] }); }
        var seen = {}; D.L.forEach(function (ln) { ln.forEach(function (q) { seen[q.c] = 1; }); }); seen[0] = 1;
        return out.concat([0, 1, 2, 3].filter(function (c) { return seen[c]; }).map(function (c) { return { c: CLS[c], t: CNAME[c], brk: !c }; }));
      },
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
        var seen = {}; L.forEach(function (ln) { ln.forEach(function (q) { if (q.y >= o.yr[0] && q.y <= o.yr[1]) seen[q.c] = 1; }); });
        seen[0] = 1; /* the white (dark theme) / black (light themes) line always has an entry */
        var key = [0, 1, 2, 3].filter(function (c) { return seen[c]; }).map(function (c) { return { c: CLS[c], t: CNAME[c], brk: !c }; });
        return { L: L, key: key, seen: seen, last: L.map(function (ln) { return ln.length ? ln[0].c : 0; }) };
      },
      label: function (p) { return 'Rs\u2032 = ' + sci(o.xr[0] + (o.xr[1] - o.xr[0]) * p, 3); },
      nameOf: function (c) { var i = CLS.indexOf(c.replace('c-', '')); return CNAME[i] || c; },
      alts: [], /* Figures 1-3: keep the Standard view button only */
      vcfg: function (v, p, D) { var a = []; D.L.forEach(function (ln, li) { if (li) ln.forEach(function (q) { var d = Math.abs(q.y - (1 + Ta + q.x / tau)); if (isFinite(d)) a.push(d); }); }); a.sort(function (x, y) { return x - y; }); var h = a.length ? a[Math.floor(a.length * .9)] * 1.3 : 1; h = niceMax(Math.max(h, 1e-6)); return { yr: [-h, h], ys: o.ys, yl: '(*Ra*\u2032 \u2212 *Ra*\u2032_{stat})' + (o.ys ? ' (\u00d710' + sup(Math.round(Math.log10(o.ys))) + ')' : '') }; },
      paint: function (g, geo, p, D, mode, view) {
        var xc = o.xr[0] + (o.xr[1] - o.xr[0]) * p, X = geo.X, ends = [], Y0 = geo.Y, YY = function (x, y) { return view ? Y0(y - (1 + Ta + x / tau)) : Y0(y); };
        if (view) { el('line', { x1: geo.m.l, x2: geo.W - geo.m.r, y1: Y0(0), y2: Y0(0), 'class': 'base' }, g); }
        var segs = {}; D.L.forEach(function (line, li) {
          for (var i = 1; i < line.length; i++) { var a = line[i - 1], b = line[i]; if (Math.abs(b.x - a.x) > (o.xr[1] - o.xr[0]) / 150 && !(b.x > a.x)) continue; if (b.x - a.x > (o.xr[1] - o.xr[0]) / 40) continue; if (a.x > xc) break; var bx = b.x, by = b.y; if (bx > xc) { var t = (xc - a.x) / (bx - a.x || 1); bx = xc; by = a.y + t * (b.y - a.y); } var c = b.c; var sa = X(a.x).toFixed(2) + ' ' + YY(a.x, a.y).toFixed(2), sb = X(bx).toFixed(2) + ' ' + YY(bx, by).toFixed(2); (segs[c] = segs[c] || []).push((ends[c] === sa ? '' : 'M' + sa) + 'L' + sb); ends[c] = sb; }
        });
        [3, 2, 0, 1].forEach(function (cl) { if (segs[cl]) el('path', { d: segs[cl].join(''), 'class': 'ln c-' + CLS[cl], 'clip-path': geo.clip }, g); });
        return;
        for (var k = 0; k < nl; k++) { var pt = pointAt(k, xc); if (!pt) continue; var cx = Math.max(geo.m.l + 5, Math.min(geo.W - geo.m.r - 5, X(pt.x))), cy = Math.max(geo.m.t + 5, Math.min(geo.H - geo.m.b - 5, YY(pt.x, pt.y))); if (!isFinite(cy)) continue; }
        var NM = ['zero growth rate, other roots stable', 'zero growth rate, unstable root present', 'complex roots, non-zero growth rate', 'all roots real'], pool = [[], [], [], []], items = [];
        D.L.forEach(function (ln) { for (var i = 1; i < ln.length; i++) { var b = ln[i]; if (b.x <= xc && !b.j) { var yy = YY(b.x, b.y); if (yy > geo.m.t + 4 && yy < geo.H - geo.m.b - 4) pool[b.c].push(b); } } });
        pool.forEach(function (arr, cl) { if (arr.length < 10) return; var b = arr[Math.floor(arr.length / 2)], px = X(b.x), py = YY(b.x, b.y), right = px > (geo.m.l + geo.W - geo.m.r) / 2; items.push({ x: px + (right ? -8 : 8), y: py + (cl === 3 ? 16 : -9), t: NM[cl], c: CLS[cl], a: right ? 'end' : 'start' }); });
        if (view) items.push({ x: geo.m.l + 8, y: Y0(0) - 6, t: 'stationary line (baseline)', c: 'k', a: 'start' });
        ann(g, geo, items);
      },
      readout: function (p) { var xc = o.xr[0] + (o.xr[1] - o.xr[0]) * p, names = o.cubic ? ['stationary line', 'oscillatory line'] : ['stationary line', 'oscillatory line 1', 'oscillatory line 2']; var out = []; for (var k = 0; k < nl; k++) { var pt = pointAt(k, xc); out.push(pt ? names[k] + ': Ra\u2032 = ' + sci(pt.y, 4) + ' \u2192 ' + CNAME[pt.c] : names[k] + ': no real solution'); } return out.join('\n'); }
    });
  }

  /* ---------------- Figures 4 and 7: Ra against kH, stationary and oscillatory, as Ta increases (continuous in log Ta) ---------------- */
  function kHsweep(root, o) {
    var Pr = 0.025, tau = 0.1, Rs = o.Rs, LAD = [10, 1e2, 5e2, 1e3, 2e3, 5e3, 1e4, 3e4, 1e5, 3e5, 1e6], KK = [], NT = 320, k, i;
    var DEF = { Pr: Pr, tau: tau, Rs: Rs };
    var PARAMS = [
      { name: 'solute Rayleigh number Rs', label: '<i>Rs</i>', min: 0, max: 2e4, step: 50, get: function () { return Rs; }, set: function (v) { Rs = v; } },
      { name: 'Prandtl number Pr', label: '<i>Pr</i>', min: 0.005, max: 5, log: true, get: function () { return Pr; }, set: function (v) { Pr = v; } },
      { name: 'diffusivity ratio tau', label: '<i>τ</i>', min: 0.01, max: 1, log: true, get: function () { return tau; }, set: function (v) { tau = v; } }];
    function isDefault() { return Pr === DEF.Pr && tau === DEF.tau && Rs === DEF.Rs; }
    /* dense k_H grid, finest at small k_H where the curves bend most sharply */
    for (i = 0; i <= 160; i++) KK.push(0.1 * Math.pow(40, i / 160));
    for (i = 1; i <= 280; i++) KK.push(4 + 14 * i / 280);
    function O(kh, Ta) { return osc(kh * kh, Rs, Ta, Pr, tau); }
    function edge(a, b, Ta) { for (var n = 0; n < 18; n++) { var m = (a + b) / 2; if (O(m, Ta) == null) b = m; else a = m; } return [a, O(a, Ta)]; }
    function curves(Ta) {
      var s = [], c = [], prev = null;
      for (var n = 0; n < KK.length; n++) {
        var kh = KK[n], v = O(kh, Ta); s.push([kh, stat(kh * kh, Rs, Ta, tau)]);
        if (n && (v == null) !== (prev == null)) { if (v == null) { c.push(edge(KK[n - 1], kh, Ta)); c.push(null); } else c.push(edge(kh, KK[n - 1], Ta)); }
        c.push(v == null ? null : [kh, v]); prev = v;
      }
      return { s: s, o: c };
    }
    function mins(Ta) { return { s: minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, .3, 80, 500), o: minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, .3, 80, 500) }; }
    /* continuous asinh sweep from Ta = 0 (nearly linear near zero, logarithmic above), sampled densely on the same scale */
    var T0 = 20, UMAX = Math.asinh(1e6 / T0);
    function TaOf(p) { return p <= 0 ? 0 : p >= 1 ? 1e6 : T0 * Math.sinh(p * UMAX); }
    var GT = []; for (i = 0; i <= NT; i++) GT.push(TaOf(i / NT));
    var cache = { p: -1 };
    function live(p) { if (cache.p !== p) { var T = TaOf(p); cache = { p: p, c: curves(T), m: mins(T) }; } return cache; }
    function invalidate() { cache = { p: -1 }; }
    function keyFor(kind) {
      var out = [];
      if (kind !== 'o') { out.push({ c: 'k', t: 'stationary onset' }); out.push({ c: 'k', dash: !!o.dashed, t: 'stationary onset at earlier <i>Ta</i>' }); }
      if (kind !== 's') { out.push({ c: 'r', t: 'oscillatory onset' }); out.push({ c: 'r', t: 'oscillatory onset at earlier <i>Ta</i> (thinner, fading with age)' }); }
      return out;
    }
    make(root, {
      heading: o.heading, title: o.title, xr: [0, 18], yr: [0, 1e5], ys: 1e4, dyn: function (p, D) { var u = p * NT, i0 = Math.min(NT - 1, Math.floor(u)), f = u - i0, top = 0; ['s', 'o'].forEach(function (k) { var A = D.M[i0][k], B = D.M[i0 + 1][k]; if (A && B) top = Math.max(top, A.Ra + (B.Ra - A.Ra) * f); }); return [0, niceMax(Math.max(2e4, top * 1.5))]; }, xl: '*k*_{H}', yl: '*Ra* (\u00d710\u2074)', sliderLabel: 'Taylor number', dur: 11000,
      params: PARAMS, recompute: invalidate,
      resetParams: function () { Pr = DEF.Pr; tau = DEF.tau; Rs = DEF.Rs; invalidate(); },
      split: [{ kind: 's', title: 'Stationary onset' }, { kind: 'o', title: 'Oscillatory onset' }],
      dynPanel: function (kind, p, D) {
        if (!isDefault() && D.top && D.top[kind] > 0) return [0, niceMax(D.top[kind] * 1.15)];
        var u = p * NT, i0 = Math.min(NT - 1, Math.floor(u)), f = u - i0, top = 0;
        [kind].forEach(function (k) { var A = D.M[i0][k], B = D.M[i0 + 1][k]; if (A && B) top = Math.max(top, A.Ra + (B.Ra - A.Ra) * f); });
        return [0, niceMax(Math.max(2e4, top * 1.5))];
      },
      key: function () { return keyFor(); },
      note: 'Pr = 0.025 and \u03c4 = 0.1, the values of Tables 1 and 2; the curves are (91) (stationary) and the lower valid root of (133) (oscillatory, where <i>a</i>\u2081 > 0). <i>Ta</i> increases continuously from 0, slowly at first and then on a logarithmic scale, and each curve is recomputed from the equations at the current <i>Ta</i>. Thin curves are the Taylor numbers of the original figure already passed.',
      compute: function () {
        var lad = LAD.map(curves), top = { s: 0, o: 0 };
        lad.forEach(function (cc) { ['s', 'o'].forEach(function (k) { cc[k].forEach(function (q) { if (q && q[0] >= 0 && q[0] <= 18 && isFinite(q[1])) top[k] = Math.max(top[k], q[1]); }); }); });
        GT.forEach(function (T) { var cc = curves(T); ['s', 'o'].forEach(function (k) { cc[k].forEach(function (q) { if (q && q[0] >= 0 && q[0] <= 18 && isFinite(q[1])) top[k] = Math.max(top[k], q[1]); }); }); });
        return { M: GT.map(mins), lad: lad, top: top };
      },
      label: function (p) { return 'Ta = ' + sci(TaOf(p), 3); },
      alts: [],
      paint: function (g, geo, p, D) {
        var T = TaOf(p), c = live(p).c, nv = LAD.filter(function (x) { return x <= T; }).length, kind = geo.kind;
        LAD.forEach(function (Tl, i) { if (Tl <= T) { var cc = D.lad[i], op = (.3 + .6 * (i + 1) / Math.max(1, nv)).toFixed(2), ds = pathClip(cc.s, geo.X, geo.Y, geo), dO = pathClip(cc.o, geo.X, geo.Y, geo);
          if (kind !== 'o' && ds) el('path', { d: ds, 'class': 'ln c-k ghost gh-s', 'clip-path': geo.clip, style: 'stroke-opacity:' + op }, g);
          if (kind !== 's' && dO) el('path', { d: dO, 'class': 'ln c-r ghost gh-o', 'clip-path': geo.clip, style: 'stroke-opacity:' + op }, g); } });
        if (kind !== 'o') { var dS = pathClip(c.s, geo.X, geo.Y, geo); if (dS) el('path', { d: dS, 'class': 'ln c-k', 'clip-path': geo.clip }, g); }
        if (kind !== 's') { var d = pathClip(c.o, geo.X, geo.Y, geo); if (d) el('path', { d: d, 'class': 'ln c-r', 'clip-path': geo.clip }, g); }
      },
      readCls: function () { return ['k', 'r']; },
      readout: function (p) { var m = live(p).m, r = function (k) { var A = m[k]; return A ? sci(A.Ra, 4) + ' at k_H = ' + A.k.toFixed(2) : 'none'; }; return 'stationary: Ra\u1d9c = ' + r('s') + '\noscillatory: Ra\u1d9c = ' + r('o'); }
    });
  }

  /* ---------------- Figures 5, 6 and 8: critical values against Ta ---------------- */
  function critical(root, o) {
    var Pr = 0.025, tau = 0.1, Rs = o.Rs, dense = [], dots = [], j;
    var DEF = { Pr: Pr, tau: tau, Rs: Rs };
    var PARAMS = [
      { name: 'solute Rayleigh number Rs', label: '<i>Rs</i>', min: 0, max: 5e4, step: 100, get: function () { return Rs; }, set: function (v) { Rs = v; } },
      { name: 'Prandtl number Pr', label: '<i>Pr</i>', min: 0.005, max: 5, log: true, get: function () { return Pr; }, set: function (v) { Pr = v; } },
      { name: 'diffusivity ratio tau', label: '<i>τ</i>', min: 0.01, max: 1, log: true, get: function () { return tau; }, set: function (v) { tau = v; } }];
    function isDefault() { return Pr === DEF.Pr && tau === DEF.tau && Rs === DEF.Rs; }
    function one(Ta) { var s = minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, .3, 3000, 3000), oo = minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, .3, 3000, 3000);
      /* an oscillatory solution only counts as the onset if it is not an isolated far-away branch (Ra_o more than 20 times the stationary onset) */
      var bad = oo && s && oo.Ra > 20 * s.Ra; return { Ta: Ta, lt: Math.log(Ta), s: s, o: bad ? null : oo, bad: bad ? oo : null }; }
    var Yv = o.y === 'k' ? function (r) { return Math.log10(r.k); } : function (r) { return Math.log(r.Ra); };
    var firstOsc, x0, xt, ltMax = Math.log(1e13), ltMin;
    function resample() {
      dense = [];
      for (j = 20; j <= 260; j++) dense.push(one(Math.pow(10, j / 20)));
      firstOsc = Infinity; dense.forEach(function (q) { if (q.o && q.s && q.o.Ra <= 1.3 * q.s.Ra && q.lt < firstOsc) firstOsc = q.lt; });
      if (!isFinite(firstOsc)) firstOsc = Math.log(1e3);
      x0 = Math.floor(firstOsc * 2) / 2;
      /* Figure 6: the x-axis starts at Ta = 450 (ln Ta = 6.109) so the jump at the start of the oscillatory curve is left out */
      if (o.xStart) x0 = Math.log(o.xStart);
      xt = [x0]; for (var xq = Math.ceil(x0 / 5) * 5; xq <= 30; xq += 5) if (xq - x0 > 1) xt.push(xq);
      var extra = []; for (j = 0; j < dense.length - 1; j++) { var q0 = dense[j]; if (q0.lt < firstOsc - 1e-9 || q0.lt > firstOsc + 6 * Math.LN10) continue; var nsub = q0.lt < firstOsc + 1.5 * Math.LN10 ? 5 : 2; for (var s2 = 1; s2 < nsub; s2++) extra.push(one(Math.exp(q0.lt + (dense[j + 1].lt - q0.lt) * s2 / nsub))); }
      dense = dense.concat(extra).sort(function (a, b) { return a.lt - b.lt; });
      ltMin = firstOsc;
      /* Figure 6: the sweep itself also starts at Ta = 450, so playback begins at the left edge of the axis */
      if (o.xStart && Math.log(o.xStart) > ltMin) ltMin = Math.log(o.xStart);
    }
    resample();
    function polyline(arr, key, upto, X, Y) { var d = '', pen = false, pq = null; for (var n = 0; n < arr.length; n++) { var q = arr[n], r = q[key]; if (q.lt > upto) { if (pen && r) { var t = (upto - pq.lt) / (q.lt - pq.lt), y0 = Yv(pq[key]); d += 'L' + X(upto).toFixed(2) + ' ' + Y(y0 + (Yv(r) - y0) * t).toFixed(2); } break; } if (!r || q.lt < firstOsc - 1e-9) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(q.lt).toFixed(2) + ' ' + Y(Yv(r)).toFixed(2); pen = true; pq = q; } return d; }
    var LEG = [{ c: 'k', t: 'stationary onset' }, { c: 'r', t: 'oscillatory onset' }];
    function cur(p) { return ltMin + p * (ltMax - ltMin); }
    make(root, {
      heading: o.heading, title: o.title, get xr() { return [x0, 30]; }, get xt() { return xt; }, yr: o.y === 'k' ? [0, 1.8] : o.yr, yt: o.y === 'k' ? [Math.log10(.5), 0, Math.log10(2), Math.log10(5), 1, Math.log10(20), Math.log10(50)] : undefined, yfmt: o.y === 'k' ? function (v) { return String(Math.round(Math.pow(10, v) * 10) / 10); } : undefined, dyn: o.y === 'k' ? function (p) { var lo = 9, hi = -9, up = cur(p); dense.forEach(function (q) { [q.s, q.o].forEach(function (r, i) { if (r && q.lt >= firstOsc - 1e-9) { var v = Math.log10(r.k); lo = Math.min(lo, v); if (q.lt <= up) hi = Math.max(hi, v); } }); }); hi = Math.max(hi, lo + .3); return [Math.floor((lo - .05) * 10) / 10, Math.ceil((hi + .08) * 10) / 10]; } : null, xl: 'ln(*Ta*)', yl: o.y === 'k' ? '*k*_{H,c}' : 'ln(*Ra*_{c})', sliderLabel: 'Taylor number', dur: 8000, aspect: .6, modes: ['Smooth curve'], xfmt: o.xStart ? function (v) { return String(Math.round(v * 100) / 100); } : undefined,
      params: PARAMS, recompute: resample,
      resetParams: function () { Pr = DEF.Pr; tau = DEF.tau; Rs = DEF.Rs; resample(); },
      key: function () { return LEG; },
      note: o.note,
      label: function (p) { return 'Ta = ' + sci(Math.exp(cur(p)), 2); },
      alts: [],
      paint: function (g, geo, p) {
        var up = cur(p);
        [['s', 'k'], ['o', 'r']].forEach(function (a) { var d = polyline(dense, a[0], up, geo.X, geo.Y); if (d) el('path', { d: d, 'class': 'ln c-' + a[1], 'clip-path': geo.clip }, g); });
      },
      readCls: function () { return [null, 'k', 'r']; },
      readout: function (p) { var up = cur(p), q = dense[0]; dense.forEach(function (d) { if (d.lt <= up) q = d; }); var f = function (r, bad) { return r ? 'Ra\u1d9c = ' + sci(r.Ra, 4) + ', k_Hc = ' + r.k.toFixed(2) : bad ? 'none (only an isolated branch at k_H = ' + bad.k.toFixed(0) + ', Ra = ' + sci(bad.Ra, 2) + ')' : 'none'; }; return 'ln Ta = ' + q.lt.toFixed(2) + '\nstationary: ' + f(q.s) + '\noscillatory: ' + f(q.o, q.bad); }
    });
  }

  /* ---------------- Figures 9-11: Ra against kH for a range of Pr ---------------- */
  function prSweep(root, o) {
    var tau = 0.1, Ta = o.Ta, Rs = o.Rs, KK = [], n = 480; for (var i = 0; i <= n; i++) KK.push(o.xr[0] + (o.xr[1] - o.xr[0]) * i / n);
    var kmin = o.xr[0] < 0.3 ? 0.3 : o.xr[0];
    var DEF = { tau: tau, Ta: Ta, Rs: Rs };
    var PARAMS = [
      { name: 'Taylor number Ta', label: '<i>Ta</i>', min: Math.max(1, o.Ta / 100), max: o.Ta * 100, log: true, get: function () { return Ta; }, set: function (v) { Ta = v; } },
      { name: 'solute Rayleigh number Rs', label: '<i>Rs</i>', min: 0, max: Math.max(2e4, o.Rs * 5), step: 100, get: function () { return Rs; }, set: function (v) { Rs = v; } },
      { name: 'diffusivity ratio tau', label: '<i>τ</i>', min: 0.01, max: 1, log: true, get: function () { return tau; }, set: function (v) { tau = v; } }];
    function omin(Pr) { return minimise(function (k2) { return osc(k2, Rs, Ta, Pr, tau); }, kmin, o.xr[1] * 1.5, 900); }
    var smin, st, Pc, Rc, Rlow, prs;
    /* choose the Prandtl numbers: the paper's critical value, three below it with equal steps in the oscillatory minimum, two above with Pr spacing mirrored from the nearest step below */
    function bis(target) { var lo = 0.02, hi = Pc; for (var it = 0; it < 40; it++) { var mid = (lo + hi) / 2, m = omin(mid); if (m && m.Ra < target) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function choosePrs() {
      smin = minimise(function (k2) { return stat(k2, Rs, Ta, tau); }, kmin, o.xr[1] * 4, 900); st = KK.map(function (kh) { return [kh, stat(kh * kh, Rs, Ta, tau)]; });
      Pc = o.Pc || -1; Rc = smin.Ra; Rlow = omin(0.1) ? omin(0.1).Ra : Rc * .3; prs = [];
      var p1 = 0.1, p2, p3, gap; if (!o.prs) { var d1 = (Rc - Rlow) / 3; p2 = bis(Rlow + d1); p3 = bis(Rlow + 2 * d1); gap = Math.min(Pc - p3, (0.95 - Pc) / 2); }
      if (o.prs) prs = o.prs.slice(); else { prs = [p1, p2, p3, Pc, Pc + gap, Pc + 2 * gap].map(function (v) { return +v.toPrecision(3); }); prs[3] = Pc; }
    }
    choosePrs();
    function sample(Pr) {
      if (o.legacy) return KK.map(function (kh) { var v = osc(kh * kh, Rs, Ta, Pr, tau); return v == null ? null : [kh, v]; });
      var out = [], prev = null, F = function (kh) { return kh > 0 ? osc(kh * kh, Rs, Ta, Pr, tau) : null; };
      function edge(a, b) { for (var n = 0; n < 14; n++) { var m = (a + b) / 2; if (F(m) == null) b = m; else a = m; } return [a, F(a)]; }
      KK.forEach(function (kh, n) { var v = F(kh); if (n && (v == null) !== (prev == null)) { if (v == null) { out.push(edge(KK[n - 1], kh)); out.push(null); } else out.push(edge(kh, KK[n - 1])); } out.push(v == null ? null : [kh, v]); prev = v; });
      return out;
    }
    var cu, ALL, sel, np;
    function buildCurves() { cu = prs.map(function (Pr) { var pts = sample(Pr); return { Pr: Pr, pts: pts, mn: omin(Pr) }; }); cu.forEach(function (c, i) { c.id = i; }); ALL = cu.slice(); sel = ALL.map(function (c, i) { return i === 0 || i === ALL.length - 1; }); icache = {}; }
    function rebuildAll() {
      choosePrs(); buildCurves(); applySel();
      /* chip labels follow the recomputed Pr values */
      var bs = root.querySelectorAll('.p1-chips button span');
      ALL.forEach(function (c, i) { if (bs[i]) bs[i].innerHTML = '<i>Pr</i> = ' + c.Pr; });
      var cbs = root.querySelectorAll('.p1-chips button[aria-pressed]');
      cbs.forEach(function (b, j) { b.setAttribute('aria-pressed', sel[j] ? 'true' : 'false'); });
    }
    var LEG = [];
    buildCurves();
    function applySel() { cu = ALL.filter(function (c, i) { return sel[i]; }); np = cu.length; lastSt = null; LEG = []; } applySel();
    /* Play morphs the newest curve smoothly from one listed Pr to the next: np-1 segments, each SEG_MS long,
       with ease-in-out timing; the curve at an intermediate Pr is recomputed from the analytic oscillatory root. */
    var SEG_MS = o.legacy ? 1250 : 1600, icache = {}, lastSt = null;
    function nseg() { return Math.max(1, np - 1); }
    function segAt(p) {
      if (np < 2) return { a: 0, b: 0, f: 0, e: 0 };
      var u = p * nseg(), a = Math.min(nseg() - 1, Math.floor(u)), f = p >= 1 ? 1 : u - a;
      return { a: a, b: a + 1, f: f, e: ease(f) };
    }
    function prAt(sg) { var A = cu[sg.a].Pr, B = cu[sg.b].Pr; return sg.f <= 0 ? A : sg.f >= 1 ? B : o.prs ? A * Math.pow(B / A, sg.e) : A + (B - A) * sg.e; }
    function curveAt(Pr, key) { if (icache[key]) return icache[key]; var c = { Pr: Pr, pts: KK.map(function (kh) { var v = osc(kh * kh, Rs, Ta, Pr, tau); return v == null ? null : [kh, v]; }), mn: omin(Pr) }; icache[key] = c; return c; }
    function stateAt(p) {
      if (!o.legacy) {
        if (lastSt && lastSt.p === p) return lastSt;
        var g2 = segAt(p), P2 = prAt(g2), mv = g2.f > 0 && g2.f < 1;
        /* the curves already passed stay on the chart while the newest one moves on */
        return (lastSt = { p: p, sg: g2, Pr: P2, c: mv ? { Pr: P2, pts: sample(P2), mn: omin(P2) } : cu[g2.f >= 1 ? g2.b : g2.a], full: g2.f >= 1 ? g2.b : g2.a, moving: mv ? g2.b : -1 });
      }
      var sg = segAt(p), Pr = prAt(sg), atKey = sg.f <= 0 || sg.f >= 1;
      var c = atKey ? cu[sg.f >= 1 ? sg.b : sg.a] : curveAt(Pr, sg.a + ':' + sg.e.toFixed(5) + ':' + cu[sg.a].Pr + ':' + cu[sg.b].Pr);
      /* chain like Figures 10 and 11: the curve a segment starts from stays drawn in its own colour while the next curve,
         in its own colour, emerges from it and eases to its position */
      var full = sg.f >= 1 ? sg.b : sg.a;
      return { sg: sg, Pr: Pr, c: c, full: full, moving: sg.f > 0 && sg.f < 1 ? sg.b : -1 };
    }
    function fmtPr(Pr, exact) { return exact ? String(Pr) : Pr.toFixed(3); }
    function topOf(c) { var v = c.mn ? c.mn.Ra : Rc; return o.prs ? v * 2.2 : Math.min(v * 2.1, Math.max(v * 1.4, Rc * 1.7)); }
    /* smooth vertical range: fixed over the selection where the curves are comparable, otherwise gliding between keyframes */
    function topTo(n) { var m = o.prs ? 0 : Rc * 1.7; for (var i = 0; i <= n; i++) m = Math.max(m, topOf(cu[i])); return m; }
    function topAt(p) { if (o.prs) return o.ytop || Math.ceil(topTo(np - 1) * .85 / 5000) * 5000; var g2 = segAt(p), a = topTo(g2.a), b = topTo(g2.b); return a * Math.pow(b / a, g2.e); }
    function legendNow() { if (!LEG.length) { if (smin.Ra < topAt(1) && smin.k <= o.xr[1]) LEG.push({ c: 'k', t: 'stationary' }); cu.forEach(function (c) { LEG.push({ c: 'pr' + (c.id + 1), t: '<i>Pr</i> = ' + c.Pr + (c.Pr === Pc ? ' (crit.)' : '') }); }); } return LEG; }
    make(root, {
      legacy: !!o.legacy, legendAt: legendNow,
      params: PARAMS, recompute: rebuildAll,
      resetParams: function () { tau = DEF.tau; Ta = DEF.Ta; Rs = DEF.Rs; rebuildAll(); sel = ALL.map(function (c, i) { return i === 0 || i === ALL.length - 1; }); applySel(); var cbs = root.querySelectorAll('.p1-chips button[aria-pressed]'); cbs.forEach(function (b, j) { b.setAttribute('aria-pressed', sel[j] ? 'true' : 'false'); }); },
      key: function () { var out = [{ c: 'k', t: 'stationary' }]; cu.forEach(function (c) { out.push({ c: 'pr' + (c.id + 1), t: '<i>Pr</i> = ' + c.Pr + (c.Pr === Pc ? ' (crit.)' : '') }); }); return out; },
      heading: o.heading, title: o.title, xr: o.xr, yr: [0, o.prs ? 5e4 : Rc * 2], dyn: function (p) { if (!o.legacy) return [0, topAt(p)]; var stt = stateAt(p), m = o.prs ? 0 : Rc * 1.7; for (var i = 0; i <= stt.full; i++) m = Math.max(m, topOf(cu[i])); m = Math.max(m, topOf(stt.c)); return [0, niceMax(m)]; }, dynUnit: true, xl: '*k*_{H}', yl: '*Ra*', sliderLabel: 'Prandtl number', durOf: function () { return SEG_MS * nseg(); }, def: 0,
      legendOff: leg([{ c: 'k', t: 'stationary' }].concat(cu.map(function (c, i) { return { c: 'pr' + (i + 1), t: '<i>Pr</i> = ' + c.Pr + (c.Pr === Pc ? ' (crit.)' : '') }; }))),
      note: o.note + ' ' + (o.prs ? 'The <i>Pr</i> values shown here (' + prs.join(', ') + ') differ from the manuscript\u2019s: they are spread so that the oscillatory minima are well separated, because for these values of <i>Ta</i> and <i>Rs</i> there is no critical <i>Pr</i> at which the oscillatory and stationary minima meet. The oscillatory minimum rises with <i>Pr</i> but levels off near Ra ≈ 1.6×10<sup>4</sup>, well below the stationary minimum (Ra ≈ 1.05×10<sup>5</sup>), so the curves converge to a limit rather than onto the stationary curve. ' : 'The <i>Pr</i> values differ from the manuscript\u2019s: the critical value (' + Pc + ') is kept, three smaller values are chosen so that the oscillatory minima are equally spaced between the lowest and the stationary minimum, and two larger values mirror the step in <i>Pr</i> below the critical value. ') + (o.prs ? 'The vertical axis is fixed for the selected curves.' : 'The vertical axis rescales as each curve is drawn.'),
      nameOf: function (c) { var k = c.replace('c-pr', ''); return c === 'c-k' ? 'stationary' : 'Pr = ' + (ALL[+k - 1] ? ALL[+k - 1].Pr : ''); },
      chips: { label: 'Show:', items: function () { return ALL.map(function (c, i) { return { t: '<i>Pr</i> = ' + c.Pr, cls: 'pr' + (i + 1), on: sel[i] }; }); }, toggle: function (i) { var n = sel.filter(Boolean).length; if (sel[i] && n === 1) return false; sel[i] = !sel[i]; applySel(); return true; }, all: function (v) { sel = ALL.map(function () { return v; }); if (!v) sel[0] = true; applySel(); } },
      label: function (p) { var stt = stateAt(p); return 'Pr = ' + fmtPr(stt.Pr, stt.moving < 0); },
      alts: o.legacy ? ['Normalised to stationary'] : [],
      vcfg: function (v, p, D) { return { yr: [0, 3], ys: 1, yl: '*Ra* / *Ra*_{stat,min}' }; },
      paint: function (g, geo, p, D, mode, view) {
        var sc = view ? 1 / smin.Ra : 1, Y = function (v) { return geo.Y(v * sc); }, items = [], inY = function (y) { return y >= geo.m.t + 2 && y <= geo.H - geo.m.b - 2; };
        if (view) { var yb = Y(smin.Ra); el('rect', { x: geo.m.l, y: yb, width: geo.W - geo.m.l - geo.m.r, height: Math.max(0, geo.H - geo.m.b - yb), 'class': 'shade' }, g); el('line', { x1: geo.m.l, x2: geo.W - geo.m.r, y1: yb, y2: yb, 'class': 'base' }, g); items.push({ x: geo.m.l + 8, y: yb + 16, t: 'below the stationary minimum', c: 'k', a: 'start' }); }
        var stp0 = el('path', { d: pathClip(st, geo.X, Y, geo), 'class': 'ln c-k', 'clip-path': geo.clip }, g);
        var ks = Math.min(o.xr[1] * .93, smin.k * 1.45), sy = Y(stat(ks * ks, Rs, Ta, tau)); if (inY(sy)) items.push({ x: geo.X(ks) + 7, y: sy - 8, t: 'stationary', c: 'k', a: 'start' });
        var stt = stateAt(p);
        cu.forEach(function (c, i) {
          if (i > stt.full) return; var d = pathClip(c.pts, geo.X, Y, geo); if (d) el('path', { d: d, 'class': 'ln c-pr' + (c.id + 1), 'clip-path': geo.clip }, g);
        });
        if (stt.moving >= 0) { var dm = pathClip(stt.c.pts, geo.X, Y, geo); if (dm) el('path', { d: dm, 'class': 'ln c-pr' + (cu[stt.moving].id + 1), 'clip-path': geo.clip }, g); }
        if (o.legacy) g.appendChild(stp0);
        ann(g, geo, items);
      },
      readCls: function (p) { var stt = stateAt(p), i = stt.moving >= 0 ? stt.moving : (stt.sg.f >= 1 ? stt.sg.b : stt.sg.a); return ['pr' + (cu[i].id + 1), 'pr' + (cu[i].id + 1), o.prs ? null : 'k']; },
      readout: function (p) { var stt = stateAt(p), c = stt.c; return 'Pr = ' + fmtPr(stt.Pr, stt.moving < 0) + '\noscillatory minimum: ' + (c.mn ? 'Ra = ' + sci(c.mn.Ra, 4) + ' at k_H = ' + c.mn.k.toFixed(2) : 'none in range') + '\nstationary minimum: Ra = ' + sci(smin.Ra, 4) + ' at k_H = ' + smin.k.toFixed(2); }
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
    f1: function (r) { boundary(r, { heading: 'Stability boundary without rotation (<i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs with no rotation', Pr: 7, tau: .1, Ta: 0, cubic: true, xr: [-1, 1], yr: [-5, 5], note: 'Rescaled variables (147), cubic (43) with <i>k</i><sub>H</sub> eliminated. The coloured lines are the stationary line (<i>a</i>₀ = 0) and the oscillatory line <i>a</i>₁<i>a</i>₂ = <i>a</i>₀; each point is coloured from the roots of the cubic at that point.' }); },
    f2: function (r) { boundary(r, { heading: 'Stability boundary, no rotation (<i>Ta</i>′ = 0, <i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs for Ta = 0', Pr: 7, tau: .1, Ta: 0, xr: [-200, 200], yr: [-300, 300], note: 'Solutions of the stationary line (148) and of the quadratic (150), with the roots of the quartic (185) found numerically at every point (variables rescaled as in (147)).' }); },
    f3: function (r) { boundary(r, { heading: 'Stability boundary for <i>Ta</i>′ = 10<sup>5</sup> (<i>Pr</i> = 7, <i>τ</i> = 0.1)', title: 'Stability boundary Ra against Rs for Ta = 1e5', Pr: 7, tau: .1, Ta: 1e5, xr: [-1e7, 1e7], yr: [-3e7, 3e7], xs: 1e7, ys: 1e7, note: 'As Figure 2 but with rotation; where the two solutions of (150) meet there is a transition in stability.' }); },
    f4: function (r) { kHsweep(r, { Rs: 0, dashed: true, heading: 'Critical wavenumber curves, <i>Rs</i> = 0, <i>Ta</i> from 0 to 10<sup>6</sup>', title: 'Ra against kH for Rs = 0' }); },
    f5: function (r) { critical(r, { Rs: 0, yr: [6, 24], heading: 'ln <i>Ra</i><sub>c</sub> against ln <i>Ta</i>, <i>Rs</i> = 0', title: 'log Rac against log Ta, Rs = 0', note: 'Pr = 0.025, τ = 0.1. The Ta axis starts where the oscillatory onset first lies within 30% of the stationary onset (ln Ta ≈ 5.8): just above its first appearance (ln Ta ≈ 4.8) the oscillatory branch is a rapidly varying near-threshold transient and is not drawn. Each curve follows the minimum over <i>k</i><sub>H</sub> of (91) (stationary) or (133) (oscillatory) up to <i>Ta</i> = 10<sup>13</sup>; the original figure is built from Tables 1 and 2. For <i>Ta</i> ≲ 10<sup>2</sup> the oscillatory points are omitted: with σ² > 0 required, (133) has no oscillatory onset near <i>k</i><sub>H</sub> ≈ 2 there (the root that gives Ra ≈ 1.3×10<sup>3</sup> has σ² < 0, so it is not an oscillatory solution, and the only valid solution is an isolated branch at <i>k</i><sub>H</sub> ≈ 41, far above the stationary onset). The first three oscillatory points of the original figure appear to use that σ² < 0 root.' }); },
    f6: function (r) { critical(r, { Rs: 0, yr: [0, 60], y: 'k', xStart: 450, heading: 'Critical wavenumber against ln <i>Ta</i>, <i>Rs</i> = 0', title: 'log Ta against kHc, Rs = 0', note: 'Same minimisation as Figure 5 (and, as there, the series starts where the oscillatory onset first lies within 30% of the stationary one, avoiding the near-threshold transient), showing the wavenumber at which each minimum occurs. The vertical axis rescales as the series grows, so the largest wavenumbers stay on the chart (no fixed cap); the omitted low-<i>Ta</i> oscillatory points are explained under Figure 5.' }); },
    f7: function (r) { kHsweep(r, { Rs: 1000, heading: 'Critical wavenumber curves, <i>Rs</i> = 1000, <i>Ta</i> from 0 to 10<sup>6</sup>', title: 'Ra against kH for Rs = 1000' }); },
    f8: function (r) { critical(r, { Rs: 2e4, yr: [8, 24], heading: 'ln <i>Ra</i><sub>c</sub> against ln <i>Ta</i>, <i>Rs</i> = 2×10<sup>4</sup>', title: 'log Ta against log Rac, Rs = 20000', note: 'Plotted for <i>Rs</i> = 2×10<sup>4</sup>, the value in the original plot’s title (the caption quotes <i>Rs</i> = 2000). The oscillatory onset lies below the stationary one throughout.' }); },
    f9: function (r) { prSweep(r, { legacy: true, Ta: 1e4, Rs: 0, Pc: 0.51186, xr: [0, 10], heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>4</sup>, <i>Rs</i> = 0)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e4, Rs 0', note: 'At the critical <i>Pr</i> = 0.51186 the oscillatory and stationary minima coincide; for smaller <i>Pr</i> the onset is oscillatory.' }); },
    f10: function (r) { prSweep(r, { Ta: 1e4, Rs: 1e4, prs: [0.1, 0.4, 0.7, 1.3, 4], xr: [0, 25], ytop: 3e5, heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>4</sup>, <i>Rs</i> = 10<sup>4</sup>)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e4, Rs 1e4', note: 'Ta and Rs as stated; the axes follow the manuscript figure (<i>k</i><sub>H</sub> up to 25, <i>Ra</i> up to 3×10<sup>5</sup>), so the stationary curve is shown together with every oscillatory curve.' }); },
    f11: function (r) { prSweep(r, { Ta: 1e13, Rs: 1e4, Pc: 0.67659, xr: [80, 200], heading: 'Onset curves for a range of <i>Pr</i> (<i>Ta</i> = 10<sup>13</sup>, <i>Rs</i> = 10<sup>4</sup>)', title: 'Disposition of the stationary and oscillatory curves, Ta 1e13, Rs 1e4', note: 'Same construction as Figures 9 and 10; here the critical value is <i>Pr</i> = 0.67659.' }); },
    salt: salt,
    saltrot: saltrot
  };
  window.__p1 = { classify: classify, polyRoots: polyRoots, stat: stat, osc: osc, minimise: minimise };
  function init() { [].forEach.call(document.querySelectorAll('[data-p1]'), function (r) { var f = F[r.getAttribute('data-p1')]; if (f) f(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
