/* Interactive figures for Paper 04 (second set):
   <div class="qdemo qd2" data-demo="qftc|hadamard|complexity|qkd|bases|bb84sim" [data-m="2"]></div>
   Plain SVG/DOM, theme-aware through the page's CSS variables, serif maths typography, no grid lines.
   Every demo has Play/Pause (or Run all), Reset (restores every control to its default) and a scrub control. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var MF = '"STIX Two Text","STIX Two Math",STIXGeneral,"Latin Modern Roman","Cambria Math","Times New Roman",Times,serif';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function el(tag, attrs, parent, text) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function h(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function svgIn(root, W, H, label, maxw) { var s = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': label }, root); s.style.cssText = 'width:100%;max-width:' + (maxw || W) + 'px;display:block;margin:0 auto;fill:currentColor;font-family:' + MF; return s; }
  function sub(i) { return String(i).split('').map(function (d) { return SUB[+d]; }).join(''); }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; } function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; } function cs(a, s) { return [a[0] * s, a[1] * s]; }
  function mat(a, b, c, d) { return '<span class="qd2-mat"><span class="qd2-g"><i>' + a + '</i><i>' + b + '</i><i>' + c + '</i><i>' + d + '</i></span></span>'; }
  function visible(root, cb) { var vis = true; if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (cb) cb(vis); }).observe(root); return function () { return vis; }; }

  (function css() {
    if (document.getElementById('qd2-css')) return; var s = document.createElement('style'); s.id = 'qd2-css';
    s.textContent = '.qd2 svg text{font-family:' + MF + '}.qd2 .qd2-help{font-size:.82rem;opacity:.88;margin:.45rem 0;line-height:1.45}.qd2 .qd2-read{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;font-size:.8rem;white-space:pre-wrap;margin:.35rem 0}' +
      '.qd2 .cg.todo{opacity:.4}.qd2 .cg .cgw{opacity:0;stroke:var(--viz-2,#d55e00);stroke-width:3.2;fill:none}.qd2 .cg.now .cgw{opacity:1}.qd2 .cg .band{opacity:0;fill:var(--viz-2,#d55e00);fill-opacity:.13}.qd2 .cg.now .band{opacity:1}.qd2 .cg.now .gb{stroke:var(--viz-2,#d55e00);stroke-width:2.6}' +
      '.qd2 .qd2-circ{overflow-x:auto;overflow-y:hidden;margin:.4rem 0;-webkit-overflow-scrolling:touch}' +
      '.qd2-mat{display:inline-flex;align-items:center;vertical-align:middle;margin:0 .25rem;font-family:' + MF + '}.qd2-mat:before,.qd2-mat:after{content:"";width:.35rem;align-self:stretch;border:1.5px solid currentColor;border-right:0;border-radius:.4rem 0 0 .4rem}.qd2-mat:after{border:1.5px solid currentColor;border-left:0;border-radius:0 .4rem .4rem 0}.qd2-mat .qd2-g{display:grid;grid-template-columns:auto auto;gap:.05rem .7rem;padding:.1rem .3rem}.qd2-mat i{font-style:normal;text-align:center}' +
      '.qd2 .qd2-tabs{display:flex;gap:.4rem;margin:.2rem 0 .5rem;flex-wrap:wrap}.qd2 .qd2-tabs button[aria-pressed=true]{background:var(--accent,#0072b2);color:var(--bg,#fff);border-color:var(--accent,#0072b2)}' +
      '.qd2 .bbg{display:grid;grid-template-columns:4.2rem repeat(8,1fr);gap:2px;font-family:' + MF + ';font-size:.95rem;margin:.5rem 0;align-items:stretch}.qd2 .bbg>div{text-align:center;padding:.18rem 0;border-radius:4px;min-height:1.7rem;line-height:1.35;background:color-mix(in srgb,var(--ink,#111) 6%,transparent);overflow:hidden}.qd2 .bbg>.rh{text-align:left;font-size:.7rem;font-family:system-ui,sans-serif;background:none;padding:.3rem .1rem 0 0;line-height:1.15;opacity:.85}.qd2 .bbg>.ok{background:color-mix(in srgb,#009e73 38%,transparent)}.qd2 .bbg>.no{opacity:.38}.qd2 .bbg>.er{background:color-mix(in srgb,#d55e00 45%,transparent);font-weight:700}.qd2 .bbg>.hid{visibility:hidden}.qd2 .bbg>.btn{cursor:pointer;outline:1px solid color-mix(in srgb,var(--ink,#111) 25%,transparent)}.qd2 .bbg>.dis{background:color-mix(in srgb,#d55e00 22%,transparent)}' +
      '.qd2 select{max-width:100%}.qd2 label.qd2-sp{display:flex;gap:.5rem;align-items:center}.qd2 input[type=range]{accent-color:var(--accent,#0072b2)}@media(max-width:480px){.qd2 .bbg{font-size:.85rem}.qd2 .bbg>.rh{font-size:.62rem}}';
    document.head.appendChild(s);
  })();

  /* ===================================================================== */
  /* Quantum Fourier transform with a live circuit (Figures 7 and 9)        */
  /* ===================================================================== */
  function qftc(root) {
    var fixed = root.getAttribute('data-m'), mDef = +(fixed || 4), m = mDef, inp = '0', k = 0, run = null, gates = [], states = [];
    root.innerHTML = '';
    var row = h('div', 'qd-row', '', root);
    row.innerHTML = (fixed ? '' : '<label title="Number of qubits m. The register has 2^m basis states.">Qubits <select class="c-m"><option>2</option><option>3</option><option selected>4</option></select></label>') +
      '<label title="The computational basis state fed into the circuit; the first option is |0…0⟩.">Input state <select class="c-in"></select></label>' +
      '<button type="button" class="c-next" title="Apply the next gate in the circuit and update the amplitude and phase bars">Next gate ▶</button>' +
      '<button type="button" class="c-all" title="Play every remaining gate, one per second; click again to pause">Run all ▶</button>' +
      '<button type="button" class="c-reset" title="Restore the default qubit count, input state and the start of the circuit">Reset</button>';
    var srow = h('div', 'qd-row', '<label class="qd2-sp" style="flex:1">Step <input type="range" class="c-sl" min="0" max="1" step="1" value="0" style="flex:1;min-width:0" aria-label="Scrub through the gates of the circuit"></label><span class="qd-mono c-k"></span>', root);
    var help = h('p', 'qd2-help', '', root), circ = h('div', 'qd2-circ', '', root), stepT = h('div', 'qd-step', '', root), bars = h('div', 'qd-bars', '', root), chk = h('div', 'qd-check', '', root), leg = h('p', 'qd2-help', '', root);
    var inSel = row.querySelector('.c-in'), mS = row.querySelector('.c-m'), sl = srow.querySelector('.c-sl'), kT = srow.querySelector('.c-k'), bNext = row.querySelector('.c-next'), bAll = row.querySelector('.c-all');
    function lab(i) { var s = i.toString(2); while (s.length < m) s = '0' + s; return s; }
    function input() { var N = 1 << m, v = [], i, a = inSel.value; for (i = 0; i < N; i++) v.push([0, 0]); if (/^\d+$/.test(a)) v[+a] = [1, 0]; else if (a === 'uni') for (i = 0; i < N; i++) v[i] = [1 / Math.sqrt(N), 0]; else { var par = a === 'even' ? 0 : 1; for (i = par; i < N; i += 2) v[i] = [Math.sqrt(2 / N), 0]; } return v; }
    function apply(g, v) {
      var N = v.length, o = v.map(function (a) { return a.slice(); }), i, S = Math.SQRT1_2;
      if (g.t === 'H') { for (i = 0; i < N; i++) if (!((i >> g.q) & 1)) { var j = i | (1 << g.q), a = v[i], b = v[j]; o[i] = [(a[0] + b[0]) * S, (a[1] + b[1]) * S]; o[j] = [(a[0] - b[0]) * S, (a[1] - b[1]) * S]; } }
      else if (g.t === 'CR') { var th = 2 * Math.PI / (1 << g.k), ph = [Math.cos(th), Math.sin(th)]; for (i = 0; i < N; i++) if (((i >> g.c) & 1) && ((i >> g.q) & 1)) o[i] = cmul(v[i], ph); }
      else { for (i = 0; i < N; i++) { var ba = (i >> g.a) & 1, bb = (i >> g.b) & 1; if (ba !== bb) o[i] = v[i ^ (1 << g.a) ^ (1 << g.b)]; } }
      return o;
    }
    var COLW = 50, X0 = 74, DY = 54, svg, groups = [], W, H;
    function rowOf(q) { return m - 1 - q; }
    function wy(q) { return 30 + rowOf(q) * DY; }
    function build() {
      var N = 1 << m, o = '', q, p, s; for (var i = 0; i < N; i++) o += '<option value="' + i + '">|' + lab(i) + '⟩</option>';
      o += '<option value="even">comb of even states (period 2)</option><option value="odd">comb of odd states</option><option value="uni">uniform superposition</option>'; inSel.innerHTML = o; inSel.value = inp;
      gates = [];
      for (q = m - 1; q >= 0; q--) { gates.push({ t: 'H', q: q, name: 'Hadamard on x' + sub(q), chip: 'H' + sub(q) }); for (p = q - 1; p >= 0; p--) gates.push({ t: 'CR', c: p, q: q, k: q - p + 1, name: 'Controlled phase gate R' + sub(q - p + 1) + ' (multiplies by e<sup>iπ/' + (1 << (q - p)) + '</sup> when x' + sub(p) + ' is |1⟩): x' + sub(p) + ' controls x' + sub(q), chip: 'R' + sub(q - p + 1) }); }
      for (s = 0; s < Math.floor(m / 2); s++) gates.push({ t: 'SW', a: s, b: m - 1 - s, name: 'Swap x' + sub(s) + ' ↔ x' + sub(m - 1 - s) + ' (reverses the bit order)', chip: 'SWAP' });
      sl.max = gates.length;
      // circuit
      circ.innerHTML = ''; W = X0 + gates.length * COLW + 90; H = 30 + (m - 1) * DY + 36;
      svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Quantum Fourier transform circuit on ' + m + ' qubits, drawn gate by gate' }, circ);
      svg.style.cssText = 'display:block;width:100%;min-width:' + Math.round(W * (m === 2 ? .8 : .72)) + 'px;max-width:' + (m === 2 ? 560 : 820) + 'px;margin:0 auto;fill:currentColor;font-family:' + MF;
      for (q = 0; q < m; q++) {
        el('line', { x1: X0 - 6, x2: W - 78, y1: wy(q), y2: wy(q), stroke: 'currentColor', 'stroke-width': 1.3 }, svg);
        el('text', { x: X0 - 12, y: wy(q) + 5, 'text-anchor': 'end', 'font-size': 15 }, svg).innerHTML = '|x<tspan font-size="10" dy="3">' + q + '</tspan><tspan dy="-3">⟩</tspan>';
        el('text', { x: W - 70, y: wy(m - 1 - q) + 5, 'font-size': 15 }, svg).innerHTML = '|y<tspan font-size="10" dy="3">' + q + '</tspan><tspan dy="-3">⟩</tspan>';
      }
      groups = gates.map(function (g, i) {
        var x = X0 + 18 + i * COLW + COLW / 2 - 18, gr = el('g', { class: 'cg todo', 'data-i': i }, svg), ys = g.t === 'H' ? [wy(g.q)] : g.t === 'CR' ? [wy(g.c), wy(g.q)] : [wy(g.a), wy(g.b)];
        var top = Math.min.apply(null, ys) - 24, bot = Math.max.apply(null, ys) + 24;
        el('rect', { class: 'band', x: x - COLW / 2 + 2, y: top, width: COLW - 4, height: bot - top, rx: 6 }, gr);
        ys.forEach(function (y) { el('line', { class: 'cgw', x1: x - COLW / 2 - 2, x2: x + COLW / 2 + 2, y1: y, y2: y }, gr); });
        function box(y, label, subs) { el('rect', { class: 'gb', x: x - 17, y: y - 17, width: 34, height: 34, rx: 4, fill: 'var(--surface,transparent)', stroke: 'currentColor', 'stroke-width': 1.5 }, gr); el('text', { x: x - 1, y: y + 6, 'text-anchor': 'middle', 'font-size': 16, 'font-style': 'italic' }, gr).innerHTML = label + '<tspan font-size="10" dy="3" font-style="normal">' + subs + '</tspan>'; }
        if (g.t === 'H') box(wy(g.q), 'H', g.q);
        else if (g.t === 'CR') { el('line', { class: 'gb', x1: x, x2: x, y1: wy(g.c), y2: wy(g.q), stroke: 'currentColor', 'stroke-width': 1.4 }, gr); el('circle', { cx: x, cy: wy(g.c), r: 4.5, fill: 'currentColor' }, gr); box(wy(g.q), 'R', g.k); }
        else { el('line', { class: 'gb', x1: x, x2: x, y1: wy(g.a), y2: wy(g.b), stroke: 'currentColor', 'stroke-width': 1.4 }, gr);[g.a, g.b].forEach(function (q2) { var y = wy(q2); el('path', { class: 'gb', d: 'M' + (x - 7) + ' ' + (y - 7) + 'L' + (x + 7) + ' ' + (y + 7) + 'M' + (x - 7) + ' ' + (y + 7) + 'L' + (x + 7) + ' ' + (y - 7), stroke: 'currentColor', 'stroke-width': 2, fill: 'none' }, gr); }); }
        el('title', {}, gr, g.name.replace(/<[^>]*>/g, '')); return gr;
      });
      // text blocks
      var nHR = m * (m + 1) / 2, nSw = Math.floor(m / 2), rl = [];
      for (var kk = 2; kk <= m; kk++) rl.push('R' + sub(kk) + ' = ' + mat(1, 0, 0, 'e<sup>' + (kk === 2 ? 'iπ/2' : 'iπ/' + (1 << (kk - 1))) + '</sup>'));
      leg.innerHTML = '<strong>Gates.</strong> H is the Hadamard gate. ' + rl.join(', ') + ' is a controlled phase shift: it multiplies the target by the phase only when the control qubit is |1⟩ (in general R<sub>k</sub> uses e<sup>2πi/2<sup>k</sup></sup>). The last step swaps qubits to reverse their order.';
      help.innerHTML = (fixed ? '' : '<strong>How m scales.</strong> m = ' + m + ': the circuit has ' + m + '(' + m + '+1)/2 = ' + nHR + ' Hadamard and phase gates plus ' + nSw + ' swap' + (nSw === 1 ? '' : 's') + ' (' + gates.length + ' steps); the gate count grows like m², but the register needs 2<sup>' + m + '</sup> = ' + N + ' amplitudes, and that number doubles with every extra qubit. ') +
        '<strong>Input state</strong> chooses which basis state |' + (m === 2 ? 'x₁x₀' : 'x' + sub(m - 1) + '…x₀') + '⟩ enters on the left' + (m === 2 ? ' (|00⟩, |01⟩, |10⟩ or |11⟩)' : '') + '. <strong>Next gate</strong> applies one gate at a time, in the order ' + gates.map(function (g) { return g.chip; }).join(' → ') + ', highlighting it and the wires it acts on. <strong>Run all</strong> plays the rest one gate per second. The bars show each amplitude’s size, colour for its phase and the probability |a|².';
    }
    function recompute() { states = [input()]; for (var i = 0; i < gates.length; i++) states.push(apply(gates[i], states[i])); }
    function draw() {
      var N = 1 << m, state = states[k], prev = k > 0 ? states[k - 1] : null;
      groups.forEach(function (g, i) { g.setAttribute('class', 'cg ' + (i < k - 1 ? 'done' : i === k - 1 ? 'now' : 'todo')); });
      sl.value = k; kT.textContent = k + ' / ' + gates.length;
      stepT.innerHTML = k === 0 ? 'Input state (before any gate)' : 'After step ' + k + ' of ' + gates.length + ': ' + gates[k - 1].name;
      bars.innerHTML = state.map(function (a, i) {
        var mag = Math.hypot(a[0], a[1]), ph = Math.atan2(a[1], a[0]), hue = ((ph * 180 / Math.PI) + 360) % 360, col = mag < 1e-9 ? 'transparent' : 'hsl(' + hue.toFixed(0) + ',65%,52%)', pm = prev ? Math.hypot(prev[i][0], prev[i][1]) : null;
        return '<div class="qd-bar"><span class="qd-k">|' + lab(i) + '⟩</span><div class="qd-track"><div class="qd-fill" style="width:' + Math.min(100, mag * 100).toFixed(1) + '%;background:' + col + '"></div>' + (pm !== null ? '<i class="qd-prev" style="left:' + Math.min(100, pm * 100).toFixed(1) + '%"></i>' : '') + '</div><span class="qd-val">|a| = ' + mag.toFixed(3) + (mag < 1e-9 ? '' : ' ∠' + (((ph * 180 / Math.PI) + 360) % 360).toFixed(0) + '°') + ' · ' + (mag * mag * 100).toFixed(1) + '%</span></div>';
      }).join('') + '<div class="qd-legend">Bar length = amplitude |a| (tick = value before this step); colour = phase arg(a); right: phase and probability |a|².</div>';
      if (k === gates.length) {
        var v0 = states[0], ok = true; for (var j = 0; j < N; j++) { var s = [0, 0]; for (var x = 0; x < N; x++) { var t = 2 * Math.PI * x * j / N; s = cadd(s, cmul(v0[x], [Math.cos(t), Math.sin(t)])); } s = cs(s, 1 / Math.sqrt(N)); if (Math.hypot(s[0] - state[j][0], s[1] - state[j][1]) > 1e-9) ok = false; }
        var even = state.every(function (a) { return Math.abs(Math.hypot(a[0], a[1]) - 1 / Math.sqrt(N)) < 1e-9; });
        chk.textContent = (even ? 'Every basis state now has the same weight, |a| = 1/√' + N + ' = ' + (1 / Math.sqrt(N)).toFixed(3) + ' (probability 1/' + N + ' each): the input has been spread into an evenly weighted superposition, and only the phases still carry the information. ' : 'The amplitudes are no longer uniform: the input is periodic, so the Fourier transform concentrates the weight on a few outputs. ') + (ok ? 'Check: the output equals the discrete Fourier transform (1/√' + N + ') Σₓ e^{2πi·xy/' + N + '} aₓ ✔' : 'Check failed');
      } else chk.textContent = '';
      var wrap = circ; if (k > 0 && svg) { var cx = (X0 + 18 + (k - 1) * COLW + COLW / 2 - 18) / W * svg.getBoundingClientRect().width; wrap.scrollLeft = Math.max(0, cx - wrap.clientWidth / 2); } else wrap.scrollLeft = 0;
    }
    function stop() { if (run) { clearTimeout(run); run = null; } bAll.textContent = 'Run all ▶'; }
    function next() { if (k < gates.length) { k++; draw(); return true; } return false; }
    function all() { if (run) { stop(); return; } if (k >= gates.length) { k = 0; draw(); } if (reduce) { while (next()); return; } bAll.textContent = 'Pause ❚❚'; (function tick() { if (next()) run = setTimeout(tick, 1000); else { run = null; bAll.textContent = 'Run all ▶'; } })(); }
    function full() { stop(); build(); recompute(); k = 0; draw(); }
    bNext.addEventListener('click', function () { stop(); next(); });
    bAll.addEventListener('click', all);
    row.querySelector('.c-reset').addEventListener('click', function () { stop(); m = mDef; inp = '0'; if (mS) mS.value = String(m); full(); });
    sl.addEventListener('input', function () { stop(); k = +sl.value; draw(); });
    inSel.addEventListener('change', function () { stop(); inp = inSel.value; recompute(); k = 0; draw(); });
    if (mS) mS.addEventListener('change', function () { stop(); m = +mS.value; inp = '0'; full(); });
    full();
    root.__qftc = { next: next, state: function () { return states[k]; }, steps: function () { return gates.length; }, set: function (mm) { m = mm; inp = '0'; if (mS) mS.value = String(mm); full(); }, k: function () { return k; } };
  }

  /* ===================================================================== */
  /* Hadamard gate on the Bloch sphere (Figure 8)                          */
  /* ===================================================================== */
  function hadamard(root) {
    var inp = '+', method = 1, u = 0, timer = null;
    root.innerHTML = '';
    var ctl = h('div', 'qd-row', '<label title="State fed into the Hadamard gate">Input state <select class="h-in"><option value="0">|0⟩</option><option value="1">|1⟩</option><option value="+" selected>|+⟩ = (|0⟩ + |1⟩)/√2</option><option value="-">|−⟩ = (|0⟩ − |1⟩)/√2</option></select></label>' +
      '<label title="Two equivalent ways of picturing the same gate">View <select class="h-me"><option value="1">One rotation by π about (x + z)/√2</option><option value="2">Rotation by π/2 about y, then reflection in the x–y plane</option></select></label>' +
      '<button type="button" class="h-go">Apply H ▶</button><button type="button" class="h-reset">Reset</button>', root);
    var nr = (root.clientWidth || 640) < 520, W = nr ? 380 : 640, H = nr ? 472 : 340, svg = svgIn(root, W, H, 'Hadamard gate drawn as a rotation of the Bloch vector', nr ? 420 : 640);
    var cy = nr ? 52 : 110, LX2 = nr ? 366 : 300, GX = nr ? 168 : 128, GC = GX + 22; el('line', { x1: 14, y1: cy, x2: LX2, y2: cy, stroke: 'currentColor', 'stroke-width': 1.4 }, svg);
    var inT = el('text', { x: 14, y: cy - 14, 'font-size': 16 }, svg, ''), outT = el('text', { x: LX2, y: cy - 14, 'font-size': 16, 'text-anchor': 'end' }, svg, '');
    var gate = el('rect', { x: GX, y: cy - 22, width: 44, height: 44, rx: 5, fill: 'var(--surface,transparent)', stroke: 'currentColor', 'stroke-width': 1.6 }, svg);
    el('text', { x: GC, y: cy + 7, 'font-size': 21, 'text-anchor': 'middle', 'font-style': 'italic' }, svg, 'H');
    var coordT = el('text', { x: GC + 7, y: cy + (nr ? 54 : 62), 'font-size': 14, 'text-anchor': 'middle' }, svg, ''), stageT = el('text', { x: GC + 7, y: cy + (nr ? 76 : 88), 'font-size': 13, 'text-anchor': 'middle', 'fill-opacity': .85 }, svg, '');
    var noteT = el('text', { x: GC + 7, y: cy + (nr ? 98 : 150), 'font-size': 13, 'text-anchor': 'middle', 'fill-opacity': .8 }, svg, '');
    var R = 112, cx = nr ? 190 : 478, cyS = nr ? 292 : 168, az = 28 * Math.PI / 180, el_ = 18 * Math.PI / 180;
    function P(p) { var x = p[0], y = p[1], z = p[2], x1 = x * Math.cos(az) - y * Math.sin(az), y1 = x * Math.sin(az) + y * Math.cos(az); return [cx + R * x1, cyS - R * (z * Math.cos(el_) - y1 * Math.sin(el_))]; }
    el('circle', { cx: cx, cy: cyS, r: R, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6 }, svg);
    var eq = []; for (var i = 0; i <= 90; i++) { var t = i / 90 * 2 * Math.PI, q = P([Math.cos(t), Math.sin(t), 0]); eq.push(q[0].toFixed(1) + ',' + q[1].toFixed(1)); }
    el('polyline', { points: eq.join(' '), fill: 'none', stroke: 'currentColor', 'stroke-opacity': .4, 'stroke-dasharray': '4 4' }, svg);
    [['x', [1.22, 0, 0], 1], ['y', [0, 1.22, 0], .5], ['z', [0, 0, 1.22], .5]].forEach(function (a) { var s = P([0, 0, 0]), e = P(a[1]); el('line', { x1: s[0], y1: s[1], x2: e[0], y2: e[1], stroke: 'currentColor', 'stroke-opacity': a[2], 'stroke-width': a[2] === 1 ? 1.6 : 1 }, svg); el('text', { x: e[0] + (a[0] === 'y' ? -4 : 8), y: e[1] + (a[0] === 'z' ? 4 : a[0] === 'x' ? -6 : 16), 'font-size': 14, 'font-style': 'italic', 'fill-opacity': .8 }, svg, a[0]); });
    var axisN = el('line', { stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, svg), axisL = el('text', { 'font-size': 13, fill: 'var(--viz-2,#d55e00)' }, svg, '');
    [['|0⟩', [0, 0, 1], -10, -9, 'end'], ['|1⟩', [0, 0, -1], 0, 24, 'middle'], ['|+⟩', [1, 0, 0], 22, 22, 'start'], ['|−⟩', [-1, 0, 0], -22, -6, 'end']].forEach(function (l) { var p = P(l[1]); el('circle', { cx: p[0], cy: p[1], r: 3.2, fill: 'currentColor' }, svg); el('text', { x: p[0] + l[2], y: p[1] + l[3], 'font-size': 16, 'text-anchor': l[4] }, svg, l[0]); });
    var trace = el('polyline', { fill: 'none', stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 1.8, 'stroke-dasharray': '3 3' }, svg);
    var vec = el('line', { stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, svg), tip = el('circle', { r: 5.5, fill: 'var(--viz-1,#0072b2)' }, svg);
    var cap = el('text', { x: cx, y: H - 6, 'font-size': 14, 'text-anchor': 'middle' }, svg, '');
    var sl = h('div', 'qd-row', '<label class="qd2-sp" style="flex:1">Gate progress <input type="range" class="h-sl" min="0" max="100" step="1" value="0" style="flex:1;min-width:0" aria-label="Progress of the Hadamard gate, 0 to 100 per cent"></label><span class="qd-mono h-pc">0%</span>', root);
    var status = h('div', 'qd-check', '', root);
    var help = h('p', 'qd2-help', 'Pick an input state, then press <strong>Apply H</strong> or drag the slider. The gate is a rotation of the whole sphere by π radians about the axis midway between x and z, which swaps |0⟩ ↔ |+⟩ and |1⟩ ↔ |−⟩. The second view shows the manuscript’s picture of the same gate: a quarter-turn about y followed by a reflection in the x–y plane (for a vector in the x–z plane this equals a half-turn about x).', root);
    var inSel = ctl.querySelector('.h-in'), meSel = ctl.querySelector('.h-me'), range = sl.querySelector('.h-sl'), pc = sl.querySelector('.h-pc');
    var V = { '0': [0, 0, 1], '1': [0, 0, -1], '+': [1, 0, 0], '-': [-1, 0, 0] }, KET = { '0': '|0⟩', '1': '|1⟩', '+': '|+⟩', '-': '|−⟩' }, OUT = { '0': '|+⟩', '1': '|−⟩', '+': '|0⟩', '-': '|1⟩' };
    var S2 = Math.SQRT1_2, nax = [S2, 0, S2];
    function rot(v, ax, th) { var c = Math.cos(th), s = Math.sin(th), d = ax[0] * v[0] + ax[1] * v[1] + ax[2] * v[2], cr = [ax[1] * v[2] - ax[2] * v[1], ax[2] * v[0] - ax[0] * v[2], ax[0] * v[1] - ax[1] * v[0]]; return [v[0] * c + cr[0] * s + ax[0] * d * (1 - c), v[1] * c + cr[1] * s + ax[1] * d * (1 - c), v[2] * c + cr[2] * s + ax[2] * d * (1 - c)]; }
    function at(v0, uu) {
      if (method === 1) return rot(v0, nax, uu * Math.PI);
      if (uu <= .5) return rot(v0, [0, 1, 0], -uu * 2 * Math.PI / 2);
      var a = rot(v0, [0, 1, 0], -Math.PI / 2); return rot(a, [1, 0, 0], (uu - .5) * 2 * Math.PI);
    }
    function pt(v) { var q = P(v); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }
    function draw() {
      var v0 = V[inp], cur = at(v0, u), s = P([0, 0, 0]), e = P(cur);
      vec.setAttribute('x1', s[0]); vec.setAttribute('y1', s[1]); vec.setAttribute('x2', e[0]); vec.setAttribute('y2', e[1]); tip.setAttribute('cx', e[0]); tip.setAttribute('cy', e[1]);
      var pts = []; for (var a = 0; a <= u + 1e-9; a += 0.01) pts.push(pt(at(v0, a))); pts.push(pt(cur)); trace.setAttribute('points', pts.join(' '));
      var A, B, lab; if (method === 1) { A = P([-1.3 * S2, 0, -1.3 * S2]); B = P([1.3 * S2, 0, 1.3 * S2]); lab = 'axis (x + z)/√2'; } else { A = P([0, -1.3, 0]); B = P([0, 1.3, 0]); lab = u > .5 ? 'then reflect in x–y plane' : 'axis y'; }
      axisN.setAttribute('x1', A[0]); axisN.setAttribute('y1', A[1]); axisN.setAttribute('x2', B[0]); axisN.setAttribute('y2', B[1]); axisL.setAttribute('x', cx); axisL.setAttribute('y', H - 26); axisL.textContent = 'dashed orange line: ' + (method === 1 ? 'rotation axis (x + z)/√2' : 'rotation axis y'); axisL.setAttribute('text-anchor', 'middle');
      if (method === 2 && u > .5) { var rA = P([-1.2, 0, 0]), rB = P([1.2, 0, 0]); axisN.setAttribute('x1', rA[0]); axisN.setAttribute('y1', rA[1]); axisN.setAttribute('x2', rB[0]); axisN.setAttribute('y2', rB[1]); axisL.textContent = 'dashed orange line: x axis (reflection step)';  }
      inT.textContent = KET[inp]; outT.textContent = u >= 1 ? OUT[inp] : (u === 0 ? KET[inp] : '…');
      gate.setAttribute('stroke', u > 0 && u < 1 ? 'var(--viz-2,#d55e00)' : 'currentColor'); gate.setAttribute('stroke-width', u > 0 && u < 1 ? 3 : 1.6);
      function n2(x) { return (Math.abs(x) < 5e-4 ? 0 : x).toFixed(2).replace('-', '−'); }
      coordT.textContent = '(x, y, z) = (' + n2(cur[0]) + ', ' + n2(cur[1]) + ', ' + n2(cur[2]) + ')';
      stageT.textContent = method === 1 ? 'rotation angle ' + (u * 180).toFixed(0) + '° of 180°' : (u <= .5 ? 'step 1: rotate about y, ' + (u * 180).toFixed(0) + '° of 90°' : 'step 2: reflect in x–y plane, ' + ((u - .5) * 360).toFixed(0) + '° of 180°');
      noteT.textContent = 'H' + KET[inp] + ' = ' + OUT[inp];
      cap.textContent = 'Bloch vector during the Hadamard gate'; pc.textContent = Math.round(u * 100) + '%'; range.value = Math.round(u * 100);
      status.textContent = u >= 1 ? 'H' + KET[inp] + ' = ' + OUT[inp] + ' ✔ the vector ends on the state predicted by the gate' + (inp === '+' || inp === '-' ? '' : '') + '.' : 'Press “Apply H” or drag the slider to see the vector move.';
    }
    function stop() { if (timer) { cancelAnimationFrame(timer); timer = null; } go.textContent = 'Apply H ▶'; }
    var go = ctl.querySelector('.h-go');
    go.addEventListener('click', function () { if (timer) { stop(); return; } if (u >= 1) u = 0; if (reduce) { u = 1; draw(); return; } var t0 = null, u0 = u; go.textContent = 'Pause ❚❚'; (function step(ts) { if (t0 === null) t0 = ts; u = Math.min(1, u0 + (ts - t0) / 2800 * (1 - 0) ); draw(); if (u < 1) timer = requestAnimationFrame(step); else { timer = null; go.textContent = 'Apply H ▶'; } })(performance.now()); });
    ctl.querySelector('.h-reset').addEventListener('click', function () { stop(); inp = '+'; method = 1; u = 0; inSel.value = '+'; meSel.value = '1'; draw(); });
    range.addEventListener('input', function () { stop(); u = range.value / 100; draw(); });
    inSel.addEventListener('change', function () { stop(); inp = inSel.value; u = 0; draw(); });
    meSel.addEventListener('change', function () { stop(); method = +meSel.value; u = 0; draw(); });
    draw();
    root.__had = { set: function (i, mth, uu) { inp = i; method = mth; u = uu; inSel.value = i; meSel.value = String(mth); draw(); }, vec: function () { return at(V[inp], u); } };
  }

  /* ===================================================================== */
  /* Classical vs quantum factoring: number of steps against bit length L   */
  /* ===================================================================== */
  function complexity(root) {
    var C1 = 1.69, C3 = 1000, LMAX = 100, u = 1, logy = false, timer = null;
    function cl(L) { return Math.exp(C1 * Math.pow(L, 1 / 3) * Math.pow(Math.log(L), 2 / 3)); }
    function qu(L) { var l2 = Math.log(L) / Math.LN2; return C3 * L * L * l2 * (Math.log(l2) / Math.LN2); }
    var cross = 0; for (var L = 4; L <= 100; L += 0.05) if (cl(L) >= qu(L)) { cross = L; break; }
    root.innerHTML = '';
    var ctl = h('div', 'qd-row', '<button type="button" class="k-play">Play</button><label class="qd2-sp" style="flex:1;min-width:10rem">Bit length <i>L</i> <input type="range" class="k-sl" min="0" max="100" step="0.5" value="100" style="flex:1;min-width:0" aria-label="Bit length L of the integer to factor"></label><label><input type="checkbox" class="k-log"> logarithmic steps axis</label><button type="button" class="k-reset">Reset</button>', root);
    var nr = (root.clientWidth || 640) < 520, W = nr ? 400 : 640, H = nr ? 360 : 350, Lm = nr ? 78 : 74, Rm = nr ? 12 : 16, Tm = 22, Bm = 54, pw = W - Lm - Rm, ph = H - Tm - Bm, svg = svgIn(root, W, H, 'Number of steps against bit length L for the classical number field sieve and for Shor’s algorithm', nr ? 440 : 640);
    var clip = el('clipPath', { id: 'k-clip' + Math.random().toString(36).slice(2, 7) }, svg), cid = clip.getAttribute('id'); el('rect', { x: Lm - 6, y: Tm - 6, width: pw + 14, height: ph + 12 }, clip);
    var px = function (x) { return Lm + x / LMAX * pw; };
    var g0 = el('g', {}, svg), gd = el('g', { 'clip-path': 'url(#' + cid + ')' }, svg), gf = el('g', {}, svg);
    var path1 = el('path', { fill: 'none', stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 2.4 }, gd), path2 = el('path', { fill: 'none', stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 2.4, 'stroke-dasharray': '7 4' }, gd);
    var d1 = el('circle', { r: 5, fill: 'var(--viz-2,#d55e00)' }, gd), d2 = el('circle', { r: 5, fill: 'var(--viz-1,#0072b2)' }, gd);
    var read = h('div', 'qd2-read', '', root), help = h('div', 'qd2-help', '', root);
    function py(v) { if (logy) { var lo = 2, hi = 10.5, lv = Math.log10(Math.max(v, 1e2)); return Tm + ph - (lv - lo) / (hi - lo) * ph; } return Tm + ph - v / 2.5e8 * ph; }
    function sci(v) { return v < 1e3 ? v.toFixed(0) : (v / Math.pow(10, Math.floor(Math.log10(v)))).toFixed(1) + '×10' + String(Math.floor(Math.log10(v))).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
    function frame() {
      g0.innerHTML = '';
      var bx = px(50), bw = px(70) - px(50); el('rect', { x: bx, y: Tm, width: bw, height: ph, fill: 'var(--viz-mark,#c00)', 'fill-opacity': .09 }, g0); el('text', { x: bx + bw / 2, y: Tm + 14, 'text-anchor': 'middle', 'font-size': 12, 'fill-opacity': .85 }, g0, 'crossover region');
      el('rect', { x: Lm, y: Tm, width: pw, height: ph, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2 }, g0);
      [0, 20, 40, 60, 80, 100].forEach(function (t) { el('line', { x1: px(t), x2: px(t), y1: Tm + ph, y2: Tm + ph + 5, stroke: 'currentColor' }, g0); el('text', { x: px(t), y: Tm + ph + 20, 'text-anchor': 'middle', 'font-size': 13 }, g0, t); });
      el('text', { x: Lm + pw / 2, y: H - 10, 'text-anchor': 'middle', 'font-size': 14, 'font-style': 'italic' }, g0, 'L (bits of the integer to be factored)');
      el('text', { transform: 'translate(16 ' + (Tm + ph / 2) + ') rotate(-90)', 'text-anchor': 'middle', 'font-size': 14, 'font-style': 'italic' }, g0, 'number of steps');
      var ticks = logy ? [2, 4, 6, 8, 10] : [0, .5, 1, 1.5, 2, 2.5];
      ticks.forEach(function (t) { var y = logy ? py(Math.pow(10, t)) : py(t * 1e8); el('line', { x1: Lm - 5, x2: Lm, y1: y, y2: y, stroke: 'currentColor' }, g0); var tx = el('text', { x: Lm - 9, y: y + 4, 'text-anchor': 'end', 'font-size': 13 }, g0); tx.innerHTML = logy ? '10<tspan font-size="9" dy="-6">' + t + '</tspan>' : (t === 0 ? '0' : t + '×10<tspan font-size="9" dy="-6">8</tspan>'); });
      gf.innerHTML = '';
      var lx = Lm + 14, ly = Tm + 36; el('line', { x1: lx, x2: lx + 28, y1: ly, y2: ly, stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 2.4 }, gf); el('text', { x: lx + 34, y: ly + 4, 'font-size': 13 }, gf).innerHTML = (nr ? 'classical: ' : 'classical (sub-exponential): ') + 'exp(c <tspan font-style="italic">L</tspan><tspan font-size="9" dy="-6">1/3</tspan><tspan dy="6">(ln </tspan><tspan font-style="italic">L</tspan><tspan>)</tspan><tspan font-size="9" dy="-6">2/3</tspan><tspan dy="6">)</tspan>';
      el('line', { x1: lx, x2: lx + 28, y1: ly + 22, y2: ly + 22, stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 2.4, 'stroke-dasharray': '7 4' }, gf); el('text', { x: lx + 34, y: ly + 26, 'font-size': 13 }, gf).innerHTML = (nr ? 'quantum: c₃ ' : 'quantum (Shor, polynomial): c₃ ') + '<tspan font-style="italic">L</tspan><tspan font-size="9" dy="-6">2</tspan><tspan dy="6"> log</tspan><tspan font-size="9" dy="3">2</tspan><tspan dy="-3"> </tspan><tspan font-style="italic">L</tspan><tspan> log</tspan><tspan font-size="9" dy="3">2</tspan><tspan dy="-3"> log</tspan><tspan font-size="9" dy="3">2</tspan><tspan dy="-3"> </tspan><tspan font-style="italic">L</tspan>';
    }
    function draw() {
      var Lc = LMAX * u, a = [], b = [], x;
      for (x = 4; x <= Lc + 1e-9; x += 0.5) { a.push(px(x).toFixed(1) + ' ' + py(cl(x)).toFixed(1)); b.push(px(x).toFixed(1) + ' ' + py(qu(x)).toFixed(1)); }
      if (Lc >= 4 && (Lc - 4) % 0.5 > 1e-6) { a.push(px(Lc).toFixed(1) + ' ' + py(cl(Lc)).toFixed(1)); b.push(px(Lc).toFixed(1) + ' ' + py(qu(Lc)).toFixed(1)); }
      path1.setAttribute('d', a.length > 1 ? 'M' + a.join('L') : ''); path2.setAttribute('d', b.length > 1 ? 'M' + b.join('L') : '');
      var show = Lc >= 4; d1.style.display = d2.style.display = show ? '' : 'none'; if (show) { d1.setAttribute('cx', px(Lc)); d1.setAttribute('cy', py(cl(Lc))); d2.setAttribute('cx', px(Lc)); d2.setAttribute('cy', py(qu(Lc))); }
      sl.value = Lc; var Lr = Math.max(Lc, 4);
      read.textContent = 'L = ' + (Math.round(Lc * 10) / 10).toFixed(1).padStart(5) + '   classical ≈ ' + sci(cl(Lr)).padEnd(8) + ' quantum ≈ ' + sci(qu(Lr)).padEnd(8) + ' classical/quantum = ' + (cl(Lr) / qu(Lr) < 10 ? (cl(Lr) / qu(Lr)).toFixed(2) : sci(cl(Lr) / qu(Lr)));
    }
    var sl = ctl.querySelector('.k-sl'), btn = ctl.querySelector('.k-play'), lg = ctl.querySelector('.k-log');
    help.innerHTML = 'Both curves are drawn as the bit length <i>L</i> grows from 0 to 100. The constants (<i>c</i> = ' + C1 + ', <i>c</i>₃ = ' + C3 + ') are chosen so that the curves match the shape of the manuscript’s figure; they are illustrative, not measured. With them the curves meet at <i>L</i> ≈ ' + cross.toFixed(0) + ' (the text quotes about 65), and beyond that the classical curve rises far above the quantum one. The vertical axis is cut off at 2.5×10⁸ steps, as in the original; tick “logarithmic” to see both curves over the whole range.';
    function stop() { if (timer) { cancelAnimationFrame(timer); timer = null; } btn.textContent = 'Play'; }
    btn.addEventListener('click', function () { if (timer) { stop(); return; } if (reduce) { u = 1; draw(); return; } if (u >= 1) u = 0; btn.textContent = 'Pause'; var t0 = null, u0 = u; (function step(ts) { if (t0 === null) t0 = ts; u = Math.min(1, u0 + (ts - t0) / 9000); draw(); if (u < 1) timer = requestAnimationFrame(step); else { timer = null; btn.textContent = 'Play'; } })(performance.now()); });
    sl.addEventListener('input', function () { stop(); u = sl.value / LMAX; draw(); });
    lg.addEventListener('change', function () { logy = lg.checked; frame(); draw(); });
    ctl.querySelector('.k-reset').addEventListener('click', function () { stop(); logy = false; lg.checked = false; u = 1; frame(); draw(); });
    frame(); draw();
    root.__cx = { cross: cross, set: function (uu) { u = uu; draw(); } };
  }

  /* ===================================================================== */
  /* BB84 core: shared by Figure 11 (step mode) and Figure 12 (walkthrough) */
  /* ===================================================================== */
  function arrow(b, bit) { return b === 0 ? (bit ? '→' : '↑') : (bit ? '↘' : '↗'); }
  function bsym(b) { return b === 0 ? '+' : '×'; }
  function mkState(seed) { var r = rng(seed), g = function () { return r() < .5 ? 0 : 1; }, s = { bits: [], aB: [], bB: [], eB: [], cE: [], cB: [] }; for (var i = 0; i < 8; i++) { s.bits.push(g()); s.aB.push(g()); s.bB.push(g()); s.eB.push(g()); s.cE.push(g()); s.cB.push(g()); } return s; }
  function derive(s, eve) {
    return s.bits.map(function (bit, i) {
      var aB = s.aB[i], pol = { b: aB, v: bit }, E = null;
      if (eve) { var eRes = s.eB[i] === aB ? bit : s.cE[i]; E = { b: s.eB[i], res: eRes, disturbed: s.eB[i] !== aB }; pol = { b: s.eB[i], v: eRes }; }
      var bRes = s.bB[i] === pol.b ? pol.v : s.cB[i], match = s.bB[i] === aB;
      return { bit: bit, aB: aB, E: E, pol: pol, bB: s.bB[i], bRes: bRes, match: match, err: match && bRes !== bit };
    });
  }
  /* rows: step 1 Alice, 2 Eve (if enabled), 3 Bob, 4 compare bases (and bits), 5 key (only when cfg.key) */
  function bbRender(grid, s, eve, step, cfg) {
    var d = derive(s, eve), html = '';
    function row(name, fn, minStep, cls) { for (var c = -1; c < 8; c++) { if (c < 0) { html += '<div class="rh' + (step < minStep ? ' hid' : '') + '">' + name + '</div>'; continue; } var o = fn(c, d[c]); html += '<div class="' + (o.cls || '') + (step < minStep ? ' hid' : '') + '"' + (o.attr || '') + (o.tip ? ' title="' + o.tip + '"' : '') + '>' + o.t + '</div>'; } }
    var sift = function (c) { return step >= 4 && d[c].match ? 'ok' : (step >= 4 ? 'no' : ''); };
    row('Alice’s bit' + (cfg.edit ? ' (click)' : ''), function (c, x) { return { t: x.bit, cls: (cfg.edit ? 'btn ' : '') + sift(c), attr: cfg.edit ? ' data-k="bits" data-c="' + c + '" role="button" tabindex="0" aria-label="Alice bit ' + (c + 1) + '"' : '' }; }, 1);
    row('Alice’s basis' + (cfg.edit ? ' (click)' : ''), function (c, x) { return { t: bsym(x.aB), cls: (cfg.edit ? 'btn ' : '') + sift(c), attr: cfg.edit ? ' data-k="aB" data-c="' + c + '" role="button" tabindex="0" aria-label="Alice basis ' + (c + 1) + '"' : '' }; }, 1);
    row('Photon sent', function (c, x) { return { t: arrow(x.aB, x.bit), cls: sift(c), tip: 'Polarisation ' + arrow(x.aB, x.bit) }; }, 1);
    if (eve) {
      row('Eve’s basis', function (c, x) { return { t: bsym(x.E.b), cls: sift(c) }; }, 2);
      row('Eve reads', function (c, x) { return { t: x.E.res, cls: (x.E.disturbed ? 'dis ' : '') + sift(c), tip: x.E.disturbed ? 'Wrong basis: result random, photon disturbed' : 'Same basis: reads the bit without disturbing it' }; }, 2);
      row('Photon to Bob', function (c, x) { return { t: arrow(x.pol.b, x.pol.v), cls: (x.E.disturbed ? 'dis ' : '') + sift(c) }; }, 2);
    }
    row('Bob’s basis' + (cfg.edit ? ' (click)' : ''), function (c, x) { return { t: bsym(x.bB), cls: (cfg.edit ? 'btn ' : '') + sift(c), attr: cfg.edit ? ' data-k="bB" data-c="' + c + '" role="button" tabindex="0" aria-label="Bob basis ' + (c + 1) + '"' : '' }; }, 3);
    row('Bob’s result', function (c, x) { return { t: x.bRes, cls: sift(c) + (step >= 4 && x.err ? ' er' : '') }; }, 3);
    row('Bases match?', function (c, x) { return { t: x.match ? '✓' : '✗', cls: x.match ? 'ok' : 'no' }; }, 4);
    if (!cfg.key) row('Bits agree?', function (c, x) { return { t: !x.match ? '–' : (x.err ? '✗' : '✓'), cls: !x.match ? 'no' : (x.err ? 'er' : 'ok') }; }, 4);
    if (cfg.key) {
      row('Alice’s key', function (c, x) { return { t: x.match ? x.bit : '·', cls: x.match ? 'ok' : 'no' }; }, 5);
      row('Bob’s key', function (c, x) { return { t: x.match ? x.bRes : '·', cls: x.match ? (x.err ? 'er' : 'ok') : 'no' }; }, 5);
    }
    grid.innerHTML = html;
    var n = d.filter(function (x) { return x.match; }).length, e = d.filter(function (x) { return x.err; }).length;
    return { d: d, n: n, e: e };
  }
  var TEXT = {
    11: ['Press “Next step” to walk through one round of eight photons.', '1. Alice prepares each photon: a random bit in a randomly chosen basis (+ or ×) gives one of four polarisations ↑ → ↗ ↘, and she sends it down the quantum channel.', '2. Eve intercepts and re-transmits (switch her on to see this): she measures each photon in a random basis; when her basis differs from Alice’s, her result is random and the photon she forwards is disturbed.', '3. Bob measures each photon in a randomly chosen basis. When his basis differs from the photon’s, his result is random.', '4. Over the public classical channel Alice and Bob announce their bases (not their bits) and keep only the columns where the bases agree (green). Comparing those bits exposes Eve: any ✗ is an error.'],
    12: ['Press “Next step”, or edit any bit or basis first (click a cell).', '1. Encode: each bit becomes a photon polarisation: + basis gives ↑ for 0 and → for 1; × basis gives ↗ for 0 and ↘ for 1.', '2. Transmit: the photons travel along the quantum channel (with Eve on, she measures each in a random basis and re-sends it).', '3. Bob measures each photon in his own randomly chosen basis. A matching basis reproduces Alice’s bit; a different basis gives a random result.', '4. Sift: over the public channel they compare bases only. Matching columns (green) are kept; the others (faded) are discarded.', '5. Key and check: the kept bits form the shared key. Alice and Bob compare them; any mismatch (orange) is an error and reveals interference.']
  };

  function bbControls(root, which, eveDefault) {
    var cfg = { edit: which === 12, key: which === 12 }, seed0 = which === 12 ? 11 : 12, seed = seed0, step = 0, eve = !!eveDefault, s = mkState(seed), run = null;
    var maxStep = which === 12 ? 5 : 4;
    var ctl = h('div', 'qd-row', '<button type="button" class="b-back">◀ Back</button><button type="button" class="b-next">Next step ▶</button><button type="button" class="b-all">Run all ▶</button><button type="button" class="b-rand" title="New random bits and bases (seeded)">Randomise</button><button type="button" class="b-reset">Reset</button><label><input type="checkbox" class="b-eve"> Eve intercepts</label>', root);
    var sl = h('div', 'qd-row', '<label class="qd2-sp" style="flex:1">Step <input type="range" class="b-sl" min="0" max="' + maxStep + '" step="1" value="0" style="flex:1;min-width:0" aria-label="Scrub through the protocol steps"></label><span class="qd-mono b-k"></span>', root);
    var text = h('p', 'qd-step', '', root), grid = h('div', 'bbg', '', root), res = h('div', 'qd-check', '', root);
    var q = function (c) { return ctl.querySelector(c); }, slr = sl.querySelector('.b-sl'), kT = sl.querySelector('.b-k'), eveC = q('.b-eve'), bAll = q('.b-all'), info = null;
    function draw() {
      info = bbRender(grid, s, eve, step, cfg); slr.value = step; kT.textContent = step + ' / ' + maxStep; text.textContent = TEXT[which][step];
      var out = '';
      if (step >= 4) {
        if (which === 11) out = info.n + ' of 8 bases agree; ' + (info.e ? info.e + ' of those ' + info.n + ' bits disagree, which is impossible without interference: Eve is detected.' : eve ? 'all matching bits agree this time (Eve guessed the right basis on those photons): with more photons she would be caught, since each kept bit is wrong with probability 1/4.' : 'all matching bits agree, so no interference is seen.');
        else if (step >= 5) out = 'Shared key (Alice): ' + (info.d.filter(function (x) { return x.match; }).map(function (x) { return x.bit; }).join('') || '—') + '   Bob: ' + (info.d.filter(function (x) { return x.match; }).map(function (x) { return x.bRes; }).join('') || '—') + '. ' + (info.n === 0 ? 'No bases matched; run again.' : info.e ? info.e + ' mismatch' + (info.e > 1 ? 'es' : '') + ' in ' + info.n + ' kept bits: Alice and Bob detect the eavesdropper and abort.' : 'All ' + info.n + ' kept bits agree' + (eve ? ' (Eve happened to be undetected on this round; each kept bit would expose her with probability 1/4).' : ': the key is accepted.'));
        else out = info.n + ' of 8 photons have matching bases (about half is typical); the other columns are discarded.';
      }
      res.textContent = out;
      if (root.__scene) root.__scene(step, eve);
    }
    function stop() { if (run) { clearTimeout(run); run = null; } bAll.textContent = 'Run all ▶'; }
    q('.b-next').addEventListener('click', function () { stop(); if (step < maxStep) { step++; draw(); } });
    q('.b-back').addEventListener('click', function () { stop(); if (step > 0) { step--; draw(); } });
    bAll.addEventListener('click', function () { if (run) { stop(); return; } if (step >= maxStep) { step = 0; draw(); } if (reduce) { step = maxStep; draw(); return; } bAll.textContent = 'Pause ❚❚'; (function tick() { if (step < maxStep) { step++; draw(); run = setTimeout(tick, 1400); } else { run = null; bAll.textContent = 'Run all ▶'; } })(); });
    q('.b-rand').addEventListener('click', function () { stop(); seed = (seed * 7919 + 13) % 100003; s = mkState(seed); step = 0; draw(); });
    q('.b-reset').addEventListener('click', function () { stop(); seed = seed0; s = mkState(seed); step = 0; eve = !!eveDefault; eveC.checked = eve; draw(); });
    eveC.checked = eve; eveC.addEventListener('change', function () { eve = eveC.checked; draw(); });
    slr.addEventListener('input', function () { stop(); step = +slr.value; draw(); });
    function flip(t) { var k = t.getAttribute('data-k'), c = +t.getAttribute('data-c'); if (!k) return; s[k][c] = 1 - s[k][c]; draw(); }
    grid.addEventListener('click', function (e) { var t = e.target.closest('[data-k]'); if (t) flip(t); });
    grid.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('data-k')) { e.preventDefault(); flip(e.target); } });
    draw();
    return { draw: draw, set: function (st, ev) { step = st; eve = !!ev; eveC.checked = eve; draw(); }, info: function () { return info; }, state: function () { return s; } };
  }

  /* ===================================================================== */
  /* Figure 11: communication model for QKD, live + step-by-step            */
  /* ===================================================================== */
  function qkd(root) {
    root.innerHTML = '';
    var mode = 'live', tabs = h('div', 'qd2-tabs', '<button type="button" data-m="live" aria-pressed="true">Live interception</button><button type="button" data-m="step" aria-pressed="false">Step by step</button>', root);
    var liveBox = h('div', '', '', root), stepBox = h('div', '', '', root); stepBox.style.display = 'none';
    var nr = (root.clientWidth || 640) < 520, W = nr ? 400 : 640, H = nr ? 310 : 300, AX = nr ? 6 : 14, BX = nr ? 330 : 530, BW = nr ? 64 : 96, MID = nr ? 200 : 320;
    // ----- shared scene -----
    var sceneHost = h('div', '', '', root); root.insertBefore(sceneHost, liveBox);
    var svg = svgIn(sceneHost, W, H, 'Alice and Bob joined by a classical channel and a quantum channel; photons travel from Alice to Bob and Eve may intercept them', nr ? 440 : 640);
    var boxes = {};
    function party(x, name, key) { boxes[key] = el('rect', { x: x, y: 40, width: BW, height: 200, rx: 10, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6 }, svg); el('text', { x: x + BW / 2, y: 28, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 600 }, svg, name); }
    party(AX, 'Alice', 'A'); party(BX, 'Bob', 'B');
    [['Alice', AX + BW / 2, nr ? ['random', 'bit and', 'basis'] : ['random bit', 'random basis', 'prepares', 'photon']], ['Bob', BX + BW / 2, nr ? ['random', 'basis,', 'measures'] : ['random basis', 'measures', 'each photon']]].forEach(function (b) { b[2].forEach(function (t, i) { el('text', { x: b[1], y: 118 + i * 22, 'text-anchor': 'middle', 'font-size': 12, 'fill-opacity': .75 }, svg, t); }); });
    var yC = 92, yQ = 196, x0 = AX + BW, x1 = BX;
    var lineC = el('line', { x1: x0, y1: yC, x2: x1, y2: yC, stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 3 }, svg); el('text', { x: MID, y: yC - 34, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 600 }, svg, 'Classical channel (public)');
    el('line', { x1: x0, y1: yQ, x2: x1, y2: yQ, stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 3, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round' }, svg); el('text', { x: MID, y: yQ + 58, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 600 }, svg, 'Quantum channel (single photons)');
    var eveG = el('g', { style: 'display:none' }, svg); boxes.E = el('rect', { x: MID - 34, y: yQ - 50, width: 68, height: 72, rx: 6, fill: 'var(--surface,transparent)', 'fill-opacity': .9, stroke: 'var(--viz-mark,#c00)', 'stroke-width': 2 }, eveG); el('text', { x: MID, y: yQ - 32, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: 'var(--viz-mark,#c00)' }, eveG, 'Eve'); var eveB = el('text', { x: MID, y: yQ - 16, 'text-anchor': 'middle', 'font-size': 13 }, eveG, '');
    var stats = el('text', { x: MID, y: H - 4, 'text-anchor': 'middle', 'font-size': nr ? 12 : 14 }, svg, '');
    // ----- live controls -----
    liveBox.innerHTML = '';
    var lc = h('div', 'qd-row', '<button type="button" class="l-play">Pause</button><label><input type="checkbox" class="l-eve"> Eve intercepts photons</label><label class="qd2-sp" style="flex:1;min-width:9rem">Speed <input type="range" class="l-sp" min="0.5" max="3" step="0.25" value="1" style="flex:1;min-width:0" aria-label="Animation speed"></label><span class="qd-mono l-spv">1×</span><button type="button" class="l-reset">Reset</button>', liveBox);
    h('p', 'qd2-help', 'Single photons (arrows show polarisation) cross the quantum channel while Alice and Bob exchange public messages. Switch Eve on: she measures each photon in a random basis; when it differs from Alice’s she disturbs the photon (it turns red) and Bob’s results start to disagree with Alice’s wherever their bases match. The error-rate counter converges to about 25% with Eve and stays at 0% without her.', liveBox);
    var lp = lc.querySelector('.l-play'), le = lc.querySelector('.l-eve'), ls = lc.querySelector('.l-sp'), lv = lc.querySelector('.l-spv'), lr = lc.querySelector('.l-reset');
    var R = rng(5), items = [], t = 0, last = 0, playing = !reduce, sent = 0, sifted = 0, errs = 0, speed = 1, nms = 0, vis = visible(root), spA = 0, spM = 0, evOn = false;
    var msgs = [['my bases →', 1], ['← my bases', -1], ['bit check →', 1], ['← bits agree?', -1]];
    function clearAll() { items.forEach(function (it) { if (it.g.parentNode) it.g.parentNode.removeChild(it.g); }); items = []; sent = sifted = errs = 0; t = 0; spA = spM = 0; nms = 0; }
    function spawnPhoton() { var bit = R() < .5 ? 0 : 1, ab = R() < .5 ? 0 : 1, g = el('g', {}, svg), c = el('circle', { r: 12, fill: 'var(--viz-2,#d55e00)', 'fill-opacity': .22, stroke: 'var(--viz-2,#d55e00)', 'stroke-width': 1.5 }, g), a = el('text', { 'text-anchor': 'middle', y: 5, 'font-size': 15, 'font-weight': 700 }, g, arrow(ab, bit)); items.push({ g: g, c: c, a: a, kind: 'p', t0: t, dur: 6, y: yQ, dir: 1, bit: bit, pb: ab, pv: bit, ab: ab, hit: false, dist: false, bb: R() < .5 ? 0 : 1, cB: R() < .5 ? 0 : 1 }); sent++; }
    function spawnMsg() { var m = msgs[nms++ % msgs.length], g = el('g', {}, svg), w = m[0].length * 6.6 + 16; el('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 11, fill: 'var(--surface,transparent)', stroke: 'var(--viz-1,#0072b2)', 'stroke-width': 1.4 }, g); el('text', { 'text-anchor': 'middle', y: 4, 'font-size': 12 }, g, m[0]); items.push({ g: g, kind: 'm', t0: t, dur: 7, y: yC + (m[1] > 0 ? -16 : 16), dir: m[1] }); }
    function arrive(it) { var bres = it.bb === it.pb ? it.pv : it.cB; if (it.bb === it.ab) { sifted++; if (bres !== it.bit) errs++; } }
    function updStats() { stats.textContent = mode === 'live' ? (nr ? 'sent ' + sent + ' · matched ' + sifted + ' · errors ' + errs + ' · error rate ' : 'photons sent ' + sent + ' · bases matched ' + sifted + ' · bit errors ' + errs + ' · error rate ') + (sifted ? (100 * errs / sifted).toFixed(0) + '%' : '–') : ''; }
    var eveFlash = 0;
    function frame(now) {
      if (!svg.isConnected) return; requestAnimationFrame(frame); var dt = (now - last) / 1000; last = now; if (mode !== 'live' || !vis()) return; if (playing) t += Math.max(0, Math.min(dt, .1)) * speed;
      evOn = le.checked; eveG.style.display = evOn ? '' : 'none';
      if (playing) { if (t - spA > .75) { spA = t; spawnPhoton(); } if (t - spM > 2.8) { spM = t; spawnMsg(); } }
      items = items.filter(function (it) {
        var u = (t - it.t0) / it.dur; if (u > 1) { if (it.kind === 'p') arrive(it); if (it.g.parentNode) it.g.parentNode.removeChild(it.g); return false; }
        var x = it.dir > 0 ? x0 + (x1 - x0) * u : x1 - (x1 - x0) * u; it.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + it.y + ')');
        if (it.kind === 'p' && evOn && !it.hit && x > MID) { it.hit = true; var eb = R() < .5 ? 0 : 1, res = eb === it.pb ? it.pv : (R() < .5 ? 0 : 1); if (eb !== it.pb) { it.dist = true; it.c.setAttribute('fill', 'var(--viz-mark,#c00)'); it.c.setAttribute('stroke', 'var(--viz-mark,#c00)'); it.c.setAttribute('fill-opacity', .45); } it.pb = eb; it.pv = res; it.a.textContent = arrow(eb, res); eveB.textContent = 'basis ' + bsym(eb); eveFlash = t; boxes.E.setAttribute('stroke-width', 4); }
        return true; });
      if (eveFlash && t - eveFlash > .35) { boxes.E.setAttribute('stroke-width', 2); eveFlash = 0; }
      updStats();
    }
    lp.addEventListener('click', function () { playing = !playing; lp.textContent = playing ? 'Pause' : 'Play'; }); lp.textContent = playing ? 'Pause' : 'Play';
    ls.addEventListener('input', function () { speed = +ls.value; lv.textContent = speed + '×'; });
    le.addEventListener('change', function () { evOn = le.checked; eveG.style.display = evOn ? '' : 'none'; clearAll(); });
    lr.addEventListener('click', function () { le.checked = false; ls.value = 1; speed = 1; lv.textContent = '1×'; R = rng(5); clearAll(); playing = !reduce; lp.textContent = playing ? 'Pause' : 'Play'; eveG.style.display = 'none'; eveB.textContent = ''; spawnPhoton(); spawnMsg(); updStats(); });
    // ----- step mode -----
    var stepCtl = bbControls(stepBox, 11, true);
    stepBox.__scene = function (st, eve) {
      eveG.style.display = (mode === 'step' && eve) ? '' : eveG.style.display; if (mode !== 'step') return;
      var act = { A: st === 1, E: st === 2 && eve, B: st === 3 };
      ['A', 'B'].forEach(function (k) { boxes[k].setAttribute('stroke', act[k] ? 'var(--viz-2,#d55e00)' : 'currentColor'); boxes[k].setAttribute('stroke-width', act[k] ? 4 : 1.6); });
      boxes.E.setAttribute('stroke', act.E ? 'var(--viz-2,#d55e00)' : 'var(--viz-mark,#c00)'); boxes.E.setAttribute('stroke-width', act.E ? 4 : 2);
      lineC.setAttribute('stroke-width', st === 4 ? 6 : 3); eveG.style.display = eve ? '' : 'none'; eveB.textContent = '';
      stats.textContent = ['', 'Alice prepares and sends polarised photons', eve ? 'Eve intercepts, measures and re-sends' : 'No eavesdropper: the photons travel undisturbed', 'Bob measures in random bases', 'Alice and Bob compare bases over the public channel'][st];
    };
    function setMode(m2) {
      mode = m2; [].forEach.call(tabs.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === m2 ? 'true' : 'false'); });
      liveBox.style.display = m2 === 'live' ? '' : 'none'; stepBox.style.display = m2 === 'step' ? '' : 'none';
      [].forEach.call(svg.querySelectorAll('g'), function (g) { if (g !== eveG && g.getAttribute('transform')) g.style.display = m2 === 'live' ? '' : 'none'; });
      boxes.A.setAttribute('stroke', 'currentColor'); boxes.B.setAttribute('stroke', 'currentColor'); boxes.A.setAttribute('stroke-width', 1.6); boxes.B.setAttribute('stroke-width', 1.6); lineC.setAttribute('stroke-width', 3);
      if (m2 === 'step') { stepBox.__scene(stepCtl.info ? (function () { return +stepBox.querySelector('.b-sl').value; })() : 0, stepBox.querySelector('.b-eve').checked); } else { eveG.style.display = le.checked ? '' : 'none'; eveB.textContent = ''; updStats(); }
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.getAttribute('data-m')); });
    root.__scene = null;
    spawnPhoton(); spawnMsg(); last = performance.now(); requestAnimationFrame(frame); updStats();
    var origReset = stepBox.querySelector('.b-reset'); origReset.addEventListener('click', function () { if (mode === 'step') stepBox.__scene(0, stepBox.querySelector('.b-eve').checked); });
    // the step controls call root.__scene on their own root (stepBox)
    root.__qkd = { mode: function () { return mode; }, setMode: setMode, stats: function () { return { sent: sent, sifted: sifted, errs: errs }; }, step: stepCtl };
    root.querySelector('.qd2-tabs button[data-m="live"]').addEventListener('click', function () { });
  }

  /* ===================================================================== */
  /* Figure 12: unified basis explorer                                      */
  /* ===================================================================== */
  function bases(root) {
    var view = 'both', pol = 1, mb = 0;
    root.innerHTML = '';
    var ctl = h('div', 'qd-row', '<span title="Which basis to draw">Show:</span><button type="button" data-v="B">Rectilinear basis ℬ</button><button type="button" data-v="D">Diagonal basis 𝒟</button><button type="button" data-v="both">Both overlaid</button><button type="button" class="x-reset">Reset</button>', root);
    var nr = (root.clientWidth || 640) < 520, W = nr ? 380 : 640, H = nr ? 300 : 330, svg = svgIn(root, W, H, 'Rectilinear and diagonal BB84 bases drawn as polarisation vectors at 0, 45, 90 and 135 degrees', nr ? 420 : 560);
    var cx = nr ? 130 : 250, cy = nr ? 150 : 168, Rr = nr ? 100 : 128;
    var g = el('g', {}, svg), gv = el('g', {}, svg), gl = el('g', {}, svg);
    el('circle', { cx: cx, cy: cy, r: Rr, fill: 'none', stroke: 'currentColor', 'stroke-opacity': .35, 'stroke-dasharray': '4 4' }, g);
    el('line', { x1: cx - Rr - 14, x2: cx + Rr + 14, y1: cy, y2: cy, stroke: 'currentColor', 'stroke-opacity': .3 }, g); el('line', { x1: cx, x2: cx, y1: cy - Rr - 14, y2: cy + Rr + 14, stroke: 'currentColor', 'stroke-opacity': .3 }, g);
    var VEC = [{ ang: 90, name: '|0⟩', sym: '↑', B: 0, deg: '90°' }, { ang: 0, name: '|1⟩', sym: '→', B: 0, deg: '0°' }, { ang: 45, name: '|0′⟩', sym: '↗', B: 1, deg: '45°' }, { ang: -45, name: '|1′⟩', sym: '↘', B: 1, deg: '135°' }];
    var defs = el('defs', {}, svg); ['b', 'd'].forEach(function (id, i) { var mk = el('marker', { id: 'arr-' + id + Math.random().toString(36).slice(2, 5), markerWidth: 9, markerHeight: 9, refX: 8, refY: 4.5, orient: 'auto', markerUnits: 'userSpaceOnUse' }, defs); mk.setAttribute('data-id', id); el('path', { d: 'M0 0L9 4.5L0 9z', fill: i ? 'var(--viz-2,#d55e00)' : 'var(--viz-1,#0072b2)' }, mk); });
    var mkId = {}; [].forEach.call(defs.querySelectorAll('marker'), function (m) { mkId[m.getAttribute('data-id')] = m.id; });
    function draw() {
      gv.innerHTML = ''; gl.innerHTML = '';
      VEC.forEach(function (v) {
        if (view !== 'both' && ((view === 'B') !== (v.B === 0))) return;
        var a = v.ang * Math.PI / 180, ex = cx + Rr * Math.cos(a), ey = cy - Rr * Math.sin(a), col = v.B ? 'var(--viz-2,#d55e00)' : 'var(--viz-1,#0072b2)';
        el('line', { x1: cx, y1: cy, x2: cx + (Rr - 2) * Math.cos(a), y2: cy - (Rr - 2) * Math.sin(a), stroke: col, 'stroke-width': 3, 'marker-end': 'url(#' + mkId[v.B ? 'd' : 'b'] + ')' }, gv);
        var lx = cx + (Rr + 22) * Math.cos(a), ly = cy - (Rr + 22) * Math.sin(a);
        el('text', { x: lx, y: ly + 5, 'text-anchor': Math.abs(Math.cos(a)) < .2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end', 'font-size': 16, fill: col }, gl, v.name + ' ' + v.sym + '  ' + v.deg);
              });
      if (view === 'both') { var r0 = 52; el('path', { d: 'M' + (cx + r0) + ' ' + cy + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + (cx + r0 * Math.cos(Math.PI / 4)) + ' ' + (cy - r0 * Math.sin(Math.PI / 4)), fill: 'none', stroke: 'currentColor', 'stroke-width': 1.3 }, gl); el('text', { x: cx + r0 + 8, y: cy - 20, 'font-size': 13, 'text-anchor': 'start' }, gl, '45°'); }
      [].forEach.call(ctl.querySelectorAll('button[data-v]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === view ? 'true' : 'false'); b.style.cssText = b.getAttribute('data-v') === view ? 'background:var(--accent,#0072b2);color:var(--bg,#fff);border-color:var(--accent,#0072b2)' : ''; });
      cap.innerHTML = (view === 'B' ? 'The rectilinear basis ℬ = {|0⟩, |1⟩} = {↑, →}: two perpendicular polarisations (90° and 0°).' : view === 'D' ? 'The diagonal basis 𝒟 = {|0′⟩, |1′⟩} = {↗, ↘}: two perpendicular polarisations (45° and 135°, the latter pointing down-right).' : 'Both bases overlaid: each basis is orthogonal on its own, but every vector of 𝒟 sits 45° from the vectors of ℬ, so the two bases are mutually non-orthogonal (unbiased).');
      var th = [90, 0, 45, 135][pol], ox = mb === 0 ? [90, 0] : [45, 135], p0 = Math.pow(Math.cos((th - ox[0]) * Math.PI / 180), 2);
      prob.innerHTML = 'A photon prepared as <strong>' + ['↑ (|0⟩)', '→ (|1⟩)', '↗ (|0′⟩)', '↘ (|1′⟩)'][pol] + '</strong> measured in the <strong>' + (mb === 0 ? 'rectilinear (+)' : 'diagonal (×)') + '</strong> basis gives ' + (mb === 0 ? '↑' : '↗') + ' with probability cos²(' + Math.abs(th - ox[0]) + '°) = ' + p0.toFixed(2) + ' and ' + (mb === 0 ? '→' : '↘') + ' with probability ' + (1 - p0).toFixed(2) + (Math.abs(p0 - .5) < 1e-9 ? ': a basis mismatch makes the outcome a coin toss, which is what BB84 exploits.' : ': a basis match reproduces the prepared bit with certainty.');
    }
    var cap = h('p', 'qd2-help', '', root);
    var sel = h('div', 'qd-row', '<label>Photon prepared as <select class="x-p"><option value="0">↑ |0⟩</option><option value="1" selected>→ |1⟩</option><option value="2">↗ |0′⟩</option><option value="3">↘ |1′⟩</option></select></label><label>Measured in <select class="x-m"><option value="0" selected>rectilinear (+)</option><option value="1">diagonal (×)</option></select></label>', root);
    var prob = h('p', 'qd2-help', '', root);
    ctl.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (b) { view = b.getAttribute('data-v'); draw(); } });
    sel.querySelector('.x-p').addEventListener('change', function () { pol = +this.value; draw(); }); sel.querySelector('.x-m').addEventListener('change', function () { mb = +this.value; draw(); });
    ctl.querySelector('.x-reset').addEventListener('click', function () { view = 'both'; pol = 1; mb = 0; sel.querySelector('.x-p').value = '1'; sel.querySelector('.x-m').value = '0'; draw(); });
    draw();
    root.__bases = { set: function (v) { view = v; draw(); } };
  }

  function bb84sim(root) { root.innerHTML = ''; var c = bbControls(root, 12, false); h('p', 'qd2-help', 'Cells with an outline can be clicked to flip a bit or switch a basis (+ ↔ ×). “Randomise” draws a new seeded set; with Eve on, her random bases and results are shown in the extra rows. About half the bases agree; without Eve the kept bits always agree, with Eve about a quarter of them do not.', root); root.__bb = c; }

  var FN = { qftc: qftc, hadamard: hadamard, complexity: complexity, qkd: qkd, bases: bases, bb84sim: bb84sim };
  function start(r) { var d = r.getAttribute('data-demo'); if (FN[d]) { r.__nr = (r.clientWidth || 640) < 520; FN[d](r); } }
  function init() {
    document.querySelectorAll('.qd2').forEach(start);
    var tm = null; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { document.querySelectorAll('.qd2').forEach(function (r) { var d = r.getAttribute('data-demo'); if ((d === 'hadamard' || d === 'complexity' || d === 'qkd' || d === 'bases') && ((r.clientWidth || 640) < 520) !== r.__nr) { if (r.__qkdStop) r.__qkdStop(); start(r); } }); }, 250); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
