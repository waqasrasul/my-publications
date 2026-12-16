/* Interactive time-series figures drawn as SVG (theme-aware via currentColor).
   Markup:  <div class="tsplot" data-title="..."><script type="application/json">{...}</script></div>
   JSON:    {"panels":[{"title","xlabel","ylabel","xlim":[a,b],"ylim":[a,b],"xticks":[],"yticks":[],
              "series":[{"x":[],"y":[],"style":"line|dots","name":""}],"marks":[{"x":..,"y":..,"label":""}]}],
            "duration": 8, "unit": "min", "scrub": [a,b]}
   The shared "time" t runs over `scrub`; each point is drawn once its x <= t. Play / pause / scrub / reset. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  /* TeX-ish labels without MathJax: $x$ -> italic variable, x_{0} / x_0 -> subscript, x^{2} -> superscript, \alpha etc. -> Greek */
  var GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Delta: 'Δ', Omega: 'Ω', Sigma: 'Σ', Lambda: 'Λ', times: '×', cdot: '·', infty: '∞', pm: '±', approx: '≈', le: '≤', ge: '≥', to: '→', partial: '∂', nabla: '∇', degree: '°' };
  function TX(str) {
    if (str == null) return '';
    var t = String(str);
    t = t.replace(/\\([A-Za-z]+)/g, function (m, n) { return GREEK[n] || m; });
    t = t.replace(/\$([^$]+)\$/g, function (m, v) { return '<tspan font-style="italic">' + v + '</tspan>'; });
    t = t.replace(/([A-Za-z0-9α-ωΑ-Ω)])_\{([^}]*)\}|([A-Za-z0-9α-ωΑ-Ω)])_([A-Za-z0-9])/g, function (m, a, b, c, d) { return (a || c) + '<tspan baseline-shift="sub" font-size="75%">' + (b || d) + '</tspan>'; });
    t = t.replace(/([A-Za-z0-9α-ωΑ-Ω)])\^\{([^}]*)\}|([A-Za-z0-9α-ωΑ-Ω)])\^([A-Za-z0-9+\-])/g, function (m, a, b, c, d) { return (a || c) + '<tspan baseline-shift="super" font-size="75%">' + (b || d) + '</tspan>'; });
    if (/^[A-Za-zα-ωΑ-Ω]$/.test(t)) t = '<tspan font-style="italic">' + t + '</tspan>';
    return t;
  }
  function f(n) { return Math.round(n * 10) / 10; }
  /* automatic annotation placement: choose the first candidate offset whose text box stays inside the plot area
     and does not touch the plotted curves, other markers or other labels (fewest collisions if none is free) */
  function placeMarks(c) {
    var mk = c.p.marks || [], samples = [], FS = 12, CW = 6.4, boxes = [], pts = mk.map(function (m) { return [c.px(m.x), c.py(m.y)]; });
    (c.p.series || []).forEach(function (S) {
      var X = S.x.map(function (x) { return c.px(x); }), Y = S.y.map(function (y) { return c.py(y); });
      if (S.style === 'dots') X.forEach(function (x, j) { samples.push([x, Y[j]]); });
      else for (var j = 0; j < X.length - 1; j++) { var n = Math.max(1, Math.ceil(Math.hypot(X[j + 1] - X[j], Y[j + 1] - Y[j]) / 3)); for (var q = 0; q <= n; q++) samples.push([X[j] + (X[j + 1] - X[j]) * q / n, Y[j] + (Y[j + 1] - Y[j]) * q / n]); }
    });
    var xl = c.L + 3, xr = c.L + c.w - 3, yt = c.y0t + 12, yb = c.y0t + c.h - 3;
    var cand = [[12, -12, 'start'], [12, 18, 'start'], [-12, -12, 'end'], [-12, 18, 'end'], [14, 4, 'start'], [-14, 4, 'end'], [0, -16, 'middle'], [0, 24, 'middle'],
                [16, -28, 'start'], [16, 32, 'start'], [-16, -28, 'end'], [-16, 32, 'end'], [0, -32, 'middle'], [0, 40, 'middle'], [28, -14, 'start'], [-28, -14, 'end']];
    c.pl = mk.map(function (m, i) {
      var tw = String(m.label).length * CW, best = null, bs = 1e9, list = (m.dx === undefined ? [] : [[m.dx, m.dy === undefined ? -8 : m.dy, m.anchor || 'start']]).concat(cand);
      for (var k = 0; k < list.length; k++) {
        var o = list[k], x = pts[i][0] + o[0], y = pts[i][1] + o[1], x0 = o[2] === 'end' ? x - tw : o[2] === 'middle' ? x - tw / 2 : x, b = [x0 - 2, y - FS + 1, x0 + tw + 2, y + 4], sc = 0;
        if (b[0] < xl || b[2] > xr || b[1] < yt || b[3] > yb) sc += 50;
        samples.forEach(function (q) { if (q[0] > b[0] - 3 && q[0] < b[2] + 3 && q[1] > b[1] - 3 && q[1] < b[3] + 3) sc++; });
        pts.forEach(function (q) { if (q[0] > b[0] - 7 && q[0] < b[2] + 7 && q[1] > b[1] - 7 && q[1] < b[3] + 7) sc += 20; });
        boxes.forEach(function (q) { if (b[0] < q[2] + 3 && b[2] > q[0] - 3 && b[1] < q[3] + 2 && b[3] > q[1] - 2) sc += 30; });
        if (sc < bs) { bs = sc; best = { dx: o[0], dy: o[1], anchor: o[2], box: b }; if (sc === 0) break; }
      }
      boxes.push(best.box); return best;
    });
  }
  function build(root, cfg) {
    cfg = cfg || JSON.parse(root.querySelector('script').textContent);
    var rw = root.clientWidth || 640, W = cfg.responsive && rw < 640 ? Math.max(320, Math.round(rw)) : 640, PH0 = cfg.panelHeight || 250, L = (cfg.responsive && W < 560 ? 56 : 64), R = (cfg.responsive && W < 560 ? 12 : 18), T = 40, B = cfg.tight ? 40 : 50, P = cfg.panels, H = 0; P.forEach(function (p) { p.PH = p.height || PH0; p.Y0 = H; H += p.PH + (p.cbar ? 68 : 0); });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', cfg.label || '');
    svg.setAttribute('class', 'tsp-svg'); svg.setAttribute('fill', 'currentColor');
    var dyn = [];
    P.forEach(function (p, k) {
      var PH = p.PH, y0 = p.Y0, w = W - L - R + (p.y2ticks ? -30 : 0), h = PH - T - B;
      var px = function (x) { return L + (x - p.xlim[0]) / (p.xlim[1] - p.xlim[0]) * w; };
      var py = function (y) { return y0 + T + (1 - (y - p.ylim[0]) / (p.ylim[1] - p.ylim[0])) * h; };
      var s = '<text x="' + (L + w / 2) + '" y="' + (y0 + 22) + '" font-size="15" font-weight="600" text-anchor="middle">' + TX(p.title) + '</text>';
      var cid = 'tspc' + Math.random().toString(36).slice(2, 8);
      if (p.image) { var im = p.image; s += '<clipPath id="' + cid + '"><rect class="tsp-clip" x="' + L + '" y="' + (y0 + T) + '" width="0" height="' + h + '"/></clipPath><filter id="' + cid + 'f" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.12"/></filter><image href="' + im.href + '" filter="url(#' + cid + 'f)" opacity=".42" x="' + f(px(im.x0)) + '" y="' + f(py(im.y1)) + '" width="' + f(px(im.x1) - px(im.x0)) + '" height="' + f(py(im.y0) - py(im.y1)) + '" preserveAspectRatio="none"/><image href="' + im.href + '" x="' + f(px(im.x0)) + '" y="' + f(py(im.y1)) + '" width="' + f(px(im.x1) - px(im.x0)) + '" height="' + f(py(im.y0) - py(im.y1)) + '" preserveAspectRatio="none" clip-path="url(#' + cid + ')"/>'; }
      if (p.curve) { s += '<path d="M' + p.curve.x.map(function (x, i) { return f(px(x)) + ' ' + f(py(p.curve.y[i])); }).join(' L') + '" fill="none" stroke="currentColor" stroke-width="2.4"/>'; }
      if (p.legend) { var lw = p.legend.map(function (lg) { return 34 + lg.name.length * 6.6 + 22; }), tot = lw.reduce(function (a, b) { return a + b; }, 0), lx0 = L + w - tot + 12; p.legend.forEach(function (lg, i) { var lx = lx0, ly = y0 + T - 8; for (var q = 0; q < i; q++) lx += lw[q]; s += '<line x1="' + lx + '" x2="' + (lx + 26) + '" y1="' + ly + '" y2="' + ly + '" class="' + lg.cls + '" stroke-width="2.3"/><text x="' + (lx + 32) + '" y="' + (ly + 4) + '" font-size="12">' + TX(lg.name) + '</text>'; }); }
      if (p.cbar) { var cy = y0 + PH + 14, cw = Math.min(260, w), cx = L + (w - cw) / 2, gid = cid + 'g'; var stops = ''; for (var q = 0; q <= 10; q++) { var v = q / 10, r = Math.max(0, Math.min(1, 1.5 - Math.abs(4 * v - 3))), g = Math.max(0, Math.min(1, 1.5 - Math.abs(4 * v - 2))), b = Math.max(0, Math.min(1, 1.5 - Math.abs(4 * v - 1))); stops += '<stop offset="' + (v * 100) + '%" stop-color="rgb(' + Math.round(r * 255) + ',' + Math.round(g * 255) + ',' + Math.round(b * 255) + ')"/>'; }
        s += '<defs><linearGradient id="' + gid + '">' + stops + '</linearGradient></defs><rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="12" fill="url(#' + gid + ')" stroke="currentColor" stroke-width=".8"/>';
        p.cbar.ticks.forEach(function (t) { var tx = cx + (t + 10) / 10 * cw; s += '<line x1="' + tx + '" x2="' + tx + '" y1="' + (cy + 12) + '" y2="' + (cy + 17) + '" stroke="currentColor"/><text x="' + tx + '" y="' + (cy + 29) + '" font-size="11" text-anchor="middle">' + t + '</text>'; });
        s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + 44) + '" font-size="12" font-style="italic" text-anchor="middle">' + TX(p.cbar.label) + '</text>'; }
      s += '<rect x="' + L + '" y="' + (y0 + T) + '" width="' + w + '" height="' + h + '" fill="none" stroke="currentColor" stroke-width="1.2"/>';
      if (cfg.grid || p.grid) { var tvg = function (t) { return t instanceof Array ? t[0] : t; }; (p.xticks || []).forEach(function (t) { s += '<line x1="' + f(px(tvg(t))) + '" x2="' + f(px(tvg(t))) + '" y1="' + (y0 + T) + '" y2="' + (y0 + T + h) + '" stroke="currentColor" stroke-opacity=".13"/>'; }); (p.yticks || []).forEach(function (t) { s += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + f(py(tvg(t))) + '" y2="' + f(py(tvg(t))) + '" stroke="currentColor" stroke-opacity=".13"/>'; }); }
      var tv = function (t) { return t instanceof Array ? t[0] : t; }, tl = function (t) { return t instanceof Array ? t[1] : t; };
      (p.xticks || []).forEach(function (t) { s += '<line x1="' + f(px(tv(t))) + '" x2="' + f(px(tv(t))) + '" y1="' + (y0 + T + h) + '" y2="' + (y0 + T + h + 5) + '" stroke="currentColor"/><text x="' + f(px(tv(t))) + '" y="' + (y0 + T + h + 19) + '" font-size="12" text-anchor="middle">' + TX(String(tl(t))) + '</text>'; });
      (p.yticks || []).forEach(function (t) { s += '<line x1="' + (L - 5) + '" x2="' + L + '" y1="' + f(py(tv(t))) + '" y2="' + f(py(tv(t))) + '" stroke="currentColor"/><text x="' + (L - 9) + '" y="' + f(py(tv(t)) + 4) + '" font-size="12" text-anchor="end">' + TX(String(tl(t))) + '</text>'; });
      (p.y2ticks || []).forEach(function (t) { s += '<line x1="' + (L + w) + '" x2="' + (L + w + 5) + '" y1="' + f(py(tv(t))) + '" y2="' + f(py(tv(t))) + '" stroke="currentColor"/><text x="' + (L + w + 8) + '" y="' + f(py(tv(t)) + 4) + '" font-size="12">' + TX(String(tl(t))) + '</text>'; });
      if (p.y2label) s += '<text transform="translate(' + (W - 8) + ' ' + (y0 + T + h / 2) + ') rotate(90)" font-size="13" font-style="italic" text-anchor="middle">' + TX(p.y2label) + '</text>';
      if (p.zero !== undefined) s += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + f(py(p.zero)) + '" y2="' + f(py(p.zero)) + '" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4" opacity=".7"/>';
      s += '<text x="' + (L + w / 2) + '" y="' + (y0 + PH - 8) + '" font-size="13" font-style="italic" text-anchor="middle">' + TX(p.xlabel) + '</text>';
      s += '<text transform="translate(15 ' + (y0 + T + h / 2) + ') rotate(-90)" font-size="13" font-style="italic" text-anchor="middle">' + TX(p.ylabel) + '</text>';
      var g = document.createElementNS(NS, 'g'); g.innerHTML = s; svg.appendChild(g);
      var d = document.createElementNS(NS, 'g'); svg.appendChild(d);
      var C = { p: p, d: d, px: px, py: py, g: g, L: L, w: w, y0t: y0 + T, h: h }; dyn.push(C); if (cfg.autolabel) placeMarks(C);
    });
    var ctl = document.createElement('div'); ctl.className = 'tsp-ctl';
    ctl.innerHTML = '<button type="button" class="tsp-play">Play</button><input type="range" min="0" max="1000" value="1000" aria-label="Time"><button type="button" class="tsp-reset">Reset</button><span class="tsp-read"></span>';
    root.appendChild(svg); root.appendChild(ctl);
    var rng = ctl.querySelector('input'), btn = ctl.querySelector('.tsp-play'), rd = ctl.querySelector('.tsp-read');
    var a = cfg.scrub[0], b = cfg.scrub[1];
    function draw(u) {
      var t = a + (b - a) * u;
      dyn.forEach(function (c) {
        var s = ''; var cl = c.g.querySelector('.tsp-clip'); if (cl) cl.setAttribute('width', Math.max(0, Math.min(c.w, c.px(t) - c.L)));
        (c.p.series || []).forEach(function (S, i) {
          var cls = S.cls || ('tsp-s' + i), lcls = S.lcls || S.cls || ('tsp-l' + i), pts = [], last = -1;
          for (var j = 0; j < S.x.length; j++) { if ((S.t ? S.t[j] : S.x[j]) <= t + 1e-9) { pts.push(f(c.px(S.x[j])) + ' ' + f(c.py(S.y[j]))); last = j; } }
          if (S.style !== 'dots' && pts.length > 1) s += '<path d="' + (S.smooth && pts.length > 2 ? smoothPath(pts) : 'M' + pts.join(' L')) + '" fill="none" class="' + lcls + '" stroke-width="' + (S.w || (S.cls === 'tsp-ink' ? 1.3 : 2.3)) + '"/>';
          if (S.style === 'dots') pts.forEach(function (q) { var z = q.split(' '); s += '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + (S.r || 3.6) + '" class="' + cls + '" stroke="none"/>'; });
          else if (last >= 0 && (!S.cls || S.head)) s += '<circle cx="' + f(c.px(S.x[last])) + '" cy="' + f(c.py(S.y[last])) + '" r="4.4" class="' + cls + '" stroke="none"/>';
        });
        (c.p.marks || []).forEach(function (m, mi) {
          var pl = c.pl && c.pl[mi], dx = pl ? pl.dx : (m.dx === undefined ? 10 : m.dx), dy = pl ? pl.dy : (m.dy === undefined ? -8 : m.dy), an = pl ? pl.anchor : m.anchor;
          if ((m.t === undefined ? m.x : m.t) <= t + 1e-9) s += (Math.abs(dy) > 13 || Math.abs(dx) > 20 ? '<line x1="' + f(c.px(m.x) + (dx > 0 ? 4 : dx < 0 ? -4 : 0)) + '" y1="' + f(c.py(m.y) + (dy > 0 ? 5 : -5)) + '" x2="' + f(c.px(m.x) + dx - (an === 'end' ? -2 : an === 'middle' ? 0 : 2)) + '" y2="' + f(c.py(m.y) + dy + (dy > 0 ? -12 : 4)) + '" class="tsp-mark" stroke-width="1" opacity=".7"/>' : '') + '<circle cx="' + f(c.px(m.x)) + '" cy="' + f(c.py(m.y)) + '" r="5" fill="none" class="tsp-mark" stroke="#e11d48" stroke-width="2"/><text x="' + f(c.px(m.x) + dx) + '" y="' + f(c.py(m.y) + dy) + '" font-size="12" fill="currentColor"' + (an ? ' text-anchor="' + an + '"' : '') + '>' + TX(m.label) + '</text>';
        });
        c.d.innerHTML = s;
      });
      if (cfg.start) { var d = new Date(Date.parse(cfg.start) + Math.round(t * 3600000)), M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], z = function (n) { return (n < 10 ? '0' : '') + n; }; rd.textContent = z(d.getUTCDate()) + ' ' + M[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', ' + z(d.getUTCHours()) + ':' + z(d.getUTCMinutes()) + ' UTC'; }
      else { var tv = (Math.round(t * 10) / 10).toFixed(1), ml = Math.max(String(cfg.scrub ? Math.max(Math.abs(cfg.scrub[0]), Math.abs(cfg.scrub[1])) : 99).length + 3, 5); while (tv.length < ml + (t < 0 ? 0 : 1) && tv.length < ml + 1) tv = ' ' + tv; rd.textContent = (cfg.tlabel || 't') + ' = ' + tv + ' ' + (cfg.unit || ''); }
    }
    var timer = null, u = 1;
    function stop() { if (timer) { cancelAnimationFrame(timer); timer = null; } btn.textContent = 'Play'; }
    function play() {
      if (u >= 1) u = 0; btn.textContent = 'Pause'; var t0 = null, u0 = u, dur = (cfg.duration || 8) * 1000;
      (function step(ts) { if (t0 === null) t0 = ts; u = Math.min(1, u0 + (ts - t0) / (dur * (1 - u0 > 0 ? 1 : 1)) ); rng.value = Math.round(u * 1000); draw(u); if (u < 1) timer = requestAnimationFrame(step); else stop(); })(performance.now());
    }
    btn.addEventListener('click', function () { timer ? stop() : play(); });
    rng.addEventListener('input', function () { stop(); u = rng.value / 1000; draw(u); });
    ctl.querySelector('.tsp-reset').addEventListener('click', function () { stop(); u = 0; rng.value = 0; draw(0); });
    draw(1);
    if (cfg.responsive && !root.__rz) { root.__rz = true; var lastW = rw; window.addEventListener('resize', function () { var n = root.clientWidth || 640; if (Math.abs(n - lastW) > 40 && (n < 640 || lastW < 640)) { lastW = n; root.innerHTML = ''; build(root, cfg); } }); }
  }
  function smoothPath(pts) { var q = pts.map(function (p) { var z = p.split(' '); return [+z[0], +z[1]]; }), d = 'M' + q[0][0] + ' ' + q[0][1]; for (var i = 0; i < q.length - 1; i++) { var p0 = q[Math.max(0, i - 1)], p1 = q[i], p2 = q[i + 1], p3 = q[Math.min(q.length - 1, i + 2)]; d += 'C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ',' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ',' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); } return d; }
  (function () { if (document.getElementById('tsp-rd-css')) return; var st = document.createElement('style'); st.id = 'tsp-rd-css'; st.textContent = 'html .tsplot .tsp-svg text{font-family:"STIX Two Text","STIX Two Math",STIXGeneral,"Latin Modern Roman","Cambria Math","Times New Roman",Times,serif!important;font-style:normal}html .tsplot .tsp-svg text[font-style="italic"],html .tsplot .tsp-svg tspan[font-style="italic"]{font-style:italic!important;font-weight:400}.tsp-read,.hm-lab,.hmplot .tsp-lab{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:pre;text-align:left;display:inline-block;min-width:24ch;font-size:.85rem}.tsp-read{min-width:22ch;text-align:right}.hmplot .tsp-lab{display:block;margin:0 auto;text-align:center;width:24ch}'; document.head.appendChild(st); })();
  function init() { document.querySelectorAll('.tsplot').forEach(function (r) { if (r.dataset.src) { fetch(r.dataset.src).then(function (x) { return x.json(); }).then(function (c) { build(r, c); }).catch(function () { r.textContent = 'Figure data could not be loaded.'; }); } else build(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
