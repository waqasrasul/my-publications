# A unique proof for the existence and smoothness of solutions to the Navier–Stokes equations on $\mathbb{R}^3$ for all time

**Author: Waqas Rasul** · Review: 23 February 2024

## Introduction
This paper provides a unique solution to conjecture A of C.L. Fefferman’s (CLF) paper – *Existence and smoothness of solutions to the Navier Stokes (NS) equations on* $\mathbb{R}^{3}$**.** The proof against the conjecture posed by C.L. Fefferman in the Clay institute’s millennium prize problem is on **Page [3](#begin-proof)**. On this page, I provide a brief background followed by the methodology and summary of the proof before closing remarks (**Pages [4](#_Ref159594542)-[5](#_Ref159594546)**).

## Background
To tackle the problem outlined in point A of the conjecture, we carefully considered the physical components, constraints and assumptions detailed in point A of the conjecture and governing equations. Based on these constraints, I give the underlying rationale in **Table 1**. Any other assumptions not clearly outlined by the conjecture or information surrounding the paper are explained in the proof. I believe my methods against conjecture A could also be adapted to tackle conjectures B, C and D, thus defining a complete mathematical proof against (5), (8), (9), (10) and (11) – all of which can be found in CLF’s paper.

## Explanation
The figure below shows a diagram of the process for solving the set of partial differential equations described by the NS problem. After the natural time limit is imposed on the governing equations, you find there are simple solutions to the equations as time tends towards infinity on $\mathbb{R}^{n}$ where $n = 3$.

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

## Assumptions, definitions, and rationale

| Symbol | Meaning |
|---|---|
| $\frac{\partial}{\partial(x,y,z,t)}$ | partial derivative |
| $\widehat{u} = (u,v,w)$ | velocity vector |
| $\nu$ | kinematic viscosity |
| $p$ | pressure |
| $\nabla^{2}$ | Laplacian |
| $\nabla$ | differential (del) operator; the divergence is $\nabla\cdot\widehat{u}$ |
| $f_{i}(x,t) = f_{i} = \widehat{0}$ | external force taken to be zero |
| $\mathbb{R}^{3}$ | three-dimensional space |
| $t$ | time |
| $u^{0}$ | the given initial velocity field |
| $\frac{\partial p}{\partial x_{i}} = \frac{\partial p}{\partial(x,y,z)}$ | pressure gradient |
| $n = 3$ | number of spatial dimensions |
| $t' = \mathrm{limit}(t)$ | time limit introduced in the proof |
| $\frac{\partial^{2}}{\partial x^{2}}$ | second partial derivative |
| $C$ | a constant |

**Table 1** Assumptions and definitions used in this paper. To see the outputs from this rationale you can see the results I’ve presented on the Smooth Global Solutions channel on YouTube linked [here.](https://www.youtube.com/@S.G.Solutions) Given the nature of globally defined solutions, it covers many topics and industries.

<div class="figure">
<svg class="fig" viewBox="0 0 760 330" role="img" aria-label="Diagram of the steps used to obtain smooth solutions of the Navier-Stokes equations">
<rect x="30" y="14" width="220" height="92" rx="8" fill="none" stroke="currentColor" stroke-opacity=".45"/>
<text x="42" y="36" font-size="13" font-weight="700" fill="currentColor">1.</text>
<text x="58" y="36" font-size="12.5" fill="currentColor">No smooth function u exists that</text>
<text x="42" y="52" font-size="12.5" fill="currentColor">lets the NS equations be solved</text>
<text x="42" y="68" font-size="12.5" fill="currentColor">without breaking them into parts.</text>
<rect x="270" y="14" width="220" height="92" rx="8" fill="none" stroke="currentColor" stroke-opacity=".45"/>
<text x="282" y="36" font-size="13" font-weight="700" fill="currentColor">2.</text>
<text x="298" y="36" font-size="12.5" fill="currentColor">After the limit t′ = limit(t), the</text>
<text x="282" y="52" font-size="12.5" fill="currentColor">equations can be broken down into</text>
<text x="282" y="68" font-size="12.5" fill="currentColor">parts.</text>
<rect x="510" y="14" width="220" height="92" rx="8" fill="none" stroke="currentColor" stroke-opacity=".45"/>
<text x="522" y="36" font-size="13" font-weight="700" fill="currentColor">3.</text>
<text x="538" y="36" font-size="12.5" fill="currentColor">As t′ → ∞ the proof shows smooth</text>
<text x="522" y="52" font-size="12.5" fill="currentColor">solutions exist, valid for all</text>
<text x="522" y="68" font-size="12.5" fill="currentColor">time in ℝ³ (point 16).</text>
<line x1="50" y1="285" x2="730" y2="285" stroke="currentColor" stroke-width="1.4"/>
<line x1="50" y1="130" x2="50" y2="285" stroke="currentColor" stroke-width="1.4"/>
<text x="730" y="305" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">time t</text>
<text x="42" y="128" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">u</text>
<path d="M58.0 200.0 L60.7 218.2 L63.4 229.8 L66.2 231.5 L68.9 224.7 L71.6 214.5 L74.3 207.0 L77.0 205.4 L79.8 208.9 L82.5 213.5 L85.2 214.3 L87.9 209.0 L90.6 199.3 L93.4 190.1 L96.1 186.6 L98.8 191.6 L101.5 203.0 L104.2 215.2 L107.0 221.6 L109.7 218.2 L112.4 205.7 L115.1 189.2 L117.8 175.4 L120.6 169.3 L123.3 171.6 L126.0 179.0 L128.7 186.1 L131.4 188.8 L134.2 186.9 L136.9 183.7 L139.6 184.1 L142.3 191.5 L145.0 205.2 L147.8 220.6 L150.5 231.3 L153.2 232.6 L155.9 224.0 L158.6 209.6 L161.4 196.4 L164.1 190.1 L166.8 192.8 L169.5 201.8 L172.2 211.6 L175.0 216.7 L177.7 215.1 L180.4 208.7 L183.1 202.3 L185.8 200.3 L188.6 204.0 L191.3 210.6 L194.0 214.7 L196.7 211.5 L199.4 199.8 L202.2 182.7 L204.9 166.9 L207.6 158.8 L210.3 161.5 L213.0 173.1 L215.8 188.2 L218.5 200.1 L221.2 205.1 L223.9 203.5 L226.6 199.5 L229.4 198.1 L232.1 202.0 L234.8 210.2 L237.5 218.2 L240.2 220.9 L243.0 215.9 L245.7 204.7 L248.4 192.9 L251.1 186.7 L253.8 190.0 L256.6 201.8 L259.3 216.9 L262.0 228.6 L264.7 231.6 L267.4 225.4 L270.2 213.6 L272.9 202.0 L275.6 195.3 L278.3 194.4 L281.0 196.4 L283.8 196.6 L286.5 191.5 L289.2 181.2 L291.9 169.8 L294.6 163.3 L297.4 165.9 L300.1 178.0 L302.8 195.1 L305.5 210.3 L308.2 217.7 L311.0 215.3 L313.7 206.1 L316.4 195.7 L319.1 190.2 L321.8 191.8 L324.6 199.0 L327.3 206.8 L330.0 210.6" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-width="1.5"/>
<path d="M330.0 210.6 L333.2 221.4 L336.3 229.2 L339.5 235.1 L342.7 239.7 L345.8 243.3 L349.0 246.4 L352.2 248.9 L355.3 251.0 L358.5 252.9 L361.7 254.4 L364.8 255.8 L368.0 257.1 L371.2 258.2 L374.3 259.2 L377.5 260.0 L380.7 260.8 L383.8 261.6 L387.0 262.2 L390.2 262.9 L393.3 263.4 L396.5 263.9 L399.7 264.4 L402.8 264.9 L406.0 265.3 L409.2 265.7 L412.3 266.0 L415.5 266.4 L418.7 266.7 L421.8 267.0 L425.0 267.3 L428.2 267.6 L431.3 267.8 L434.5 268.0 L437.7 268.3 L440.8 268.5 L444.0 268.7 L447.2 268.9 L450.3 269.1 L453.5 269.3 L456.7 269.4 L459.8 269.6 L463.0 269.8 L466.2 269.9 L469.3 270.1 L472.5 270.2 L475.7 270.3 L478.8 270.5 L482.0 270.6 L485.2 270.7 L488.3 270.8 L491.5 270.9 L494.7 271.0 L497.8 271.1 L501.0 271.2 L504.2 271.3 L507.3 271.4 L510.5 271.5 L513.7 271.6 L516.8 271.7 L520.0 271.8 L523.2 271.8 L526.3 271.9 L529.5 272.0 L532.7 272.1 L535.8 272.1 L539.0 272.2 L542.2 272.3 L545.3 272.3 L548.5 272.4 L551.7 272.5 L554.8 272.5 L558.0 272.6 L561.2 272.6 L564.3 272.7 L567.5 272.7 L570.7 272.8 L573.8 272.8 L577.0 272.9 L580.2 272.9 L583.3 273.0 L586.5 273.0 L589.7 273.1 L592.8 273.1 L596.0 273.2 L599.2 273.2 L602.3 273.3 L605.5 273.3 L608.7 273.3 L611.8 273.4 L615.0 273.4 L618.2 273.4 L621.3 273.5 L624.5 273.5 L627.7 273.6 L630.8 273.6 L634.0 273.6 L637.2 273.7 L640.3 273.7 L643.5 273.7 L646.7 273.8 L649.8 273.8 L653.0 273.8 L656.2 273.8 L659.3 273.9 L662.5 273.9 L665.7 273.9 L668.8 274.0 L672.0 274.0 L675.2 274.0 L678.3 274.0 L681.5 274.1 L684.7 274.1 L687.8 274.1 L691.0 274.1 L694.2 274.2 L697.3 274.2 L700.5 274.2 L703.7 274.2 L706.8 274.2 L710.0 274.3" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
<line x1="330" y1="120" x2="330" y2="285" stroke="currentColor" stroke-dasharray="5 4" stroke-opacity=".7"/>
<text x="336" y="136" font-size="12.5" fill="currentColor">t′ = limit(t)</text>
<text x="190.0" y="277" text-anchor="middle" font-size="12.5" fill="currentColor" fill-opacity=".85">coupled terms (illustrative)</text>
<text x="700" y="231" text-anchor="end" font-size="12.5" fill="#3b82f6">u = √3 / (t′ + α)</text>
</svg>
</div>

**Figure 1** A diagram depicting the steps required to obtain smooth solutions in the NS equations. Before the limit, the NS equations cannot be broken into its individual component parts so that it can be solved and then analysed against the conjecture. By implementing these steps, we avoid making approximations in our analysis.

**Note from conjecture A** that $u,\ v,\ w\ (the\ horizonal\ and\ vertical\ velocities)\ \text{and}\ p\ $are dependent on $x\ \text{and}\ t$. But since $x \in \ \mathbb{R}^{3}$ then let $x = \overline{x} = (x,y,z)$, and thus let velocity $\widehat{u}\left( \overline{x},t \right) = \frac{\sqrt{x^{2} + y^{2} + z^{2}}}{t + \alpha} = \frac{\left| \overline{x} \right|}{t + \alpha}$ where $\alpha$ is an extremely small perturbation to avoid the velocity “blowing-up” at $t = 0$. This implies the velocity of a fluid parcel at any point in time is **dependent on all 3 spatial variables**. Similarly, from the conjecture, take $p(x,t) = p(x,y,z,t) = p(\overline{x},t)$. Later, I will prove pressure has no dependence on space, i.e. pressure$,\ p, \notin \mathbb{R}^{3}$.

## Begin Proof
1.  Begin by noting ${\widehat{u}}^{0}\left( \overline{x},0 \right) = {\widehat{u}}_{0}$ can be any divergent-free vector field. Taking for example $\alpha = 1$, then the partial derivative of ${\widehat{u}}_{0} = \frac{\sqrt{x^{2} + y^{2} + z^{2}}}{\alpha} = \frac{\left| \overline{x} \right|}{\alpha}$ with respect to $\overline{x}$ will satisfy Equation (4) of Conjecture A.

    - **a)** ${\widehat{u}}_{0} = \frac{\left| \overline{x} \right|}{\alpha}$ $\leq C_{\alpha K}\ \left( 1 + \left| \overline{x} \right| \right)^{- K}\ $can be re-written $\frac{\left| \overline{x} \right|}{\alpha}\left( 1 + \left| \overline{x} \right| \right)^{K} \leq C_{\alpha K}\  \Longrightarrow \ {\widehat{u}}_{0}\left( 1 + {\widehat{u}}_{0}\alpha \right)^{K} \leq C_{\alpha K}\ $.

    - **b)** $\left| {\widehat{u}}_{0} \right| = \sqrt{u_{0}^{2} + v_{0}^{2} + w_{0}^{2}} = \sqrt{3}{\widehat{u}}_{0} = \sqrt{3}\frac{\left| \overline{x} \right|}{\alpha}$ and then combining with the above point

    - **c)** $\left| {\widehat{u}}_{0} \right| = \sqrt{3}{\widehat{u}}_{0} \leq \frac{C_{\alpha K}}{\left( 1 + {\widehat{u}}_{0}\alpha \right)^{K}}$ which is true for any $K$ such that $\sqrt{3}{\widehat{u}}_{0} \leq C_{\alpha K}$ when $\alpha \ll 1$.

    - **d)** $\left| \frac{\partial^{\alpha}{\widehat{u}}_{0}}{\partial\overline{x}} \right| = \sqrt{3}\frac{\partial^{\alpha}{\widehat{u}}_{0}}{\partial\overline{x}} = \frac{\sqrt{3}}{\alpha} = \frac{\left| {\widehat{u}}_{0} \right|}{\left| \overline{x} \right|}$ $\therefore$ as $\left| \overline{x} \right| \rightarrow \infty$ $\left| \frac{\partial^{\alpha}{\widehat{u}}_{0}}{\partial\overline{x}} \right| < \left| {\widehat{u}}_{0} \right|$ and by analogy $\left| \frac{\partial^{\alpha}{\widehat{u}}_{0}}{\partial\overline{x}} \right| \leq \ C_{\alpha K}\left( 1 + \left| \overline{x} \right| \right)^{- K}$ is true for any $\alpha$ and $K$ as long as $\sqrt{3}{\widehat{u}}_{0} \leq \frac{C_{\alpha K}}{\left( 1 + {\widehat{u}}_{0}\alpha \right)^{K}}$.

    - **e)** Note for **1.d)** that $\left| \frac{\partial\widehat{u}}{\partial\overline{x}} \right| = \sqrt{\frac{\partial^{2}}{\partial{\overline{x}}^{2}}(u^{2} + v^{2} + w^{2})} = \sqrt{3}\frac{\partial\widehat{u}}{\partial\overline{x}}$.

2.  The next step (see **Figure 1**) is noticing that the NS equations are essentially dependent on both space and time; this can be seen by setting the equations equal to $f_{i}(x,t)$ as done in point **4**.

3.  Next, consider the governing equations for fluid flow in $\mathbb{R}^{3}$ when time $t’\  = \ limit(t).$

4.  Going beyond the limit, then as $t’ \rightarrow \infty$, each part of the NS equation can be written as (note $t’$).

    - **a)** $\frac{\partial u}{\partial t^{'}}\  + \frac{\partial v}{\partial t^{'}\ }\  + \frac{\partial w}{\partial t^{'}}\  = 0 = f_{1}\left( x,t^{'} \right) = \frac{\partial\widehat{u}}{\partial t^{'}}\ $

    - **b)** $u\frac{\partial u}{\partial x}\  + \ v\frac{\partial v}{\partial y}\  + w\frac{\partial w}{\partial z}\  = \ 0 = f_{2}(x,t')\mathbf{\ } = \ \widehat{u}\ .\nabla\widehat{u}$,

    - **c)** $\frac{\partial p}{\partial x}\  + \frac{\partial p}{\partial y}\  + \frac{\partial p}{\partial z}\  = \ 0\  = f_{3}(x,t')\mathbf{\ } = \frac{\partial p}{\partial x_{i}}$,

    - **d)** $\nu\left( \frac{\partial^{2}u}{\partial x^{2}} + \frac{\partial^{2}v}{\partial y^{2}}\  + \frac{\partial^{2}w}{\partial z^{2}} \right)\  = \ 0 = f_{4}(x,t')\mathbf{\ } = \nu\nabla^{2}\widehat{u}.$

5.  Since $f_{i}(x,t')\ $is identically zero, each of the above is equated to zero such that everything on the left-hand side (LHS) are components of $f_{i}$ (the components of external forces such as gravity – this is 0).

6.  Furthermore, since each component of $\widehat{u}$ in $\mathbb{R}^{3}$ and pressure, $p$, must be dependent on all spatial variables $x,\ y,\ z\ \text{and time}\ t$’ for the solutions to exist (see conjecture A and **Table 1**), then from

    - **a)** $\widehat{u}\  = \frac{\sqrt{x^{2} + y^{2} + z^{2}}}{t^{'} + \alpha}$, it follows that

    - **b)** $\int_{}^{}{\left| \widehat{u} \right|^{2}{d\overline{x}}} = \int_{}^{}{ {(u}^{2} + v^{2} + w^{2}){d\overline{x}}} = \ \int_{}^{}{3{\widehat{u}}^{2}{d\overline{x}}} = \frac{3}{\left( t^{'} + \alpha \right)^{2}}\int_{}^{}{\left| \overline{x} \right|^{2}d\overline{x}} = \frac{\left| \overline{x} \right|^{3}}{\left( t^{'} + \alpha \right)^{2}} = {\widehat{u}}^{3}\left( t^{'} + \alpha \right)$ over $\mathbb{R}^{3}$.

    - **c)** $\therefore$ the energy in the system will be bounded by $C\ \forall\ t' \geq 0$ IFF ${\widehat{u}}^{3} < \frac{C}{(t^{'} + \alpha)}$ in $\mathbb{R}^{3}$ and since $\widehat{u}$ cannot be negative then as $t^{'} \rightarrow \infty$ then  $\widehat{u} \rightarrow 0$.

    - **d)** For a given region in $\mathbb{R}^{3}$ between ${\overline{x}}_{2}$ and ${\overline{x}}_{1}$ then **6.b)** gives $\frac{\left| {\overline{x}}_{2} \right|^{3} - \left| {\overline{x}}_{1} \right|^{3}}{\left( t^{'} + \alpha \right)^{2}}$ where $\left| {\overline{x}}_{2} \right|^{3} - \left| {\overline{x}}_{1} \right|^{3} < \left| \overline{x} \right|^{3}$.

7.  Plugging **6.a)** directly into **4.a)** and **4.b)** gives

    - **a)** $3 \times \frac{\sqrt{x^{2} + y^{2} + z^{2}}}{\left( t^{'} + \alpha \right)^{2}} = 0\  \Rightarrow x^{2} + y^{2} + z^{2} = 0,$

    - **b)** $\frac{\sqrt{x^{2} + y^{2} + z^{2}}}{t^{'} + \alpha}x \times \frac{1}{ {(t}^{'} + \alpha)\sqrt{x^{2} + y^{2} + z^{2}}} + \ldots + \frac{\sqrt{x^{2} + y^{2} + z^{2}}}{t^{'} + \alpha}z \times \frac{1}{ {(t}^{'} + \alpha)\sqrt{x^{2} + y^{2} + z^{2}}} = 0 \Rightarrow x + y + z = 0$.

8.  In both equations, the square roots and $t^{'} + \alpha$ are cancelled out.

9.  Next, the conjecture assumes that for any fluid parcel, pressure on it must, necessarily, be dependent on its location and time, i.e. $p = p(x,t)$ where $x \in \mathbb{R}^{3}$, so pressure can be written as

    - **a)** $\widehat{p}\left( \overline{x},t^{'} \right) = p_{0}\overline{x} + \text{constant}$ where $\overline{x} = (x,y,z) \in \mathbb{R}^{3}$ and $p_{0}$ is a **given initial** condition.

10. So, plugging the above into **4.c)**: $3p_{0} = 0\  \Rightarrow p_{0} = 0$ implying pressure is constant – see point **17.b).**

11. Furthermore, using **6.a)** and then plugging this into **4.d)** gives

    - **a)** $\nu(0 + 0 + 0) = 0.$ The viscosity vanishes!!

12. Recall that $u_{0} = \ u(x,0) = \frac{x}{\alpha}$ where $\frac{1}{C} < \alpha$ is the initial condition (this is similar for the other velocities).

13. Next, by plugging **6.a), 7.a), 7.b) and 9.a)** into the **NS** equations (see (1) in paper <sup>[2]</sup>) gives

14. $\left( x^{2} + x + y^{2} + y + z^{2} + z \right) = 0$,

15. providing trivial roots $(x,y,z) = (0,0,0)$ and real roots ($x,y,z) = - (1,1,1) = \text{roots}.$

16. Plugging the $\text{roots}$ into the solutions and setting $t^{'} = t$, you get

    - **a)** $\widehat{u}\left( \text{roots},t \right) = \frac{\sqrt{x^{2} + y^{2} + z^{2}}}{t + \alpha} = \frac{\sqrt{3}}{t + \alpha}$,

    - **b)** $\widehat{p}\left( \text{roots},t \right) = p_{0}\overline{x} + \text{constant} = - p_{0}(1,1,1) + \text{constant} = \text{constant}$, since $p_{0} = 0$.

17. Both the above can only be true if $\widehat{u}\left( \overline{x},t \right)$ is a function with roots and $\widehat{p}\left( \overline{x},t \right)$ is not a function of $\overline{x} \in \mathbb{R}^{3}$. And so, taking an infinite linear combination of the **functions only with roots** will give one function in $\mathbb{R}^{3}\ \forall\ \text{time}$. Taking the hats off and dropping the extra dimensions in $p$ you get;

    - **a)** <span id="_Ref160198083" class="anchor"></span>$u\left( \overline{x},t \right) = \frac{n\sqrt{3}}{t + \alpha}(1,1,1)$ – where$\text{ }n\mathbb{\in Z}$, thus satisfying incompressibility.

    - **b)** $p(t) = \text{constant}$. Furthermore, looking at equation (6) in C.L.Fefferman;

    - **c)** $p(t) \in C^{\infty}\left( \mathbb{R}^{n} \times \lbrack 0,\infty) \right)\ \text{but since }p\text{ is a constant}\ p(t) \in C^{\infty}\lbrack 0,\infty) \Rightarrow p(t) \in \lbrack 0,\infty)$.

18. For $u$, C.L.Fefferman also notes in his paper that ${u^{0} = u}_{0}$ is a $C^{\infty}$ divergent vector field on $\mathbb{R}^{n}$. We know that $n = 3,$ so $u\left( \overline{x},t \right)$ must be a $C^{\infty}$ divergent vector field. It follows that ${ {u^{0}(\overline{x}) \in C}^{\infty}\left( \mathbb{R}^{n} \right) \Longrightarrow u\left( \overline{x},t \right) \in C}^{\infty}\left( \mathbb{R}^{n} \times \lbrack 0,\infty) \right)$.

19. $\therefore$ Conjecture A is false based on points **17.a)-17.c)** of this proof, as $\exists$ only one smooth function $u$ on $\mathbb{R}^{3} \times \lbrack 0,\infty)$<span id="_Ref159594542" class="anchor"></span> and one function $p \in \lbrack 0,\infty)$. Conjecture A will only be logically true IFF $p \in \mathbb{R}^{3} \times \lbrack 0,\infty)$.

## Proof Summary
The proof provides a unique analytical approach to finding solutions for the existence of smooth functions $u\ $on $\mathbb{R}^{3}$as $t \rightarrow \infty$.

I have shown $\exists$ one smooth function for $u$ on $\mathbb{R}^{3} \times \lbrack 0,\infty)$ and a constant pressure function on $\lbrack 0,\infty)$ where $p \notin \mathbb{R}^{3}$ and $p(t) \in t$. I have shown $\therefore$ by contradiction that conjecture A is false.

Furthermore, **17.a)** implies the velocity component goes to 0 if $n$ is finite in $\mathbb{R}^{3}$ while time $t\  \rightarrow \infty$.

As a direct consequence of the proof, for a problem, $P$, that couldn’t be solved by a computational model in $NP$, I have shown it can be solved analytically in polynomial time $\therefore\ $ $P \neq NP$.

Albeit pre-modern theories speculate this might not be true $\forall$ time and $\forall$ problems, the proof clearly shows $P \neq NP$ for the conjecture solved here i.e. regarding the existence and uniqueness theorem for the NS equations.

Since $\exists$ is no counter example, I conclude $\therefore$ $P \neq NP\ \forall\ \text{time AND}\ \forall\ \text{problems}$ in $\mathbb{R}^{3}$. The last statement does not apply to higher dimensional problems so I will conclude my summary with a theorem.

**Theorem** – Higher dimensional problem

Where $n > 3,\ \forall$ polynomial time problems, $P$, that can’t be solved in non-polynomial time with a computer, $NP$, then $P \neq NP$. Thus, it follows that $P \neq NP$ $\forall$ time and $\forall$ $n \rightarrow \infty$, where $n \in \mathbb{R}^{n}$.

## General solutions to the Navier Stokes
This section sets out the general solution to the NS equations shown in Equation (1) of the paper by C.L. Fefferman. The fundamental principle of this general solution is breaking the time limit imposed in the governing equations after which the components of velocity can be separated out. See **Figure 1**.

So, at the limit $t = t'$, you can write $u(x,y,z,t) = X(x)Y(y)Z(z)T(t) = XYZT$. Note that as $t = t^{'} \rightarrow \infty \nRightarrow T(t) \rightarrow \infty$. Plugging this into the Navier-Stokes equations

1.  $XYZ\frac{\partial T}{\partial t^{'}} + XYZT \cdot \nabla XYZT = \nu\mathrm{\Delta}XYZT - \nabla p + f_{i}$.

Here, notice that the vanishing term is pressure since $p \in \lbrack 0,\infty)$ and $p \notin \mathbb{R}^{3}$. Thus,

2.  $XYZT^{'} + T^{2}\left( X^{'}X(YZ)^{2} + Y^{'}Y(XZ)^{2} + Z^{'}Z(XY)^{2} \right) = \nu T\mathrm{\Delta}XYZ + f_{i}$.

Dividing by $T^{2}$ and noting that as $T \rightarrow \infty$, $\frac{XYZT^{'}}{T^{2}} = \frac{\nu\mathrm{\Delta}XYZ}{T} = \frac{f_{i}}{T^{2}} = 0$. Thus, **2** reduces to

3.  $X^{'}X(YZ)^{2} + Y^{'}Y(XZ)^{2} + Z^{'}Z(XY)^{2} = 0$.

This has trivial roots at $(X,Y,Z) = (0,0,0).\ $Alternatively, 3 can be written as

4.  $\left( X^{'},Y^{'},Z^{'} \right) \cdot \left( X(YZ)^{2},Y(XZ)^{2},Z(XY)^{2} \right) = 0$,

where the dashes represent spatial derivatives and solutions to the above will be stable. Point **4** can be more expressively written as

5.  $X^{'}X(YZ)^{2} = 0 \Longrightarrow X^{'}X = 0 \Longrightarrow X\left( l_{1}x - c_{1} \right) = 0,$

6.  $Y^{'}Y(XZ)^{2} = 0 \Longrightarrow Y^{'}Y = 0 \Longrightarrow Y\left( l_{2}y - c_{2} \right) = 0$,

7.  $Z^{'}Z(XY)^{2} = 0 \Longrightarrow Z^{'}Z = 0 \Longrightarrow Z\left( l_{3}z - c_{3} \right) = 0$,

where $(c_{1},c_{2},c_{3})$ and $(l_{1},l_{2},l_{3})$ are constants. Taking $c_{i} = l_{i} = 1$ for example, the non-trivial roots, $X \neq 0$, are $(x,y,z) = (1,1,1)$ and so solutions for $u$ can be expressed as an infinite linear combination of the non-trivial roots as before. Now, setting $T = \frac{1}{t + \alpha}$ over $\lbrack 0,\infty)$ then

8.  <span id="_Ref160198046" class="anchor"></span>$u(x,y,z,t) = \frac{\widehat{m}}{t + \alpha} = u(\widehat{m},t)$

where $\widehat{m} = m(1,1,1)\ \text{and}\ m\mathbb{\in Z}$, $t \geq 0\ $and $\alpha$ is a small positive perturbation. So, velocity in the $x,\ y,\ z$ directions follow the same profile. At $t = 0,$ this will be very large if $\alpha \ll m$ and at $m = 0$ the velocity vanishes. Additionally, the Von-Neuman boundary condition also vanishes since the expression in **8** is an integer. Note that the general solution captures the same profile in **17.a)** when $m = \sqrt{3}$ and $n = 1$.

For any $c_{i}$ and $l_{i}$, $(x,y,z) = \left( \frac{c_{1}}{l_{1}},\frac{c_{2}}{l_{2}},\frac{c_{3}}{l_{3}} \right) = \frac{c_{i}}{l_{i}} = \widehat{c}$, the general solution is

9.  $u(x,y,z,t) = \widehat{c}T(t) = u(\widehat{c},t)$,

where $u\left( \widehat{\mathbf{0}},t \right) = \widehat{\mathbf{0}}$ and $u\left( \widehat{c},0 \right) = \widehat{c}T(0)$ is the initial condition and $\widehat{c}$ is found using the boundary conditions along $X,\ Y\ \text{and}\ Z$. So, using **5-7**, along the boundaries $x = y = z = 0$ and $b_{x},b_{y},\ b_{z}$,

10. $\left( X(0),Y(0),Z(0) \right) = {- (c}_{1},c_{2},c_{3})$,

and

11. $\left( X'\left( b_{x} \right),Y'\left( b_{y} \right),Z^{'}\left( b_{z} \right) \right) = {(l}_{1},l_{2},l_{3})$.

## Summarising the results
Since each component of velocity follows the same profile – see points 17.a) and 7 on pages [3](#_Ref160198083) and [4](#_Ref160198046) respectively, then for simplicity, and without losing any meaning, let $u(x,t) = \frac{n\sqrt{3}}{t + \alpha}$, where $x \in \mathbb{R}^{3}$ and $n \in \widehat{n}$, describe the horizontal and vertical velocities. I have provided solutions of these plots over time and shared on the [SGS channel.](https://www.youtube.com/@S.G.Solutions)

Following this, assuming the velocity profile is sinusoidal, say $u \sim \cos{n\pi}$, which is $- / +$ when $n$ is odd/ even, then write $u(x,t) = \frac{ {\sqrt{3}\cos}{n\pi}}{t + \alpha}$ such that the velocity is bounded between $\pm \frac{\sqrt{3}}{t + \alpha}$. It is worthwhile noting that at $t = 0$, the velocity is greater than the speed of light $C$ when $\alpha > \frac{\sqrt{3}}{C} \approx 5.78 \times \ 10^{- 9}$ upon neglecting the dimensions.

## Extending the proof for imaginary solutions
Point **15** only looked at real solutions. But if the equations allowed for complex solutions, then let $(x,y,z) \sim (a + ix,b + iy,\ c + iz)$ where $i$ is imaginary. Plugging this into point **14** of the proof and upon collecting the real and imaginary terms you find

$a(a + 1) + b(b + 1) + c(c + 1) + i\left\lbrack (2a + 1)x + (2b + 1)y + (2c + 1)z \right\rbrack = x^{2} + y^{2} + z^{2}$.

Thus, one can see that the complex part gives $a = b = c = - \frac{1}{2}$ and $(x,y,z) = \frac{1}{2}(i,i,i) = \frac{1}{2}\widehat{i}$. And so, as before, by plugging the imaginary roots into **17.a)**, gives

$u,v,w = \frac{\sqrt{3/2}\text{exp}(in\pi/4)}{t + \alpha} = \frac{\sqrt{3/2}}{t + \alpha}\left\lbrack \cos\frac{n\pi}{4} + i\sin\frac{n\pi}{4} \right\rbrack$,

where $n\mathbb{\in Z}$. Again, the solutions for $u$ describe the motion for horizontal and vertical velocities. One can convince themselves of this result since, in the absence of no external forces i.e. no gravity, horizontal and vertical velocities on $\mathbb{R}^{3}$ follow the same behaviour. Thus, the solutions below are an extremely small fraction of all the potential solutions.

**Potential solutions**


## Where to next

The final step of the proof shows that the solution presented is the simplest resolution of the governing equations under the conditions of the Millennium Problem statement. The equations are treated in the form posed in the original problem description, and the author's position is that the fundamental properties of the equations, together with ordinary logic and the physical facts they describe, were sufficient to solve them analytically. Three questions follow for the field:

- Which factors were considered in earlier approaches, and which were not?
- Is the underlying problem tractable by computation at all?
- Do the assumptions in the conjecture's wording deserve re-examination? They may have discouraged direct analytical attempts.

Any competing treatment should be tested against the same criteria used here: uniqueness, smoothness, and validity in $\mathbb{R}^{3}$ for all time. Each step of the derivation should also be checked independently. The solutions found satisfy the governing equations in their full non-linear form and meet all the conditions of conjecture A; uniqueness is discussed in the proof above and remains a point for further analysis.

## Limitations and Open Questions

The argument depends on the reader following the stated assumptions precisely. Automated or heuristic tools used to read it are no substitute for checking the derivation.

- The solutions presented are not the only solutions of the governing equations, and they do not imply that time is infinite in $\mathbb{R}^{3}$.
- The proof yields real-valued roots; imaginary solutions have been explored separately.
- Dimensions higher than three were not treated in the proof.
- It is not known whether the resulting equations reproduce the exact behaviour of fluid motion, although they give a reasonable approximation when compared with experimental results.

The $P \neq NP$ statement in the Proof Summary is a consequence of this proof for the problem treated here, namely the existence and smoothness of solutions of the Navier–Stokes equations in $\mathbb{R}^{3}$. It is not a general resolution of the P versus NP problem, and it holds only if the proof itself is correct.

## Final Remarks

This work was prepared to address a problematic conjecture posed by the Clay Mathematics Institute, and the results have been shared online for that purpose alone. Other solution methods in the field commonly involve unstable solutions and computational breakdown, particularly in the limit $\lim_{t\to\infty}$; the results presented here do not exhibit those limitations.

The work began in February and was completed with the aim of supporting the academic rigour needed to address critical problems in the field. It also extends to rotating double-diffusive convection, on which smooth global solutions have been published separately.

### Related simulations in the fluid-research repository

The [fluid-research](https://github.com/waqasrasul/fluid-research) repository ([interactive site](https://waqasrasul.github.io/fluid-research/)) holds numerical and analytical studies of related fluid systems. They are not proofs or solutions of the Millennium Problem. The modules that currently exist are:

- **Double-diffusive flow:** Module 10, Double-Diffusive Salt Fingers (pseudo-spectral solver).
- **Wave attractors and limit cycles:** Modules 02 to 05.
- **Stability and streamfunctions:** Modules 15, 16 and 23.
- **Surface waves and dispersion:** Modules 06 and 07.
