/* Animated, theme-aware figure players for the tsunami paper (Figures 3 and 4).
   Data: data/fig3.json, data/fig4.json, written by tsunami_figures.py. */
(function () {
  var G = 9.81;
  function ink() { return getComputedStyle(document.body).color; }
  function viridis(v) { var s = [[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]], x = v * 4, i = Math.min(3, Math.floor(x)), f = x - i, a = s[i], b = s[i+1]; return 'rgb(' + [0,1,2].map(function (k) { return Math.round(a[k] + (b[k]-a[k])*f); }).join(',') + ')'; }
  function setup(root) {
    var cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), sl = root.querySelector('.tp-t'), lab = root.querySelector('.tp-lab'), pb = root.querySelector('.tp-play');
    var kind = root.dataset.kind, D = null, timer = null;
    function txt(s, x, y, size, al, rot) { ctx.save(); ctx.fillStyle = ink(); ctx.font = size + 'px "STIX Two Text", Georgia, serif'; ctx.textAlign = al || 'left'; if (rot) { ctx.translate(x, y); ctx.rotate(-Math.PI/2); ctx.fillText(s, 0, 0); } else ctx.fillText(s, x, y); ctx.restore(); }
    function axes(l, t, r, b) { ctx.strokeStyle = ink(); ctx.lineWidth = 2; ctx.strokeRect(l, t, r - l, b - t); }
    function drawLandslide() {
      var fr = D.frames[+sl.value], L = 150, T = 40, R = 1400, B = 470, xs = D.x_km, xmin = xs[0], xmax = xs[xs.length-1], ym = 20;
      ctx.clearRect(0, 0, cv.width, cv.height);
      var X = function (v) { return L + (v - xmin) / (xmax - xmin) * (R - L); }, Y = function (v) { return (T + B) / 2 - v / ym * (B - T) / 2; };
      ctx.strokeStyle = ink(); ctx.globalAlpha = .25; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.stroke(); ctx.globalAlpha = 1;
      function line(a, col, w, dash) { ctx.beginPath(); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = w; a.forEach(function (v, i) { var px = X(xs[i]), py = Y(v); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); ctx.setLineDash([]); }
      line(fr.n, ink(), 3, [10, 8]); line(fr.d, '#3b82f6', 4);
      axes(L, T, R, B);
      for (var v = -20; v <= 20; v += 10) { txt(String(v).replace('-', '−'), L - 14, Y(v) + 8, 26, 'right'); ctx.fillStyle = ink(); ctx.fillRect(L - 8, Y(v) - 1, 8, 2); }
      for (var x = -600; x <= 600; x += 200) { txt(String(x).replace('-', '−'), X(x), B + 38, 26, 'center'); }
      txt('Distance from the landslide (km)', (L + R) / 2, B + 82, 28, 'center'); txt('Surface elevation (m)', 44, (T + B) / 2, 28, 'center', true);
      ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(R - 420, T + 26); ctx.lineTo(R - 370, T + 26); ctx.stroke(); txt('linear dispersive', R - 360, T + 35, 25);
      ctx.strokeStyle = ink(); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(R - 420, T + 62); ctx.lineTo(R - 370, T + 62); ctx.stroke(); ctx.setLineDash([]); txt('shallow-water (non-dispersive)', R - 360, T + 71, 25);
      var mx = Math.max.apply(null, fr.d.map(Math.abs)); lab.textContent = 't = ' + fr.t + ' min · max |η| = ' + mx.toFixed(1) + ' m · depth ' + D.h + ' m';
    }
    function drawWavelet() {
      var k = +sl.value, fr = D.frames[k], nt = D.nt, np_ = D.periods.length, L = 150, R = 1400, T1 = 40, B1 = 330, T2 = 410, B2 = 740, hrs = nt * D.dt / 3600;
      ctx.clearRect(0, 0, cv.width, cv.height);
      var X = function (i) { return L + i / (nt - 1) * (R - L); };
      var sg = fr.sig, m = Math.max(1e-3, Math.max.apply(null, sg.map(Math.abs)) * 1.1), Y1 = function (v) { return (T1 + B1) / 2 - v / m * (B1 - T1) / 2 * .92; };
      ctx.strokeStyle = ink(); ctx.globalAlpha = .25; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y1(0)); ctx.lineTo(R, Y1(0)); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3; sg.forEach(function (v, i) { i ? ctx.lineTo(X(i), Y1(v)) : ctx.moveTo(X(i), Y1(v)); }); ctx.stroke(); axes(L, T1, R, B1);
      var raw = atob(fr.sc), c0 = document.createElement('canvas'); c0.width = nt; c0.height = np_; var c0x = c0.getContext('2d'), im = c0x.createImageData(nt, np_);
      for (var p = 0; p < np_; p++) for (var i = 0; i < nt; i++) { var v = raw.charCodeAt(p * nt + i) / 255, col = viridis(Math.pow(v, .6)).match(/\d+/g), o = ((np_ - 1 - p) * nt + i) * 4; im.data[o] = col[0]; im.data[o+1] = col[1]; im.data[o+2] = col[2]; im.data[o+3] = 255; }
      c0x.putImageData(im, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(c0, L, T2, R - L, B2 - T2); axes(L, T2, R, B2);
      var pmin = D.periods[0], pmax = D.periods[np_-1], Yp = function (T) { return B2 - Math.log(T / pmin) / Math.log(pmax / pmin) * (B2 - T2); };
      ctx.beginPath(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; var first = true;                       // theory: arrival time of period T = D / c_g(T)
      for (var q = 0; q <= 60; q++) { var T = pmin * Math.pow(pmax / pmin, q / 60), w = 2 * Math.PI / T, kk = w * w / G; for (var it = 0; it < 40; it++) kk = w * w / (G * Math.tanh(kk * D.h)); var dk = kk * 1e-4, w2 = function (kx) { return Math.sqrt(G * kx * Math.tanh(kx * D.h)); }, cg = (w2(kk + dk) - w2(kk - dk)) / (2 * dk), t = fr.D * 1e3 / cg; if (t / 3600 > hrs) continue; var px = L + t / 3600 / hrs * (R - L); first ? ctx.moveTo(px, Yp(T)) : ctx.lineTo(px, Yp(T)); first = false; }
      ctx.stroke();
      for (var h = 0; h <= 10; h += 2) txt(String(h), L + h / hrs * (R - L), B2 + 38, 26, 'center');
      txt('Time after the earthquake (h)', (L + R) / 2, B2 + 82, 28, 'center');
      [5, 10, 20, 40].forEach(function (m_) { txt(String(m_), L - 14, Yp(m_ * 60) + 8, 26, 'right'); });
      txt('Period (min)', 44, (T2 + B2) / 2, 28, 'center', true); txt('η (m)', 44, (T1 + B1) / 2, 28, 'center', true);
      txt('white curve: dispersion relation, arrival time = D / cᵍ(T)', R - 8, T2 + 36, 24, 'right');
      lab.textContent = 'distance D = ' + fr.D.toLocaleString() + ' km · depth ' + D.h + ' m';
    }
    function draw() { if (D) (kind === 'wavelet' ? drawWavelet : drawLandslide)(); }
    sl.addEventListener('input', draw);
    pb.addEventListener('click', function () {
      if (timer) { clearInterval(timer); timer = null; pb.textContent = '▶ Play'; return; }
      pb.textContent = '❚❚ Pause';
      timer = setInterval(function () { var v = +sl.value + 1; if (v > +sl.max) v = 0; sl.value = v; draw(); }, kind === 'wavelet' ? 450 : 120);
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    fetch(root.dataset.src).then(function (r) { return r.json(); }).then(function (d) { D = d; draw(); }).catch(function () { lab.textContent = 'Animation data could not be loaded (open the page over http, e.g. GitHub Pages).'; });
  }
  document.querySelectorAll('.tplayer').forEach(setup);
})();
