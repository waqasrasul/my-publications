/* Shared reader behaviour: scroll-spy TOC, wide-table wrappers, slide mode, related simulations. */
(function () {
  // colour theme: auto -> light -> dark
  var tb = document.getElementById('theme-toggle');
  if (tb) {
    var order = ['auto', 'light', 'dark'];
    var cur = function () { try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; } };
    var apply = function (m) {
      if (m === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = m;
      tb.textContent = '\u25d0 ' + m.charAt(0).toUpperCase() + m.slice(1);
    };
    apply(cur());
    tb.addEventListener('click', function () {
      var n = order[(order.indexOf(cur()) + 1) % 3];
      try { if (n === 'auto') localStorage.removeItem('theme'); else localStorage.setItem('theme', n); } catch (e) {}
      apply(n);
    });
  }

  // fit wide display equations after MathJax has typeset (never below 78%; otherwise they scroll inside their own block)
  function fitMath() {
    document.querySelectorAll('article mjx-container[display="true"]').forEach(function (c) {
      c.style.fontSize = ''; var w = c.clientWidth, sw = c.scrollWidth;
      if (w && sw > w + 2) { var k = w / sw; if (k >= 0.78) c.style.fontSize = (k * 100 - 1).toFixed(1) + '%'; }
    });
  }
  window.addEventListener('resize', fitMath);
  if (window.MathJax && MathJax.startup && MathJax.startup.promise) MathJax.startup.promise.then(fitMath);
  window.addEventListener('load', function () { setTimeout(fitMath, 1500); });
  var body = document.body;
  // wrap tables so they scroll sideways on phones
  document.querySelectorAll('article table').forEach(function (t) {
    if (t.parentElement.classList.contains('table-wrap')) return;
    var w = document.createElement('div'); w.className = 'table-wrap';
    t.parentNode.insertBefore(w, t); w.appendChild(t);
  });
  // scroll-spy
  var links = [].slice.call(document.querySelectorAll('.toc a'));
  var map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window && links.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { links.forEach(function (a) { a.classList.remove('on'); }); var a = map[e.target.id]; if (a) a.classList.add('on'); }
      });
    }, { rootMargin: '-10% 0px -80% 0px' });
    document.querySelectorAll('article h2[id],article h3[id]').forEach(function (h) { io.observe(h); });
  }
  // slide mode
  var slides = [].slice.call(document.querySelectorAll('.slides .slide'));
  var btn = document.getElementById('present-toggle');
  if (btn && slides.length) {
    var i = 0;
    function show(n) { i = Math.max(0, Math.min(slides.length - 1, n)); slides.forEach(function (s, k) { s.classList.toggle('cur', k === i); });
      var c = document.getElementById('pager-count'); if (c) c.textContent = (i + 1) + ' / ' + slides.length; window.scrollTo(0, 0); }
    btn.addEventListener('click', function () { body.classList.toggle('present'); btn.textContent = body.classList.contains('present') ? 'Exit presentation' : 'Present'; show(0); });
    document.addEventListener('keydown', function (e) {
      if (!body.classList.contains('present')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(i + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(i - 1); }
      if (e.key === 'Escape') btn.click();
    });
    var p = document.getElementById('pager-prev'), n = document.getElementById('pager-next');
    if (p) p.onclick = function () { show(i - 1); }; if (n) n.onclick = function () { show(i + 1); };
  }
  // related simulations / companion material
  var rel = document.getElementById('related');
  if (rel) {
    fetch('../../assets/crossrefs.json').then(function (r) { return r.json(); }).then(function (d) {
      var items = d[body.dataset.slug] || [];
      if (!items.length) { rel.hidden = true; return; }
      var h = document.createElement('h2'); h.textContent = 'Related interactive simulations'; rel.appendChild(h);
      var ul = document.createElement('ul');
      items.forEach(function (it) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = it.url; a.textContent = it.title; a.rel = 'noopener'; li.appendChild(a);
        if (it.note) { var s = document.createElement('small'); s.textContent = it.note; li.appendChild(s); }
        ul.appendChild(li);
      });
      rel.appendChild(ul);
    }).catch(function () { rel.hidden = true; });
  }
})();
