/* Paper 10 code-drawn figures.
   .tsu-wave : Figure 1, animated 1-D linear shallow-water run from source to shoreline (computed in the browser).
   .tsu-map  : Figure 2, 2004 Indian Ocean tsunami geometry after Kulikov (2006): travel-time contours, Jason-1 track and sea-level anomaly.
   Both are idealised, in-house reconstructions and are labelled as such in the captions. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var css = document.createElement('style');
  css.textContent = '.tsu{max-width:760px;margin:.4rem auto}.tsu canvas,.tsu svg{width:100%;height:auto;display:block}.tsu .tsp-ctl{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin:.5rem 0 0}.tsu .tsp-ctl input{flex:1 1 160px;min-width:120px}.tsu .tsu-read{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:pre;font-size:.85rem;min-width:13ch;text-align:right}.tsu .tsu-stage{font:600 .88rem system-ui,sans-serif;text-align:center;min-height:1.4em;margin:.3rem 0}.tsu-map text{font-family:system-ui,-apple-system,Segoe UI,sans-serif}';
  document.head.appendChild(css);
  function pal() {
    var th = document.documentElement.getAttribute('data-theme'), dark = th === 'dark' || (!th && matchMedia('(prefers-color-scheme: dark)').matches), sepia = th === 'sepia';
    return { ink: dark ? '#e5ecf6' : sepia ? '#3b2f22' : '#0f172a', c1: dark ? '#56b4e9' : sepia ? '#005a8c' : '#0072b2', c2: dark ? '#e69f00' : sepia ? '#a34400' : '#d55e00', bed: dark ? '#6b7280' : sepia ? '#b9a67a' : '#9ca3af', water: dark ? 'rgba(86,180,233,.28)' : 'rgba(0,114,178,.2)', grid: dark ? 'rgba(229,236,246,.15)' : 'rgba(15,23,42,.12)' };
  }
  /* ---------- Figure 1 ---------- */
  function simulate() {
    var N = 700, dx = 1000, g = 9.81, dt = 2, h = new Float64Array(N + 1);
    function dep(xk) { if (xk < 450) return 4000; if (xk < 520) { var s = (xk - 450) / 70; return 4000 - (4000 - 200) * (s * s * (3 - 2 * s)); } if (xk < 650) return 200 - 180 * (xk - 520) / 130; return 20 - 18 * (xk - 650) / 50; }
    for (var i = 0; i <= N; i++) h[i] = dep(i);
    var eta = new Float64Array(N), u = new Float64Array(N + 1), frames = [], steps = 125 * 30;
    for (var i2 = 0; i2 < N; i2++) { var d = i2 - 120; eta[i2] = 1.5 * Math.exp(-d * d / (2 * 25 * 25)); }
    function snap() { frames.push(Float32Array.from(eta)); } snap();
    for (var n = 1; n <= steps; n++) {
      for (var j = 1; j < N; j++) u[j] -= dt * g * (eta[j] - eta[j - 1]) / dx;
      u[0] = -Math.sqrt(g / h[0]) * eta[0] * 1; u[N] = 0;                       /* radiating open edge on the left, wall at the shoreline */
      for (var k = 0; k < N; k++) { var hl = 0.5 * (h[k] + (k ? h[k - 1] : h[0])), hr = 0.5 * (h[k] + h[k + 1]); eta[k] -= dt * (hr * u[k + 1] - hl * u[k]) / dx; }
      if (n % 30 === 0) snap();
    }
    return { h: h, frames: frames, N: N };
  }
  function wave(root) {
    var S = simulate(), nt = S.frames.length, cur = 0, timer = null;
    root.className = 'tsu'; root.innerHTML = '<div class="tsu-stage" aria-live="polite"></div><canvas role="img" aria-label="Animated sea-surface profile of a tsunami from its source to the shoreline"></canvas><div class="tsp-ctl"><button type="button" class="tsu-play">Play</button><input type="range" min="0" max="' + (nt - 1) + '" value="0" aria-label="Time in minutes"><button type="button" class="tsu-reset">Reset</button><span class="tsu-read"></span></div>';
    var cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), rng = root.querySelector('input'), rd = root.querySelector('.tsu-read'), st = root.querySelector('.tsu-stage'), pb = root.querySelector('.tsu-play');
    function draw(t) {
      cur = t; var C = pal(), dpr = Math.min(window.devicePixelRatio || 1, 3), W = root.clientWidth || 700, narrow = W < 520, H = narrow ? 400 : 430, N = S.N, f = S.frames[t];
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var L = narrow ? 40 : 54, R = 10, pw = W - L - R, X = function (xk) { return L + xk / N * pw; }, fs = narrow ? 11 : 12;
      var aT = 12, aH = narrow ? 140 : 160, ymin = -2, ymax = 4, YA = function (v) { return aT + (ymax - v) / (ymax - ymin) * aH; };
      ctx.font = fs + 'px system-ui,sans-serif'; ctx.fillStyle = C.ink; ctx.strokeStyle = C.ink; ctx.lineWidth = 1;
      ctx.strokeStyle = C.grid; [-2, 0, 2, 4].forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, YA(v)); ctx.lineTo(L + pw, YA(v)); ctx.stroke(); });
      ctx.fillStyle = C.ink; ctx.textAlign = 'right'; [-2, 0, 2, 4].forEach(function (v) { ctx.fillText(v, L - 6, YA(v) + 4); });
      ctx.save(); ctx.translate(narrow ? 10 : 12, aT + aH / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('Surface elevation (m)', 0, 0); ctx.restore();
      ctx.strokeStyle = C.c1; ctx.lineWidth = 2.2; ctx.beginPath(); for (var i = 0; i < N; i++) { var x = X(i + .5), y = YA(Math.max(ymin, Math.min(ymax, f[i]))); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.fillText('(a) sea-surface elevation, η', L + 4, aT + 11);
      /* (b) cross-section: depth shown on a square-root scale, surface displacement exaggerated */
      var bT = aT + aH + 44, bH = narrow ? 130 : 150, sea = bT + 34, ex = narrow ? 5 : 6, bedY = function (d) { return sea + Math.sqrt(d / 4000) * (bH - 34); };
      ctx.fillStyle = C.water; ctx.beginPath(); ctx.moveTo(X(0), sea - f[0] * ex); for (var a = 1; a < N; a++) ctx.lineTo(X(a + .5), sea - Math.max(-1, Math.min(5, f[a])) * ex); for (var b = N; b >= 0; b--) ctx.lineTo(X(b), bedY(S.h[b])); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.c1; ctx.lineWidth = 1.8; ctx.beginPath(); for (var a2 = 0; a2 < N; a2++) { var xx = X(a2 + .5), yy = sea - Math.max(-1, Math.min(5, f[a2])) * ex; a2 ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
      ctx.fillStyle = C.bed; ctx.beginPath(); ctx.moveTo(X(0), bedY(S.h[0])); for (var c = 1; c <= N; c++) ctx.lineTo(X(c), bedY(S.h[c])); ctx.lineTo(X(N), bT + bH + 4); ctx.lineTo(X(0), bT + bH + 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(L, sea); ctx.lineTo(L + pw, sea); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.fillText(narrow ? '(b) cross-section (exaggerated)' : '(b) cross-section (depth axis compressed; surface exaggerated)', L + 4, bT - 2);
      var ax = bT + bH + 22; ctx.textAlign = 'center'; [0, 100, 200, 300, 400, 500, 600, 700].forEach(function (v) { if (narrow && v % 200 && v !== 700) return; ctx.fillText(v, X(v), ax); });
      ctx.fillText('Distance from the left edge of the model (km)', L + pw / 2, ax + 18);
      ctx.fillStyle = C.c2; ctx.textAlign = 'center'; ctx.beginPath(); ctx.arc(X(120), sea - 13, 3.5, 0, 6.3); ctx.fill(); ctx.fillText('source', X(120), sea - 20);
      ctx.fillStyle = C.ink; ctx.textAlign = 'right'; ctx.fillText('shoreline', X(N) - 2, sea + 18);
      rng.value = t; rd.textContent = 't = ' + ('   ' + t).slice(-3) + ' min';
      st.textContent = t < 6 ? 'Stage 1: initial displacement at the source' : t < 50 ? 'Stage 2: propagation across the deep ocean (speed about 200 m/s)' : 'Stage 3: shoaling over the shelf and run-up at the shoreline';
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } pb.textContent = 'Play'; }
    pb.onclick = function () { if (timer) return stop(); if (cur >= nt - 1) cur = 0; pb.textContent = 'Pause'; timer = setInterval(function () { if (cur >= nt - 1) return stop(); draw(cur + 1); }, 90); };
    root.querySelector('.tsu-reset').onclick = function () { stop(); draw(0); };
    rng.oninput = function () { stop(); draw(+rng.value); };
    window.addEventListener('resize', function () { draw(cur); });
    new MutationObserver(function () { draw(cur); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    draw(0);
  }
  /* ---------- Figure 2 ---------- */
  var LAND = {
    mainland: [[70, 25.5], [110.5, 25.5], [110.5, 10.5], [109.3, 12], [108, 15], [106, 18], [108.5, 21.5], [109, 22], [108.7, 21.4], [106, 18.5], [105.7, 17], [107.5, 14], [109.2, 11.8], [107.9, 10.4], [106.8, 10], [105, 8.7], [104.8, 10], [103.2, 10.8], [102.3, 12.2], [100.9, 12.7], [100, 13.4], [99.9, 12.2], [99.3, 10.4], [100.3, 9], [100.7, 7.2], [102.2, 6.2], [103.4, 4.8], [103.5, 3], [104.2, 1.4], [103.4, 1.3], [102.2, 2.2], [101, 3.2], [100.4, 5.3], [100.3, 6.5], [99.7, 7.7], [98.4, 8.2], [98.7, 10], [98.4, 11.7], [98.6, 13.2], [97.7, 15.6], [97.4, 16.6], [95.4, 15.8], [94.4, 16.2], [94.6, 18], [93.6, 19.6], [92.3, 21], [91.7, 22.4], [90.5, 22.1], [89, 21.8], [87.2, 21.3], [86.4, 19.9], [84.2, 18.2], [82.3, 16.8], [80.3, 15.2], [80.1, 13], [79.8, 11.2], [79.1, 10.2], [78.2, 8.9], [77.6, 8.1], [76.7, 8.7], [76, 10.2], [75, 12.4], [74.4, 14.5], [73.5, 16.6], [72.9, 19], [72.8, 21], [70.2, 20.8], [70.5, 23], [70, 24]],
    sumatra: [[95.3, 5.6], [96.2, 4.1], [97.5, 2.8], [98.8, 1.7], [99.7, 0.2], [100.4, -0.9], [101.3, -2.5], [102.3, -3.8], [103.3, -4.6], [103.9, -5.3], [105.8, -5.8], [106, -3.3], [104.6, -2], [103.5, -0.3], [103.3, 1], [101.5, 2.3], [100.3, 3.3], [98.5, 4.2], [97.3, 5.3], [95.9, 5.7]],
    srilanka: [[79.8, 9.8], [80.3, 9.3], [81.2, 8.5], [81.8, 7.3], [81.7, 6.3], [80.6, 5.9], [80, 6.2], [79.8, 7.5]],
    java: [[105.5, -6.8], [108, -7.8], [110.5, -8.2], [110.5, -6.9], [108, -6.3], [106, -5.9]]
  };
  var ISLES = [[73.2, 4.2], [73.4, 3.3], [73.1, 5.6], [73.5, 1.9], [72.9, 7.1], [73.0, 0.5], [93.0, 13.2], [92.7, 12.1], [92.9, 11.4], [93.5, 8.1], [93.8, 7.1], [94.0, 6.6], [95.0, 6.9]];
  var AFTER = [[93.0, 13.9, 3], [92.9, 13.1, 3], [92.8, 12.5, 4], [92.9, 12.2, 3], [92.5, 10.6, 4], [93.4, 8.8, 5], [93.0, 6.9, 6], [94.2, 5.3, 4], [94.3, 4.1, 3.5], [94.9, 10.3, 3.5], [93.9, 3.3, 3]];
  function el(n, a, p, t) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; }
  function map(root) {
    fetch(root.getAttribute('data-src')).then(function (r) { return r.json(); }).then(function (J) { drawMap(root, J); }).catch(function () { drawMap(root, null); });
  }
  function drawMap(root, J) {
    root.className = 'tsu tsu-map'; var x0 = 70, x1 = 110, y0 = -15, y1 = 25, W = 760, H = 800, L = 70, R = 18, T = 38, B = 56, pw = W - L - R, ph = H - T - B;
    var X = function (lon) { return L + (lon - x0) / (x1 - x0) * pw; }, Y = function (lat) { return T + (y1 - lat) / (y1 - y0) * ph; };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Map of the Indian Ocean showing travel-time contours of the 2004 tsunami, the Jason-1 track and the sea-level anomaly along it' }, root);
    var defs = el('defs', {}, svg);
    var og = el('linearGradient', { id: 'tm-sea', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': '#cfe3f7' }, og); el('stop', { offset: 1, 'stop-color': '#b5d2ef' }, og);
    var lg = el('linearGradient', { id: 'tm-land', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': '#c9a35a' }, lg); el('stop', { offset: .45, 'stop-color': '#8cc152' }, lg); el('stop', { offset: 1, 'stop-color': '#56a43c' }, lg);
    el('clipPath', { id: 'tm-clip' }, defs).appendChild(el('rect', { x: L, y: T, width: pw, height: ph }));
    var g = el('g', { 'clip-path': 'url(#tm-clip)' }, svg);
    el('rect', { x: L, y: T, width: pw, height: ph, fill: 'url(#tm-sea)' }, g);
    var path = function (pts) { return 'M' + pts.map(function (p) { return X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join('L') + 'Z'; };
    /* shelf halo, then travel-time contours (constant-speed estimate), then land */
    ['mainland', 'sumatra', 'srilanka', 'java'].forEach(function (k) { el('path', { d: path(LAND[k]), fill: '#e4f0fb', stroke: '#e4f0fb', 'stroke-width': 16, 'stroke-linejoin': 'round' }, g); });
    var ex = 95.9, ey = 3.3, kmdeg = 111.2, v = 700;
    for (var h = 1; h <= 5; h++) { var r = v * h / kmdeg, dashed = h % 2 === 0; el('ellipse', { cx: X(ex), cy: Y(ey), rx: r / (x1 - x0) * pw, ry: r / (y1 - y0) * ph, fill: 'none', stroke: '#222', 'stroke-width': 1.1, 'stroke-dasharray': dashed ? '7 5' : '' }, g); }
    var labs = [[1, 91.2, 6.7], [2, 87.9, 8.8], [3, 76.5, 6.3], [4, 74, 10.2], [5, 72.2, 14.5]];
    ['mainland', 'sumatra', 'srilanka', 'java'].forEach(function (k) { el('path', { d: path(LAND[k]), fill: 'url(#tm-land)', stroke: '#35602a', 'stroke-width': 1 }, g); });
    ISLES.forEach(function (p) { el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 2.4, fill: '#3f7a2f' }, g); });
    var gz = el('path', { d: path([[92.3, 14.3], [93.9, 14.1], [94.2, 12], [93.8, 9.5], [95.2, 6.4], [95.3, 3.2], [94.4, 3], [93.2, 5.5], [92.2, 9], [92, 12]]), fill: 'rgba(110,110,125,.45)', stroke: 'rgba(80,80,95,.7)' }, g);
    AFTER.forEach(function (p) { el('circle', { cx: X(p[0]), cy: Y(p[1]), r: p[2] + 1.5, fill: '#f3a6c0', stroke: '#5a2a3a', 'stroke-width': .8 }, g); });
    var halo = function (x, y, txt, o) { o = o || {}; var a = { x: x, y: y, 'font-size': o.fs || 15, 'text-anchor': o.anchor || 'start', fill: o.fill || '#111', stroke: o.stroke === false ? 'none' : '#fff', 'stroke-width': o.stroke === false ? 0 : 3.2, 'paint-order': 'stroke', 'font-style': o.it ? 'italic' : 'normal', 'font-weight': o.w || 400 }; if (o.rot) a.transform = 'rotate(' + o.rot + ' ' + x + ' ' + y + ')'; if (o.ls) a['letter-spacing'] = o.ls; return el('text', a, g, txt); };
    labs.forEach(function (q) { halo(X(q[1]), Y(q[2]), q[0] + ' h', { fs: 13, anchor: 'middle' }); });
    halo(X(77), Y(19), 'India', { fs: 20, ls: 3, anchor: 'middle', stroke: false, fill: '#2a2313' }); halo(X(100.5), Y(0.3) + 10, 'Sumatra', { fs: 16, rot: 42, ls: 2, stroke: false, fill: '#1f3b17' });
    halo(X(81.2), Y(8.2), 'Sri Lanka', { fs: 14, anchor: 'start' }); halo(X(72.3), Y(2.6), 'Maldives', { fs: 14, rot: -90, anchor: 'middle' });
    halo(X(88), Y(-11.4), 'Indian Ocean', { fs: 30, it: true, anchor: 'middle', stroke: false, fill: '#16355c' });
    /* Jason-1 track with sea-level anomaly, offset to the west (positive) as in the original */
    var lonAt = function (lat) { return 81.66 + 0.36 * (lat + 12); };
    el('polyline', { points: [-12, 17.5].map(function (la) { return X(lonAt(la)) + ',' + Y(la); }).join(' '), fill: 'none', stroke: '#222', 'stroke-width': 1 }, g);
    if (J && J.lat) {
      var sc = 0.02, n = J.lat.length;
      for (var q = 0; q < n - 1; q++) { var l1 = J.lat[q], l2 = J.lat[q + 1]; if (l1 < -12 || l2 > 17.5) continue;
        var a1 = J.c109[q] - J.c108[q], a2 = J.c109[q + 1] - J.c108[q + 1], c = (a1 + a2) / 2 >= 0 ? '#e11d1d' : '#22b8e8';
        el('polygon', { points: [[lonAt(l1), l1], [lonAt(l1) - a1 * sc, l1], [lonAt(l2) - a2 * sc, l2], [lonAt(l2), l2]].map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' '), fill: c, stroke: c, 'stroke-width': .5 }, g); }
    }
    /* epicentre star */
    var sx = X(95.9), sy = Y(3.3), pts = []; for (var s2 = 0; s2 < 10; s2++) { var rr = s2 % 2 ? 7 : 17, aa2 = -Math.PI / 2 + s2 * Math.PI / 5; pts.push((sx + rr * Math.cos(aa2)).toFixed(1) + ',' + (sy + rr * Math.sin(aa2)).toFixed(1)); }
    el('polygon', { points: pts.join(' '), fill: '#e8112d', stroke: '#450a0a', 'stroke-width': 1.2 }, g);
    var tx = X(lonAt(-5.5)), ty = Y(-5.5); el('circle', { cx: tx, cy: ty, r: 6, fill: 'none', stroke: '#111', 'stroke-width': 1.3 }, g);
    el('line', { x1: X(78.5), y1: ty, x2: tx - 8, y2: ty, stroke: '#111', 'stroke-width': 1.5 }, g); el('polygon', { points: (tx - 8) + ',' + ty + ' ' + (tx - 17) + ',' + (ty - 4) + ' ' + (tx - 17) + ',' + (ty + 4), fill: '#111' }, g);
    halo(X(77.5), ty - 8, 'Tsunami wave front', { fs: 14 });
    /* legend */
    var lx = X(86), ly = Y(-13.9) - 8; el('rect', { x: lx - 8, y: ly - 20, width: 296, height: 38, fill: '#fff', stroke: '#222', 'stroke-width': 1 }, g);
    var st = []; for (var s3 = 0; s3 < 10; s3++) { var r3 = s3 % 2 ? 4.5 : 11, a3 = -Math.PI / 2 + s3 * Math.PI / 5; st.push((lx + 14 + r3 * Math.cos(a3)).toFixed(1) + ',' + (ly + r3 * Math.sin(a3)).toFixed(1)); }
    el('polygon', { points: st.join(' '), fill: '#e8112d', stroke: '#450a0a' }, g); halo(lx + 32, ly + 5, 'Earthquake M = 9.0', { fs: 14, stroke: false }); el('circle', { cx: lx + 188, cy: ly, r: 5.5, fill: '#f3a6c0', stroke: '#5a2a3a' }, g); halo(lx + 199, ly + 5, 'Aftershocks', { fs: 14, stroke: false });
    /* frame, ticks */
    el('rect', { x: L, y: T, width: pw, height: ph, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.3 }, svg);
    [70, 80, 90, 100, 110].forEach(function (v) { el('line', { x1: X(v), x2: X(v), y1: T + ph, y2: T + ph + 6, stroke: 'currentColor' }, svg); el('text', { x: X(v), y: T + ph + 24, 'font-size': 15, 'text-anchor': 'middle', fill: 'currentColor' }, svg, v + (v === 110 ? '°E' : '')); });
    [-10, 0, 10, 20].forEach(function (v) { el('line', { x1: L - 6, x2: L, y1: Y(v), y2: Y(v), stroke: 'currentColor' }, svg); el('text', { x: L - 10, y: Y(v) + 5, 'font-size': 15, 'text-anchor': 'end', fill: 'currentColor' }, svg, v + (v === 20 ? '°N' : '')); });
    el('text', { x: L + pw / 2, y: 24, 'font-size': 14, 'text-anchor': 'middle', fill: 'currentColor', 'font-weight': 600 }, svg, 'Tsunami travel-time contours and Jason-1 sea-level anomaly, 26 December 2004');
    el('text', { x: L + pw / 2, y: H - 8, 'font-size': 12, 'text-anchor': 'middle', fill: 'currentColor', 'fill-opacity': .8 }, svg, 'Hand-drawn coastlines; constant-speed contours; anomaly = cycle 109 \u2212 cycle 108 (west = rise)');
  }
  function go() { [].forEach.call(document.querySelectorAll('.tsu-wave'), wave); [].forEach.call(document.querySelectorAll('.tsu-map'), map); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();
