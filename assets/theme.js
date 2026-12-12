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
})();
