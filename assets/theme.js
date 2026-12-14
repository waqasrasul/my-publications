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
  function vvUpdate() {
    var v = window.visualViewport, r = document.documentElement; if (!v) return;
    r.style.setProperty('--vvw', Math.floor(v.width) + 'px'); r.style.setProperty('--vvx', Math.max(0, Math.floor(v.pageLeft)) + 'px');
    r.classList.toggle('rf-narrow', v.width < 1050);
    if (window.__fitMath) window.__fitMath();
  }
  function rfApply(on) {
    RF = on; var r = document.documentElement; r.classList.toggle('reflow', on);
    [].forEach.call(document.querySelectorAll('.rf-btn'), function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '⇔ Reflow: on' : '⇔ Reflow'; b.title = on ? 'Text and equations re-wrap to the visible area as you zoom. Click to switch off and zoom into individual letters.' : 'Click to make text and equations re-wrap to the visible area as you zoom.'; });
    if (on) { vvUpdate(); } else { r.style.removeProperty('--vvw'); r.style.removeProperty('--vvx'); r.classList.remove('rf-narrow'); if (window.__fitMath) window.__fitMath(); }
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
})();
