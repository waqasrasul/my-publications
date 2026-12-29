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
  /* MathJax 3 has no automatic line breaking. On narrow screens, split the rendered
     expression at operators and restore the original rendering on wider screens. */
  var mobileQuery = window.matchMedia ? window.matchMedia('(max-width:640px)') : null;
  var breakOps = '=+\u2212-<>\u2264\u2265\u2248\u2261\u00d7\u00b7\u2260\u2192\u21d2\u2213\u00b1\u223c';
  function glyph(e) {
    var nodes = e.tagName === 'MJX-C' ? [e] : Array.prototype.slice.call(e.querySelectorAll('mjx-c'));
    return nodes.map(function (c) {
      if (c.textContent) return c.textContent;
      var m = (c.getAttribute('class') || '').match(/(?:^|\s)mjx-c([0-9A-F]+)(?:\s|$)/i);
      return m ? String.fromCodePoint(parseInt(m[1], 16)) : '';
    }).join('');
  }
  function kids(e) { return Array.prototype.filter.call(e.children, function (x) { return x.tagName !== 'MJX-ASSISTIVE-MML'; }); }
  function child(e, tag) { return kids(e).filter(function (x) { return x.tagName === tag; })[0] || null; }
  function displayTable(e) { return e.tagName === 'MJX-MTABLE'; }
  function restoreMath(c) {
    var st = c.__mobileMath;
    if (!st) return;
    while (c.firstChild) c.removeChild(c.firstChild);
    st.nodes.forEach(function (n) { c.appendChild(n); });
    c.classList.remove('mw-wrapped');
    delete c.__mobileMath;
  }
  function outerWidth(e) {
    var cs = getComputedStyle(e);
    return e.getBoundingClientRect().width + (parseFloat(cs.marginLeft) || 0) + (parseFloat(cs.marginRight) || 0);
  }
  function availableParent(c) {
    var width = Infinity;
    var parent = c.parentElement;
    var article = c.closest('article,#content');
    while (parent && parent !== document.body) {
      var cs = getComputedStyle(parent);
      if (cs.display !== 'inline' && cs.display !== 'contents' && parent.clientWidth > 0) {
        var pr = parent.getBoundingClientRect();
        var w = parent.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
        if (pr.width > 0) width = Math.min(width, w);
      }
      if (parent === article) break;
      parent = parent.parentElement;
    }
    return width;
  }
  function needsWrap(c) {
    var math = child(c, 'MJX-MATH');
    if (!math) return false;
    var cr = c.getBoundingClientRect();
    var parentWidth = availableParent(c);
    var article = c.closest('article,#content');
    if (cr.width > parentWidth + 1) return true;
    if (article) {
      var ar = article.getBoundingClientRect();
      if (cr.right > ar.right + 1 || cr.left < ar.left - 1) return true;
    }
    if (c.scrollWidth > c.clientWidth + 1) return true;
    var mr = math.getBoundingClientRect();
    if (mr.width > c.clientWidth + 1 || mr.right > cr.right + 1 || mr.left < cr.left - 1) return true;
    /* tagged equations can overlap their own number without scrolling */
    var labels = c.querySelector('mjx-labels');
    if (labels) {
      var table = c.querySelector('mjx-table');
      if (table) {
        var tr = table.getBoundingClientRect();
        var over = false;
        labels.querySelectorAll('mjx-mtext').forEach(function (l) {
          var lr = l.getBoundingClientRect();
          if (lr.width && (lr.right > cr.right + 1 || (tr.right > lr.left - 2 && tr.left < lr.right && tr.bottom > lr.top + 1 && tr.top < lr.bottom - 1))) {
            var rowOverlap = false;
            var lt = l.getBoundingClientRect();
            c.querySelectorAll('mjx-table > mjx-itable > mjx-mlabeledtr, mjx-table > mjx-itable > mjx-mtr').forEach(function (r) {
              if (r.closest('mjx-labels')) return;
              Array.prototype.forEach.call(r.children, function (cell) {
                Array.prototype.forEach.call(cell.children, function (x) {
                  var xr = x.getBoundingClientRect();
                  if (xr.width && xr.right > lt.left - 2 && xr.left < lt.right && xr.bottom > lt.top + 2 && xr.top < lt.bottom - 2) rowOverlap = true;
                });
              });
            });
            if (rowOverlap || lr.right > cr.right + 1) over = true;
          }
        });
        if (over) return true;
      }
    }
    return false;
  }
  function wrapMath(c, avail) {
    var math = child(c, 'MJX-MATH');
    if (!math) return;
    var original = Array.prototype.slice.call(c.childNodes);
    var snapshot = original.map(function (n) { return n.cloneNode(true); });

    var lines = [];
    function newLine() { var l = { tokens: [], label: null }; lines.push(l); return l; }
    var line = newLine();
    function addLine(l) {
      if (line.tokens.length) line = newLine();
      return line;
    }
    function flatten(nodes, depth, list) {
      nodes.forEach(function (n) {
        var tag = n.tagName;
        if (tag === 'MJX-TSTRUT' || tag === 'MJX-ASSISTIVE-MML') return;
        if (tag === 'MJX-MROW' || tag === 'MJX-MSTYLE') {
          flatten(kids(n), depth, list);
        } else {
          list.push(n);
        }
      });
    }
    function expandTable(table) {
      var outerTable = child(table, 'MJX-TABLE');
      if (!outerTable) { line.tokens.push(table); return; }
      var rows = [];
      kids(outerTable).forEach(function (it) {
        if (it.tagName === 'MJX-ITABLE') kids(it).forEach(function (r) { if (r.tagName === 'MJX-MTR' || r.tagName === 'MJX-MLABELEDTR') rows.push(r); });
        else if (it.tagName === 'MJX-MTR' || it.tagName === 'MJX-MLABELEDTR') rows.push(it);
      });
      if (!rows.length) { line.tokens.push(table); return; }
      var labels = child(table, 'MJX-LABELS');
      var labelRows = labels ? Array.prototype.slice.call(labels.querySelectorAll('mjx-mtr,mjx-mlabeledtr')) : [];
      rows.forEach(function (r, idx) {
        if (line.tokens.length || (idx > 0 && (line.label))) line = newLine();
        else if (idx > 0) line = newLine();
        var cells = kids(r).filter(function (x) { return x.tagName === 'MJX-MTD'; });
        cells.forEach(function (cell, ci) {
          /* no gap between the two halves of an aligned pair ("lhs" & "= rhs") */
          var nextOp = kids(cell).filter(function (x) { return x.tagName !== 'MJX-TSTRUT' && !(x.tagName === 'MJX-MI' && !x.children.length); })[0];
          var paired = ci % 2 === 1 && nextOp && nextOp.tagName === 'MJX-MO' && isBreakOp(nextOp);
          if (ci > 0 && line.tokens.length && !paired) line.tokens.push({ gap: true });
          var sub = [];
          kids(cell).forEach(function (x) {
            if (displayTable(x)) {
              /* nested multiline alignment */
              if (sub.length) { line.tokens = line.tokens.concat(sub); sub = []; }
              expandTable(x);
            } else flatten([x], 0, sub);
          });
          line.tokens = line.tokens.concat(sub);
        });
        if (labelRows.length === rows.length) {
          var lab = labelRows[idx].querySelector('mjx-mtext');
          if (lab) line.label = lab;
        }
      });
      if (labels && labelRows.length !== rows.length) {
        labels.querySelectorAll('mjx-mtext').forEach(function (l) {
          if (!line.label) line.label = l;
          else { line = newLine(); line.label = l; }
        });
      }
    }
    kids(math).forEach(function (n) {
      if (displayTable(n)) {
        expandTable(n);
        if (line.tokens.length || line.label) line = newLine();
      } else flatten([n], 0, line.tokens);
    });

    var opens = '([{⟨|', closes = ')]}⟩|';
    var opensDirect = '([{⌊⌈', closesDirect = ')]}⌋⌉';
    function opText(t) { return t && t.tagName === 'MJX-MO' ? glyph(t) : ''; }
    function isOpen(t) { var s = opText(t); return s.length === 1 && opensDirect.indexOf(s) >= 0; }
    function isClose(t) { var s = opText(t); return s.length === 1 && closesDirect.indexOf(s) >= 0; }
    function isPunct(t) { var s = opText(t); return s === ',' || s === ';' || s === '.'; }
    function isBreakOp(t) {
      var s = opText(t);
      return s.length === 1 && breakOps.indexOf(s) >= 0;
    }

    /* record widths while the original layout is still present */
    lines.forEach(function (l) {
      l.tokens.forEach(function (t) {
        if (!t.gap) t.__mwWidth = outerWidth(t);
      });
    });

    math.replaceWith(math.cloneNode(false));
    var newMath = child(c, 'MJX-MATH');
    newMath.removeAttribute('style');

    lines.forEach(function (l) {
      var tokens = l.tokens.slice();
      /* discard leading alignment indentation on wrapped continuation rows */
      while (tokens.length && (tokens[0].gap || (tokens[0].tagName === 'MJX-MSTYLE' && tokens[0].children.length === 1 && tokens[0].firstElementChild.tagName === 'MJX-MSPACE'))) tokens.shift();
      if (!tokens.length && !l.label) return;

      var depth = 0, info = [];
      tokens.forEach(function (t, i) {
        if (t.gap) { info.push({ depth: depth }); return; }
        if (isClose(t)) depth = Math.max(0, depth - 1);
        info.push({ depth: depth });
        if (isOpen(t)) depth++;
      });

      function width(ts) { return ts.reduce(function (sum, t) { return sum + (t.gap ? 8 : (t.__mwWidth || 0)); }, 0); }
      function canBreak(ts, i, level) {
        if (i <= 0 || i >= ts.length) return false;
        var prev = ts[i - 1], cur = ts[i];
        if (keep && tokens.indexOf(cur) <= keep) return false;
        if (prev.gap || cur.gap) return true;
        if (isOpen(prev) || isClose(cur) || isPunct(cur)) return false;
        if (isBreakOp(prev)) return false;
        if (prev.tagName === 'MJX-MI' && !prev.children.length && isBreakOp(cur)) return false;
        if (level === 3) return true;
        var candidate = isBreakOp(cur) || (prev && (opText(prev) === ',' || opText(prev) === ';'));
        if (!candidate) return false;
        var at = tokens.indexOf(cur);
        if (level === 1 && at >= 0 && info[at].depth > 0) return false;
        return true;
      }
      function split(ts, level) {
        var out = [], cur = [];
        ts.forEach(function (t, i) {
          if (cur.length && canBreak(ts, i, level)) { out.push(cur); cur = []; }
          cur.push(t);
        });
        if (cur.length) out.push(cur);
        return out;
      }
      /* Keep a short left-hand side ("r_1 =") on the same line as its relation and the first term. */
      var keep = 0;
      for (var ki = 1; ki < tokens.length && ki < 12; ki++) {
        var kt = tokens[ki];
        if (kt.gap) break;
        if (isBreakOp(kt) && '=\u2261\u2248<>\u2264\u2265'.indexOf(opText(kt)) >= 0) {
          var end = ki + 1;
          while (end < tokens.length && isBreakOp(tokens[end])) end++;
          if (end < tokens.length && width(tokens.slice(0, end + 1)) <= avail) keep = end;
          break;
        }
      }
      var chunks = [];
      function refine(ts, level) {
        if (level > 3 || (level > 1 && width(ts) <= avail)) { chunks.push(ts); return; }
        var parts = split(ts, level);
        parts.forEach(function (p) { refine(p, level + 1); });
      }
      refine(tokens, 1);

      var row = document.createElement('mjx-mrow');
      row.className = 'mw-row';
      chunks.forEach(function (ch, ci) {
        if (ci > 0) row.appendChild(document.createElement('wbr'));
        var chunk = document.createElement('mjx-mrow');
        chunk.className = 'mw-chunk';
        ch.forEach(function (t) {
          if (t.gap) {
            var g = document.createElement('mjx-mrow');
            g.className = 'mw-gap';
            chunk.appendChild(g);
          } else {
            chunk.appendChild(t);
          }
        });
        row.appendChild(chunk);
      });
      newMath.appendChild(row);
      if (l.label) {
        var label = document.createElement('mjx-mrow');
        label.className = 'mw-label';
        var parent = l.label.parentElement;
        if (parent && parent.id && parent.tagName === 'MJX-MTD') label.id = parent.id;
        label.appendChild(l.label);
        newMath.appendChild(label);
      }
    });
    c.removeAttribute('data-mw');
    c.__mobileMath = { nodes: snapshot, width: avail };
    c.classList.add('mw-wrapped');
  }
  function mobileLayout() {
    var mobile = true; /* wrap any display equation that does not fit, at every viewport width */
    document.querySelectorAll('article mjx-container[display="true"],#content mjx-container[display="true"],article .eqt .e mjx-container').forEach(function (c) {
      var holder = c.closest('.eqt .e');
      var cs = getComputedStyle(c);
      var avail = holder ? holder.clientWidth : Math.min(c.clientWidth, availableParent(c));
      avail -= (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      if (holder) { var hs = getComputedStyle(holder); avail -= (parseFloat(hs.paddingLeft) || 0) + (parseFloat(hs.paddingRight) || 0); }
      if (!mobile) { restoreMath(c); return; }
      if (avail < 40) return;
      if (c.__mobileMath) {
        if (Math.abs(c.__mobileMath.width - avail) < 1) return;
        restoreMath(c);
      }
      c.style.fontSize = '';
      if (holder) {
        var m = child(c, 'MJX-MATH');
        if (!m) return;
        var natural = Math.max(c.getBoundingClientRect().width, m.getBoundingClientRect().width, c.scrollWidth, holder.scrollWidth - (parseFloat(hs.paddingLeft) || 0) - (parseFloat(hs.paddingRight) || 0));
        if (natural <= avail + 1) return;
      } else if (!needsWrap(c)) return;
      wrapMath(c, avail);
      c.scrollLeft = 0;
      var box = c.closest('.eqb');
      if (box) box.scrollLeft = 0;
    });
    if (mobile) document.querySelectorAll('.eqt').forEach(function (t) { t.scrollLeft = 0; });
  }

  /* Centre every equation number vertically on the visible mathematical expression.
     Use only transforms for MathJax labels so the original equation structure is retained. */
  function visualBounds(nodes) {
    var t = Infinity, b = -Infinity, l = Infinity, r = -Infinity;
    function take(q) {
      if (!q.width && !q.height) return;
      t = Math.min(t, q.top); b = Math.max(b, q.bottom);
      l = Math.min(l, q.left); r = Math.max(r, q.right);
    }
    function walk(e) {
      if (e.tagName === 'MJX-ASSISTIVE-MML' || e.tagName === 'MJX-TSTRUT' || e.tagName === 'MJX-LABELS' || (e.classList && e.classList.contains('mw-label'))) return;
      if (e.tagName === 'MJX-C' || e.tagName === 'MJX-STRETCHY-V' || e.tagName === 'MJX-LINE') {
        take(e.getBoundingClientRect());
        return;
      }
      Array.prototype.forEach.call(e.childNodes, function (x) {
        if (x.nodeType === 1) walk(x);
        else if (x.nodeType === 3 && x.textContent.trim()) {
          var range = document.createRange();
          range.selectNodeContents(x);
          Array.prototype.forEach.call(range.getClientRects(), take);
        }
      });
    }
    nodes.forEach(function (n) { if (n) walk(n); });
    return { t: t, b: b, l: l, r: r, ok: isFinite(t) && isFinite(b) };
  }
  function centreEquationNumbers() {
    var desktop = !window.matchMedia || !window.matchMedia('(max-width:640px)').matches;
    document.querySelectorAll('[data-number-offset]').forEach(function (e) {
      e.style.transform = '';
      e.removeAttribute('data-number-offset');
    });

    var jobs = [];
    document.querySelectorAll('.eqrow').forEach(function (row) {
      var lab = row.querySelector(':scope > .eqn'), body = row.querySelector(':scope > .eqb');
      if (lab && body) jobs.push([lab, [body], null]);
    });
    document.querySelectorAll('.eqt').forEach(function (t) {
      var groups = [], g = null;
      Array.prototype.forEach.call(t.children, function (c) {
        if (c.classList.contains('l')) {
          if (!g || c.classList.contains('f')) { g = { cells: [], label: null }; groups.push(g); }
          g.cells.push(c);
        } else if (c.classList.contains('n')) {
          if (g) g.label = c;
        } else if (g) g.cells.push(c);
      });
      groups.forEach(function (g) { if (g.label) jobs.push([g.label, g.cells, null]); });
    });
    document.querySelectorAll('mjx-container[display="true"]').forEach(function (c) {
      if (c.classList.contains('mw-wrapped')) {
        /* wrapped numbered display: each label sits beside the row(s) that precede it; centre it on all of them */
        var wm = child(c, 'MJX-MATH'), pending = [];
        if (wm) kids(wm).forEach(function (ch) {
          if (ch.classList.contains('mw-label')) {
            if (pending.length) jobs.push([ch.querySelector('mjx-mtext') || ch, pending, null]);
            pending = [];
          } else pending.push(ch);
        });
        return;
      }
      var math = child(c, 'MJX-MATH');
      if (!math) return;
      kids(math).forEach(function (mt) {
        if (mt.tagName !== 'MJX-MTABLE') return;
        var labels = child(mt, 'MJX-LABELS');
        if (!labels) return;
        var table = child(mt, 'MJX-TABLE');
        var it = table && child(table, 'MJX-ITABLE');
        var rows = it ? kids(it).filter(function (r) { return r.tagName === 'MJX-MTR' || r.tagName === 'MJX-MLABELEDTR'; }) : [];
        var lr = Array.prototype.slice.call(labels.querySelectorAll('mjx-mtr'));
        var count = lr.filter(function (r) { return r.querySelector('mjx-mtext'); }).length;
        lr.forEach(function (r, i) {
          var lab = r.querySelector('mjx-mtext');
          if (!lab) return;
          jobs.push([lab, count === 1 ? [c] : [rows[i] || c], table]);
        });
      });
    });

    var updates = [];
    jobs.forEach(function (j) {
      var m = visualBounds(j[1]), n = visualBounds([j[0]]);
      if (!m.ok || !n.ok) return;
      var dy = (m.t + m.b - n.t - n.b) / 2;
      if (Math.abs(dy) > 0.4) updates.push([j[0], dy]);
    });

    /* Correct small optical offsets caused by MathJax's side margins and punctuation. */
    var horizontal = new Set();
    jobs.forEach(function (j) { if (j[2]) horizontal.add(j[2]); });
    var hUpdates = [];
    horizontal.forEach(function (table) {
      var c = table.closest('mjx-container');
      var m = visualBounds([table]);
      var cr = c.getBoundingClientRect();
      if (!m.ok || !cr.width) return;
      var dx = (cr.left + cr.right - m.l - m.r) / 2;
      if (Math.abs(dx) > 1.5 && Math.abs(dx) <= 8) hUpdates.push([table, dx]);
    });
    /* Centre every line of a display equation by default, including implication
       and continuation lines. Explicitly left-aligned rows are excluded. */
    var individual = !!document.querySelector('article');
    if (individual) {
      hUpdates.length = 0;
      document.querySelectorAll('article mjx-container[display="true"]').forEach(function (c) {
        if (c.classList.contains('mw-wrapped') || c.closest('.eq-aligned,.eqt,.eq-line-2,.eq-line-3,.eq-split-54 .eq-line-1')) return;
        var math = child(c, 'MJX-MATH');
        if (!math) return;
        var mt = child(math, 'MJX-MTABLE');
        var cr = c.getBoundingClientRect();
        if (!cr.width) return;
        if (mt) {
          var table = child(mt, 'MJX-TABLE');
          var it = table && child(table, 'MJX-ITABLE');
          if (!it) return;
          kids(it).forEach(function (row) {
            if (row.tagName !== 'MJX-MTR' && row.tagName !== 'MJX-MLABELEDTR') return;
            var m = visualBounds([row]);
            if (!m.ok) return;
            var dx = (cr.left + cr.right - m.l - m.r) / 2;
            if (Math.abs(dx) > 0.4) kids(row).forEach(function (cell) {
              /* Move the contents rather than the full table cell, whose width
                 can extend beyond the visible mathematics. */
              if (cell.tagName === 'MJX-MTD') kids(cell).forEach(function (part) {
                if (part.tagName !== 'MJX-TSTRUT') hUpdates.push([part, dx]);
              });
            });
          });
        } else {
          var whole = visualBounds([math]);
          if (whole.ok) {
            var delta = (cr.left + cr.right - whole.l - whole.r) / 2;
            if (Math.abs(delta) > 0.4) hUpdates.push([math, delta]);
          }
        }
      });
    }

    updates.forEach(function (u) {
      u[0].style.transform = 'translateY(' + u[1].toFixed(2) + 'px)';
      u[0].setAttribute('data-number-offset', '1');
    });
    if (desktop) hUpdates.forEach(function (u) {
      u[0].style.transform = 'translateX(' + u[1].toFixed(2) + 'px)';
      u[0].setAttribute('data-number-offset', '1');
    });
  }

  function fitMathContents() {
    mobileLayout();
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
  function fitMath() {
    /* Reset previous alignment transforms before measuring the layout. */
    document.querySelectorAll('[data-number-offset]').forEach(function (e) {
      e.style.transform = '';
      e.removeAttribute('data-number-offset');
    });
    fitMathContents();
    centreEquationNumbers();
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
