/* Shared colour-theme switcher: Light -> Kindle (sepia) -> Dark. Stored in localStorage under "theme" so every page agrees. */
(function () {
  var ORDER = ['light', 'sepia', 'dark'], LABEL = { light: '☀ Light', sepia: '☕ Kindle', dark: '☾ Dark' };
  var META = { light: '#ffffff', sepia: '#f4ecd8', dark: '#0c0a09' };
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

  /* ---- Dynamic reflow toggle: while on, the page width follows the visible (pinch-zoomed) viewport so text and maths re-wrap to fit ---- */
  var RF = false;
  function rfStored() { try { return localStorage.getItem('reflow') === '1'; } catch (e) { return false; } }
  var vvQueued = false, fitTimer = null;
  function vvWrite() {
    vvQueued = false; var v = window.visualViewport, r = document.documentElement; if (!v) return;
    var w = Math.floor(v.width), x = Math.max(0, Math.floor(v.pageLeft));
    if (w !== vvWrite.w) { r.style.setProperty('--vvw', w + 'px'); r.classList.toggle('rf-narrow', w < 1050); vvWrite.w = w; clearTimeout(fitTimer); fitTimer = setTimeout(function () { if (window.__fitMath) window.__fitMath(); }, 180); }
    if (x !== vvWrite.x) { r.style.setProperty('--vvx', x + 'px'); vvWrite.x = x; }
  }
  function vvUpdate() { if (!vvQueued) { vvQueued = true; requestAnimationFrame(vvWrite); } }   /* coalesce bursts of viewport events into one write per frame */
  function rfApply(on) {
    RF = on; var r = document.documentElement; r.classList.toggle('reflow', on);
    [].forEach.call(document.querySelectorAll('.rf-btn'), function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '⇔ Reflow: on' : '⇔ Reflow'; b.title = on ? 'Text and equations re-wrap to the visible area as you zoom. Click to switch off and zoom into individual letters.' : 'Click to make text and equations re-wrap to the visible area as you zoom.'; });
    if (on) { vvWrite.w = null; vvWrite.x = null; vvUpdate(); } else { vvWrite.w = null; r.style.removeProperty('--vvw'); r.style.removeProperty('--vvx'); r.classList.remove('rf-narrow'); if (window.__fitMath) window.__fitMath(); }
  }
  function rfInit() {
    var t = document.querySelector('.theme-btn,#theme-toggle'); if (t && t.parentNode && !document.querySelector('.rf-btn')) {
      var b = document.createElement('button'); b.type = 'button'; b.className = (t.className || '').replace(/theme-btn/g, '').trim() + ' rf-btn'; b.id = 'reflow-toggle';
      t.parentNode.insertBefore(b, t.nextSibling);
      b.addEventListener('click', function () { var n = !RF; try { localStorage.setItem('reflow', n ? '1' : '0'); } catch (e) {} rfApply(n); });
    }
    if (window.visualViewport) { visualViewport.addEventListener('resize', function () { if (RF) vvUpdate(); }); visualViewport.addEventListener('scroll', function () { if (RF) vvUpdate(); }); }
    rfApply(rfStored());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rfInit); else rfInit();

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
