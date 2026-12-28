/* Shared colour-theme switcher: Light <-> Dark. Stored in localStorage under "theme" so every page agrees. */
(function () {
  var ORDER = ['light', 'dark'], LABEL = { light: '☀ Light', dark: '☾ Dark' };
  var META = { light: '#ffffff', dark: '#0c0a09' };
  function sys() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function cur() { var t = null; try { t = localStorage.getItem('theme'); } catch (e) {} return ORDER.indexOf(t) >= 0 ? t : sys(); }
  function apply(m) {
    document.documentElement.dataset.theme = m;
    [].forEach.call(document.querySelectorAll('.theme-btn,#theme-toggle'), function (b) {
      b.textContent = LABEL[m]; b.setAttribute('aria-label', 'Colour theme: ' + LABEL[m].slice(2) + ' (click to change)');
    });
    var mt = document.querySelector('meta[name="theme-color"]'); if (!mt) { mt = document.createElement('meta'); mt.name = 'theme-color'; document.head.appendChild(mt); } mt.content = META[m];
    window.dispatchEvent(new CustomEvent('themechange', { detail: m }));
  }
  function init() {
    apply(cur());
    [].forEach.call(document.querySelectorAll('.theme-btn,#theme-toggle'), function (b) {
      b.addEventListener('click', function () {
        var n = ORDER[(ORDER.indexOf(cur()) + 1) % ORDER.length];
        try { localStorage.setItem('theme', n); } catch (e) {} apply(n);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  try { localStorage.removeItem('reflow'); } catch (e) {}   /* the old Reflow toggle has been retired; Chrome's reading mode does that job */

  /* ---- keep the reading position when the screen rotates or the window is resized ---- */
  var anchor = null, lastW = window.innerWidth, restoring = false, aTick = false;
  function pickAnchor() {
    var els = document.querySelectorAll('article h2,article h3,article p,article li,article figure,#content h2,#content h3,#content p,#content li,main h2,main p,.container h2,.card');
    for (var i = 0; i < els.length; i++) { var r = els[i].getBoundingClientRect(); if (r.bottom > 6 && r.height) { anchor = { el: els[i], f: Math.max(0, Math.min(1, -r.top / r.height)), top: Math.max(0, r.top) }; return; } }
    anchor = null;
  }
  function onScrollAnchor() { if (restoring || aTick) return; aTick = true; requestAnimationFrame(function () { aTick = false; pickAnchor(); }); }
  var holdTimer = null;
  function restore() {
    if (!anchor || !anchor.el.isConnected) return;
    var r = anchor.el.getBoundingClientRect(); window.scrollBy({ top: r.top + anchor.f * r.height - anchor.top, left: 0, behavior: 'instant' });
  }
  function hold(ms) { restoring = true; clearTimeout(holdTimer); holdTimer = setTimeout(function () { restoring = false; pickAnchor(); }, ms); }
  function onResizeKeep() {
    var w = window.innerWidth; if (Math.abs(w - lastW) < 40 && !restoring) return; lastW = w;
    hold(500); restore(); requestAnimationFrame(function () { restore(); requestAnimationFrame(restore); }); setTimeout(restore, 120); setTimeout(restore, 300);
  }
  window.addEventListener('scroll', onScrollAnchor, { passive: true });
  window.addEventListener('resize', onResizeKeep);
  window.addEventListener('orientationchange', function () { hold(700); setTimeout(restore, 150); setTimeout(restore, 450); });
  if (document.readyState === 'complete') pickAnchor(); else window.addEventListener('load', pickAnchor);
})();
