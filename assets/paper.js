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
        if (c.classList.contains('al-layout') || c.classList.contains('mw-wrapped') || c.closest('.eq-aligned,.eqt,.eq-line-2,.eq-line-3,.eq-split-54 .eq-line-1')) return;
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
  /* Align right-hand-side continuations across every publication.
     Only rendered layout changes; the original MathJax nodes are restored on resize. */
  var alignedStates = [];
  var alRelations = ['=', '<', '>', '\u2264', '\u2265', '\u2248', '\u2261', '\u2260', '\u2192', '\u21d2', '\u27f9', '\u223c', '\u221d'];
  var alContinuations = ['+', '\u2212', '-', '\u00d7', '\u00b1', '\u2213', '\u00f7'];
  function alOp(t) { return t && t.tagName === 'MJX-MO' ? glyph(t).trim() : ''; }
  function alIsRel(t) { return alRelations.indexOf(alOp(t)) >= 0; }
  function alIsCont(t) { return alContinuations.indexOf(alOp(t)) >= 0; }
  function alVisible(t) {
    if (!t || t.nodeType !== 1) return false;
    if (/^(MJX-MSPACE|MJX-TSTRUT|MJX-ASSISTIVE-MML|MJX-MPHANTOM)$/.test(t.tagName)) return false;
    if (t.tagName === 'MJX-TEXATOM' && !t.children.length) return false;
    if (t.tagName === 'MJX-MI' && !t.children.length && !t.textContent) return false;
    var b = visualBounds([t]);
    if (b.ok) return true;
    return !!(t.textContent && t.textContent.trim()) || !/^(MJX-MSTYLE|MJX-MROW|MJX-TEXATOM)$/.test(t.tagName);
  }
  function alMake(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function resetAlignedState(st) {
      st.containers.forEach(function (x) {
        var c = x.c;
        while (c.firstChild) c.removeChild(c.firstChild);
        x.nodes.forEach(function (n) { c.appendChild(n); });
        c.className = x.className;
        if (x.style === null) c.removeAttribute('style'); else c.setAttribute('style', x.style);
        c.removeAttribute('data-aligned');
        c.removeAttribute('data-align-indent');
      });
      st.hidden.forEach(function (e) { e.classList.remove('al-hidden'); });
      if (st.wrapper) st.wrapper.classList.remove('al-combined');
      if (st.label) {
        if (st.label.style === null) st.label.el.removeAttribute('style');
        else st.label.el.setAttribute('style', st.label.style);
      }
  }

  function resetAlignedMath() {
    alignedStates.forEach(resetAlignedState);
    alignedStates = [];
  }

  function alExtract(c) {
    var source = c.__mobileMath ? c.__mobileMath.nodes : Array.prototype.slice.call(c.childNodes);
    var holder = document.createElement('div');
    source.forEach(function (n) { holder.appendChild(n.cloneNode(true)); });
    var math = child(holder, 'MJX-MATH');
    if (!math) return null;
    var lines = [], line = null;
    function start() { line = {tokens: [], label: null}; lines.push(line); }
    start();
    function flat(n, out) {
      if (n.tagName === 'MJX-TSTRUT' || n.tagName === 'MJX-ASSISTIVE-MML') return;
      if (n.tagName === 'MJX-MROW' || n.tagName === 'MJX-MSTYLE') {
        kids(n).forEach(function (x) { flat(x, out); });
      } else out.push(n);
    }
    function tableRows(t) {
      var it = child(t, 'MJX-TABLE');
      var inner = it && child(it, 'MJX-ITABLE');
      var rows = [];
      if (inner) kids(inner).forEach(function (r) { if (r.tagName === 'MJX-MTR' || r.tagName === 'MJX-MLABELEDTR') rows.push(r); });
      return rows;
    }
    var unsupported = false;
    function expand(t) {
      var rows = tableRows(t);
      if (!rows.length) { line.tokens.push(t); return; }
      var labels = child(t, 'MJX-LABELS');
      var lr = labels ? Array.prototype.slice.call(labels.querySelectorAll('mjx-mtr,mjx-mlabeledtr')) : [];
      rows.forEach(function (r, ri) {
        if (line.tokens.length || line.label || ri > 0) start();
        kids(r).forEach(function (cell, ci) {
          if (cell.tagName !== 'MJX-MTD') return;
          kids(cell).forEach(function (x) {
            if (x.tagName === 'MJX-MTABLE') {
              if (line.tokens.length) start();
              expand(x);
            } else flat(x, line.tokens);
          });
        });
        if (lr.length === rows.length && lr[ri]) {
          var lab = lr[ri].querySelector('mjx-mtext');
          if (lab) {
            var l = lab.cloneNode(true);
            var p = lab.parentElement;
            if (p && p.id && p.tagName === 'MJX-MTD') l.__alignId = p.id;
            line.label = l;
          }
        } else if (labels && ri === rows.length - 1) {
          var all = labels.querySelectorAll('mjx-mtext');
          if (all.length === 1) line.label = all[0].cloneNode(true);
          else unsupported = true;
        }
      });
    }
    var top = kids(math).filter(function (n) { return n.tagName !== 'MJX-TSTRUT'; });
    top.forEach(function (n) {
      if (n.tagName === 'MJX-MTABLE') expand(n);
      else flat(n, line.tokens);
    });
    lines = lines.filter(function (l) { return l.tokens.length || l.label; });
    lines.forEach(function (l, i) {
      if (i === 0) return;
      while (l.tokens.length) {
        var t = l.tokens[0];
        if (t.tagName === 'MJX-MPHANTOM' ||
            (t.tagName === 'MJX-TEXATOM' && t.children.length === 1 && t.firstElementChild.tagName === 'MJX-MPHANTOM') || t.tagName === 'MJX-MSPACE' ||
            ((t.tagName === 'MJX-TEXATOM' || t.tagName === 'MJX-MI') && !t.children.length && !t.textContent)) {
          l.tokens.shift();
        } else break;
      }
    });
    return {math: math, lines: lines, holder: holder, unsupported: unsupported};
  }

  function alFirstVisible(tokens, from) {
    for (var i = from || 0; i < tokens.length; i++) if (alVisible(tokens[i])) return i;
    return -1;
  }

  function alDelimiter(t) {
    if (!t) return '';
    if (t.tagName === 'MJX-MO' || t.tagName === 'MJX-TEXATOM' || t.tagName === 'MJX-MSUP' || t.tagName === 'MJX-MSUB' || t.tagName === 'MJX-MSUBSUP') {
      var base = t;
      if (t.tagName === 'MJX-MSUP' || t.tagName === 'MJX-MSUB' || t.tagName === 'MJX-MSUBSUP') base = t.firstElementChild;
      if (!base) return '';
      var g = glyph(base);
      if (g.length === 1 && '()[]{}\u27e8\u27e9\u230a\u230b\u2308\u2309'.indexOf(g) >= 0) return g;
    }
    return '';
  }

  function alDepths(tokens) {
    var depth = 0;
    return tokens.map(function (t) {
      var s = alDelimiter(t);
      if (s.length === 1 && ')]}\u27e9\u230b\u2309'.indexOf(s) >= 0) depth = Math.max(0, depth - 1);
      var d = depth;
      if (s.length === 1 && '([{\u27e8\u230a\u2308'.indexOf(s) >= 0) depth++;
      return d;
    });
  }

  function alignContinuations() {
    var units = [], handled = new Set();
    var phoneReview = document.body.getAttribute('data-slug') === '01-rotating-double-diffusive-convection';
    var phone = window.innerWidth <= 640;

    function collect(containers, mode, wrapper) {
      containers = containers.filter(Boolean);
      if (!containers.length) return;
      containers.forEach(function (c) { handled.add(c); });
      units.push({containers: containers, mode: mode || '', wrapper: wrapper || null});
    }

    document.querySelectorAll('.eqt-coef').forEach(function (t) {
      var groups = [], g = null;
      Array.prototype.forEach.call(t.children, function (c) {
        if (c.classList.contains('l') && c.classList.contains('f')) {
          g = {e: [], label: null}; groups.push(g);
        }
        if (!g) return;
        if (c.classList.contains('e')) g.e.push(c);
        if (c.classList.contains('n')) g.label = c;
      });
      groups.forEach(function (g) {
        var first = g.e[0];
        if (!first) return;
        var mode = first.getAttribute('data-eq-layout');
        if (!phoneReview && !mode && g.e.length < 2) return;
        var cs = [];
        g.e.forEach(function (e) { var c = e.querySelector('mjx-container'); if (c) cs.push(c); });
        if (cs.length !== g.e.length) return;
        collect(cs, phoneReview ? 'coef' : (mode || 'pack'), null);
        units[units.length - 1].group = g;
      });
    });

    document.querySelectorAll('.eqrow[data-eq-layout]').forEach(function (r) {
      var cs = Array.prototype.slice.call(r.querySelectorAll('.eqb mjx-container'));
      if (r.getAttribute('data-eq-layout') === 'poly') {
        collect(cs.slice(1), 'poly', r);
        cs.slice(0, 1).forEach(function (c) { handled.add(c); });
      } else collect(cs, r.getAttribute('data-eq-layout'), r);
    });

    document.querySelectorAll('.eq-41-centred mjx-container').forEach(function (c) {
      collect([c], 'centred', null);
    });

    document.querySelectorAll('article mjx-container[display="true"],#content mjx-container[display="true"]').forEach(function (c) {
      if (handled.has(c)) return;
      if (c.closest('.eq-split,.eqt,.def-table,.eq-preserve')) return;
      collect([c], '', null);
    });

    function layoutUnit(u) {
      var c = u.containers[0];
      if (!c.getBoundingClientRect().width && !c.parentElement.getBoundingClientRect().width) return;
      if (c.querySelector('mjx-merror,[data-mjx-error]')) return;
      var extracted = u.containers.map(alExtract);
      if (extracted.some(function (x) { return !x || x.unsupported; })) return;
      var lines = [];
      extracted.forEach(function (x) { lines = lines.concat(x.lines); });
      if (!lines.length) return;

      /* Preserve independent reading: old equations 195–201 (now 195–198)
         remain separate expressions and are centred when they fit. */
      var segments = [], pending = [];
      lines.forEach(function (l) {
        pending.push(l);
        if (l.label) { segments.push({lines: pending, label: l.label}); pending = []; }
      });
      if (pending.length) segments.push({lines: pending, label: null});

      var parent = c.parentElement;
      var coefficient = c.closest('.eqt-coef');
      var avail;
      if (coefficient) {
        var table = coefficient;
        var lab = u.group && u.group.label;
        var fs = parseFloat(getComputedStyle(table).fontSize) || 16;
        var tr = table.getBoundingClientRect();
        if (window.innerWidth > 640) avail = tr.width - 6 * fs;
        else avail = tr.width - (lab ? lab.getBoundingClientRect().width : 0) - 0.3 * fs - 4;
      } else if (u.wrapper && u.wrapper.classList.contains('eq-split')) {
        var wr = u.wrapper.getBoundingClientRect();
        var number = u.wrapper.querySelector(':scope > .eqn');
        var f = parseFloat(getComputedStyle(u.wrapper).fontSize) || 16;
        avail = window.innerWidth > 640 ? wr.width - 6 * f : wr.width - (number ? number.getBoundingClientRect().width : 0) - .25 * f;
      } else {
        var ps = getComputedStyle(parent);
        avail = parent.getBoundingClientRect().width - (parseFloat(ps.paddingLeft) || 0) - (parseFloat(ps.paddingRight) || 0);
        avail = Math.min(avail, availableParent(c));
      }
      var packed = phoneReview && ['coef','poly','fit','eq101','packed'].indexOf(u.mode) >= 0;
      if (packed) {
        /* Use the actual space available beside the equation number. */
        var pc = getComputedStyle(parent), prc = parent.getBoundingClientRect();
        avail = prc.width - (parseFloat(pc.paddingLeft) || 0) - (parseFloat(pc.paddingRight) || 0);
        var numberCell = coefficient ? (u.group && u.group.label) :
          (u.wrapper && u.wrapper.querySelector(':scope > .eqn'));
        if (numberCell) {
          var nr = visualBounds([numberCell]);
          if (nr.ok) {
            var rightLimit = Math.min(prc.right - (parseFloat(pc.paddingRight) || 0), nr.l - 4);
            avail = Math.min(avail, rightLimit - prc.left - (parseFloat(pc.paddingLeft) || 0));
          }
        }
        avail = Math.min(avail, availableParent(c));
        if (phone && numberCell) {
          var outerRow = coefficient || u.wrapper;
          var outerRect = outerRow.getBoundingClientRect();
          var outerStyle = getComputedStyle(outerRow);
          u.fullWidth = outerRect.right - (parseFloat(outerStyle.paddingRight) || 0) - prc.left - (parseFloat(pc.paddingLeft) || 0) - 2;
          u.numberCell = numberCell;
        }
        if (phone && numberCell && u.mode === 'fit') {
          /* Leave a clear gap between the single-line momentum equation and its number. */
          var fitLabel = visualBounds([numberCell]);
          if (fitLabel.ok) {
            var fitLeft = prc.left + (parseFloat(pc.paddingLeft) || 0);
            avail = Math.min(avail, fitLabel.l - 10 - fitLeft);
          }
        }
        avail += 1; /* compensated by the one-pixel safety margin below */
      }
      var cstyle = getComputedStyle(c);
      avail -= (parseFloat(cstyle.paddingLeft) || 0) + (parseFloat(cstyle.paddingRight) || 0);
      var labelNodes = segments.filter(function (sg) { return sg.label; });
      if (labelNodes.length) {
        var lw = 0;
        c.querySelectorAll('mjx-labels mjx-mtext,.mw-label').forEach(function (l) { lw = Math.max(lw, l.getBoundingClientRect().width); });
        avail -= lw + .4 * (parseFloat(cstyle.fontSize) || 16);
      }
      avail -= 2;
      if (avail < 40) return;

      /* Measure every token once in a continuous copy of the expression. */
      var measure = alMake('mjx-math', extracted[0].math.className);
      measure.classList.add('al-measure');
      segments.forEach(function (sg) {
        sg.tokens = [];
        sg.boundaries = [];
        sg.lines.forEach(function (l, li) {
          if (li > 0) sg.boundaries.push(sg.tokens.length);
          sg.tokens = sg.tokens.concat(l.tokens);
        });
        sg.content = alMake('mjx-mrow', 'al-content');
        sg.tokens.forEach(function (t) { sg.content.appendChild(t); });
        measure.appendChild(sg.content);
      });
      c.appendChild(measure);

      /* Inline coefficient mathematics inherit nothing special; give the
         measuring area the same typography by leaving it inside this container. */
      /* Equation 65 stays on one line when a modest reduction in size is enough. */
      if (u.mode === 'fit' && segments.length === 1 && phone) {
        var fitSg = segments[0];
        var fb = visualBounds([fitSg.content]);
        if (fb.ok && fb.r - fb.l > avail + .5) {
          var ratio = (avail - 1) / (fb.r - fb.l);
          if (ratio >= .82) fitSg.shrink = ratio;
        }
      }

      var should = (phoneReview && phone && u.mode === 'fit') || u.mode === 'coef' || u.mode === 'poly' || u.mode === 'centred' || u.mode === 'fixed' || u.mode === 'fixed-192' || u.containers.length > 1;
      segments.forEach(function (sg) {
        var ts = sg.tokens;
        sg.depth = alDepths(ts);
        sg.metrics = ts.map(function (t) {
          var b = visualBounds([t]);
          return b.ok ? {l: b.l, r: b.r} : null;
        });
        sg.rel = -1;
        for (var i = 0; i < ts.length; i++) {
          if (alIsRel(ts[i]) && sg.depth[i] === 0) { sg.rel = i; break; }
        }
        if (sg.rel < 0) {
          for (var j = 0; j < ts.length; j++) {
            if (alOp(ts[j]) === '=') { sg.rel = j; break; }
          }
        }
        sg.rhs = sg.rel >= 0 ? alFirstVisible(ts, sg.rel + 1) : -1;
        sg.explicit = sg.lines.slice(1).some(function (l) {
          var k = alFirstVisible(l.tokens, 0);
          return k >= 0 && alIsCont(l.tokens[k]);
        });
        sg.whole = alWidth(sg, 0, ts.length);
        if (sg.rel >= 0 && sg.rhs >= 0) {
          if (sg.explicit && sg.boundaries.some(function (b) { return b > sg.rel; })) should = true;
          /* Keep separate, explicitly authored equations as separate centred rows. */
          if ((u.mode || sg.lines.length === 1 || sg.explicit) &&
              sg.whole > avail + (u.mode === 'fit' ? .5 : 1) && (u.mode === 'pack' || coefficient || c.__mobileMath || needsWrapForAlign(c, avail))) should = true;
        }
      });

      if (!should) { measure.remove(); return; }

      function alWidth(sg, a, b) {
        var l = Infinity, r = -Infinity;
        for (var i = a; i < b; i++) {
          var m = sg.metrics[i];
          if (m) { l = Math.min(l, m.l); r = Math.max(r, m.r); }
        }
        return isFinite(l) ? r - l : 0;
      }
      function needsWrapForAlign(container, width) {
        var b = visualBounds([container]);
        return b.ok && b.r - b.l > width + 1;
      }

      segments.forEach(function (sg) {
        var ts = sg.tokens;
        var eligible = sg.rel >= 0 && sg.rhs >= 0 &&
          (u.mode || sg.explicit || (sg.lines.length === 1 && sg.whole > avail + 1));

        if (!eligible) {
          sg.rows = sg.lines.map(function (l) {
            var a = ts.indexOf(l.tokens[0]);
            return {a: a, b: a + l.tokens.length, independent: true};
          });
          return;
        }

        function canBreak(i, level) {
          if (i <= 0 || i >= ts.length) return false;
          var t = ts[i], p = ts[i - 1], s = alOp(t), prev = alOp(p);
          if (!alMetricVisible(t) || !alMetricVisible(p)) return false;
          var sd = s || alDelimiter(t), pd = prev || alDelimiter(p);
          if (sd && ',.;:!?)]}\u230b\u2309\u27e9'.indexOf(sd) >= 0) return false;
          if (pd && '[({{\u230a\u2308\u27e8'.indexOf(pd) >= 0) return false;
          if (prev && (alIsCont(p) || alIsRel(p))) {
            /* A relation may end a row only when the complete expression cannot
               keep them together; even then prefer breaking before the relation. */
            return false;
          }
          if (sg.rel >= 0 && i === sg.rhs) return false;
          var operator = alIsCont(t) || alIsRel(t);
          if (level === 1) return sg.depth[i] === 0 && operator;
          if (level === 2) return operator;
          if (level === 3) {
            if (s && '([{\u230a\u2308\u27e8'.indexOf(s) >= 0) return true;
            if (t.tagName === 'MJX-TEXATOM' && '[({'.indexOf(glyph(t)) >= 0 && glyph(t).length === 1) return true;
            if (prev === ',' || prev === ';') return true;
          }
          if (level === 4) return true;
          return false;
        }
        function alMetricVisible(t) {
          var i = ts.indexOf(t);
          return i >= 0 && !!sg.metrics[i];
        }

        var firstVisible = alFirstVisible(ts, 0);
        var indent = 0;
        if (sg.rhs >= 0 && firstVisible >= 0) {
          var rm = sg.metrics[sg.rhs], fm = sg.metrics[firstVisible];
          if (rm && fm) indent = Math.max(0, rm.l - fm.l);
        }
        sg.indent = indent;

        function packRange(a, b, level, ind, out) {
          var st = a;
          while (st < b) {
            var continuation = st > 0 && st > sg.rel;
            var room = avail - (continuation ? ind : (st > 0 ? Math.min(ind, 16) : 0));
            if (alWidth(sg, st, b) <= room + .5) {
              out.push({a: st, b: b});
              return;
            }
            var candidates = [-1, -1, -1, -1, -1];
            for (var i = st + 1; i < b; i++) {
              if (alWidth(sg, st, i) > room + .5) break;
              for (var lv = 1; lv <= 4; lv++) if (canBreak(i, lv)) candidates[lv] = i;
            }
            var best = candidates[1];
            /* Prefer breaks between outer terms, but use inner operators when
               that fills the line more completely. */
            if (candidates[2] > st) {
              if (best < 0 || (u.mode === 'pack' &&
                  alWidth(sg, st, candidates[2]) - alWidth(sg, st, best) > room * .18)) best = candidates[2];
            }
            if (best < 0) best = candidates[3];
            if (best < 0) best = candidates[4];
            if (best < 0) {
              for (var k = st + 1; k < b; k++) if (canBreak(k, 4)) { best = k; break; }
              if (best < 0) best = b;
            }
            out.push({a: st, b: best});
            st = best;
          }
        }

        function build(level, ind) {
          var out = [];
          if (u.mode === 'fixed' || u.mode === 'centred' || (!u.mode && sg.explicit)) {
            var cuts = [0].concat(sg.boundaries).concat([ts.length]);
            for (var j = 0; j < cuts.length - 1; j++) if (cuts[j] < cuts[j + 1]) packRange(cuts[j], cuts[j + 1], level, ind, out);
          } else packRange(0, ts.length, level, ind, out);
          return out;
        }
        function fits(rows, ind) {
          return rows.every(function (r) {
            var off = r.a === 0 ? 0 : (r.a > sg.rel ? ind : Math.min(ind, 16));
            return alWidth(sg, r.a, r.b) + off <= avail + 1;
          });
        }

        var rows, useIndent;
        if (packed) {
          /* Continuation lines start under the first term after the relation. */
          var targetIndent = indent;
          if (u.mode === 'coef' && u.sharedIndent !== undefined) targetIndent = u.sharedIndent;

          function prevVisible(i) {
            for (var k = i - 1; k >= 0; k--) if (sg.metrics[k]) return k;
            return -1;
          }
          function validBreak(i) {
            if (i <= 0 || i >= ts.length || !sg.metrics[i]) return false;
            var pi = prevVisible(i);
            if (pi < 0) return false;
            var t = ts[i], prevToken = ts[pi];
            var op = alOp(t), po = alOp(prevToken);
            if (i === sg.rel || i === sg.rhs) return false;
            if (sg.rel >= 0 && i <= sg.rel) return false;
            var d = op || alDelimiter(t), pd = po || alDelimiter(prevToken);
            if (d && ',.;:!?)]}\u27e9\u230b\u2309'.indexOf(d) >= 0) return false;
            if (pd && '([{\u27e8\u230a\u2308'.indexOf(pd) >= 0) return false;
            if (po && (alIsCont(prevToken) || alIsRel(prevToken))) return false;
            return true;
          }
          function topBreak(i) {
            if (i <= 0 || i >= ts.length || sg.depth[i] !== 0 || !validBreak(i)) return false;
            var op = alOp(ts[i]);
            if (op === '+' || op === '\u2212' || op === '-') return true;
            return u.mode !== 'fit' && op === '\u00d7';
          }

          if (sg.shrink) {
            rows = [{a: 0, b: ts.length}];
            useIndent = 0;
          } else {
            var packMeasured = function (ind) {
              var out = [], st = 0;
              while (st < ts.length) {
                var lineAvail = avail;
                if (u.extended && u.extended[out.length] && u.fullWidth > avail) lineAvail = u.fullWidth;
                var room = lineAvail - (st > 0 ? ind : (u.firstShift || 0));
                if (alWidth(sg, st, ts.length) <= room + .5) {
                  out.push({a: st, b: ts.length});
                  break;
                }
                var lastTop = -1, inner = [];
                for (var i = st + 1; i < ts.length; i++) {
                  if (alWidth(sg, st, i) > room + .5) break;
                  if (topBreak(i)) lastTop = i;
                  else if (u.mode !== 'fit' && sg.depth[i] > 0 && alIsCont(ts[i]) && validBreak(i)) inner.push(i);
                }
                var best = lastTop;
                var boundary = lastTop > st ? lastTop : st;
                var termEnd = ts.length;
                for (var j = boundary + 1; j < ts.length; j++) {
                  if (topBreak(j)) { termEnd = j; break; }
                }
                var continuationRoom = avail - ind;
                var oversized = alWidth(sg, boundary, termEnd) > (boundary === 0 ? avail - (u.firstShift || 0) : continuationRoom) + .5;
                /* A term that is itself too wide must be split internally.
                   Fill the current line before moving the remainder down. */
                if (u.mode !== 'fit' && (lastTop < 0 || oversized)) {
                  var later = inner.filter(function (k) { return k > lastTop; });
                  if (later.length) {
                    var furthest = later[later.length - 1];
                    var chosen = furthest;
                    /* Prefer a shallower break when it fills essentially the same width. */
                    for (var q = later.length - 2; q >= 0; q--) {
                      var z = later[q];
                      if (alWidth(sg, z, furthest) > room * (phone && u.mode === 'coef' ? .03 : .08)) break;
                      if (sg.depth[z] < sg.depth[chosen]) chosen = z;
                    }
                    best = chosen;
                  }
                  /* Also consider a break between adjacent factors only when no
                     suitable operator exists, or when an oversized term leaves a
                     substantial unused part of the line. */
                  var filled = best > st ? alWidth(sg, st, best) : 0;
                  if (room - filled > room * .16) {
                    var factor = -1;
                    for (var fct = st + 1; fct < termEnd; fct++) {
                      if (alWidth(sg, st, fct) > room + .5) break;
                      if (!validBreak(fct) || sg.depth[fct] > 1) continue;
                      var pv = prevVisible(fct);
                      var before = alDelimiter(ts[pv]);
                      var after = alDelimiter(ts[fct]);
                      var closed = before && ')]}\u27e9\u230b\u2309'.indexOf(before) >= 0;
                      var opened = after && '([{\u27e8\u230a\u2308'.indexOf(after) >= 0;
                      if ((closed || opened) && !alIsCont(ts[fct]) && !alIsRel(ts[fct])) {
                        /* Do not separate a function-like prefix from its opening bracket
                           unless the preceding token closes another group. */
                        if (closed) factor = fct;
                      }
                    }
                    if (factor > st && (best < 0 || alWidth(sg, st, factor) > filled + room * .08)) best = factor;
                  }
                }
                /* If the next complete term leaves much of this line unused,
                   continue into it at an operator of the outer grouping. */
                if (u.mode !== 'fit' && u.mode !== 'poly' && lastTop > st) {
                  var topFill = alWidth(sg, st, lastTop);
                  if (topFill < room * .88) {
                    var fillChoices = inner.filter(function (k) {
                      return k > lastTop && sg.depth[k] <= 2;
                    });
                    if (fillChoices.length) {
                      var fillBest = best;
                      fillChoices.forEach(function (k) {
                        var penalty = sg.depth[k] <= 1 ? 0 : room * .045;
                        var currentPenalty = fillBest > st && sg.depth[fillBest] > 1 ? room * .045 : 0;
                        if (fillBest <= st || alWidth(sg, st, k) - penalty > alWidth(sg, st, fillBest) - currentPenalty) fillBest = k;
                      });
                      if (fillBest > st && alWidth(sg, st, fillBest) > topFill + room * .08) best = fillBest;
                    }
                  }
                }
                /* The polynomial in (39) starts with a long bracketed term.
                   Fill its first continuation line inside that term, preferring
                   a natural break that keeps the whole equation to three lines. */
                if (u.mode === 'poly') {
                  var polyChoices = inner.filter(function (k) { return k > lastTop; });
                  for (var pcandidate = st + 1; pcandidate < ts.length; pcandidate++) {
                    if (alWidth(sg, st, pcandidate) > room + .5) break;
                    if (pcandidate <= lastTop || !validBreak(pcandidate)) continue;
                    var preceding = ts[prevVisible(pcandidate)];
                    var closing = alDelimiter(preceding);
                    if (sg.depth[pcandidate] <= 1 && closing && ')]}'.indexOf(closing) >= 0 &&
                        ts[pcandidate].tagName === 'MJX-MFRAC') polyChoices.push(pcandidate);
                  }
                  polyChoices.sort(function (x, y) { return x - y; });
                  var polyBest = lastTop;
                  var baseFill = lastTop > st ? alWidth(sg, st, lastTop) : 0;
                  if (room - baseFill > room * .2) {
                    polyChoices.forEach(function (k) {
                      if (sg.depth[k] <= 1) polyBest = k;
                    });
                  }
                  if (polyBest > st) best = polyBest;
                }
                if (best <= st) {
                  for (var nx = st + 1; nx < ts.length; nx++) {
                    if (topBreak(nx)) { best = nx; break; }
                  }
                  if (best <= st) best = ts.length;
                }
                out.push({a: st, b: best});
                st = best;
              }
              return out;
            };
            var measuredFits = function (rr, ind) {
              return rr.every(function (r, ri) {
                var limit = u.extended && u.extended[ri] && u.fullWidth > avail ? u.fullWidth : avail;
                return alWidth(sg, r.a, r.b) + (ri > 0 ? ind : (u.firstShift || 0)) <= limit + 1;
              });
            };
            rows = packMeasured(targetIndent);
            useIndent = targetIndent;
            if (u.mode !== 'fit' && u.mode !== 'poly' && rows.length > 1) {
              /* Merge the final line whenever it fits on the preceding line. */
              while (rows.length > 1) {
                var last = rows[rows.length - 1], beforeLast = rows[rows.length - 2];
                var merged = rows.slice(0, -2).concat([{a: beforeLast.a, b: last.b}]);
                if (!measuredFits(merged, targetIndent)) break;
                /* Use a strict fit for merging, without the tolerance above. */
                var mi = merged.length - 1;
                var ml = u.extended && u.extended[mi] && u.fullWidth > avail ? u.fullWidth : avail;
                ml -= mi > 0 ? targetIndent : (u.firstShift || 0);
                if (alWidth(sg, beforeLast.a, last.b) > ml + .5) break;
                rows = merged;
              }

              /* Search complete layouts to fill the lines and, where possible,
                 avoid an additional line containing only a short remainder. */
              var cutsSet = {};
              cutsSet[0] = true; cutsSet[ts.length] = true;
              rows.forEach(function (r) { cutsSet[r.a] = true; cutsSet[r.b] = true; });
              for (var ci = sg.rhs + 1; ci < ts.length; ci++) {
                if (!validBreak(ci)) continue;
                var previous = ts[prevVisible(ci)];
                var close = alDelimiter(previous);
                if (alIsCont(ts[ci]) || (close && ')]}\u27e9\u230b\u2309'.indexOf(close) >= 0)) cutsSet[ci] = true;
              }
              var cutsList = Object.keys(cutsSet).map(Number).sort(function (x, y) { return x - y; });

              function lineRoom(li) {
                var limit = u.extended && u.extended[li] && u.fullWidth > avail ? u.fullWidth : avail;
                return limit - (li > 0 ? targetIndent : (u.firstShift || 0));
              }
              function breakPenalty(end) {
                if (end === ts.length) return 0;
                if (topBreak(end)) return 0;
                if (alIsCont(ts[end])) return sg.depth[end] <= 1 ? .12 : .25 + .08 * sg.depth[end];
                return 1.1;
              }
              var layer = {};
              layer[0] = {cost: 0, path: []};
              var optimized = null;
              for (var lineNo = 0; lineNo < rows.length; lineNo++) {
                var nextLayer = {}, capacity = lineRoom(lineNo);
                Object.keys(layer).forEach(function (key) {
                  var start = Number(key), state = layer[key];
                  var at = cutsList.indexOf(start);
                  for (var zc = at + 1; zc < cutsList.length; zc++) {
                    var end = cutsList[zc];
                    var widthNow = alWidth(sg, start, end);
                    if (widthNow > capacity + .5) break;
                    var unused = Math.max(0, capacity - widthNow) / Math.max(1, capacity);
                    var cost = state.cost + breakPenalty(end);
                    if (end < ts.length) cost += unused * unused * (12 / (1 + lineNo * .15));
                    else if (lineNo > 0 && unused > .7) cost += 2;
                    if (!nextLayer[end] || cost < nextLayer[end].cost) {
                      nextLayer[end] = {cost: cost, path: state.path.concat([{a: start, b: end}])};
                    }
                  }
                });
                layer = nextLayer;
                if (layer[ts.length]) { optimized = layer[ts.length].path; break; }
                if (!Object.keys(layer).length) break;
              }
              if (optimized && optimized.length && optimized.length < rows.length) rows = optimized;

              /* Move more content onto an underfilled line only at a + or −
                 (or multiplication) operator, never inside an adjacent product. */
              if (phone) {
                for (var ei = 0; ei < rows.length - 1; ei++) {
                  var current = rows[ei], following = rows[ei + 1];
                  var availableNow = lineRoom(ei), chosenEnd = current.b;
                  for (var ek = current.b + 1; ek < following.b; ek++) {
                    if (alWidth(sg, current.a, ek) > availableNow + .5) break;
                    if (validBreak(ek) && alIsCont(ts[ek])) chosenEnd = ek;
                  }
                  if (chosenEnd > current.b &&
                      alWidth(sg, current.a, chosenEnd) - alWidth(sg, current.a, current.b) >= 12) {
                    /* Do not turn the following line into a very short remainder. */
                    if (ei + 1 < rows.length - 1 ||
                        alWidth(sg, chosenEnd, following.b) >= lineRoom(ei + 1) * .3) {
                      rows[ei] = {a: current.a, b: chosenEnd};
                      rows[ei + 1] = {a: chosenEnd, b: following.b};
                    }
                  }
                }
              }
            }
          }
        } else {
          var rows = build(1, indent);
          if (!fits(rows, indent)) rows = build(2, indent);

          /* If the continuation anchor leaves too little room on a narrow screen,
             use additional natural breaks before reducing the indentation. */
          if (!fits(rows, indent)) {
            var deeper = build(4, indent);
            if (fits(deeper, indent)) rows = deeper;
          }
          var useIndent = indent;
          if (!fits(rows, indent) || (indent > avail * .62 && rows.length > 1)) {
            var options = [.75, .5, .25, 0];
            for (var oi = 0; oi < options.length; oi++) {
              useIndent = indent * options[oi];
              var trial = build(2, useIndent);
              if (!fits(trial, useIndent)) trial = build(4, useIndent);
              rows = trial;
              if (fits(rows, useIndent) && (useIndent <= avail * .62 || useIndent === 0)) break;
            }
          }
        }
        sg.useIndent = useIndent;
        sg.rows = rows;
      });

      measure.remove();

      var st = {containers: [], hidden: [], wrapper: null};
      u.containers.forEach(function (x) {
        st.containers.push({c: x, nodes: Array.prototype.slice.call(x.childNodes), className: x.className, style: x.getAttribute('style')});
      });
      alignedStates.push(st);
      u.state = st;

      /* Detach old content without losing the nodes saved above. */
      st.containers[0].nodes.forEach(function (n) { c.removeChild(n); });
      c.classList.remove('mw-wrapped');
      c.classList.add('al-layout');
      c.setAttribute('data-aligned', '1');

      var math = extracted[0].math.cloneNode(false);
      math.removeAttribute('style');
      c.appendChild(math);
      var gridRow = 1;

      segments.forEach(function (sg) {
        var block = alMake('mjx-mrow', 'mw-row al-block');
        sg.block = block;
        sg.rows.forEach(function (r) {
          var row = alMake('mjx-mrow', 'al-line');
          var content = alMake('mjx-mrow', 'al-content');
          for (var i = r.a; i < r.b; i++) content.appendChild(sg.tokens[i]);
          row.appendChild(content);
          block.appendChild(row);
          r.el = row; r.content = content;
        });
        math.appendChild(block);
        if (labelNodes.length) {
          block.style.gridRow = String(gridRow);
          block.style.gridColumn = '1';
          if (sg.label) {
            var label = alMake('mjx-mrow', 'mw-label');
            if (sg.label.__alignId) label.id = sg.label.__alignId;
            label.appendChild(sg.label);
            label.style.gridRow = String(gridRow);
            label.style.gridColumn = '2';
            math.appendChild(label);
          }
          gridRow++;
        }
      });
      if (labelNodes.length) c.classList.add('mw-wrapped', 'al-labelled');

      extracted.forEach(function (x, xi) {
        Array.prototype.forEach.call(x.holder.querySelectorAll('mjx-assistive-mml'), function (m) { c.appendChild(m); });
        if (xi > 0) {
          var other = u.containers[xi];
          var hidden = other.closest('.eqt .e,.eq-line') || other;
          hidden.classList.add('al-hidden');
          st.hidden.push(hidden);
        }
      });
      if (u.group && u.group.label && u.containers.length > 1) {
        var labelCell = u.group.label;
        st.label = {el: labelCell, style: labelCell.getAttribute('style')};
        labelCell.style.gridRow = 'span 1';
      }
      if (u.wrapper && u.wrapper.classList.contains('eq-split') && u.mode !== 'poly') {
        u.wrapper.classList.add('al-combined');
        st.wrapper = u.wrapper;
      }

      segments.forEach(function (sg) {
        var rows = sg.rows.filter(function (r) { return r.content; });
        if (!rows.length) return;
        var positions = [];
        var anchorLine = -1;
        for (var ri = 0; ri < rows.length; ri++) {
          if (sg.rel >= rows[ri].a && sg.rel < rows[ri].b) { anchorLine = ri; break; }
        }

        rows.forEach(function (r, ri) {
          r.bounds = visualBounds([r.content]);
          r.cr = r.content.getBoundingClientRect();
          r.lr = r.el.getBoundingClientRect();
          positions[ri] = 0;
        });

        var desired = null;
        if (anchorLine >= 0 && sg.rhs >= 0) {
          var ar = rows[anchorLine];
          if (sg.rhs < ar.b) {
            var rb = visualBounds([sg.tokens[sg.rhs]]);
            if (rb.ok && ar.bounds.ok) desired = rb.l - ar.bounds.l;
          }
        }
        var reduced = sg.useIndent !== undefined && sg.indent !== undefined && Math.abs(sg.useIndent - sg.indent) > .5;

        rows.forEach(function (r, ri) {
          if (!r.bounds.ok) return;
          if (ri === 0 || r.independent) {
            positions[ri] = 0;
          } else if (anchorLine >= 0 && ri > anchorLine && desired !== null) {
            if (reduced) positions[ri] = sg.useIndent;
            else {
              positions[ri] = positions[anchorLine] + desired;
              r.el.setAttribute('data-continuation', 'aligned');
            }
          } else {
            positions[ri] = Math.min(16, sg.useIndent || 16);
          }
          if (reduced && ri > 0) r.el.setAttribute('data-continuation', 'reduced');
        });

        /* Correct against the actual rendered line widths after positioning. */
        if (anchorLine > 0) {
          positions[anchorLine] = 0;
          rows.forEach(function (r, ri) {
            if (ri > anchorLine) positions[ri] = reduced ? sg.useIndent : (desired || 0);
          });
        }

        var min = Infinity, max = -Infinity;
        rows.forEach(function (r, ri) {
          if (!r.bounds.ok) return;
          min = Math.min(min, positions[ri]);
          max = Math.max(max, positions[ri] + r.bounds.r - r.bounds.l);
        });
        if (!isFinite(min)) return;
        var blockRect = sg.block.getBoundingClientRect();
        var centreLeft = blockRect.left, centreRight = blockRect.right;
        if (labelNodes.length) {
          var fullRect = c.getBoundingClientRect();
          var leftShift = (fullRect.left + fullRect.right - blockRect.left - blockRect.right) / 2;
          centreLeft += leftShift;
          centreRight += leftShift;
          /* Keep the whole block within the available space beside its number. */
          var maxWidth = max - min;
          if (u.mode !== 'centred' && !(segments.length > 1 && rows.every(function (r) { return r.independent; }))) {
            var desiredLeft = centreLeft + (centreRight - centreLeft - maxWidth) / 2;
            var safeLeft = Math.max(blockRect.left, Math.min(desiredLeft, blockRect.right - maxWidth));
            centreLeft += safeLeft - desiredLeft;
            centreRight += safeLeft - desiredLeft;
          }
        }
        var base = centreLeft + (centreRight - centreLeft - (max - min)) / 2 - min;

        rows.forEach(function (r, ri) {
          if (!r.bounds.ok) return;
          if (r.independent && segments.length > 1) {
            var independentWidth = r.bounds.r - r.bounds.l;
            var independentLeft = blockRect.left + (blockRect.width - independentWidth) / 2;
            if (labelNodes.length) {
              var full = c.getBoundingClientRect();
              independentLeft = full.left + (full.width - independentWidth) / 2;
              independentLeft = Math.max(blockRect.left, Math.min(independentLeft, blockRect.right - independentWidth));
            }
            r.content.style.left = (independentLeft - r.bounds.l).toFixed(2) + 'px';
          } else {
            var target = base + positions[ri];
            if (u.mode === 'centred') {
              var centredWidth = r.bounds.r - r.bounds.l;
              target = blockRect.left + (blockRect.width - centredWidth) / 2;
              if (labelNodes.length) {
                var centredFull = c.getBoundingClientRect();
                target = centredFull.left + (centredFull.width - centredWidth) / 2;
                target = Math.max(blockRect.left, Math.min(target, blockRect.right - centredWidth));
              }
              r.el.removeAttribute('data-continuation');
            }
            r.content.style.left = (target - r.bounds.l).toFixed(2) + 'px';
          }
        });
        sg.block.setAttribute('data-align-rows', String(rows.length));
        u.packedIndent = sg.useIndent;

        if (packed && rows.length) {
          c.classList.add('al-packed');
          rows.forEach(function (r, ri) {
            if (!r.bounds.ok) return;
            var x = null;
            var rr = sg.block.getBoundingClientRect();
            if (u.mode === 'poly') {
              x = rr.left + (ri > 0 ? (sg.useIndent || 0) : 0);
              if (ri > 0) r.el.setAttribute('data-continuation', 'aligned');
              else r.el.removeAttribute('data-continuation');
            } else {
              var left0 = rr.left + Math.max(0, (rr.width - (max - min)) / 2);
              if (u.extended) left0 = rr.left + Math.max(0, (u.fullWidth + 2 - (max - min)) / 2);
              if (u.mode === 'eq101') {
                x = left0 + (ri > 0 ? sg.useIndent : 0);
                if (ri > 0) r.el.setAttribute('data-continuation', sg.useIndent === 0 ? 'reduced' : 'equals');
              } else if (u.extended && u.mode !== 'coef') {
                x = left0 + positions[ri];
              }
            }
            if (x !== null) r.content.style.left = (x - r.bounds.l).toFixed(2) + 'px';
          });
          if (sg.shrink) {
            var shrunk = rows[0];
            var blockNow = sg.block.getBoundingClientRect();
            shrunk.content.style.transformOrigin = 'left center';
            shrunk.content.style.transform = 'scale(' + sg.shrink.toFixed(4) + ')';
            var current = visualBounds([shrunk.content]);
            var desiredLeft = blockNow.left + Math.max(0, (blockNow.width - (current.r - current.l)) / 2);
            var oldLeft = parseFloat(shrunk.content.style.left) || 0;
            shrunk.content.style.left = (oldLeft + desiredLeft - current.l).toFixed(2) + 'px';

          }
        }
      });
    }

    units.forEach(layoutUnit);

    /* Reflow coefficient equations using one shared continuation column per
       group, including the small shifts needed to align their equals signs. */
    if (phoneReview) {
      document.querySelectorAll('.eqt-coef').forEach(function (table) {
        var members = [];
        units.forEach(function (u) {
          var c = u.containers[0];
          if (u.mode !== 'coef' || !u.state || c.closest('.eqt-coef') !== table || !c.getClientRects().length) return;
          var info = coefficientColumns(c);
          if (info) { info.u = u; members.push(info); }
        });
        if (!members.length) return;
        var maxEq = Math.max.apply(null, members.map(function (m) { return m.eq - m.left; }));
        var candidates = members.map(function (m) {
          var d = maxEq - (m.eq - m.left);
          m.shift = d > .15 ? d : 0;
          return m.rhs - m.left + m.shift;
        });
        var shared = Math.max.apply(null, candidates);
        members.forEach(function (m) {
          var u = m.u;
          u.sharedIndent = shared;
          u.firstShift = m.shift;
          if (Math.abs((u.packedIndent || 0) - shared) > .01 || m.shift > .15) {
            resetAlignedState(u.state);
            alignedStates.splice(alignedStates.indexOf(u.state), 1);
            u.state = null;
            layoutUnit(u);
          }
        });
      });
    }

    /* On phones, use the space above or below a vertically centred number
       when the glyphs of a line do not overlap that number. */
    if (phoneReview && phone) {
      units.forEach(function (u) {
        var c = u.containers[0];
        if (!u.state || !u.numberCell || !c.classList.contains('al-packed') || u.mode === 'fit') return;
        var lines = Array.prototype.slice.call(c.querySelectorAll('.al-line'));
        if (lines.length < 2) return;
        var whole = visualBounds([c.querySelector('.al-block')]);
        var label = visualBounds([u.numberCell]);
        if (!whole.ok || !label.ok) return;
        var lh = label.b - label.t;
        var centre = (whole.t + whole.b) / 2;
        var lt = centre - lh / 2, lb = centre + lh / 2;
        var extended = lines.map(function (line) {
          var b = visualBounds([line]);
          if (!b.ok) return false;
          if (b.b <= lt - 1 || b.t >= lb + 1) return true;
          /* Tall fractions on the left need not prevent the right-hand end
             of the same line from using space above or below the number. */
          var rightGlyphs = Array.prototype.filter.call(line.querySelectorAll('mjx-c,mjx-line'), function (g) {
            return !g.closest('mjx-assistive-mml,.mw-label') && g.getBoundingClientRect().left >= b.r - 45;
          });
          var right = visualBounds(rightGlyphs);
          return right.ok && (right.b <= lt - 1 || right.t >= lb + 1);
        });
        if (!extended.some(Boolean)) return;

        function restore() {
          resetAlignedState(u.state);
          alignedStates.splice(alignedStates.indexOf(u.state), 1);
          u.state = null;
        }
        var originalFirst = visualBounds([lines[0].firstElementChild]);
        var originalWidth = originalFirst.r - originalFirst.l;
        var originalCount = lines.length;
        restore();
        u.extended = extended;
        layoutUnit(u);

        var newLines = Array.prototype.slice.call(c.querySelectorAll('.al-line'));
        var valid = u.state && newLines.length > 0 && newLines.length <= originalCount;
        if (valid && newLines.length > 1) {
          var nb = visualBounds([c.querySelector('.al-block')]);
          var nc = (nb.t + nb.b) / 2;
          var top = nc - lh / 2, bottom = nc + lh / 2;
          newLines.forEach(function (line) {
            Array.prototype.forEach.call(line.querySelectorAll('mjx-c,mjx-line,mjx-stretchy-v'), function (g) {
              if (g.closest('mjx-assistive-mml,.mw-label')) return;
              var q = g.getBoundingClientRect();
              if (!(q.width || q.height)) return;
              if (q.right > label.l - 4 && q.bottom > top - 1 && q.top < bottom + 1) valid = false;
              var outer = (c.closest('.eqt-coef,.eqrow') || c).getBoundingClientRect();
              if (q.right > outer.right + .5) valid = false;
            });
          });
          var newFirst = visualBounds([newLines[0].firstElementChild]);
          if (newLines.length === originalCount && newFirst.r - newFirst.l < originalWidth - .5) valid = false;
        } else valid = false;

        if (!valid) {
          if (u.state) restore();
          u.extended = null;
          layoutUnit(u);
        }
      });
    }

    if (phoneReview) alignCoefficientGroups(phone);
  }

  function coefficientColumns(c) {
    var block = c.querySelector('.al-block');
    if (!block || !block.children.length) return null;
    var first = block.children[0].firstElementChild;
    if (!first) return null;
    var eq = Array.prototype.slice.call(first.querySelectorAll('mjx-mo')).filter(function (t) {
      return alOp(t) === '=';
    })[0];
    if (!eq) return null;
    var n = eq.nextElementSibling;
    while (n && !visualBounds([n]).ok) n = n.nextElementSibling;
    if (!n) return null;
    var left = visualBounds([first]), e = visualBounds([eq]), rhs = visualBounds([n]);
    if (!left.ok || !e.ok || !rhs.ok) return null;
    return {left: left.l, eq: e.l, rhs: rhs.l};
  }

  function alignCoefficientGroups(phone) {
    document.querySelectorAll('.eqt-coef').forEach(function (table) {
      var items = [];
      Array.prototype.forEach.call(table.querySelectorAll('.e > mjx-container.al-packed'), function (c) {
        if (!c.getClientRects().length) return;
        var block = c.querySelector('.al-block');
        if (!block) return;
        var lines = Array.prototype.slice.call(block.children);
        if (!lines.length) return;
        var first = lines[0].firstElementChild;
        var eq = Array.prototype.slice.call(first.children).filter(function (t) { return alOp(t) === '='; })[0];
        if (!eq && first.querySelector('.al-tail')) eq = Array.prototype.slice.call(first.querySelector('.al-tail').children).filter(function(t){return alOp(t)==='=';})[0];
        if (!eq) return;
        items.push({c: c, block: block, lines: lines, eq: eq});
      });
      if (!items.length) return;

      var maxEq = 0;
      items.forEach(function (it) {
        var b = visualBounds([it.lines[0].firstElementChild]), e = visualBounds([it.eq]);
        it.left = b.l;
        it.eqOffset = e.l - b.l;
        maxEq = Math.max(maxEq, it.eqOffset);
      });

      /* Keep both the left-hand coefficients and their equals signs in columns. */
      items.forEach(function (it) {
        var delta = maxEq - it.eqOffset;
        if (delta > .15) {
          var first = it.lines[0].firstElementChild;
          var tail = first.querySelector(':scope > .al-tail');
          if (!tail) {
            tail = alMake('mjx-mrow', 'al-tail');
            first.insertBefore(tail, it.eq);
            var n = it.eq;
            while (n) {
              var next = n.nextSibling;
              tail.appendChild(n);
              n = next;
            }
          }
          tail.style.marginLeft = delta.toFixed(2) + 'px';
        }
      });

      var continuation = -Infinity;
      items.forEach(function (it) {
        var info = coefficientColumns(it.c);
        if (info) continuation = Math.max(continuation, info.rhs - info.left);
      });
      var groupWidth = 0;
      items.forEach(function (it) {
        it.positions = it.lines.map(function (line, li) {
          var b = visualBounds([line.firstElementChild]);
          var offset = 0;
          if (li > 0) {
            offset = isFinite(continuation) ? continuation : Math.max(0, b.l - it.left);
            line.setAttribute('data-continuation', 'aligned');
          }
          return {content: line.firstElementChild, bounds: b, offset: offset};
        });
        it.positions.forEach(function (p) {
          if (p.bounds.ok) groupWidth = Math.max(groupWidth, p.offset + p.bounds.r - p.bounds.l);
        });
      });

      var firstRect = items[0].block.getBoundingClientRect();
      var available = Infinity;
      items.forEach(function (it) { available = Math.min(available, it.block.getBoundingClientRect().width); });
      var start = firstRect.left + (phone ? 0 : Math.max(0, (available - groupWidth) / 2));
      table.setAttribute('data-coef-aligned', '1');
      items.forEach(function (it) {
        it.positions.forEach(function (p) {
          if (!p.bounds.ok) return;
          var currentLeft = parseFloat(p.content.style.left) || 0;
          p.content.style.left = (currentLeft + start + p.offset - p.bounds.l).toFixed(2) + 'px';
        });
      });
    });
  }

  function fitMath() {
    resetAlignedMath();
    /* Reset previous alignment transforms before measuring the layout. */
    document.querySelectorAll('[data-number-offset]').forEach(function (e) {
      e.style.transform = '';
      e.removeAttribute('data-number-offset');
    });
    fitMathContents();
    alignContinuations();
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
