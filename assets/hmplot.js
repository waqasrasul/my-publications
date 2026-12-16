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
    var off = document.createElement('canvas'), octx = off.getContext('2d');
    var timer = null, cur = 30;
    function ink() { return getComputedStyle(root).color; }
    function field(t, Pw, Ph) {   /* bilinear resampling of the stored grid to device pixels, so the map stays crisp at any size */
      off.width = Pw; off.height = Ph; var img = octx.createImageData(Pw, Ph), d = img.data, f = fr[t];
      function val(i, j) { var v = f[j * nx + i]; return v > 127 ? v - 256 : v; }
      for (var Y = 0; Y < Ph; Y++) { var gy = (1 - Y / (Ph - 1)) * (ny - 1), j0 = Math.min(ny - 2, Math.floor(gy)), fy = gy - j0;
        for (var X = 0; X < Pw; X++) { var gx = X / (Pw - 1) * (nx - 1), i0 = Math.min(nx - 2, Math.floor(gx)), fx = gx - i0, o = (Y * Pw + X) * 4, c;
          var ni = Math.round(gx), nj = Math.round(gy);
          if (isLand[nj * nx + ni]) c = [18, 18, 18];
          else { var v = (val(i0, j0) * (1 - fx) + val(i0 + 1, j0) * fx) * (1 - fy) + (val(i0, j0 + 1) * (1 - fx) + val(i0 + 1, j0 + 1) * fx) * fy; c = LUT[Math.max(0, Math.min(254, Math.round(v + 127)))]; }
          d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; } }
      octx.putImageData(img, 0, 0);
    }
    function draw(t) {
      cur = t;
      var dpr = Math.min(window.devicePixelRatio || 1, 3), W = root.clientWidth || 640, aspect = (ex[3] - ex[2]) / (ex[1] - ex[0]), narrow = W < 520;
      var L = narrow ? 46 : 62, R = narrow ? 14 : 96, T = narrow ? 34 : 40, B = narrow ? 112 : 62, pw = Math.max(200, W - L - R), ph = pw * aspect, H = ph + T + B;
      field(t, Math.round(pw * dpr), Math.round(ph * dpr));
      cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var col = ink(), fs = narrow ? 12 : 12; ctx.fillStyle = col; ctx.strokeStyle = col;
      ctx.drawImage(off, L, T, pw, ph); ctx.lineWidth = 1; ctx.strokeRect(L, T, pw, ph);
      ctx.font = 'bold ' + (narrow ? 13 : 14) + 'px "STIX Two Text","Latin Modern Roman","Cambria Math","Times New Roman",serif'; ctx.textAlign = 'center';
      ctx.fillText(narrow ? 'Surface elevation after ' + t + ' min' : 'Surface elevation after ' + t + ' min (Storegga landslide tsunami)', L + pw / 2, narrow ? 20 : 22);
      ctx.font = fs + 'px "STIX Two Text","Latin Modern Roman","Cambria Math","Times New Roman",serif';
      var xt = narrow ? [-400, -200, 0, 200] : [-400, -300, -200, -100, 0, 100, 200], yt = narrow ? [0, 200, 400] : [0, 100, 200, 300, 400, 500];
      xt.forEach(function (v) { var px = L + (v - ex[0]) / (ex[1] - ex[0]) * pw; ctx.beginPath(); ctx.moveTo(px, T + ph); ctx.lineTo(px, T + ph + 5); ctx.stroke(); ctx.fillText(v, px, T + ph + 19); });
      ctx.textAlign = 'right'; yt.forEach(function (v) { var py = T + ph - (v - ex[2]) / (ex[3] - ex[2]) * ph; ctx.beginPath(); ctx.moveTo(L - 5, py); ctx.lineTo(L, py); ctx.stroke(); ctx.fillText(v, L - 9, py + 4); });
      ctx.textAlign = 'center'; ctx.font = 'italic ' + (narrow ? 12 : 13) + 'px "STIX Two Text","Latin Modern Roman","Cambria Math","Times New Roman",serif'; ctx.fillText('Distance east (km)', L + pw / 2, T + ph + 40);
      ctx.save(); ctx.translate(narrow ? 11 : 14, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('Distance north (km)', 0, 0); ctx.restore();
      (D.slide_km || []).forEach(function (s) { var px = L + (s[0] - ex[0]) / (ex[1] - ex[0]) * pw, py = T + ph - (s[1] - ex[2]) / (ex[3] - ex[2]) * ph; ctx.beginPath(); ctx.arc(px, py, 4, 0, 6.3); ctx.fill(); });
      /* colourbar: vertical beside the map on wide screens, horizontal beneath it on phones */
      ctx.font = '11px "STIX Two Text","Latin Modern Roman","Cambria Math","Times New Roman",serif'; var ticks = [-15, -10, -5, 0, 5, 10, 15];
      if (!narrow) { var cx = L + pw + 22, cw = 14; for (var k = 0; k < ph; k += 1) { var cc = cmap((1 - k / ph) * 2 - 1); ctx.fillStyle = 'rgb(' + cc.map(Math.round) + ')'; ctx.fillRect(cx, T + k, cw, 1.5); }
        ctx.fillStyle = col; ctx.strokeRect(cx, T, cw, ph); ctx.textAlign = 'left';
        ticks.forEach(function (v) { var py = T + ph - (v + vmax) / (2 * vmax) * ph; ctx.beginPath(); ctx.moveTo(cx + cw, py); ctx.lineTo(cx + cw + 4, py); ctx.stroke(); ctx.fillText(v, cx + cw + 7, py + 4); });
        ctx.save(); ctx.translate(cx + cw + 46, T + ph / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.font = 'italic 12px "STIX Two Text","Latin Modern Roman","Cambria Math","Times New Roman",serif'; ctx.fillText('Elevation (m)', 0, 0); ctx.restore();
      } else { var by = T + ph + 56, bh = 12, bx = L + 6, bw = pw - 12; for (var k2 = 0; k2 < bw; k2 += 1) { var c2 = cmap((k2 / bw) * 2 - 1); ctx.fillStyle = 'rgb(' + c2.map(Math.round) + ')'; ctx.fillRect(bx + k2, by, 1.5, bh); }
        ctx.fillStyle = col; ctx.strokeRect(bx, by, bw, bh); ctx.textAlign = 'center';
        [-15, -10, -5, 0, 5, 10, 15].forEach(function (v) { var px = bx + (v + vmax) / (2 * vmax) * bw; ctx.beginPath(); ctx.moveTo(px, by + bh); ctx.lineTo(px, by + bh + 4); ctx.stroke(); ctx.fillText(v, px, by + bh + 16); });
        ctx.font = 'italic 12px "STIX Two Text","Latin Modern Roman","Cambria Math","Times New Roman",serif'; ctx.fillText('Elevation (m)', bx + bw / 2, by + bh + 32); }
      sl.value = t; lab.textContent = 'Time = ' + ('   ' + t).slice(-3) + ' min';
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
