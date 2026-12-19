/* Interactive quantum-computation demos for Paper 04:  <div class="qdemo" data-demo="pauli|qft|channel" [data-m="2"]></div>
   Everything is plain SVG/DOM and follows the page theme through CSS variables. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent, text) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function h(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- complex helpers ---------- */
  function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; } function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; } function cs(a, s) { return [a[0] * s, a[1] * s]; }
  var SUB = '₀₁₂₃₄₅₆₇₈₉';

  /* =========================== Pauli-X on the Bloch sphere (Figure 5) =========================== */
  function pauli(root) {
    root.innerHTML = '';
    var ctl = h('div', 'qd-row', '', root);
    ctl.innerHTML = '<label>Input state <select class="px-in"><option value="0">|0⟩</option><option value="1">|1⟩</option><option value="p">|+⟩ = (|0⟩ + |1⟩)/√2</option></select></label><button type="button" class="px-go">Apply X gate ▶</button><button type="button" class="px-reset">Reset</button>';
    var W = 640, H = 330, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'qd-svg', role: 'img', 'aria-label': 'Pauli-X gate circuit and the rotation of the Bloch vector by pi radians' }, root);
    svg.style.cssText = 'width:100%;max-width:640px;display:block;margin:0 auto;fill:currentColor;font-family:system-ui,sans-serif';
    // circuit
    var cy = 120; el('line', { x1: 14, y1: cy, x2: 300, y2: cy, stroke: 'currentColor', 'stroke-width': 1.4 }, svg);
    var inT = el('text', { x: 14, y: cy - 14, 'font-size': 14 }, svg, ''), outT = el('text', { x: 300, y: cy - 14, 'font-size': 14, 'text-anchor': 'end' }, svg, '');
    var gate = el('rect', { x: 128, y: cy - 22, width: 44, height: 44, rx: 5, fill: 'var(--surface,transparent)', stroke: 'currentColor', 'stroke-width': 1.6 }, svg);
    el('text', { x: 150, y: cy + 7, 'font-size': 20, 'text-anchor': 'middle', 'font-style': 'italic' }, svg, 'X');
    var phaseT = el('text', { x: 157, y: cy + 62, 'font-size': 13, 'text-anchor': 'middle' }, svg, ''), ampT = el('text', { x: 157, y: cy + 84, 'font-size': 13, 'text-anchor': 'middle' }, svg, '');
    var noteT = el('text', { x: 157, y: cy + 118, 'font-size': 12, 'text-anchor': 'middle', 'fill-opacity': .75 }, svg, 'X = NOT, drawn as a rotation by π about the x axis');
    // sphere
    var R = 105, cx = 470, cyS = 160, az = 28 * Math.PI / 180, el_ = 18 * Math.PI / 180;
    function P(p) { var x = p[0], y = p[1], z = p[2], x1 = x * Math.cos(az) - y * Math.sin(az), y1 = x * Math.sin(az) + y * Math.cos(az); return [cx + R * x1, cyS - R * (z * Math.cos(el_) - y1 * Math.sin(el_))]; }
    el('circle', { cx: cx, cy: cyS, r: R, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6 }, svg);
    var eq = []; for (var i = 0; i <= 90; i++) { var t = i / 90 * 2 * Math.PI, q = P([Math.cos(t), Math.sin(t), 0]); eq.push(q[0].toFixed(1) + ',' + q[1].toFixed(1)); }
    el('polyline', { points: eq.join(' '), fill: 'none', stroke: 'currentColor', 'stroke-opacity': .4, 'stroke-dasharray': '4 4' }, svg);
    [['x', [1.25, 0, 0]], ['y', [0, 1.25, 0]], ['z', [0, 0, 1.25]]].forEach(function (a) { var s = P([0, 0, 0]), e = P(a[1]); el('line', { x1: s[0], y1: s[1], x2: e[0], y2: e[1], stroke: 'currentColor', 'stroke-opacity': a[0] === 'x' ? .9 : .45, 'stroke-width': a[0] === 'x' ? 2 : 1 }, svg); el('text', { x: e[0] + (a[0] === 'x' ? 6 : 4), y: e[1] + (a[0] === 'z' ? -4 : 12), 'font-size': 14, 'font-style': 'italic' }, svg, a[0]); });
    [['|0⟩', [0, 0, 1], 14, -14], ['|1⟩', [0, 0, -1], 14, 26], ['|+⟩', [1, 0, 0], 12, 26], ['|−⟩', [-1, 0, 0], -46, 4]].forEach(function (l) { var p = P(l[1]); el('circle', { cx: p[0], cy: p[1], r: 3, fill: 'currentColor' }, svg); el('text', { x: p[0] + l[2], y: p[1] + l[3], 'font-size': 13 }, svg, l[0]); });
    var trace = el('polyline', { fill: 'none', stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }, svg);
    var vec = el('line', { stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, svg), tip = el('circle', { r: 5.5, fill: 'var(--viz-1,#0072b2)' }, svg);
    var ang = el('text', { x: cx, y: H - 6, 'font-size': 13, 'text-anchor': 'middle' }, svg, '');
    var sl = h('div', 'qd-row', '<label style="flex:1;display:flex;gap:.6rem;align-items:center">Rotation <input type="range" class="px-sl" min="0" max="180" step="1" value="0" style="flex:1;min-width:0" aria-label="Rotation angle in degrees"></label><span class="px-deg qd-mono">0°</span>', root);
    var status = h('div', 'qd-check', '', root);
    var inSel = root.querySelector('.px-in'), range = root.querySelector('.px-sl'), deg = root.querySelector('.px-deg'), timer = null, phi = 0;
    var v0 = { '0': [0, 0, 1], '1': [0, 0, -1], p: [1, 0, 0] }, amp0 = { '0': [[1, 0], [0, 0]], '1': [[0, 0], [1, 0]], p: [[Math.SQRT1_2, 0], [Math.SQRT1_2, 0]] }, ket = { '0': '|0⟩', '1': '|1⟩', p: '|+⟩' }, out = { '0': '|1⟩', '1': '|0⟩', p: '|+⟩' };
    function fmt(a) { var r = a[0], i = a[1]; function n(x) { return (Math.abs(x) < 5e-4 ? 0 : x).toFixed(2); } if (Math.abs(i) < 5e-4) return n(r); if (Math.abs(r) < 5e-4) return n(i) + 'i'; return '(' + n(r) + (i < 0 ? '−' : '+') + n(Math.abs(i)) + 'i)'; }
    function draw() {
      var k = inSel.value, f = phi * Math.PI / 180, v = v0[k], y = v[1] * Math.cos(f) - v[2] * Math.sin(f), z = v[1] * Math.sin(f) + v[2] * Math.cos(f), cur = [v[0], y, z];
      var s = P([0, 0, 0]), e = P(cur); vec.setAttribute('x1', s[0]); vec.setAttribute('y1', s[1]); vec.setAttribute('x2', e[0]); vec.setAttribute('y2', e[1]); tip.setAttribute('cx', e[0]); tip.setAttribute('cy', e[1]);
      var pts = []; for (var a = 0; a <= phi; a += 2) { var fa = a * Math.PI / 180, q = P([v[0], v[1] * Math.cos(fa) - v[2] * Math.sin(fa), v[1] * Math.sin(fa) + v[2] * Math.cos(fa)]); pts.push(q[0].toFixed(1) + ',' + q[1].toFixed(1)); } pts.push(e[0].toFixed(1) + ',' + e[1].toFixed(1)); trace.setAttribute('points', pts.join(' '));
      var c = Math.cos(f / 2), sn = Math.sin(f / 2), a0 = amp0[k][0], a1 = amp0[k][1], b0 = cadd(cs(a0, c), cmul([0, -sn], a1)), b1 = cadd(cmul([0, -sn], a0), cs(a1, c));
      inT.textContent = ket[k]; outT.textContent = phi >= 180 ? out[k] : (phi === 0 ? ket[k] : '…');
      ampT.textContent = 'ψ = ' + fmt(b0) + '|0⟩ + ' + fmt(b1) + '|1⟩'; phaseT.textContent = 'rotation φ = ' + (phi * Math.PI / 180).toFixed(2) + ' rad';
      gate.setAttribute('stroke-width', phi > 0 && phi < 180 ? 3 : 1.6); gate.setAttribute('stroke', phi > 0 && phi < 180 ? 'var(--viz-2,#d55e00)' : 'currentColor');
      ang.textContent = 'Bloch vector after rotating by ' + phi + '° about x'; deg.textContent = phi + '°'; range.value = phi;
      status.textContent = phi >= 180 ? 'X' + ket[k] + ' = ' + out[k] + (k === 'p' ? ' (the |+⟩ state lies on the rotation axis, so it does not move).' : ' ✔ a rotation by π radians turns the vector to the opposite pole (up to a global phase).') : 'Press “Apply X gate” or drag the slider to rotate the state about the x axis.';
    }
    function stop() { if (timer) { cancelAnimationFrame(timer); timer = null; } }
    root.querySelector('.px-go').addEventListener('click', function () { stop(); if (phi >= 180) phi = 0; var t0 = null, p0 = phi; if (reduce) { phi = 180; draw(); return; } (function step(ts) { if (t0 === null) t0 = ts; phi = Math.min(180, Math.round(p0 + (ts - t0) / 2200 * 180)); draw(); if (phi < 180) timer = requestAnimationFrame(step); })(performance.now()); });
    root.querySelector('.px-reset').addEventListener('click', function () { stop(); phi = 0; draw(); });
    range.addEventListener('input', function () { stop(); phi = +range.value; draw(); });
    inSel.addEventListener('change', function () { stop(); phi = 0; draw(); });
    draw();
  }

  /* =========================== QFT step-through (Figures 7 and 9) =========================== */
  function qft(root) {
    var fixed = root.getAttribute('data-m'), mSel = !fixed, m = +(fixed || 4), state, k, gates, run = null;
    root.innerHTML = '';
    var row = h('div', 'qd-row', '', root);
    var mLabel = mSel ? '<label>Qubits <select class="qd-m"><option value="2">2</option><option value="3">3</option><option value="4" selected>4</option></select></label>' : '';
    row.innerHTML = mLabel + '<label>Input state <select class="qd-in"></select></label><button type="button" class="qd-next">Next gate ▶</button><button type="button" class="qd-all">Run all</button><button type="button" class="qd-reset">Reset</button>';
    var strip = h('div', 'qd-strip', '', root), stepT = h('div', 'qd-step', '', root), bars = h('div', 'qd-bars', '', root), chk = h('div', 'qd-check', '', root);
    var inSel = row.querySelector('.qd-in'), mS = row.querySelector('.qd-m');
    function lab(i) { var s = i.toString(2); while (s.length < m) s = '0' + s; return s; }
    function sub(i) { return String(i).split('').map(function (d) { return SUB[+d]; }).join(''); }
    function setup() {
      var N = 1 << m, o = ''; for (var i = 0; i < N; i++) o += '<option value="' + i + '">|' + lab(i) + '⟩</option>'; o += '<option value="even">even comb: (|0…⟩ + |2⟩ + …)/√(N/2)  (period 2)</option><option value="odd">odd comb (|1⟩ + |3⟩ + …)</option><option value="uni">uniform superposition</option>';
      inSel.innerHTML = o; gates = [];
      for (var q = m - 1; q >= 0; q--) { gates.push({ t: 'H', q: q, name: 'Hadamard on x' + sub(q), chip: 'H' + sub(q) }); for (var p = q - 1; p >= 0; p--) gates.push({ t: 'CR', c: p, q: q, k: q - p + 1, name: 'Controlled phase R' + sub(q - p + 1) + ' = diag(1, e^{2πi/' + (1 << (q - p + 1)) + '}): x' + sub(p) + ' controls x' + sub(q), chip: 'R' + sub(q - p + 1) }); }
      for (var s = 0; s < Math.floor(m / 2); s++) gates.push({ t: 'SW', a: s, b: m - 1 - s, name: 'Swap x' + sub(s) + ' ↔ x' + sub(m - 1 - s) + ' (reverses the bit order)', chip: '⇅' });
      strip.innerHTML = gates.map(function (g, i) { return '<span class="qd-chip" data-i="' + i + '" title="' + g.name.replace(/"/g, '') + '">' + g.chip + '</span>'; }).join('<span class="qd-arrow">→</span>');
    }
    function input() { var N = 1 << m, v = [], i, a = inSel.value; for (i = 0; i < N; i++) v.push([0, 0]); if (/^\d+$/.test(a)) v[+a] = [1, 0]; else if (a === 'uni') for (i = 0; i < N; i++) v[i] = [1 / Math.sqrt(N), 0]; else { var par = a === 'even' ? 0 : 1; for (i = par; i < N; i += 2) v[i] = [Math.sqrt(2 / N), 0]; } return v; }
    function apply(g, v) {
      var N = v.length, o = v.map(function (a) { return a.slice(); }), i, S = Math.SQRT1_2;
      if (g.t === 'H') { for (i = 0; i < N; i++) if (!((i >> g.q) & 1)) { var j = i | (1 << g.q), a = v[i], b = v[j]; o[i] = [(a[0] + b[0]) * S, (a[1] + b[1]) * S]; o[j] = [(a[0] - b[0]) * S, (a[1] - b[1]) * S]; } }
      else if (g.t === 'CR') { var th = 2 * Math.PI / (1 << g.k), ph = [Math.cos(th), Math.sin(th)]; for (i = 0; i < N; i++) if (((i >> g.c) & 1) && ((i >> g.q) & 1)) o[i] = cmul(v[i], ph); }
      else { for (i = 0; i < N; i++) { var ba = (i >> g.a) & 1, bb = (i >> g.b) & 1; if (ba !== bb) o[i] = v[i ^ (1 << g.a) ^ (1 << g.b)]; } }
      return o;
    }
    function draw(prev) {
      var N = 1 << m;
      [].forEach.call(strip.querySelectorAll('.qd-chip'), function (c, i) { c.className = 'qd-chip' + (i < k ? ' done' : '') + (i === k - 1 ? ' now' : ''); });
      stepT.textContent = k === 0 ? 'Input state (before any gate)' : 'After step ' + k + ' of ' + gates.length + ': ' + gates[k - 1].name;
      bars.innerHTML = state.map(function (a, i) {
        var mag = Math.hypot(a[0], a[1]), ph = Math.atan2(a[1], a[0]), hue = ((ph * 180 / Math.PI) + 360) % 360, col = mag < 1e-9 ? 'transparent' : 'hsl(' + hue.toFixed(0) + ',65%,52%)', pm = prev ? Math.hypot(prev[i][0], prev[i][1]) : null;
        return '<div class="qd-bar"><span class="qd-k">|' + lab(i) + '⟩</span><div class="qd-track"><div class="qd-fill" style="width:' + Math.min(100, mag * 100).toFixed(1) + '%;background:' + col + '"></div>' + (pm !== null ? '<i class="qd-prev" style="left:' + Math.min(100, pm * 100).toFixed(1) + '%"></i>' : '') + '</div><span class="qd-val">|a|=' + mag.toFixed(3) + (mag < 1e-9 ? '' : ' ∠' + (((ph * 180 / Math.PI) + 360) % 360).toFixed(0) + '°') + ' · ' + (mag * mag * 100).toFixed(1) + '%</span></div>';
      }).join('') + '<div class="qd-legend">Bar length = amplitude |a| (tick = value before this step); colour = phase arg(a); last column: phase and probability |a|².</div>';
      if (k === gates.length) {
        var v0 = input(), ok = true, N2 = N; for (var j = 0; j < N2; j++) { var s = [0, 0]; for (var x = 0; x < N2; x++) { var t = 2 * Math.PI * x * j / N2; s = cadd(s, cmul(v0[x], [Math.cos(t), Math.sin(t)])); } s = cs(s, 1 / Math.sqrt(N2)); if (Math.hypot(s[0] - state[j][0], s[1] - state[j][1]) > 1e-9) ok = false; }
        var even = state.every(function (a) { return Math.abs(Math.hypot(a[0], a[1]) - 1 / Math.sqrt(N)) < 1e-9; });
        chk.textContent = (even ? 'Every basis state now has the same weight, |a| = 1/√' + N + ' = ' + (1 / Math.sqrt(N)).toFixed(3) + ' (probability 1/' + N + ' each): the input has been spread into an evenly weighted superposition, and only the phases still carry the information. ' : 'The amplitudes are no longer uniform: the input is periodic, so the Fourier transform concentrates the weight on a few outputs. ') + (ok ? 'Check: output equals the discrete Fourier transform (1/√' + N + ') Σₓ e^{2πi·xy/' + N + '} aₓ ✔' : 'Check failed');
      } else chk.textContent = '';
    }
    function stopRun() { if (run) { clearTimeout(run); run = null; } }
    function reset() { stopRun(); state = input(); k = 0; draw(null); }
    function next() { if (k < gates.length) { var prev = state; state = apply(gates[k], state); k++; draw(prev); return true; } return false; }
    function all() { stopRun(); if (k >= gates.length) reset(); if (reduce) { while (next()); return; } (function tick() { if (next()) run = setTimeout(tick, 1100); else run = null; })(); }
    row.querySelector('.qd-next').addEventListener('click', function () { stopRun(); next(); });
    row.querySelector('.qd-all').addEventListener('click', all); row.querySelector('.qd-reset').addEventListener('click', reset);
    inSel.addEventListener('change', reset);
    if (mS) mS.addEventListener('change', function () { m = +mS.value; setup(); reset(); });
    setup(); reset();
    root.__qft = { next: next, reset: reset, state: function () { return state; }, gates: function () { return gates; }, set: function (mm) { m = mm; setup(); reset(); } };
  }

  /* =========================== Classical and quantum channels (Figure 11) =========================== */
  function channel(root) {
    root.innerHTML = '';
    var ctl = h('div', 'qd-row', '<button type="button" class="ch-play">Pause</button><label><input type="checkbox" class="ch-eve"> Eavesdropper (Eve) on the quantum channel</label>', root);
    var W = 640, H = 290, svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'qd-svg', role: 'img', 'aria-label': 'Alice and Bob joined by a classical channel and a quantum channel; photons and messages travel along them' }, root);
    svg.style.cssText = 'width:100%;max-width:640px;display:block;margin:0 auto;fill:currentColor;font-family:system-ui,sans-serif';
    function party(x, name) { el('rect', { x: x, y: 40, width: 96, height: 190, rx: 10, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6 }, svg); el('text', { x: x + 48, y: 28, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600 }, svg, name); }
    party(14, 'Alice'); party(530, 'Bob');
    var yC = 90, yQ = 190, x0 = 110, x1 = 530;
    el('line', { x1: x0, y1: yC, x2: x1, y2: yC, stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 3 }, svg); el('text', { x: 320, y: yC - 32, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600 }, svg, 'Classical channel (public)');
    el('line', { x1: x0, y1: yQ, x2: x1, y2: yQ, stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 3, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round' }, svg); el('text', { x: 320, y: yQ + 54, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600 }, svg, 'Quantum channel (single photons)');
    var eve = el('g', { style: 'display:none' }, svg); el('rect', { x: 290, y: yQ - 22, width: 60, height: 44, rx: 6, fill: 'var(--surface,transparent)', stroke: 'var(--viz-mark,#c00)', 'stroke-width': 2 }, eve); el('text', { x: 320, y: yQ + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--viz-mark,#c00)' }, eve, 'Eve');
    var legend = el('text', { x: 320, y: H - 18, 'text-anchor': 'middle', 'font-size': 12, 'fill-opacity': .8 }, svg, ''), legend2 = el('text', { x: 320, y: H - 2, 'text-anchor': 'middle', 'font-size': 12, 'fill-opacity': .8 }, svg, '');
    var arrows = ['↑', '→', '↗', '↘'], items = [], t = 0, last = 0, playing = !reduce, nph = 0, nms = 0;
    var msgs = [['bases →', 1], ['← bases match?', -1], ['→ sifted bits check', 1], ['← key agreed', -1]];
    function spawnPhoton() { var g = el('g', {}, svg); var c = el('circle', { r: 10, fill: 'var(--viz-2,#d55e00)', 'fill-opacity': .22, stroke: 'var(--viz-2,#d55e00)' }, g); var a = el('text', { 'text-anchor': 'middle', y: 5, 'font-size': 14, 'font-weight': 700 }, g, arrows[Math.floor(Math.random() * 4)]); items.push({ g: g, c: c, kind: 'p', t0: t, dur: 5.5, y: yQ, dir: 1, hit: false }); nph++; }
    function spawnMsg() { var m = msgs[nms++ % msgs.length], g = el('g', {}, svg), w = m[0].length * 7 + 14; el('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 11, fill: 'var(--surface,transparent)', stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 1.4 }, g); el('text', { 'text-anchor': 'middle', y: 4, 'font-size': 12 }, g, m[0]); items.push({ g: g, kind: 'm', t0: t, dur: 6, y: yC + (m[1] > 0 ? -15 : 15), dir: m[1] }); }
    function frame(now) {
      var dt = (now - last) / 1000; last = now; if (playing) t += Math.max(0, Math.min(dt, .1));
      var evOn = root.querySelector('.ch-eve').checked; eve.style.display = evOn ? '' : 'none';
      if (playing) { if (t - (frame.sp || 0) > .7) { frame.sp = t; spawnPhoton(); } if (t - (frame.sm || 0) > 2.6) { frame.sm = t; spawnMsg(); } }
      items = items.filter(function (it) { var u = (t - it.t0) / it.dur; if (u > 1) { svg.removeChild(it.g); return false; } var x = it.dir > 0 ? x0 + (x1 - x0) * u : x1 - (x1 - x0) * u; it.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + it.y + ')');
        if (it.kind === 'p' && evOn && !it.hit && x > 320) { it.hit = true; if (Math.random() < .5) { it.c.setAttribute('fill', 'var(--viz-mark,#c00)'); it.c.setAttribute('stroke', 'var(--viz-mark,#c00)'); it.c.setAttribute('fill-opacity', .45); } }
        return true; });
      legend.textContent = evOn ? 'Eve measures photons in transit; red photons are disturbed,' : 'Photons travel one at a time on the quantum channel;'; legend2.textContent = evOn ? 'so Alice and Bob see errors when they compare bits.' : 'bases and checks travel on the public classical channel.';
      requestAnimationFrame(frame);
    }
    root.querySelector('.ch-play').addEventListener('click', function () { playing = !playing; this.textContent = playing ? 'Pause' : 'Play'; });
    root.querySelector('.ch-play').textContent = playing ? 'Pause' : 'Play';
    spawnPhoton(); spawnMsg(); last = performance.now(); requestAnimationFrame(frame);
  }

  function init() { document.querySelectorAll('.qdemo').forEach(function (r) { var d = r.getAttribute('data-demo'); if (d === 'pauli') pauli(r); else if (d === 'qft') qft(r); else if (d === 'channel') channel(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
