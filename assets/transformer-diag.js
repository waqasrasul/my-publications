/* Interactive transformer schematic and troubleshooting guide for the Kashmir transformers briefing.
   Content mirrors sections 2 and 3 of the briefing; the core entry adds clearly labelled general guidance. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var PARTS = {
    winding: { name: 'Windings', sec: 'section-2-1', share: 'approximately 40% of failures',
      fails: ['Insulation degradation from age, overheating and moisture, leading to turn-to-turn short circuits.', 'Mechanical stress from external short circuits or surges, which can deform or loosen the windings.', 'Overheating from sustained overloading, which makes the insulation brittle.'],
      test: 'Winding resistance test, turns ratio test (TTR) and insulation resistance (Megger) test to identify short circuits or open circuits.',
      repair: 'A major failure. The transformer must be de-energised, removed from service and transported to a specialised workshop. Repair involves complete teardown, replacement of the damaged windings and rebuilding. Replacement is often more cost-effective.' },
    bushing: { name: 'Bushings and lead wires', sec: 'section-2-2', share: 'approximately 33% of failures',
      fails: ['Moisture ingress through failed seals, which can lead to flashovers or short circuits.', 'Physical damage to porcelain from wildlife, vandalism or severe weather.', 'Ageing that cracks gaskets and seals, creating leak paths.'],
      test: 'Visual inspection for cracks, oil leaks or burn marks. A power factor test can detect insulation degradation within the bushing.',
      repair: 'De-energise and ground the transformer. Remove the faulty bushing, install a new one with fresh gaskets and re-secure the internal connections.' },
    tap: { name: 'Tap changer', sec: 'section-2-3', share: '',
      fails: ['Contact wear, causing poor connections, arcing and overheating.', 'Coking of the oil around the contacts, which hinders operation and reduces insulation.'],
      test: 'Operate the tap changer and test for proper voltage changes. Dissolved Gas Analysis (DGA) of oil from the tap changer compartment can detect arcing.',
      repair: 'Drain the oil in the tap changer compartment. Inspect and clean the contacts, replacing any worn part. Check whether the driving mechanism also requires repair.' },
    core: { name: 'Laminated core', sec: 'section-2-4', share: '',
      fails: ['Failure of the insulation between laminations, causing localised overheating and increased energy losses.'],
      test: 'The briefing does not give a test for this component. General guidance (not from the source): unusually high losses or heating, and gases in an oil sample (DGA), are commonly used indicators.',
      repair: 'The briefing does not describe a repair for this component. Core faults generally need workshop assessment by qualified engineers.' },
    tank: { name: 'Tank and oil leaks', sec: 'section-3', share: '',
      fails: ['Loss of insulating oil through leaking gaskets, welds or fins.'],
      test: 'Visually inspect gaskets, welds and cooling fins for the source of the leak.',
      repair: 'Minor leaks: clean the area and apply specialised sealant. Significant leaks: lower the oil level, weld the area properly or replace the faulty gasket, then refill with purified oil.' },
    cooling: { name: 'Cooling system', sec: 'section-2-5', share: '',
      fails: ['Radiator and fin leaks from corrosion or physical damage, causing loss of insulating oil.', 'Fan or pump failure on larger transformers, which can cause rapid overheating.'],
      test: 'Check whether fans or pumps are running. Inspect motor starters, fuses and control wiring.',
      repair: 'Replace the faulty fan motor or pump. Ensure control circuits are functional. Clean radiator fins to ensure proper airflow.' }
  };
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var SVG = '<svg viewBox="0 0 640 380" role="img" aria-label="Clickable schematic of an oil-filled distribution transformer" font-family="system-ui,-apple-system,Segoe UI,sans-serif" fill="currentColor">' +
    '<g class="xd-part" data-part="tank" tabindex="0" role="button" aria-label="Tank and oil"><rect class="xd-hit" x="100" y="70" width="350" height="240" rx="10" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="112" y="303" font-size="15">Tank (oil-filled)</text></g>' +
    '<g class="xd-part" data-part="core" tabindex="0" role="button" aria-label="Laminated core"><rect class="xd-hit" x="190" y="105" width="160" height="160" fill="none" stroke="currentColor" stroke-width="3"/><rect x="230" y="130" width="80" height="110" fill="none" stroke="currentColor" stroke-width="3"/><text x="270" y="282" font-size="15" text-anchor="middle">Laminated core</text></g>' +
    '<g class="xd-part" data-part="winding" tabindex="0" role="button" aria-label="Windings"><rect class="xd-hit" x="12" y="150" width="82" height="50" fill="transparent" stroke="none"/><rect class="xd-hit" x="460" y="130" width="90" height="50" fill="transparent" stroke="none"/>' +
    '<path d="M198 130 q12 8 0 16 t0 16 t0 16 t0 16 t0 16 t0 16" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M322 130 q12 8 0 16 t0 16 t0 16 t0 16 t0 16 t0 16" fill="none" stroke="currentColor" stroke-width="2.6"/>' +
    '<line x1="96" y1="175" x2="196" y2="175" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" stroke-opacity=".7"/><line x1="334" y1="150" x2="456" y2="150" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" stroke-opacity=".7"/>' +
    '<text x="92" y="170" font-size="15" text-anchor="end">Low-voltage</text><text x="92" y="187" font-size="15" text-anchor="end">winding</text><text x="462" y="146" font-size="15">High-voltage</text><text x="462" y="163" font-size="15">winding</text></g>' +
    '<g class="xd-part" data-part="bushing" tabindex="0" role="button" aria-label="Bushings"><rect class="xd-hit" x="165" y="40" width="50" height="67" fill="transparent"/><rect class="xd-hit" x="305" y="40" width="50" height="67" fill="transparent"/><g stroke="currentColor" stroke-width="2.5"><line x1="190" y1="105" x2="190" y2="44"/><line x1="330" y1="105" x2="330" y2="44"/></g>' +
    '<g fill="none" stroke="currentColor" stroke-width="2"><path d="M182 54 h16 M182 64 h16 M182 74 h16"/><path d="M322 54 h16 M322 64 h16 M322 74 h16"/></g><text x="190" y="28" font-size="15" text-anchor="middle">LV bushing</text><text x="330" y="28" font-size="15" text-anchor="middle">HV bushing</text></g>' +
    '<g class="xd-part" data-part="tap" tabindex="0" role="button" aria-label="Tap changer"><line x1="334" y1="232" x2="372" y2="232" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="xd-hit" x="372" y="200" width="56" height="60" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="400" y="280" font-size="15" text-anchor="middle">Tap changer</text></g>' +
    '<g class="xd-part" data-part="cooling" tabindex="0" role="button" aria-label="Cooling radiator"><rect class="xd-hit" x="450" y="215" width="44" height="82" fill="transparent"/><g stroke="currentColor" stroke-width="2.5" fill="none"><path d="M450 225 h10 M450 287 h10"/><path d="M462 218 v76 M472 218 v76 M482 218 v76"/></g><text x="500" y="252" font-size="15">Cooling</text><text x="500" y="269" font-size="15">radiator</text></g>' +
    '<text x="320" y="364" font-size="13" text-anchor="middle" fill-opacity=".8">Schematic only; not to scale. Select a part to see its failure modes.</text></svg>';
  var CSS = '.xd{border:1px solid var(--border,#ddd);border-radius:10px;background:var(--surface,transparent);padding:.8rem;margin:1.2rem 0;color:var(--ink,#111)}.xd svg{width:100%;height:auto;display:block;max-width:640px;margin:0 auto}.xd .xd-part{cursor:pointer;outline:none}.xd .xd-part:hover .xd-hit,.xd .xd-part:focus-visible .xd-hit{stroke:var(--accent,#2563eb);fill:var(--accent-soft,rgba(37,99,235,.12))}.xd .xd-part.on .xd-hit{stroke:var(--accent,#2563eb);stroke-width:3.5;fill:var(--accent-soft,rgba(37,99,235,.12))}.xd .xd-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.6rem 0}.xd .xd-tabs button{font:600 .8rem system-ui,sans-serif;padding:.4rem .65rem;border-radius:999px;border:1px solid var(--border,#ccc);background:var(--surface,#fff);color:inherit;cursor:pointer}.xd .xd-tabs button[aria-pressed=true]{background:var(--accent,#2563eb);border-color:var(--accent,#2563eb);color:var(--bg,#fff)}.xd .xd-out{text-align:left;border-top:1px solid var(--border,#ddd);padding-top:.6rem;font-size:.92rem}.xd .xd-out h4{margin:.2rem 0 .3rem}.xd .xd-out h5{margin:.7rem 0 .15rem;font-size:.82rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#555)}.xd .xd-out p,.xd .xd-out ul{margin:.15rem 0}.xd .xd-out ul{padding-left:1.2rem}.xd .xd-warn{text-align:left;font-size:.82rem;color:var(--muted,#555);margin:.6rem 0 0}';
  function init(root) {
    if (!document.getElementById('xd-css')) { var st = document.createElement('style'); st.id = 'xd-css'; st.textContent = CSS; document.head.appendChild(st); }
    root.className = 'xd'; root.innerHTML = SVG + '<div class="xd-tabs" role="group" aria-label="Failure point"></div><div class="xd-out" aria-live="polite"></div><p class="xd-warn">Repairing a power transformer is hazardous and should be performed only by qualified, certified and experienced electrical professionals. High voltages are present even when the unit appears to be switched off. Troubleshooting and repair text is taken from section 3 of this briefing.</p>';
    var tabs = root.querySelector('.xd-tabs'), out = root.querySelector('.xd-out');
    function show(k) {
      var p = PARTS[k]; if (!p) return;
      [].forEach.call(root.querySelectorAll('.xd-part'), function (g) { g.classList.toggle('on', g.getAttribute('data-part') === k); });
      [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-part') === k ? 'true' : 'false'); });
      out.innerHTML = '<h4>' + esc(p.name) + (p.share ? ' <span style="font-weight:400">(' + p.share + ')</span>' : '') + '</h4><h5>How it fails</h5><ul>' + p.fails.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><h5>Diagnostic tests</h5><p>' + esc(p.test) + '</p><h5>Repair procedure</h5><p>' + esc(p.repair) + '</p><p class="xd-warn"><a href="#' + p.sec + '">Read this part of the briefing</a></p>';
    }
    Object.keys(PARTS).forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = PARTS[k].name; b.setAttribute('data-part', k); b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', function () { show(k); }); tabs.appendChild(b); });
    [].forEach.call(root.querySelectorAll('.xd-part'), function (g) { var k = g.getAttribute('data-part'); g.addEventListener('click', function () { show(k); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(k); } }); });
    show('winding');
  }
  window.initTransformerDiag = function (scope) { [].forEach.call((scope || document).querySelectorAll('.xfmr-diag'), init); };
})();
