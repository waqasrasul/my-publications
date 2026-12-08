/* Administrator editing tools. Everything here is opt-in: nothing happens for readers.
   Authority comes from GitHub itself — saving only works with a token that has write access to the repo.
   Keys are held in sessionStorage only (cleared when the tab closes) and never written to the repo. */
(function () {
  var OWNER = 'waqasrasul', REPO = 'my-publications';
  var MODEL = 'claude-sonnet-5-5';
  var btn = document.getElementById('admin-toggle'); if (!btn) return;
  var path = document.body.dataset.path;         // e.g. papers/03-thermohaline-circulation/index.html
  var SRC = window.__ARTICLE_SOURCE || '';
  var parts = SRC.split(/(?=<h2[\s>])/);
  var original = parts.slice(), panel;

  function store(k, v) { if (v === undefined) return sessionStorage.getItem('mp_' + k) || ''; sessionStorage.setItem('mp_' + k, v); }
  function el(tag, attrs, kids) { var e = document.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }); (kids || []).forEach(function (c) { e.appendChild(c); }); return e; }
  function title(i) { var m = parts[i].match(/<h2[^>]*>([\s\S]*?)<\/h2>/); return i === 0 && !m ? 'Opening (before first heading)' : (m ? m[1].replace(/<[^>]+>/g, '') : 'Section ' + i); }
  function status(msg, bad) { var s = panel.querySelector('.status'); s.textContent = msg; s.style.color = bad ? 'var(--warn)' : 'var(--muted)'; }

  function claude(system, user) {
    var key = store('anthropic'); if (!key) return Promise.reject(new Error('Add your Anthropic API key first.'));
    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: MODEL, max_tokens: 8000, system: system, messages: [{ role: 'user', content: user }] })
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || r.status); return j.content.map(function (c) { return c.text || ''; }).join(''); }); });
  }
  var RULES = 'The text is an HTML fragment from a mathematics/physics paper. Math is written as \\( ... \\) (inline) and \\[ ... \\] (display) or $$...$$. ' +
    'NEVER change, reorder, add or remove any mathematics, HTML tags, attributes, ids, hrefs, figure/img elements or citation numbers like [3]. ' +
    'Do not add names, affiliations, acknowledgements or personal remarks. Keep the author\'s meaning and technical terminology; British English.';
  function stripFence(t) { return t.replace(/^```(?:json|html)?\s*/i, '').replace(/```\s*$/, '').trim(); }
  function sanity(a, b) {
    var cnt = function (s, re) { return (s.match(re) || []).length; }, w = [];
    [[/\\\(/g, 'inline maths'], [/\\\[/g, 'display maths'], [/<img/g, 'images'], [/<a /g, 'links'], [/<figure/g, 'figures']].forEach(function (p) {
      if (cnt(a, p[0]) !== cnt(b, p[0])) w.push(p[1] + ' count changed (' + cnt(a, p[0]) + ' → ' + cnt(b, p[0]) + ')'); });
    return w;
  }

  function build() {
    panel = el('div', { id: 'admin-panel' });
    var sel = el('select', { id: 'ad-sec' }); parts.forEach(function (_, i) { var o = el('option', { value: i, text: (i ? i + '. ' : '') + title(i) }); sel.appendChild(o); });
    var ta = el('textarea', { id: 'ad-src', spellcheck: 'true' });
    var tok = el('input', { type: 'password', placeholder: 'GitHub token (contents: write)', value: store('gh'), size: 26 });
    var key = el('input', { type: 'password', placeholder: 'Anthropic API key (for AI tools)', value: store('anthropic'), size: 26 });
    tok.onchange = function () { store('gh', tok.value.trim()); }; key.onchange = function () { store('anthropic', key.value.trim()); };
    function load() { ta.value = parts[sel.value]; prev.innerHTML = ''; status(''); }
    var prev = el('div', { class: 'abstract', style: 'display:none' });
    function bt(label, fn, cls) { var b = el('button', { class: 'btn' + (cls ? ' ' + cls : ''), text: label, type: 'button' }); b.onclick = fn; return b; }
    sel.onchange = load;
    var issues = el('ul', { class: 'issues' });
    var bCheck = bt('Check for errors', function () {
      status('Checking…'); issues.innerHTML = '';
      claude('You are a meticulous mathematical copy-editor. ' + RULES + ' Find typos, grammar errors, wrong cross-references and clear mathematical slips (report maths issues but do NOT alter the maths). ' +
        'Reply ONLY with JSON: {"issues":[{"where":"short quote","problem":"...","fix":"..."}],"corrected_html":"<the fragment with language/typo fixes only>"}', ta.value)
        .then(function (t) { var j = JSON.parse(stripFence(t)); (j.issues || []).forEach(function (x) { issues.appendChild(el('li', { text: x.where + ' — ' + x.problem + (x.fix ? ' → ' + x.fix : '') })); });
          if (j.corrected_html) { var w = sanity(ta.value, j.corrected_html); ta.value = j.corrected_html; status(j.issues && j.issues.length ? 'Proposed fixes loaded below. Review, then Preview/Save.' + (w.length ? ' Warning: ' + w.join('; ') : '') : 'No issues found.', w.length > 0); } })
        .catch(function (e) { status(e.message, true); });
    });
    var bPol = bt('Improve language', function () {
      status('Improving…');
      claude('You are an academic editor. Improve clarity, concision, flow and professional register of the prose only. ' + RULES + ' Reply with the revised HTML fragment only.', ta.value)
        .then(function (t) { t = stripFence(t); var w = sanity(ta.value, t); ta.value = t; status('Revised text loaded. Review, then Preview/Save.' + (w.length ? ' Warning: ' + w.join('; ') : ''), w.length > 0); })
        .catch(function (e) { status(e.message, true); });
    });
    var bPrev = bt('Preview', function () { prev.style.display = 'block'; prev.innerHTML = ta.value; if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([prev]); });
    var bRev = bt('Revert section', function () { ta.value = original[sel.value]; status('Reverted.'); });
    var bSave = bt('Save to GitHub', function () {
      var t = store('gh'); if (!t) { status('Add a GitHub token first.', true); return; }
      parts[sel.value] = ta.value; status('Saving…');
      var api = 'https://api.github.com/repos/' + OWNER + '/' + REPO + '/contents/' + path, H = { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json' };
      fetch(api, { headers: H }).then(function (r) { if (!r.ok) throw new Error('GitHub: ' + r.status); return r.json(); }).then(function (f) {
        var txt = new TextDecoder().decode(Uint8Array.from(atob(f.content.replace(/\n/g, '')), function (c) { return c.charCodeAt(0); }));
        var a = txt.indexOf('<!--ARTICLE-START-->'), b = txt.indexOf('<!--ARTICLE-END-->'); if (a < 0 || b < 0) throw new Error('Markers not found in page.');
        var out = txt.slice(0, a + 20) + '\n' + parts.join('') + '\n' + txt.slice(b);
        var bytes = new TextEncoder().encode(out), bin = ''; bytes.forEach(function (c) { bin += String.fromCharCode(c); });
        return fetch(api, { method: 'PUT', headers: H, body: JSON.stringify({ message: 'Edit "' + title(+sel.value) + '" (admin editor)', content: btoa(bin), sha: f.sha }) });
      }).then(function (r) { if (!r.ok) throw new Error('GitHub: ' + r.status); original[sel.value] = ta.value; status('Saved. GitHub Pages will update in about a minute.'); })
        .catch(function (e) { status(e.message, true); });
    }, 'primary');
    panel.appendChild(el('h3', { text: 'Administrator editor' }));
    panel.appendChild(el('div', { class: 'row' }, [sel, tok, key, bt('Close', function () { panel.classList.remove('open'); })]));
    panel.appendChild(ta);
    panel.appendChild(el('div', { class: 'row' }, [bCheck, bPol, bPrev, bRev, bSave]));
    panel.appendChild(el('div', { class: 'status' })); panel.appendChild(issues); panel.appendChild(prev);
    document.body.appendChild(panel); load();
  }
  btn.addEventListener('click', function () { if (!panel) build(); panel.classList.toggle('open'); });
})();
