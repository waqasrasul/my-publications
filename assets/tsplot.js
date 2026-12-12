/* Interactive time-series figures drawn as SVG (theme-aware via currentColor).
   Markup:  <div class="tsplot" data-title="..."><script type="application/json">{...}</script></div>
   JSON:    {"panels":[{"title","xlabel","ylabel","xlim":[a,b],"ylim":[a,b],"xticks":[],"yticks":[],
              "series":[{"x":[],"y":[],"style":"line|dots","name":""}],"marks":[{"x":..,"y":..,"label":""}]}],
            "duration": 8, "unit": "min", "scrub": [a,b]}
   The shared "time" t runs over `scrub`; each point is drawn once its x <= t. Play / pause / scrub / reset. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function f(n) { return Math.round(n * 10) / 10; }
  function build(root, cfg) {
    cfg = cfg || JSON.parse(root.querySelector('script').textContent);
    var W = 640, PH0 = cfg.panelHeight || 250, L = 64, R = 18, T = 40, B = 50, P = cfg.panels, H = 0; P.forEach(function (p) { p.PH = p.height || PH0; p.Y0 = H; H += p.PH + (p.cbar ? 68 : 0); });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', cfg.label || '');
    svg.setAttribute('class', 'tsp-svg'); svg.setAttribute('fill', 'currentColor');
    var dyn = [];
    P.forEach(function (p, k) {
      var PH = p.PH, y0 = p.Y0, w = W - L - R + (p.y2ticks ? -30 : 0), h = PH - T - B;
      var px = function (x) { return L + (x - p.xlim[0]) / (p.xlim[1] - p.xlim[0]) * w; };
      var py = function (y) { return y0 + T + (1 - (y - p.ylim[0]) / (p.ylim[1] - p.ylim[0])) * h; };
      var s = '<text x="' + (L + w / 2) + '" y="' + (y0 + 22) + '" font-size="15" font-weight="600" text-anchor="middle">' + p.title + '</text>';
      var cid = 'tspc' + Math.random().toString(36).slice(2, 8);
      if (p.image) { var im = p.image; s += '<clipPath id="' + cid + '"><rect class="tsp-clip" x="' + L + '" y="' + (y0 + T) + '" width="0" height="' + h + '"/></clipPath><image href="' + im.href + '" x="' + f(px(im.x0)) + '" y="' + f(py(im.y1)) + '" width="' + f(px(im.x1) - px(im.x0)) + '" height="' + f(py(im.y0) - py(im.y1)) + '" preserveAspectRatio="none" clip-path="url(#' + cid + ')"/>'; }
      if (p.curve) { s += '<path d="M' + p.curve.x.map(function (x, i) { return f(px(x)) + ' ' + f(py(p.curve.y[i])); }).join(' L') + '" fill="none" stroke="currentColor" stroke-width="2.4"/>'; }
      if (p.legend) { p.legend.forEach(function (lg, i) { var lx = L + w - 280 + i * 140, ly = y0 + T - 8; s += '<line x1="' + lx + '" x2="' + (lx + 28) + '" y1="' + ly + '" y2="' + ly + '" class="' + lg.cls + '" stroke-width="2.3"/><text x="' + (lx + 34) + '" y="' + (ly + 4) + '" font-size="12">' + lg.name + '</text>'; }); }
      if (p.cbar) { var cy = y0 + PH + 14, cw = Math.min(260, w), cx = L + (w - cw) / 2, gid = cid + 'g'; var stops = ''; for (var q = 0; q <= 10; q++) { var v = q / 10, r = Math.max(0, Math.min(1, 1.5 - Math.abs(4 * v - 3))), g = Math.max(0, Math.min(1, 1.5 - Math.abs(4 * v - 2))), b = Math.max(0, Math.min(1, 1.5 - Math.abs(4 * v - 1))); stops += '<stop offset="' + (v * 100) + '%" stop-color="rgb(' + Math.round(r * 255) + ',' + Math.round(g * 255) + ',' + Math.round(b * 255) + ')"/>'; }
        s += '<defs><linearGradient id="' + gid + '">' + stops + '</linearGradient></defs><rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="12" fill="url(#' + gid + ')" stroke="currentColor" stroke-width=".8"/>';
        p.cbar.ticks.forEach(function (t) { var tx = cx + (t + 10) / 10 * cw; s += '<line x1="' + tx + '" x2="' + tx + '" y1="' + (cy + 12) + '" y2="' + (cy + 17) + '" stroke="currentColor"/><text x="' + tx + '" y="' + (cy + 29) + '" font-size="11" text-anchor="middle">' + t + '</text>'; });
        s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + 44) + '" font-size="12" font-style="italic" text-anchor="middle">' + p.cbar.label + '</text>'; }
      s += '<rect x="' + L + '" y="' + (y0 + T) + '" width="' + w + '" height="' + h + '" fill="none" stroke="currentColor" stroke-width="1.2"/>';
      var tv = function (t) { return t instanceof Array ? t[0] : t; }, tl = function (t) { return t instanceof Array ? t[1] : t; };
      (p.xticks || []).forEach(function (t) { s += '<line x1="' + f(px(tv(t))) + '" x2="' + f(px(tv(t))) + '" y1="' + (y0 + T + h) + '" y2="' + (y0 + T + h + 5) + '" stroke="currentColor"/><text x="' + f(px(tv(t))) + '" y="' + (y0 + T + h + 19) + '" font-size="12" text-anchor="middle">' + tl(t) + '</text>'; });
      (p.yticks || []).forEach(function (t) { s += '<line x1="' + (L - 5) + '" x2="' + L + '" y1="' + f(py(tv(t))) + '" y2="' + f(py(tv(t))) + '" stroke="currentColor"/><text x="' + (L - 9) + '" y="' + f(py(tv(t)) + 4) + '" font-size="12" text-anchor="end">' + tl(t) + '</text>'; });
      (p.y2ticks || []).forEach(function (t) { s += '<line x1="' + (L + w) + '" x2="' + (L + w + 5) + '" y1="' + f(py(tv(t))) + '" y2="' + f(py(tv(t))) + '" stroke="currentColor"/><text x="' + (L + w + 8) + '" y="' + f(py(tv(t)) + 4) + '" font-size="12">' + tl(t) + '</text>'; });
      if (p.y2label) s += '<text transform="translate(' + (W - 8) + ' ' + (y0 + T + h / 2) + ') rotate(90)" font-size="13" font-style="italic" text-anchor="middle">' + p.y2label + '</text>';
      if (p.zero !== undefined) s += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + f(py(p.zero)) + '" y2="' + f(py(p.zero)) + '" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4" opacity=".7"/>';
      s += '<text x="' + (L + w / 2) + '" y="' + (y0 + PH - 8) + '" font-size="13" font-style="italic" text-anchor="middle">' + p.xlabel + '</text>';
      s += '<text transform="translate(15 ' + (y0 + T + h / 2) + ') rotate(-90)" font-size="13" font-style="italic" text-anchor="middle">' + p.ylabel + '</text>';
      var g = document.createElementNS(NS, 'g'); g.innerHTML = s; svg.appendChild(g);
      var d = document.createElementNS(NS, 'g'); svg.appendChild(d);
      dyn.push({ p: p, d: d, px: px, py: py, g: g, L: L, w: w });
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
          var cls = S.cls || ('tsp-s' + i), lcls = S.cls || ('tsp-l' + i), pts = [], last = -1;
          for (var j = 0; j < S.x.length; j++) { if ((S.t ? S.t[j] : S.x[j]) <= t + 1e-9) { pts.push(f(c.px(S.x[j])) + ' ' + f(c.py(S.y[j]))); last = j; } }
          if (S.style !== 'dots' && pts.length > 1) s += '<path d="M' + pts.join(' L') + '" fill="none" class="' + lcls + '" stroke-width="' + (S.cls === 'tsp-ink' ? 1.3 : 2.3) + '"/>';
          if (S.style === 'dots') pts.forEach(function (q) { var z = q.split(' '); s += '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="3.6" class="' + cls + '" stroke="none"/>'; });
          else if (last >= 0 && !S.cls) s += '<circle cx="' + f(c.px(S.x[last])) + '" cy="' + f(c.py(S.y[last])) + '" r="4.4" class="' + cls + '" stroke="none"/>';
        });
        (c.p.marks || []).forEach(function (m) {
          if ((m.t === undefined ? m.x : m.t) <= t + 1e-9) s += '<circle cx="' + f(c.px(m.x)) + '" cy="' + f(c.py(m.y)) + '" r="5" fill="none" stroke="#e11d48" stroke-width="2"/><text x="' + f(c.px(m.x) + (m.dx === undefined ? 10 : m.dx)) + '" y="' + f(c.py(m.y) + (m.dy === undefined ? -8 : m.dy)) + '" font-size="12" fill="currentColor"' + (m.anchor ? ' text-anchor="' + m.anchor + '"' : '') + '>' + m.label + '</text>';
        });
        c.d.innerHTML = s;
      });
      if (cfg.start) { var d = new Date(Date.parse(cfg.start) + Math.round(t * 3600000)), M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], z = function (n) { return (n < 10 ? '0' : '') + n; }; rd.textContent = d.getUTCDate() + ' ' + M[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', ' + z(d.getUTCHours()) + ':' + z(d.getUTCMinutes()) + ' UTC'; }
      else rd.textContent = (cfg.tlabel || 't') + ' = ' + (Math.round(t * 10) / 10) + ' ' + (cfg.unit || '');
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
  }
  function init() { document.querySelectorAll('.tsplot').forEach(function (r) { if (r.dataset.src) { fetch(r.dataset.src).then(function (x) { return x.json(); }).then(function (c) { build(r, c); }).catch(function () { r.textContent = 'Figure data could not be loaded.'; }); } else build(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
