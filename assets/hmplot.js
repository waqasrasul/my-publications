/* Animated map of a gridded field: <div class="hmplot" data-src="data/x.json"></div>
   JSON: nx, ny, extent_km [x0,x1,y0,y1], vmax, times[], land (packed bits), frames[] (base64 int8 = value/vmax*127), slide_km */
(function () {
  function b64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  var STOPS = [[-1, [34, 49, 120]], [-.66, [30, 100, 200]], [-.33, [80, 180, 230]], [-.08, [170, 220, 190]], [0, [160, 210, 160]], [.08, [170, 220, 190]], [.2, [250, 235, 90]], [.45, [245, 150, 50]], [.75, [225, 50, 40]], [1, [110, 20, 20]]];
  function cmap(t) { t = Math.max(-1, Math.min(1, t)); for (var i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) { var a = STOPS[i - 1], b = STOPS[i], f = (t - a[0]) / (b[0] - a[0]); return [0, 1, 2].map(function (k) { return a[1][k] + (b[1][k] - a[1][k]) * f; }); } return STOPS[STOPS.length - 1][1]; }
  var LUT = []; for (var q = -127; q <= 127; q++) LUT[q + 127] = cmap(q / 127);
  function init(root) {
    fetch(root.getAttribute('data-src')).then(function (r) { return r.json(); }).then(function (D) { build(root, D); });
  }
  function build(root, D) {
    var nx = D.nx, ny = D.ny, ex = D.extent_km, fr = D.frames.map(b64), land = b64(D.land), nt = fr.length, vmax = D.vmax;
    var isLand = new Uint8Array(nx * ny); for (var i = 0; i < nx * ny; i++) isLand[i] = (land[i >> 3] >> (7 - (i & 7))) & 1;
    root.innerHTML = '<canvas class="hm-c" role="img" aria-label="Surface elevation map of the Storegga landslide tsunami"></canvas><div class="tsp-ctl"><button type="button" class="hm-play">Play</button><input type="range" class="hm-t" min="0" max="' + (nt - 1) + '" step="1" value="30" aria-label="Time in minutes"><button type="button" class="hm-reset">Reset</button></div><div class="tsp-lab hm-lab"></div>';
    var cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), sl = root.querySelector('.hm-t'), lab = root.querySelector('.hm-lab'), pb = root.querySelector('.hm-play');
    var off = document.createElement('canvas'); off.width = nx; off.height = ny; var octx = off.getContext('2d'), img = octx.createImageData(nx, ny);
    var timer = null, cur = 30;
    function ink() { return getComputedStyle(root).color; }
    function draw(t) {
      cur = t; var f = fr[t];
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) { var p = j * nx + i, o = ((ny - 1 - j) * nx + i) * 4, c;
        if (isLand[p]) c = [18, 18, 18]; else { var v = f[p]; if (v > 127) v -= 256; c = LUT[v + 127]; }
        img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255; }
      octx.putImageData(img, 0, 0);
      var dpr = window.devicePixelRatio || 1, W = root.clientWidth || 640, aspect = (ex[3] - ex[2]) / (ex[1] - ex[0]);
      var L = 62, R = 96, T = 40, B = 62, pw = Math.max(200, W - L - R), ph = pw * aspect, H = ph + T + B;
      cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var col = ink(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(off, L, T, pw, ph); ctx.lineWidth = 1; ctx.strokeRect(L, T, pw, ph);
      ctx.font = 'bold 14px serif'; ctx.textAlign = 'center'; ctx.fillText('Surface elevation after ' + t + ' min (Storegga landslide tsunami)', L + pw / 2, 22);
      ctx.font = '12px serif'; ctx.textAlign = 'center';
      var xt = [-400, -300, -200, -100, 0, 100, 200], yt = [0, 100, 200, 300, 400, 500];
      xt.forEach(function (v) { var px = L + (v - ex[0]) / (ex[1] - ex[0]) * pw; ctx.beginPath(); ctx.moveTo(px, T + ph); ctx.lineTo(px, T + ph + 5); ctx.stroke(); ctx.fillText(v, px, T + ph + 19); });
      ctx.textAlign = 'right'; yt.forEach(function (v) { var py = T + ph - (v - ex[2]) / (ex[3] - ex[2]) * ph; ctx.beginPath(); ctx.moveTo(L - 5, py); ctx.lineTo(L, py); ctx.stroke(); ctx.fillText(v, L - 9, py + 4); });
      ctx.textAlign = 'center'; ctx.font = 'italic 13px serif'; ctx.fillText('Distance east (km)', L + pw / 2, T + ph + 42);
      ctx.save(); ctx.translate(14, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('Distance north (km)', 0, 0); ctx.restore();
      (D.slide_km || []).forEach(function (s) { var px = L + (s[0] - ex[0]) / (ex[1] - ex[0]) * pw, py = T + ph - (s[1] - ex[2]) / (ex[3] - ex[2]) * ph; ctx.beginPath(); ctx.arc(px, py, 4, 0, 6.3); ctx.fill(); });
      // colourbar
      var cx = L + pw + 22, cw = 14; for (var k = 0; k < ph; k++) { var vv = (1 - k / ph) * 2 - 1, cc = cmap(vv); ctx.fillStyle = 'rgb(' + cc.map(Math.round) + ')'; ctx.fillRect(cx, T + k, cw, 2); }
      ctx.fillStyle = col; ctx.strokeRect(cx, T, cw, ph); ctx.textAlign = 'left'; ctx.font = '11px serif';
      [-15, -10, -5, 0, 5, 10, 15].forEach(function (v) { var py = T + ph - (v + vmax) / (2 * vmax) * ph; ctx.beginPath(); ctx.moveTo(cx + cw, py); ctx.lineTo(cx + cw + 4, py); ctx.stroke(); ctx.fillText(v, cx + cw + 7, py + 4); });
      ctx.save(); ctx.translate(cx + cw + 44, T + ph / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.font = 'italic 12px serif'; ctx.fillText('Elevation (m)', 0, 0); ctx.restore();
      sl.value = t; lab.textContent = 'Time = ' + t + ' min';
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; pb.textContent = 'Play'; } }
    pb.onclick = function () { if (timer) return stop(); if (cur >= nt - 1) cur = 0; pb.textContent = 'Pause'; timer = setInterval(function () { if (cur >= nt - 1) return stop(); draw(cur + 1); }, 120); };
    root.querySelector('.hm-reset').onclick = function () { stop(); draw(0); };
    sl.oninput = function () { stop(); draw(+sl.value); };
    window.addEventListener('resize', function () { draw(cur); });
    draw(30);
  }
  function go() { document.querySelectorAll('.hmplot').forEach(init); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();
