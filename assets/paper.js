/* Shared reader behaviour: scroll-spy TOC, wide-table wrappers, slide mode, related simulations. */
(function () {
  // colour theme switcher lives in assets/theme.js (Light / Kindle / Dark)
  // fit wide display equations after MathJax has typeset (never below 78%; otherwise they scroll inside their own block)
  function span(c) {
    /* horizontal extent of everything visible inside a display equation (ignores the hidden assistive MathML) */
    var mn = Infinity, mx = -Infinity;
    (function walk(n) { for (var e = n.firstElementChild; e; e = e.nextElementSibling) { if (e.tagName === 'MJX-ASSISTIVE-MML') continue; var r = e.getBoundingClientRect(); if (r.width || r.height) { if (r.left < mn) mn = r.left; if (r.right > mx) mx = r.right; } walk(e); } })(c);
    return isFinite(mn) ? { l: mn, r: mx } : null;
  }
  var MINK = 1; /* equations keep one consistent size: wrapped in the source, never scaled */
  function fitMath() {
    /* scale each display equation to fit the visible column; never below MINK (readable); anything still wider scrolls inside its own block */
    var vw = document.documentElement.clientWidth;
    document.querySelectorAll('article mjx-container[display="true"],#content mjx-container[display="true"]').forEach(function (c) {
      c.style.fontSize = ''; c.classList.remove('mjx-wide');
      for (var pass = 0; pass < 4; pass++) {
        var cr = c.getBoundingClientRect(), avail = Math.min(c.clientWidth || cr.width, vw - 2 * Math.max(6, cr.left));
        var sp = span(c); if (!sp || avail < 40) break;
        var need = Math.max(sp.r - sp.l, sp.r - cr.left, c.scrollWidth);
        if (need <= avail + 1) break;
        var cur = parseFloat(c.style.fontSize) || 100, k = Math.max(MINK, cur * (avail / need) * 0.97 / 100);
        c.style.fontSize = (k * 100).toFixed(1) + '%';
        if (k <= MINK) { c.classList.add('mjx-wide'); break; }
      }
    });
    /* keep closing punctuation with the inline maths before it */
    document.querySelectorAll('article mjx-container:not([display="true"]),#content mjx-container:not([display="true"])').forEach(function (c) {
      var t = c.nextSibling; if (c.parentNode.classList && c.parentNode.classList.contains('nw')) return;
      if (t && t.nodeType === 3 && /^[.,;:)\]?!]/.test(t.nodeValue)) {
        var sp = document.createElement('span'); sp.className = 'nw'; c.parentNode.insertBefore(sp, c); sp.appendChild(c); sp.appendChild(document.createTextNode(t.nodeValue.charAt(0))); t.nodeValue = t.nodeValue.slice(1);
      }
    });
  }
  var fitT = null; function fitSoon() { clearTimeout(fitT); fitT = setTimeout(fitMath, 120); }
  [600, 1800, 4000, 8000].forEach(function (t) { setTimeout(fitMath, t); });
  if (window.MutationObserver) new MutationObserver(function (m) { for (var i = 0; i < m.length; i++) for (var j = 0; j < m[i].addedNodes.length; j++) { var n = m[i].addedNodes[j]; if (n.nodeName === 'MJX-CONTAINER' || (n.querySelector && n.querySelector('mjx-container'))) return fitSoon(); } }).observe(document.body, { childList: true, subtree: true });
  window.__fitMath = fitMath;
  window.addEventListener('resize', fitMath); window.addEventListener('orientationchange', function () { setTimeout(fitMath, 300); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fitMath, 200); });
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

/* ?eqcheck=1 : after MathJax, flag equation blocks whose label or body is clipped */
(function(){
  if(!/[?&]eqcheck=1/.test(location.search))return;
  function run(){
    var bad=[],n=0;
    document.querySelectorAll('.eqrow,.eqt,mjx-container[display="true"]').forEach(function(el){
      n++;var r=el.getBoundingClientRect(),lab=el.querySelector('.eqn,.n'),b=el.querySelector('.eqb,.e')||el,bro=false;
      if(lab&&lab.getBoundingClientRect().right>window.innerWidth+1)bro=true;
      if(b.scrollWidth>b.clientWidth+2)bro=true;
      if(r.right>window.innerWidth+1)bro=true;
      if(bro){el.style.outline='2px solid red';var t=(lab&&lab.textContent)||(el.textContent||'').slice(0,12);bad.push(t.trim());}
    });
    var d=document.createElement('div');
    d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#111;color:#fff;font:12px/1.4 sans-serif;padding:6px 8px';
    d.textContent=bad.length+' problems / '+n+' checked'+(bad.length?': '+bad.join(' '):'');
    document.body.appendChild(d);
  }
  if(window.MathJax&&MathJax.startup&&MathJax.startup.promise)MathJax.startup.promise.then(function(){setTimeout(run,300)});
})();
