/* Paper 05 (Navier–Stokes): inline-maths wrapping on narrow screens and animated figures. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- Long inline maths: lay it out as a wrapped display block only while it overflows ---------- */
  var promoted = [];
  function naturalWidth(c) {
    var m = c.querySelector('mjx-math'), l = Infinity, r = -Infinity;
    (function walk(n) {
      for (var e = n.firstElementChild; e; e = e.nextElementSibling) {
        if (e.tagName === 'MJX-ASSISTIVE-MML') continue;
        var b = e.getBoundingClientRect();
        if (b.width || b.height) { if (b.left < l) l = b.left; if (b.right > r) r = b.right; }
        walk(e);
      }
    })(m || c);
    return r - l;
  }
  function roomRight(c) {
    var p = c.parentElement, lim = document.documentElement.clientWidth - 2;
    while (p && p !== document.body) {
      var cs = getComputedStyle(p);
      if (cs.display !== 'inline' && p.clientWidth > 0) {
        lim = Math.min(lim, p.getBoundingClientRect().right - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderRightWidth) || 0));
        break;
      }
      p = p.parentElement;
    }
    return lim;
  }
  function promoteInline() {
    var changed = false;
    promoted.forEach(function (c) { if (!c.hasAttribute('display')) return; c.removeAttribute('display'); c.classList.remove('ns-promoted'); changed = true; });
    if (changed && window.__fitMath) window.__fitMath(); /* restore wrapped/aligned promoted maths to its inline form */
    promoted = [];
    var root = document.querySelector('article.paper-body, #content');
    if (!root) return;
    var cands = [].slice.call(root.querySelectorAll('mjx-container:not([display="true"])'));
    cands.forEach(function (c) {
      if (c.closest('.nsf')) return;
      var r = c.getBoundingClientRect();
      if (!r.width && !r.height) return;
      var lim = roomRight(c);
      if (r.right > lim + 0.5 || naturalWidth(c) > lim - r.left + 0.5) { c.setAttribute('display', 'true'); c.classList.add('ns-promoted'); promoted.push(c); }
    });
    if (promoted.length && window.__fitMath) window.__fitMath();
    window.__nsPromoted = promoted.length;
  }
  var pt = null;
  function promoteSoon(d) { clearTimeout(pt); pt = setTimeout(promoteInline, d || 150); }
  function startPromotion() {
    promoteInline();
    [700, 1900, 4100, 8100].forEach(function (t) { setTimeout(promoteInline, t + 60); });
  }
  window.addEventListener('resize', function () { promoteSoon(260); });
  window.addEventListener('orientationchange', function () { promoteSoon(400); });

  /* ---------- helpers ---------- */
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function htm(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function fmt(v) {
    if (!isFinite(v)) return '–';
    var a = Math.abs(v);
    if (a !== 0 && (a >= 1e4 || a < 1e-3)) return v.toExponential(2);
    return (Math.round(v * 1000) / 1000).toString();
  }
  var tip = null;
  function showTip(txt, x, y) {
    if (!tip) { tip = htm('div', 'nsf-tip', document.body); tip.setAttribute('role', 'tooltip'); }
    tip.textContent = txt;
    tip.style.display = 'block';
    var w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = x + 14, top = y - h - 12;
    if (left + w > vw - 6) left = x - w - 14;
    if (left < 6) left = 6;
    if (top < 6) top = y + 16;
    if (top + h > vh - 6) top = vh - h - 6;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hideTip() { if (tip) tip.style.display = 'none'; }
  window.addEventListener('scroll', hideTip, { passive: true });

  /* Attach a tooltip to an SVG. fn(svgX, svgY) returns {x, y} data values or null. */
  function tooltip(svg, fn) {
    function at(ev) {
      var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      var m = svg.getScreenCTM(); if (!m) return;
      var p = pt.matrixTransform(m.inverse());
      var d = fn(p.x, p.y);
      if (!d) { hideTip(); return; }
      showTip('x = ' + fmt(d.x) + ', y = ' + fmt(d.y), ev.clientX, ev.clientY);
    }
    svg.addEventListener('pointermove', at);
    svg.addEventListener('pointerdown', at);
    svg.addEventListener('pointerleave', hideTip);
  }

  /* Draw-on animation for a path: progress 0..1 */
  function prepDraw(p) {
    var L = 0;
    try { L = p.getTotalLength(); } catch (e) { L = 0; }
    p.__len = L;
    p.setAttribute('stroke-dasharray', L + ' ' + L);
    return p;
  }
  function setDraw(p, f) {
    f = Math.max(0, Math.min(1, f));
    if (!p.__len) return;
    p.style.strokeDashoffset = (p.__len * (1 - f)).toFixed(2);
    p.style.opacity = f <= 0 ? 0 : 1;
  }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }

  /* Timeline runner: calls render(t) with t in ms; resolves at end. */
  function Runner(render, duration) {
    this.render = render; this.duration = duration; this.raf = 0; this.t0 = 0;
  }
  Runner.prototype.play = function () {
    var self = this;
    cancelAnimationFrame(this.raf);
    if (reduce) { this.render(this.duration); return; }
    this.t0 = performance.now();
    (function step(now) {
      var t = now - self.t0;
      self.render(Math.min(t, self.duration));
      if (t < self.duration) self.raf = requestAnimationFrame(step);
    })(this.t0);
  };
  Runner.prototype.show = function () { cancelAnimationFrame(this.raf); this.render(this.duration); };

  function controls(host, runner) {
    var bar = htm('div', 'nsf-ctl', host);
    var b = htm('button', '', bar, 'Replay');
    b.type = 'button';
    b.addEventListener('click', function () { runner.play(); });
    return bar;
  }
  function startWhenVisible(root, runner) {
    if (reduce || !window.IntersectionObserver) { runner.show(); return; }
    runner.render(0);
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); runner.play(); }
    }, { threshold: 0.05 });
    io.observe(root);
  }
  function legend(host, items, note) {
    var lg = htm('div', 'nsf-leg', host);
    items.forEach(function (it) {
      var s = htm('span', 'li ' + it.cls, lg);
      htm('b', it.box ? 'bx' : 'sw', s);
      var tx = htm('span', '', s);
      tx.innerHTML = it.text;
    });
    if (note) htm('div', 'nsf-note', host, note);
  }
  function arrowMarker(svg, id, color) {
    var defs = el('defs', {}, svg);
    var mk = el('marker', { id: id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: color || 'currentColor' }, mk);
  }

  /* ---------- Figure 1: the steps to smooth solutions ---------- */
  var ORIG_IRREG = "M58.0 200.0 L60.7 218.2 L63.4 229.8 L66.2 231.5 L68.9 224.7 L71.6 214.5 L74.3 207.0 L77.0 205.4 L79.8 208.9 L82.5 213.5 L85.2 214.3 L87.9 209.0 L90.6 199.3 L93.4 190.1 L96.1 186.6 L98.8 191.6 L101.5 203.0 L104.2 215.2 L107.0 221.6 L109.7 218.2 L112.4 205.7 L115.1 189.2 L117.8 175.4 L120.6 169.3 L123.3 171.6 L126.0 179.0 L128.7 186.1 L131.4 188.8 L134.2 186.9 L136.9 183.7 L139.6 184.1 L142.3 191.5 L145.0 205.2 L147.8 220.6 L150.5 231.3 L153.2 232.6 L155.9 224.0 L158.6 209.6 L161.4 196.4 L164.1 190.1 L166.8 192.8 L169.5 201.8 L172.2 211.6 L175.0 216.7 L177.7 215.1 L180.4 208.7 L183.1 202.3 L185.8 200.3 L188.6 204.0 L191.3 210.6 L194.0 214.7 L196.7 211.5 L199.4 199.8 L202.2 182.7 L204.9 166.9 L207.6 158.8 L210.3 161.5 L213.0 173.1 L215.8 188.2 L218.5 200.1 L221.2 205.1 L223.9 203.5 L226.6 199.5 L229.4 198.1 L232.1 202.0 L234.8 210.2 L237.5 218.2 L240.2 220.9 L243.0 215.9 L245.7 204.7 L248.4 192.9 L251.1 186.7 L253.8 190.0 L256.6 201.8 L259.3 216.9 L262.0 228.6 L264.7 231.6 L267.4 225.4 L270.2 213.6 L272.9 202.0 L275.6 195.3 L278.3 194.4 L281.0 196.4 L283.8 196.6 L286.5 191.5 L289.2 181.2 L291.9 169.8 L294.6 163.3 L297.4 165.9 L300.1 178.0 L302.8 195.1 L305.5 210.3 L308.2 217.7 L311.0 215.3 L313.7 206.1 L316.4 195.7 L319.1 190.2 L321.8 191.8 L324.6 199.0 L327.3 206.8 L330.0 210.6";
  function figure1(host) {
    host.classList.add('nsf');
    var W = 760, H = 350;
    var stepsHtml = htm('div', 'nsf-steps', host);
    [['1.', 'No smooth function <i>u</i> exists that lets the NS equations be solved without breaking them into parts.'],
     ['2.', 'After the limit <i>t</i>′ = limit(<i>t</i>), the equations can be broken down into parts.'],
     ['3.', 'As <i>t</i>′ → ∞ the proof shows smooth solutions exist, valid for all time in ℝ³ (point 16).']].forEach(function (s, i) {
      var card = htm('div', 'nsf-step', stepsHtml);
      htm('b', '', card, s[0]);
      var tx = htm('span', '', card); tx.innerHTML = s[1];
      if (i < 2) htm('span', 'nsf-arrow', stepsHtml, '▶').setAttribute('aria-hidden', 'true');
    });
    var svg = el('svg', { viewBox: '0 0 ' + W + ' 230', role: 'img', 'aria-label': 'Figure 1. The steps used to obtain smooth solutions of the Navier-Stokes equations' }, host);
    arrowMarker(svg, 'nsf-arr1');
    var steps = [
      ['1.', ['No smooth function u exists', 'that lets the NS equations be', 'solved without breaking them', 'into parts.']],
      ['2.', ['After the limit t′ = limit(t),', 'the equations can be broken', 'down into parts.']],
      ['3.', ['As t′ → ∞ the proof shows', 'smooth solutions exist, valid', 'for all time in ℝ³ (point 16).']]
    ];
    var groups = [].slice.call(stepsHtml.querySelectorAll('.nsf-step'));
    var arrows = [].slice.call(stepsHtml.querySelectorAll('.nsf-arrow'));
    var x0 = 56, x1 = 730, yb = 180, yt = 20;
    el('line', { x1: x0, y1: yb, x2: x1, y2: yb, 'class': 'ax', 'marker-end': 'url(#nsf-arr1)' }, svg);
    el('line', { x1: x0, y1: yb, x2: x0, y2: yt - 6, 'class': 'ax', 'marker-end': 'url(#nsf-arr1)' }, svg);
    el('text', { x: x1, y: yb + 22, 'text-anchor': 'end', 'font-size': 14, 'font-style': 'italic', 'class': 'tk' }, svg).textContent = 'time t';
    el('text', { x: x0 - 12, y: yt - 4, 'text-anchor': 'end', 'font-size': 14, 'font-style': 'italic', 'class': 'tk' }, svg).textContent = 'u';
    var irreg = prepDraw(el('path', { d: ORIG_IRREG, 'class': 'ln c-k', 'stroke-opacity': .65, transform: 'translate(0 -105)' }, svg));
    var lim = el('g', {}, svg);
    el('line', { x1: 330, y1: 8, x2: 330, y2: yb, stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-opacity': .75 }, lim);
    el('text', { x: 338, y: 26, 'font-size': 13 }, lim).textContent = 't′ = limit(t)';
    /* smooth solution u = √3/(t′ + α), drawn from the limit onwards, matched to the manuscript curve */
    var alpha = 0.6, tL = 0;
    var yAt = function (tt) { return 285 + 15 - 0; };
    var d = '';
    var uL = Math.sqrt(3) / (tL + alpha);
    var yL = 105.6; /* value of the irregular trace at the limit line, as in the manuscript figure */
    for (var i = 0; i <= 160; i++) {
      var px = 330 + (710 - 330) * i / 160;
      var tt = (px - 330) / 38; /* arbitrary time units */
      var u = Math.sqrt(3) / (tt + alpha);
      var py = yb - (yb - yL) * (u / uL) * 0.0 - 0;
      py = yb - (yb - yL) * (u / uL);
      /* the manuscript curve approaches the axis from above; keep it just above the axis */
      d += (i ? ' L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
    }
    var smooth = prepDraw(el('path', { d: d, 'class': 'ln c-b' }, svg));
    var lab = el('text', { x: 700, y: 116, 'text-anchor': 'end', 'font-size': 13, 'class': 'b tk' }, svg);
    lab.textContent = 'u = √3 / (t′ + α)';
    el('rect', { x: x0, y: yt - 10, width: x1 - x0, height: yb - yt + 10, 'class': 'hit' }, svg);
    tooltip(svg, function (sx, sy) {
      if (sx < x0 || sx > x1 || sy < yt - 10 || sy > yb + 2) return null;
      return { x: (sx - x0) / 38, y: (yb - sy) / 38 };
    });
    var dur = 7000;
    var runner = new Runner(function (t) {
      var f = t / dur;
      groups[0].style.opacity = ease(f / 0.12);
      setDraw(irreg, ease((f - 0.08) / 0.32));
      var s2 = ease((f - 0.40) / 0.08);
      groups[1].style.opacity = s2; lim.style.opacity = s2; if (arrows[0]) arrows[0].style.opacity = s2;
      setDraw(smooth, ease((f - 0.48) / 0.40));
      lab.style.opacity = ease((f - 0.80) / 0.08);
      groups[2].style.opacity = ease((f - 0.86) / 0.10); if (arrows[1]) arrows[1].style.opacity = ease((f - 0.86) / 0.10);
    }, dur);
    controls(host, runner);
    legend(host, [
      { cls: 'k', text: 'Before the limit: the velocity trace cannot be separated into parts (schematic, as in the manuscript)' },
      { cls: 'k', text: 'Solid vertical line: the imposed limit t′ = limit(<i>t</i>)' },
      { cls: 'b', text: 'After the limit: the smooth solution <i>u</i> = √3 / (<i>t</i>′ + α), which decays towards 0 as <i>t</i>′ → ∞' }
    ], 'Hover or tap the plot to read its coordinates (arbitrary units, as in the manuscript sketch).');
    startWhenVisible(host, runner);
  }

  /* ---------- Figure 2: solution profiles (illustration) ---------- */
  function figure2(host) {
    host.classList.add('nsf');
    var alpha = 0.05, T = 6;
    var W = 720, H = 380, L = 70, R = 700, Tp = 26, B = 320;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Illustration of the solution profiles u = n√3/(t + α) decaying over time' }, host);
    arrowMarker(svg, 'nsf-arr2');
    var U = 3 * Math.sqrt(3) / alpha; /* largest magnitude at t = 0 */
    var X = function (t) { return L + (R - L) * t / T; };
    var Y = function (u) { return (Tp + B) / 2 - u / U * (B - Tp) / 2 * 0.96; };
    [-3, -2, -1, 0, 1, 2, 3].forEach(function (k) {
      var u = k * Math.sqrt(3) / alpha;
      el('line', { x1: L, y1: Y(u), x2: R, y2: Y(u), stroke: 'currentColor', 'stroke-opacity': k === 0 ? .0 : .08 }, svg);
      el('text', { x: L - 8, y: Y(u) + 4, 'text-anchor': 'end', 'font-size': 12, 'class': 'tk' }, svg).textContent = k === 0 ? '0' : (k < 0 ? '−' : '') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + '√3/α';
    });
    for (var tt = 0; tt <= T; tt++) {
      el('line', { x1: X(tt), y1: B, x2: X(tt), y2: B + 5, 'class': 'ax' }, svg);
      el('text', { x: X(tt), y: B + 20, 'text-anchor': 'middle', 'font-size': 12 }, svg).textContent = tt;
    }
    el('line', { x1: L, y1: B, x2: R + 8, y2: B, 'class': 'ax', 'marker-end': 'url(#nsf-arr2)' }, svg);
    el('line', { x1: L, y1: B, x2: L, y2: Tp - 10, 'class': 'ax', 'marker-end': 'url(#nsf-arr2)' }, svg);
    el('text', { x: R + 6, y: B + 40, 'text-anchor': 'end', 'font-size': 14, 'font-style': 'italic', 'class': 'tk' }, svg).textContent = 't';
    el('text', { x: L - 8, y: Tp - 12, 'text-anchor': 'end', 'font-size': 14, 'font-style': 'italic', 'class': 'tk' }, svg).textContent = 'u';
    var ns = [3, 2, 1, -1, -2, -3];
    var cls = { 3: 'r', 2: 'o', 1: 'b', '-1': 'b', '-2': 'o', '-3': 'r' };
    var curves = ns.map(function (n) {
      var d = '';
      for (var i = 0; i <= 300; i++) {
        var t = T * i / 300;
        d += (i ? ' L' : 'M') + X(t).toFixed(1) + ' ' + Y(n * Math.sqrt(3) / (t + alpha)).toFixed(1);
      }
      return { n: n, p: prepDraw(el('path', { d: d, 'class': 'ln c-' + cls[n], 'stroke-opacity': Math.abs(n) === 1 ? 1 : .9 }, svg)) };
    });
    var env = [-1, 1].map(function (s) {
      var d = '';
      for (var i = 0; i <= 300; i++) {
        var t = T * i / 300;
        d += (i ? ' L' : 'M') + X(t).toFixed(1) + ' ' + Y(s * Math.sqrt(3) / (t + alpha)).toFixed(1);
      }
      return el('path', { d: d, 'class': 'thin c-g' }, svg);
    });
    var cursor = el('line', { y1: Tp - 6, y2: B, stroke: 'currentColor', 'stroke-width': 1.2, 'stroke-opacity': .6 }, svg);
    var dots = ns.map(function (n) { return el('circle', { r: 4, 'class': 'c-' + cls[n], fill: 'var(--surface)' , stroke: 'currentColor', 'stroke-width': 0 }, svg); });
    dots.forEach(function (c, i) { c.style.fill = 'var(--surface)'; c.setAttribute('stroke-width', 2.2); });
    el('rect', { x: L, y: Tp - 10, width: R - L, height: B - Tp + 10, 'class': 'hit' }, svg);
    tooltip(svg, function (sx, sy) {
      if (sx < L || sx > R || sy < Tp - 10 || sy > B + 2) return null;
      var t = (sx - L) / (R - L) * T;
      var u = ((Tp + B) / 2 - sy) / ((B - Tp) / 2 * 0.96) * U;
      return { x: t, y: u };
    });
    var dur = 6500;
    var runner = new Runner(function (tm) {
      var f = tm / dur;
      var g = ease(f / 0.8);
      curves.forEach(function (c) { setDraw(c.p, g); });
      env.forEach(function (p) { p.style.opacity = ease((f - 0.75) / 0.15); });
      var tc = T * g;
      cursor.setAttribute('x1', X(tc)); cursor.setAttribute('x2', X(tc));
      cursor.style.opacity = f >= 1 ? 0 : 1;
      dots.forEach(function (c, i) {
        var n = ns[i];
        c.setAttribute('cx', X(tc)); c.setAttribute('cy', Y(n * Math.sqrt(3) / (tc + alpha)));
        c.style.opacity = f >= 1 ? 0 : 1;
      });
    }, dur);
    controls(host, runner);
    legend(host, [
      { cls: 'b', text: '<i>n</i> = 1 and <i>n</i> = −1: <i>u</i> = ±√3 / (<i>t</i> + α)' },
      { cls: 'o', text: '<i>n</i> = ±2: <i>u</i> = ±2√3 / (<i>t</i> + α)' },
      { cls: 'r', text: '<i>n</i> = ±3: <i>u</i> = ±3√3 / (<i>t</i> + α)' },
      { cls: 'g', text: 'Envelope ±√3 / (<i>t</i> + α) of <i>u</i> = √3 cos(<i>n</i>π) / (<i>t</i> + α)' }
    ], 'Illustration of point 17.a) and “Summarising the results”: u(x, t) = n√3 / (t + α) with n ∈ ℤ. Drawn with α = 0.05; every profile decays towards 0 as t → ∞.');
    startWhenVisible(host, runner);
  }

  /* ---------- Figure 3: potential solutions (manuscript sketches) ---------- */
  function axes(svg, x, y, w, h, xl, yl, id) {
    el('line', { x1: x, y1: y, x2: x + w, y2: y, 'class': 'ax', 'marker-end': 'url(#' + id + ')' }, svg);
    el('line', { x1: x, y1: y, x2: x, y2: y - h, 'class': 'ax', 'marker-end': 'url(#' + id + ')' }, svg);
    if (xl) el('text', { x: x + w - 2, y: y + 18, 'text-anchor': 'end', 'font-size': 13, 'font-style': 'italic', 'class': 'tk' }, svg).textContent = xl;
    if (yl) el('text', { x: x - 6, y: y - h + 4, 'text-anchor': 'end', 'font-size': 13, 'font-style': 'italic', 'class': 'tk' }, svg).textContent = yl;
  }
  function figure3(host) {
    host.classList.add('nsf');
    var grid = htm('div', 'grid3', host);
    var draws = [];
    function panel(title) {
      var p = htm('div', 'panel', grid);
      htm('div', 'pt', p, title);
      var s = el('svg', { viewBox: '0 0 240 190', role: 'img', 'aria-label': title }, p);
      return s;
    }
    function add(p, cls) { draws.push(prepDraw(p)); p.setAttribute('class', (p.getAttribute('class') || '') + ' ' + cls); return p; }
    var ids = 0;
    function mk(s) { var id = 'nsf-arr3-' + (++ids); arrowMarker(s, id); return id; }

    /* (a) nested rectangles in the z–x plane */
    var s = panel('(a) Nested rectangles'); var id = mk(s);
    axes(s, 30, 150, 200, 130, 'x', 'z', id);
    [0, 1, 2, 3].forEach(function (k) {
      add(el('rect', { x: 70 + k * 12, y: 62 + k * 9, width: 130 - k * 24, height: 70 - k * 18 }, s), 'thin c-b');
    });

    /* (b) horizontal lines in a rectangle */
    s = panel('(b) Horizontal lines'); id = mk(s);
    axes(s, 30, 150, 200, 130, 'x', 'z', id);
    add(el('rect', { x: 62, y: 40, width: 140, height: 92 }, s), 'thin c-k');
    [0, 1, 2, 3, 4].forEach(function (k) { add(el('line', { x1: 62, y1: 52 + k * 17, x2: 202, y2: 52 + k * 17 }, s), 'thin c-b'); });

    /* (c) concentric circles */
    s = panel('(c) Concentric circles'); id = mk(s);
    axes(s, 30, 160, 200, 145, 'x', 'y', id);
    [52, 42, 32, 22, 12].forEach(function (r) { add(el('circle', { cx: 112, cy: 100, r: r }, s), 'thin c-b'); });

    /* (d) circle with horizontal chords */
    s = panel('(d) Circle with horizontal chords'); id = mk(s);
    axes(s, 30, 160, 200, 145, 'x', 'y', id);
    add(el('circle', { cx: 112, cy: 92, r: 54 }, s), 'thin c-k');
    [-40, -24, -8, 8, 24, 40].forEach(function (dy) {
      var hw = Math.sqrt(54 * 54 - dy * dy);
      add(el('line', { x1: 112 - hw, y1: 92 + dy, x2: 112 + hw, y2: 92 + dy }, s), 'thin c-b');
    });

    /* (e) semicircle bowl with a small arc */
    s = panel('(e) Semicircular bowl'); id = mk(s);
    axes(s, 30, 70, 200, 55, 'x', 'y', id);
    add(el('path', { d: 'M50 70 A70 70 0 0 0 190 70' }, s), 'thin c-k');
    add(el('path', { d: 'M84 112 A40 40 0 0 0 142 112' }, s), 'thin c-b');

    /* (f) decaying curves */
    s = panel('(f) Decaying curves'); id = mk(s);
    el('line', { x1: 26, y1: 160, x2: 226, y2: 160, 'class': 'ax' }, s);
    el('line', { x1: 40, y1: 170, x2: 40, y2: 14, 'class': 'ax', 'marker-end': 'url(#' + id + ')' }, s);
    var cols = ['c-b', 'c-o', 'c-g', 'c-r'];
    [0, 1, 2, 3].forEach(function (k) {
      var d = '', y0 = 26 + k * 12;
      for (var i = 0; i <= 80; i++) {
        var px = 40 + i * 2.2;
        var py = 156 - (156 - y0) * Math.exp(-i / (26 - k * 3));
        d += (i ? ' L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
      }
      add(el('path', { d: d }, s), 'thin ' + cols[k]);
    });
    var ar = el('line', { x1: 92, y1: 118, x2: 150, y2: 62, stroke: 'currentColor', 'stroke-width': 1.4, 'marker-end': 'url(#' + id + ')' }, s);
    draws.push(ar); ar.__fade = true;

    /* (g) decaying oscillation */
    var pg = htm('div', 'panel', grid);
    pg.style.gridColumn = '1 / -1';
    htm('div', 'pt', pg, '(g) Decaying oscillation u(x, t)');
    s = el('svg', { viewBox: '0 0 720 230', role: 'img', 'aria-label': 'Decaying oscillation u(x, t) against t' }, pg);
    id = mk(s);
    var yb = 125;
    el('line', { x1: 40, y1: yb, x2: 700, y2: yb, 'class': 'ax', 'marker-end': 'url(#' + id + ')' }, s);
    el('line', { x1: 90, y1: 215, x2: 90, y2: 12, 'class': 'ax', 'marker-end': 'url(#' + id + ')' }, s);
    el('text', { x: 700, y: yb + 22, 'text-anchor': 'end', 'font-size': 14, 'font-style': 'italic', 'class': 'tk' }, s).textContent = 't';
    el('text', { x: 80, y: 22, 'text-anchor': 'end', 'font-size': 14, 'class': 'tk' }, s).textContent = 'u(x, t)';
    var d = '';
    for (var i = 0; i <= 600; i++) {
      var px = 90 + i;
      var tau = i / 100;
      var u = Math.exp(-0.55 * tau) * Math.cos(2 * Math.PI * (0.55 + 0.12 * tau) * tau);
      d += (i ? ' L' : 'M') + px.toFixed(1) + ' ' + (yb - 92 * u).toFixed(1);
    }
    add(el('path', { d: d }, s), 'ln c-b');
    el('rect', { x: 40, y: 10, width: 660, height: 205, 'class': 'hit' }, s);
    tooltip(s, function (sx, sy) {
      if (sx < 40 || sx > 700 || sy < 10 || sy > 215) return null;
      return { x: (sx - 90) / 100, y: (yb - sy) / 92 };
    });

    var dur = 6000;
    var runner = new Runner(function (t) {
      var f = t / dur;
      draws.forEach(function (p, i) {
        var a = (i / draws.length) * 0.55;
        var g = ease((f - a) / 0.4);
        if (p.__fade) { p.style.opacity = g; } else setDraw(p, g);
      });
    }, dur);
    controls(host, runner);
    legend(host, [
      { cls: 'b', box: false, text: 'Sketches (a)–(e): families of level curves and profiles in the <i>z</i>–<i>x</i> and <i>y</i>–<i>x</i> planes, as drawn in the manuscript' },
      { cls: 'k', text: 'Outlines: the bounding rectangle, circle or semicircle of each sketch' },
      { cls: 'r', text: 'Sketch (f): curves decaying towards a horizontal level, with the arrow marking the direction of decay' },
      { cls: 'b', text: 'Sketch (g): a decaying oscillation of <i>u</i>(<i>x</i>, <i>t</i>) against <i>t</i> (illustration)' }
    ], 'Redrawn from the “Potential solutions” sketches on pages 5–6 of the original manuscript, which were not carried over to the web edition. They are unlabelled in the manuscript, so they are shown here as illustrations.');
    startWhenVisible(host, runner);
  }

  function initFigures() {
    var f1 = document.getElementById('ns-fig1');
    if (f1 && !f1.__done) { f1.__done = true; figure1(f1); }
    var f2 = document.getElementById('ns-fig2');
    if (f2 && !f2.__done) { f2.__done = true; figure2(f2); }
    var f3 = document.getElementById('ns-fig3');
    if (f3 && !f3.__done) { f3.__done = true; figure3(f3); }
  }
  function boot() {
    initFigures();
    if (window.MathJax && MathJax.startup && MathJax.startup.promise) MathJax.startup.promise.then(function () { setTimeout(startPromotion, 80); });
    else setTimeout(boot, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
