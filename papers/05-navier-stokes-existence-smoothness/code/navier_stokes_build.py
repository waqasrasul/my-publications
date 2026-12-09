"""Builds the Navier-Stokes publication (Markdown + inline SVG figures) from the author's .docx.
Pandoc (docx -> gfm + LaTeX maths) does the heavy lifting; this script cleans the result and draws the
paper's diagrams (Figure 1, 'Potential solutions') in code so they follow the page theme."""
import re, math, subprocess, sys

SRC, OUT = sys.argv[1], sys.argv[2]
g = subprocess.run(['pandoc', SRC, '-t', 'gfm+tex_math_dollars', '--wrap=none'], capture_output=True, text=True, check=True).stdout

# ---------- figures (SVG, currentColor so they follow light / dark theme) ----------
def fmt(v): return f'{v:.1f}'
def path(pts): return 'M' + ' L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts)

def fig1():
    W, H = 760, 330
    ax_x0, ax_x1, ax_y = 50, 730, 285
    lim = 330
    s = [f'<svg class="fig" viewBox="0 0 {W} {H}" role="img" aria-label="Diagram of the steps used to obtain smooth solutions of the Navier-Stokes equations">']
    boxes = [(30, '1', 'No smooth function u exists that lets the NS equations be solved without breaking them into parts.'),
             (270, '2', 'After the limit t′ = limit(t), the equations can be broken down into parts.'),
             (510, '3', 'As t′ → ∞ the proof shows smooth solutions exist, valid for all time in ℝ³ (point 16).')]
    def wrap(t, n=34):
        out, cur = [], ''
        for w in t.split():
            if len(cur) + len(w) + 1 > n: out.append(cur); cur = w
            else: cur = (cur + ' ' + w).strip()
        return out + [cur]
    for x, n, t in boxes:
        s.append(f'<rect x="{x}" y="14" width="220" height="92" rx="8" fill="none" stroke="currentColor" stroke-opacity=".45"/>')
        s.append(f'<text x="{x+12}" y="36" font-size="13" font-weight="700" fill="currentColor">{n}.</text>')
        for i, l in enumerate(wrap(t)):
            s.append(f'<text x="{x+28 if i==0 else x+12}" y="{36+i*16}" font-size="12.5" fill="currentColor">{l}</text>')
    # axes
    s.append(f'<line x1="{ax_x0}" y1="{ax_y}" x2="{ax_x1}" y2="{ax_y}" stroke="currentColor" stroke-width="1.4"/>')
    s.append(f'<line x1="{ax_x0}" y1="130" x2="{ax_x0}" y2="{ax_y}" stroke="currentColor" stroke-width="1.4"/>')
    s.append(f'<text x="{ax_x1}" y="{ax_y+20}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">time t</text>')
    s.append(f'<text x="{ax_x0-8}" y="128" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">u</text>')
    # before the limit: irregular, coupled behaviour (illustrative); after: sqrt(3)/(t+alpha)
    pts = []
    for i in range(0, 101):
        x = ax_x0 + 8 + i * (lim - ax_x0 - 8) / 100
        y = 200 + 28 * math.sin(i * 0.31) * math.cos(i * 0.113) + 14 * math.sin(i * 0.77)
        pts.append((x, y))
    s.append(f'<path d="{path(pts)}" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-width="1.5"/>')
    alpha = 0.18; pts2 = []
    for i in range(0, 121):
        t = i / 120 * 4.2
        x = lim + t * (ax_x1 - 20 - lim) / 4.2
        pts2.append((x, ax_y - 6 - 150 * (1 / (t + alpha)) / (1 / alpha) * 1.0 * 1.0))
    pts2 = [(x, max(160, y)) for x, y in pts2]
    # rescale so the curve starts at the end of the pre-limit curve
    y0 = pts[-1][1]; yb = ax_y - 8
    pts2 = [(x, yb - (yb - y0) * ((1 / (t + alpha)) / (1 / alpha))) for (x, _), t in zip(pts2, [i / 120 * 4.2 for i in range(121)])]
    s.append(f'<path d="{path(pts2)}" fill="none" stroke="#3b82f6" stroke-width="2.2"/>')
    s.append(f'<line x1="{lim}" y1="120" x2="{lim}" y2="{ax_y}" stroke="currentColor" stroke-dasharray="5 4" stroke-opacity=".7"/>')
    s.append(f'<text x="{lim+6}" y="136" font-size="12.5" fill="currentColor">t′ = limit(t)</text>')
    s.append(f'<text x="{(ax_x0+lim)/2}" y="{ax_y-8}" text-anchor="middle" font-size="12.5" fill="currentColor" fill-opacity=".85">coupled terms (illustrative)</text>')
    s.append(f'<text x="{ax_x1-30}" y="{yb-46}" text-anchor="end" font-size="12.5" fill="#3b82f6">u = √3 / (t′ + α)</text>')
    s.append('</svg>')
    return '\n'.join(s)

def fig_solutions():
    W, H = 760, 300
    s = [f'<svg class="fig" viewBox="0 0 {W} {H}" role="img" aria-label="Two sketches of the solution profiles">']
    # panel A: u = n*sqrt(3)/(t+alpha)
    ox, oy, pw, ph = 50, 260, 300, 200
    s.append(f'<text x="{ox}" y="22" font-size="13" font-weight="700" fill="currentColor">(a) Real solutions u = n√3 / (t + α)</text>')
    s.append(f'<line x1="{ox}" y1="{oy}" x2="{ox+pw}" y2="{oy}" stroke="currentColor" stroke-width="1.3"/><line x1="{ox}" y1="{oy}" x2="{ox}" y2="{oy-ph}" stroke="currentColor" stroke-width="1.3"/>')
    s.append(f'<text x="{ox+pw}" y="{oy+18}" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">t</text><text x="{ox-8}" y="{oy-ph+4}" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">u</text>')
    al = 0.12
    for n in (1, 2, 3, 4):
        pts = [(ox + t / 5 * pw, oy - min(ph, n * 1.732 / (t + al) * 12)) for t in [i / 100 * 5 for i in range(0, 101)]]
        s.append(f'<path d="{path(pts)}" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-opacity="{0.35+0.16*n:.2f}"/>')
        s.append(f'<text x="{ox+pw-2}" y="{oy - n*1.732/(5+al)*12 - 6:.1f}" text-anchor="end" font-size="11.5" fill="currentColor">n = {n}</text>')
    s.append(f'<text x="{ox+pw/2}" y="{oy+36}" text-anchor="middle" font-size="12" fill="currentColor" fill-opacity=".8">u → 0 as t → ∞ for finite n</text>')
    # panel B: oscillating decaying solution
    ox, pw = 420, 300
    oy2 = 160
    s.append(f'<text x="{ox}" y="22" font-size="13" font-weight="700" fill="currentColor">(b) Oscillatory solutions, u ~ cos(nπ · φ(t)) / (t + α)</text>')
    s.append(f'<line x1="{ox}" y1="{oy2}" x2="{ox+pw}" y2="{oy2}" stroke="currentColor" stroke-width="1.3"/><line x1="{ox}" y1="{oy2+110}" x2="{ox}" y2="{oy2-110}" stroke="currentColor" stroke-width="1.3"/>')
    s.append(f'<text x="{ox+pw}" y="{oy2+18}" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">t</text><text x="{ox-8}" y="{oy2-104}" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">u</text>')
    pts = []
    for i in range(0, 801):
        t = i / 800 * 6
        pts.append((ox + t / 6 * pw, oy2 - 100 * math.cos(2 * math.pi * (0.5 * t + 0.35 * t * t)) / (1 + 2.2 * t)))
    s.append(f'<path d="{path(pts)}" fill="none" stroke="#3b82f6" stroke-width="1.6"/>')
    env = [(ox + t / 6 * pw, oy2 - 100 / (1 + 2.2 * t)) for t in [i / 100 * 6 for i in range(101)]]
    s.append(f'<path d="{path(env)}" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4 3"/>')
    s.append(f'<text x="{ox+pw/2}" y="{oy2+130}" text-anchor="middle" font-size="12" fill="currentColor" fill-opacity=".8">envelope ∝ 1/(t + α); sketch, not to scale</text>')
    s.append('</svg>')
    return '\n'.join(s)

# ---------- text clean-up ----------
lines = g.split('\n')
# drop the screenshot header (everything before the unique-proof title)
i0 = next(i for i, l in enumerate(lines) if l.startswith('**A unique proof'))
body = lines[i0:]
body = [l for l in body if not l.startswith('**Author: Waqas Rasul')]
txt = '\n'.join(body)

txt = re.sub(r'\*\*\\?\n?\*\*', '', txt)
txt = re.sub(r'\*\*\*\s*\n\*\*\*', '', txt)
txt = re.sub(r'^\*\*\s*$', '', txt, flags=re.M)
txt = re.sub(r'(?m)^# $', '', txt)
txt = re.sub(r'^\*\*\* *\n', '', txt, flags=re.M)
txt = re.sub(r'\*\*\\\n\*\*', '', txt)
txt = txt.replace('<img src="/media/image4.png"', '<img')  # safety (images are replaced below)

# headings: remove pandoc's bold wrapper
txt = re.sub(r'(?m)^# \*\*(.+?)\*\*\s*$', r'## \1', txt)
# lettered sub-lists: indented numbered items -> a), b), ...
out, cnt, prev_indented = [], 0, False
for l in txt.split('\n'):
    m = re.match(r'^(\s{3,})(\d+)\.\s+(.*)$', l)
    if m:
        if not prev_indented: cnt = 0
        out.append(f'{m.group(1)}- **{chr(97+cnt)})** {m.group(3)}'); cnt += 1; prev_indented = True
    else:
        if l.strip() or not prev_indented: prev_indented = prev_indented and not l.strip() == '' and False
        out.append(l)
txt = '\n'.join(out)
txt = re.sub(r'\[\]\{[^}]*\}', '', txt)
txt = re.sub(r'\$\$\s*\n?\s*\\tag', '$$ \\\\tag', txt)

# Figure 1 diagram goes before its caption; 'Potential solutions' figure after its heading
txt = txt.replace('**Figure 1** A diagram', '<div class="figure">\n' + fig1() + '\n</div>\n\n**Figure 1** A diagram', 1)
txt = txt.replace('**Potential solutions**', '**Potential solutions**\n\n<div class="figure">\n' + fig_solutions() + '\n</div>\n\n**Figure 2** Sketches of the solution families: (a) the real solutions $u = n\\sqrt{3}/(t+\\alpha)$ decay to zero for finite $n$; (b) oscillatory solutions with a decaying $1/(t+\\alpha)$ envelope. Both are generated in code by `papers/code/navier_stokes_figures.py` and are illustrative sketches rather than numerical solutions.', 1)

statement = r'''
## The problem as stated by Fefferman (Clay Mathematics Institute)

*Reproduced in typeset form from C. L. Fefferman, "Existence and smoothness of the Navier–Stokes equation", Clay Mathematics Institute, https://www.claymath.org/millennium/navier-stokes-equation/ (the numbering below follows that statement).*

The Navier–Stokes equations for an incompressible fluid filling $\mathbb{R}^n$ ($n = 2$ or $3$) are

$$\frac{\partial}{\partial t}u_i + \sum_{j=1}^{n} u_j \frac{\partial u_i}{\partial x_j} = \nu \Delta u_i - \frac{\partial p}{\partial x_i} + f_i(x,t) \qquad (x \in \mathbb{R}^n,\ t \ge 0), \tag{1}$$

$$\operatorname{div} u = \sum_{i=1}^{n} \frac{\partial u_i}{\partial x_i} = 0 \qquad (x \in \mathbb{R}^n,\ t \ge 0), \tag{2}$$

with initial conditions

$$u(x,0) = u^{\circ}(x) \qquad (x \in \mathbb{R}^n). \tag{3}$$

Physically reasonable solutions require, for the data,

$$\left|\partial_x^{\alpha} u^{\circ}(x)\right| \le C_{\alpha K}\,(1+|x|)^{-K} \quad \text{on } \mathbb{R}^n,\ \text{for any } \alpha, K, \tag{4}$$

$$\left|\partial_x^{\alpha}\partial_t^{m} f(x,t)\right| \le C_{\alpha m K}\,(1+|x|+t)^{-K} \quad \text{on } \mathbb{R}^n \times [0,\infty),\ \text{for any } \alpha, m, K, \tag{5}$$

and for the solution,

$$p,\,u \in C^{\infty}\!\left(\mathbb{R}^n \times [0,\infty)\right), \tag{6}$$

$$\int_{\mathbb{R}^n} |u(x,t)|^2\,dx < C \quad \text{for all } t \ge 0 \ \text{(bounded energy)}. \tag{7}$$

For the spatially periodic version, $u^{\circ}(x+e_j) = u^{\circ}(x)$ and $f(x+e_j,t) = f(x,t)$ for $1 \le j \le n$ $(e_j$ the $j^{\text{th}}$ unit vector$)$ (8), with

$$\left|\partial_x^{\alpha}\partial_t^{m} f(x,t)\right| \le C_{\alpha m K}\,(1+|t|)^{-K} \ \text{on } \mathbb{R}^3 \times [0,\infty), \tag{9}$$

$$u(x,t) = u(x+e_j,t) \ \text{on } \mathbb{R}^3 \times [0,\infty) \ \text{for } 1 \le j \le n, \tag{10}$$

$$p,\,u \in C^{\infty}\!\left(\mathbb{R}^n \times [0,\infty)\right). \tag{11}$$

**The four statements of the problem** (take $\nu > 0$ and $n = 3$):

- **(A) Existence and smoothness on $\mathbb{R}^3$.** Let $u^{\circ}$ be any smooth, divergence-free vector field satisfying (4), and take $f$ identically zero. Then there exist smooth functions $p(x,t)$, $u_i(x,t)$ on $\mathbb{R}^3 \times [0,\infty)$ that satisfy (1), (2), (3), (6), (7).
- **(B) Existence and smoothness on $\mathbb{R}^3/\mathbb{Z}^3$.** Let $u^{\circ}$ be any smooth, divergence-free vector field satisfying (8), and take $f$ identically zero. Then there exist smooth $p(x,t)$, $u_i(x,t)$ that satisfy (1), (2), (3), (10), (11).
- **(C) Breakdown on $\mathbb{R}^3$.** There exist a smooth, divergence-free $u^{\circ}$ on $\mathbb{R}^3$ and a smooth $f$ on $\mathbb{R}^3 \times [0,\infty)$ satisfying (4), (5), for which there exist no solutions $(p,u)$ of (1), (2), (3), (6), (7).
- **(D) Breakdown on $\mathbb{R}^3/\mathbb{Z}^3$.** There exist a smooth, divergence-free $u^{\circ}$ and a smooth $f$ satisfying (8), (9), for which there exist no solutions $(p,u)$ of (1), (2), (3), (10), (11).
'''

title = '''# A unique proof for the existence and smoothness of solutions to the Navier–Stokes equations on $\\mathbb{R}^3$ for all time

**Author: Waqas Rasul** · Review: 23 February 2024
'''
# tidy the remaining pandoc 'title' paragraph and the author line
txt = re.sub(r'^\*\*A unique proof.*\n', '', txt, count=1, flags=re.M)
txt = txt.replace('## Introduction', '## Introduction', 1)
txt = txt.replace('## Assumptions, definitions, and rationale', statement + '\n## Assumptions, definitions, and rationale', 1)
txt = re.sub(r'\n{3,}', '\n\n', txt).strip() + '\n'
# footnotes (GitHub-style [^n]) are not supported by the reader's parser: turn them into numbered notes
notes = dict(re.findall(r'(?m)^\[\^(\d+)\]:\s*(.+)$', txt))
txt = re.sub(r'(?m)^\[\^\d+\]:.*\n?', '', txt)
txt = re.sub(r'\(\[\^(\d+)\]\)', lambda m: f'<sup>[{m.group(1)}]</sup>', txt)
txt = re.sub(r'\[\^(\d+)\]', lambda m: f'<sup>[{m.group(1)}]</sup>', txt)
refs = '\n## Notes\n\n' + '\n'.join(f'{k}. {v}' for k, v in sorted(notes.items(), key=lambda kv: int(kv[0]))) + '\n'
open(OUT, 'w', encoding='utf8').write(title + '\n' + txt.rstrip() + '\n' + refs)
print('ok', len(txt))
