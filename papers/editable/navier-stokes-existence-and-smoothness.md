# A unique proof for the existence and smoothness of solutions to the Navier–Stokes equations on $\mathbb{R}^3$ for all time

**Author: Waqas Rasul** · Review: 23 February 2024

## Introduction
This paper provides a unique solution to conjecture A of C.L. Fefferman’s (CLF) paper – *Existence and smoothness of solutions to the Navier Stokes (NS) equations on* $\mathbb{R}^{3}$**.** The proof against the conjecture posed by C.L. Fefferman in the Clay institute’s millennium prize problem is on **Page [3](#begin-proof)**. On this page, I provide a brief background followed by the methodology and summary of the proof before closing remarks (**Pages [4](#_Ref159594542)-[5](#_Ref159594546)**).

## Background
To tackle the problem outlined in point A of the conjecture, we carefully considered the physical components, constraints and assumptions detailed in point A of the conjecture and governing equations. Based on these constraints, I give the underlying rationale in **Table 1**. Any other assumptions not clearly outlined by the conjecture or information surrounding the paper are explained in the proof. I believe my methods against conjecture A could also be adapted to tackle conjectures B, C and D, thus defining a complete mathematical proof against (5), (8), (9), (10) and (11) – all of which can be found in CLF’s paper.

## Explanation
The figure below shows a diagram of the process for solving the set of partial differential equations described by the NS problem. After the natural time limit is imposed on the governing equations, you find there are simple solutions to the equations as time tends towards infinity on $\mathbb{R}^{n}$ where $n = 3$. Thus, after this paper was released, following my spell of absence from the field many years ago, I followed the classic approach in logic to resolving the Millennium prize problem outlined in Paper **(**<sup>[1]</sup>**)**.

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
| $\frac{\partial}{\partial(x,y,z,t)}$ = partial derivative                    | $$\widehat{u} = \ (u,v,w)$$              | $\nu$ = kinematic viscosity         | $p\  =$ pressure                                                | $\nabla^{2}$ = Laplacian    |
|------------------------------------------------------------------------------|------------------------------------------|-------------------------------------|-----------------------------------------------------------------|-----------------------------|
| $\nabla$ = divergence operator                                               | $f_{i}(x,t)$ = $f_{i}\ $ = $\widehat{0}$ | $\mathbb{R}^{3}$ is in 3 dimensions | $t\  =$ time                                                    | $u^{0}$ is a given          |
| $$\frac{\partial p}{\partial x_{i}}\  = \frac{\partial p}{\partial(x,y,z)}$$ | $$n\  = \ 3$$                            | $$t'\  = \ limit(t)$$               | $\frac{\partial^{2}}{\partial x^{2}}$ second partial derivative | $$C\  = \ \text{constant}$$ |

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

<div class="figure">
<svg class="fig" viewBox="0 0 760 300" role="img" aria-label="Two sketches of the solution profiles">
<text x="50" y="22" font-size="13" font-weight="700" fill="currentColor">(a) Real solutions u = n√3 / (t + α)</text>
<line x1="50" y1="260" x2="350" y2="260" stroke="currentColor" stroke-width="1.3"/><line x1="50" y1="260" x2="50" y2="60" stroke="currentColor" stroke-width="1.3"/>
<text x="350" y="278" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">t</text><text x="42" y="64" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">u</text>
<path d="M50.0 86.8 L53.0 137.7 L56.0 165.5 L59.0 183.0 L62.0 195.1 L65.0 203.8 L68.0 210.5 L71.0 215.8 L74.0 220.0 L77.0 223.5 L80.0 226.5 L83.0 229.0 L86.0 231.1 L89.0 233.0 L92.0 234.7 L95.0 236.1 L98.0 237.4 L101.0 238.6 L104.0 239.6 L107.0 240.6 L110.0 241.4 L113.0 242.2 L116.0 243.0 L119.0 243.6 L122.0 244.3 L125.0 244.8 L128.0 245.4 L131.0 245.9 L134.0 246.3 L137.0 246.8 L140.0 247.2 L143.0 247.6 L146.0 247.9 L149.0 248.3 L152.0 248.6 L155.0 248.9 L158.0 249.2 L161.0 249.4 L164.0 249.7 L167.0 250.0 L170.0 250.2 L173.0 250.4 L176.0 250.6 L179.0 250.8 L182.0 251.0 L185.0 251.2 L188.0 251.4 L191.0 251.6 L194.0 251.8 L197.0 251.9 L200.0 252.1 L203.0 252.2 L206.0 252.4 L209.0 252.5 L212.0 252.6 L215.0 252.8 L218.0 252.9 L221.0 253.0 L224.0 253.1 L227.0 253.2 L230.0 253.3 L233.0 253.4 L236.0 253.5 L239.0 253.6 L242.0 253.7 L245.0 253.8 L248.0 253.9 L251.0 254.0 L254.0 254.1 L257.0 254.2 L260.0 254.3 L263.0 254.3 L266.0 254.4 L269.0 254.5 L272.0 254.6 L275.0 254.6 L278.0 254.7 L281.0 254.8 L284.0 254.8 L287.0 254.9 L290.0 255.0 L293.0 255.0 L296.0 255.1 L299.0 255.1 L302.0 255.2 L305.0 255.2 L308.0 255.3 L311.0 255.4 L314.0 255.4 L317.0 255.5 L320.0 255.5 L323.0 255.5 L326.0 255.6 L329.0 255.6 L332.0 255.7 L335.0 255.7 L338.0 255.8 L341.0 255.8 L344.0 255.9 L347.0 255.9 L350.0 255.9" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-opacity="0.51"/>
<text x="348" y="249.9" text-anchor="end" font-size="11.5" fill="currentColor">n = 1</text>
<path d="M50.0 60.0 L53.0 60.0 L56.0 71.1 L59.0 106.0 L62.0 130.1 L65.0 147.7 L68.0 161.0 L71.0 171.6 L74.0 180.1 L77.0 187.1 L80.0 193.0 L83.0 198.0 L86.0 202.3 L89.0 206.0 L92.0 209.3 L95.0 212.2 L98.0 214.8 L101.0 217.1 L104.0 219.2 L107.0 221.2 L110.0 222.9 L113.0 224.5 L116.0 225.9 L119.0 227.3 L122.0 228.5 L125.0 229.7 L128.0 230.7 L131.0 231.7 L134.0 232.7 L137.0 233.5 L140.0 234.3 L143.0 235.1 L146.0 235.8 L149.0 236.5 L152.0 237.2 L155.0 237.8 L158.0 238.3 L161.0 238.9 L164.0 239.4 L167.0 239.9 L170.0 240.4 L173.0 240.8 L176.0 241.3 L179.0 241.7 L182.0 242.1 L185.0 242.5 L188.0 242.8 L191.0 243.2 L194.0 243.5 L197.0 243.8 L200.0 244.1 L203.0 244.4 L206.0 244.7 L209.0 245.0 L212.0 245.3 L215.0 245.5 L218.0 245.8 L221.0 246.0 L224.0 246.2 L227.0 246.5 L230.0 246.7 L233.0 246.9 L236.0 247.1 L239.0 247.3 L242.0 247.5 L245.0 247.7 L248.0 247.8 L251.0 248.0 L254.0 248.2 L257.0 248.4 L260.0 248.5 L263.0 248.7 L266.0 248.8 L269.0 249.0 L272.0 249.1 L275.0 249.3 L278.0 249.4 L281.0 249.5 L284.0 249.7 L287.0 249.8 L290.0 249.9 L293.0 250.0 L296.0 250.1 L299.0 250.3 L302.0 250.4 L305.0 250.5 L308.0 250.6 L311.0 250.7 L314.0 250.8 L317.0 250.9 L320.0 251.0 L323.0 251.1 L326.0 251.2 L329.0 251.3 L332.0 251.4 L335.0 251.5 L338.0 251.6 L341.0 251.6 L344.0 251.7 L347.0 251.8 L350.0 251.9" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-opacity="0.67"/>
<text x="348" y="245.9" text-anchor="end" font-size="11.5" fill="currentColor">n = 2</text>
<path d="M50.0 60.0 L53.0 60.0 L56.0 60.0 L59.0 60.0 L62.0 65.2 L65.0 91.5 L68.0 111.5 L71.0 127.3 L74.0 140.1 L77.0 150.6 L80.0 159.4 L83.0 166.9 L86.0 173.4 L89.0 179.0 L92.0 184.0 L95.0 188.3 L98.0 192.2 L101.0 195.7 L104.0 198.9 L107.0 201.7 L110.0 204.3 L113.0 206.7 L116.0 208.9 L119.0 210.9 L122.0 212.8 L125.0 214.5 L128.0 216.1 L131.0 217.6 L134.0 219.0 L137.0 220.3 L140.0 221.5 L143.0 222.7 L146.0 223.7 L149.0 224.8 L152.0 225.7 L155.0 226.7 L158.0 227.5 L161.0 228.3 L164.0 229.1 L167.0 229.9 L170.0 230.6 L173.0 231.3 L176.0 231.9 L179.0 232.5 L182.0 233.1 L185.0 233.7 L188.0 234.2 L191.0 234.8 L194.0 235.3 L197.0 235.7 L200.0 236.2 L203.0 236.6 L206.0 237.1 L209.0 237.5 L212.0 237.9 L215.0 238.3 L218.0 238.6 L221.0 239.0 L224.0 239.4 L227.0 239.7 L230.0 240.0 L233.0 240.3 L236.0 240.6 L239.0 240.9 L242.0 241.2 L245.0 241.5 L248.0 241.8 L251.0 242.0 L254.0 242.3 L257.0 242.5 L260.0 242.8 L263.0 243.0 L266.0 243.2 L269.0 243.5 L272.0 243.7 L275.0 243.9 L278.0 244.1 L281.0 244.3 L284.0 244.5 L287.0 244.7 L290.0 244.9 L293.0 245.0 L296.0 245.2 L299.0 245.4 L302.0 245.6 L305.0 245.7 L308.0 245.9 L311.0 246.1 L314.0 246.2 L317.0 246.4 L320.0 246.5 L323.0 246.6 L326.0 246.8 L329.0 246.9 L332.0 247.1 L335.0 247.2 L338.0 247.3 L341.0 247.5 L344.0 247.6 L347.0 247.7 L350.0 247.8" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-opacity="0.83"/>
<text x="348" y="241.8" text-anchor="end" font-size="11.5" fill="currentColor">n = 3</text>
<path d="M50.0 60.0 L53.0 60.0 L56.0 60.0 L59.0 60.0 L62.0 60.0 L65.0 60.0 L68.0 62.1 L71.0 83.1 L74.0 100.1 L77.0 114.1 L80.0 125.9 L83.0 135.9 L86.0 144.5 L89.0 152.0 L92.0 158.6 L95.0 164.4 L98.0 169.6 L101.0 174.3 L104.0 178.5 L107.0 182.3 L110.0 185.8 L113.0 188.9 L116.0 191.9 L119.0 194.5 L122.0 197.0 L125.0 199.3 L128.0 201.5 L131.0 203.4 L134.0 205.3 L137.0 207.0 L140.0 208.7 L143.0 210.2 L146.0 211.7 L149.0 213.0 L152.0 214.3 L155.0 215.5 L158.0 216.7 L161.0 217.8 L164.0 218.8 L167.0 219.8 L170.0 220.8 L173.0 221.7 L176.0 222.6 L179.0 223.4 L182.0 224.2 L185.0 224.9 L188.0 225.6 L191.0 226.3 L194.0 227.0 L197.0 227.7 L200.0 228.3 L203.0 228.9 L206.0 229.4 L209.0 230.0 L212.0 230.5 L215.0 231.0 L218.0 231.5 L221.0 232.0 L224.0 232.5 L227.0 232.9 L230.0 233.4 L233.0 233.8 L236.0 234.2 L239.0 234.6 L242.0 235.0 L245.0 235.3 L248.0 235.7 L251.0 236.0 L254.0 236.4 L257.0 236.7 L260.0 237.0 L263.0 237.3 L266.0 237.7 L269.0 237.9 L272.0 238.2 L275.0 238.5 L278.0 238.8 L281.0 239.1 L284.0 239.3 L287.0 239.6 L290.0 239.8 L293.0 240.1 L296.0 240.3 L299.0 240.5 L302.0 240.8 L305.0 241.0 L308.0 241.2 L311.0 241.4 L314.0 241.6 L317.0 241.8 L320.0 242.0 L323.0 242.2 L326.0 242.4 L329.0 242.6 L332.0 242.8 L335.0 242.9 L338.0 243.1 L341.0 243.3 L344.0 243.4 L347.0 243.6 L350.0 243.8" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-opacity="0.99"/>
<text x="348" y="237.8" text-anchor="end" font-size="11.5" fill="currentColor">n = 4</text>
<text x="200.0" y="296" text-anchor="middle" font-size="12" fill="currentColor" fill-opacity=".8">u → 0 as t → ∞ for finite n</text>
<text x="420" y="22" font-size="13" font-weight="700" fill="currentColor">(b) Oscillatory solutions, u ~ cos(nπ · φ(t)) / (t + α)</text>
<line x1="420" y1="160" x2="720" y2="160" stroke="currentColor" stroke-width="1.3"/><line x1="420" y1="270" x2="420" y2="50" stroke="currentColor" stroke-width="1.3"/>
<text x="720" y="178" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">t</text><text x="412" y="56" text-anchor="end" font-size="12.5" font-style="italic" fill="currentColor">u</text>
<path d="M420.0 60.0 L420.4 61.7 L420.8 63.3 L421.1 65.0 L421.5 66.6 L421.9 68.3 L422.2 70.0 L422.6 71.7 L423.0 73.4 L423.4 75.1 L423.8 76.8 L424.1 78.5 L424.5 80.3 L424.9 82.0 L425.2 83.8 L425.6 85.6 L426.0 87.4 L426.4 89.2 L426.8 91.1 L427.1 92.9 L427.5 94.8 L427.9 96.7 L428.2 98.6 L428.6 100.5 L429.0 102.4 L429.4 104.3 L429.8 106.3 L430.1 108.3 L430.5 110.3 L430.9 112.3 L431.2 114.3 L431.6 116.3 L432.0 118.3 L432.4 120.4 L432.8 122.4 L433.1 124.5 L433.5 126.6 L433.9 128.6 L434.2 130.7 L434.6 132.8 L435.0 134.9 L435.4 136.9 L435.8 139.0 L436.1 141.1 L436.5 143.2 L436.9 145.2 L437.2 147.3 L437.6 149.4 L438.0 151.4 L438.4 153.4 L438.8 155.4 L439.1 157.4 L439.5 159.4 L439.9 161.4 L440.2 163.3 L440.6 165.2 L441.0 167.1 L441.4 168.9 L441.8 170.7 L442.1 172.5 L442.5 174.3 L442.9 176.0 L443.2 177.7 L443.6 179.3 L444.0 180.9 L444.4 182.4 L444.8 183.9 L445.1 185.4 L445.5 186.7 L445.9 188.1 L446.2 189.3 L446.6 190.6 L447.0 191.7 L447.4 192.8 L447.8 193.8 L448.1 194.8 L448.5 195.7 L448.9 196.5 L449.2 197.3 L449.6 197.9 L450.0 198.5 L450.4 199.1 L450.8 199.5 L451.1 199.9 L451.5 200.2 L451.9 200.4 L452.2 200.5 L452.6 200.6 L453.0 200.5 L453.4 200.4 L453.8 200.2 L454.1 200.0 L454.5 199.6 L454.9 199.2 L455.2 198.7 L455.6 198.1 L456.0 197.4 L456.4 196.6 L456.8 195.8 L457.1 194.9 L457.5 194.0 L457.9 192.9 L458.2 191.8 L458.6 190.6 L459.0 189.4 L459.4 188.1 L459.8 186.7 L460.1 185.3 L460.5 183.8 L460.9 182.3 L461.2 180.8 L461.6 179.1 L462.0 177.5 L462.4 175.8 L462.8 174.1 L463.1 172.4 L463.5 170.6 L463.9 168.8 L464.2 167.1 L464.6 165.3 L465.0 163.5 L465.4 161.7 L465.8 159.9 L466.1 158.1 L466.5 156.4 L466.9 154.6 L467.2 152.9 L467.6 151.2 L468.0 149.6 L468.4 148.0 L468.8 146.4 L469.1 144.9 L469.5 143.5 L469.9 142.1 L470.2 140.8 L470.6 139.5 L471.0 138.3 L471.4 137.2 L471.8 136.2 L472.1 135.3 L472.5 134.4 L472.9 133.6 L473.2 133.0 L473.6 132.4 L474.0 131.9 L474.4 131.6 L474.8 131.3 L475.1 131.1 L475.5 131.1 L475.9 131.1 L476.2 131.2 L476.6 131.5 L477.0 131.8 L477.4 132.3 L477.8 132.9 L478.1 133.5 L478.5 134.3 L478.9 135.1 L479.2 136.0 L479.6 137.1 L480.0 138.2 L480.4 139.4 L480.8 140.6 L481.1 142.0 L481.5 143.4 L481.9 144.9 L482.2 146.4 L482.6 148.0 L483.0 149.6 L483.4 151.2 L483.8 152.9 L484.1 154.6 L484.5 156.3 L484.9 158.0 L485.2 159.8 L485.6 161.5 L486.0 163.2 L486.4 164.9 L486.8 166.5 L487.1 168.1 L487.5 169.7 L487.9 171.2 L488.2 172.7 L488.6 174.1 L489.0 175.4 L489.4 176.6 L489.8 177.8 L490.1 178.8 L490.5 179.8 L490.9 180.7 L491.2 181.4 L491.6 182.1 L492.0 182.6 L492.4 183.0 L492.8 183.3 L493.1 183.5 L493.5 183.6 L493.9 183.5 L494.2 183.3 L494.6 183.0 L495.0 182.6 L495.4 182.1 L495.8 181.4 L496.1 180.6 L496.5 179.8 L496.9 178.8 L497.2 177.7 L497.6 176.5 L498.0 175.3 L498.4 173.9 L498.8 172.5 L499.1 171.0 L499.5 169.5 L499.9 167.9 L500.2 166.3 L500.6 164.6 L501.0 162.9 L501.4 161.3 L501.8 159.6 L502.1 157.9 L502.5 156.2 L502.9 154.6 L503.2 153.0 L503.6 151.5 L504.0 150.0 L504.4 148.6 L504.8 147.2 L505.1 146.0 L505.5 144.8 L505.9 143.8 L506.2 142.8 L506.6 142.0 L507.0 141.3 L507.4 140.7 L507.8 140.2 L508.1 139.9 L508.5 139.7 L508.9 139.6 L509.2 139.7 L509.6 139.9 L510.0 140.3 L510.4 140.8 L510.8 141.4 L511.1 142.1 L511.5 143.0 L511.9 144.0 L512.2 145.1 L512.6 146.3 L513.0 147.6 L513.4 148.9 L513.8 150.4 L514.1 151.9 L514.5 153.5 L514.9 155.1 L515.2 156.7 L515.6 158.4 L516.0 160.0 L516.4 161.7 L516.8 163.3 L517.1 164.9 L517.5 166.5 L517.9 168.0 L518.2 169.5 L518.6 170.8 L519.0 172.1 L519.4 173.3 L519.8 174.3 L520.1 175.3 L520.5 176.1 L520.9 176.8 L521.2 177.4 L521.6 177.8 L522.0 178.0 L522.4 178.1 L522.8 178.1 L523.1 177.9 L523.5 177.6 L523.9 177.1 L524.2 176.5 L524.6 175.7 L525.0 174.8 L525.4 173.8 L525.8 172.7 L526.1 171.4 L526.5 170.1 L526.9 168.7 L527.2 167.2 L527.6 165.6 L528.0 164.0 L528.4 162.4 L528.8 160.7 L529.1 159.1 L529.5 157.5 L529.9 155.9 L530.2 154.3 L530.6 152.8 L531.0 151.4 L531.4 150.0 L531.8 148.8 L532.1 147.6 L532.5 146.6 L532.9 145.7 L533.2 145.0 L533.6 144.4 L534.0 143.9 L534.4 143.6 L534.8 143.5 L535.1 143.5 L535.5 143.7 L535.9 144.1 L536.2 144.6 L536.6 145.3 L537.0 146.1 L537.4 147.0 L537.8 148.1 L538.1 149.3 L538.5 150.6 L538.9 152.0 L539.2 153.5 L539.6 155.0 L540.0 156.6 L540.4 158.2 L540.8 159.9 L541.1 161.5 L541.5 163.1 L541.9 164.7 L542.2 166.2 L542.6 167.7 L543.0 169.0 L543.4 170.3 L543.8 171.4 L544.1 172.4 L544.5 173.3 L544.9 174.0 L545.2 174.6 L545.6 175.0 L546.0 175.2 L546.4 175.2 L546.8 175.1 L547.1 174.8 L547.5 174.4 L547.9 173.7 L548.2 172.9 L548.6 172.0 L549.0 170.9 L549.4 169.7 L549.8 168.4 L550.1 167.0 L550.5 165.5 L550.9 164.0 L551.2 162.4 L551.6 160.8 L552.0 159.1 L552.4 157.5 L552.8 156.0 L553.1 154.4 L553.5 153.0 L553.9 151.6 L554.2 150.4 L554.6 149.3 L555.0 148.3 L555.4 147.4 L555.8 146.8 L556.1 146.2 L556.5 145.9 L556.9 145.8 L557.2 145.8 L557.6 146.0 L558.0 146.5 L558.4 147.0 L558.8 147.8 L559.1 148.7 L559.5 149.8 L559.9 150.9 L560.2 152.3 L560.6 153.7 L561.0 155.2 L561.4 156.7 L561.8 158.3 L562.1 159.9 L562.5 161.5 L562.9 163.1 L563.2 164.7 L563.6 166.1 L564.0 167.5 L564.4 168.8 L564.8 169.9 L565.1 170.9 L565.5 171.8 L565.9 172.5 L566.2 173.0 L566.6 173.3 L567.0 173.4 L567.4 173.3 L567.8 173.0 L568.1 172.6 L568.5 171.9 L568.9 171.1 L569.2 170.1 L569.6 169.0 L570.0 167.7 L570.4 166.4 L570.8 164.9 L571.1 163.4 L571.5 161.8 L571.9 160.2 L572.2 158.6 L572.6 157.0 L573.0 155.4 L573.4 154.0 L573.8 152.6 L574.1 151.4 L574.5 150.3 L574.9 149.3 L575.2 148.6 L575.6 148.0 L576.0 147.6 L576.4 147.4 L576.8 147.4 L577.1 147.6 L577.5 148.0 L577.9 148.6 L578.2 149.3 L578.6 150.3 L579.0 151.4 L579.4 152.7 L579.8 154.0 L580.1 155.5 L580.5 157.0 L580.9 158.6 L581.2 160.2 L581.6 161.8 L582.0 163.4 L582.4 164.9 L582.8 166.3 L583.1 167.6 L583.5 168.8 L583.9 169.8 L584.2 170.6 L584.6 171.3 L585.0 171.8 L585.4 172.0 L585.8 172.1 L586.1 171.9 L586.5 171.5 L586.9 170.9 L587.2 170.2 L587.6 169.2 L588.0 168.1 L588.4 166.8 L588.8 165.4 L589.1 164.0 L589.5 162.4 L589.9 160.8 L590.2 159.2 L590.6 157.6 L591.0 156.1 L591.4 154.7 L591.8 153.3 L592.1 152.1 L592.5 151.0 L592.9 150.1 L593.2 149.4 L593.6 148.9 L594.0 148.6 L594.4 148.5 L594.8 148.6 L595.1 149.0 L595.5 149.5 L595.9 150.3 L596.2 151.3 L596.6 152.4 L597.0 153.7 L597.4 155.1 L597.8 156.6 L598.1 158.1 L598.5 159.7 L598.9 161.3 L599.2 162.9 L599.6 164.4 L600.0 165.8 L600.4 167.1 L600.8 168.2 L601.1 169.2 L601.5 170.0 L601.9 170.6 L602.2 170.9 L602.6 171.1 L603.0 171.0 L603.4 170.7 L603.8 170.1 L604.1 169.4 L604.5 168.4 L604.9 167.3 L605.2 166.0 L605.6 164.6 L606.0 163.1 L606.4 161.6 L606.8 160.0 L607.1 158.4 L607.5 156.9 L607.9 155.4 L608.2 154.0 L608.6 152.8 L609.0 151.7 L609.4 150.8 L609.8 150.1 L610.1 149.6 L610.5 149.4 L610.9 149.4 L611.2 149.6 L611.6 150.1 L612.0 150.8 L612.4 151.6 L612.8 152.7 L613.1 154.0 L613.5 155.3 L613.9 156.8 L614.2 158.4 L614.6 160.0 L615.0 161.5 L615.4 163.1 L615.8 164.5 L616.1 165.9 L616.5 167.1 L616.9 168.2 L617.2 169.0 L617.6 169.7 L618.0 170.1 L618.4 170.3 L618.8 170.2 L619.1 169.9 L619.5 169.3 L619.9 168.6 L620.2 167.6 L620.6 166.4 L621.0 165.1 L621.4 163.7 L621.8 162.2 L622.1 160.6 L622.5 159.0 L622.9 157.4 L623.2 155.9 L623.6 154.6 L624.0 153.3 L624.4 152.2 L624.8 151.3 L625.1 150.7 L625.5 150.3 L625.9 150.1 L626.2 150.1 L626.6 150.5 L627.0 151.0 L627.4 151.8 L627.8 152.8 L628.1 154.0 L628.5 155.3 L628.9 156.8 L629.2 158.3 L629.6 159.9 L630.0 161.5 L630.4 163.0 L630.8 164.5 L631.1 165.8 L631.5 167.0 L631.9 168.0 L632.2 168.7 L632.6 169.3 L633.0 169.6 L633.4 169.6 L633.8 169.4 L634.1 168.9 L634.5 168.2 L634.9 167.3 L635.2 166.1 L635.6 164.8 L636.0 163.4 L636.4 161.9 L636.8 160.3 L637.1 158.7 L637.5 157.2 L637.9 155.7 L638.2 154.4 L638.6 153.2 L639.0 152.2 L639.4 151.5 L639.8 150.9 L640.1 150.7 L640.5 150.7 L640.9 150.9 L641.2 151.5 L641.6 152.2 L642.0 153.2 L642.4 154.4 L642.8 155.7 L643.1 157.2 L643.5 158.7 L643.9 160.3 L644.2 161.9 L644.6 163.4 L645.0 164.8 L645.4 166.1 L645.8 167.1 L646.1 168.0 L646.5 168.6 L646.9 169.0 L647.2 169.1 L647.6 168.9 L648.0 168.5 L648.4 167.8 L648.8 166.8 L649.1 165.7 L649.5 164.4 L649.9 163.0 L650.2 161.4 L650.6 159.9 L651.0 158.3 L651.4 156.8 L651.8 155.4 L652.1 154.1 L652.5 153.0 L652.9 152.2 L653.2 151.6 L653.6 151.2 L654.0 151.2 L654.4 151.4 L654.8 151.8 L655.1 152.6 L655.5 153.6 L655.9 154.7 L656.2 156.1 L656.6 157.6 L657.0 159.1 L657.4 160.7 L657.8 162.2 L658.1 163.7 L658.5 165.0 L658.9 166.2 L659.2 167.2 L659.6 168.0 L660.0 168.4 L660.4 168.6 L660.8 168.5 L661.1 168.2 L661.5 167.5 L661.9 166.6 L662.2 165.5 L662.6 164.2 L663.0 162.8 L663.4 161.3 L663.8 159.7 L664.1 158.2 L664.5 156.7 L664.9 155.3 L665.2 154.1 L665.6 153.1 L666.0 152.3 L666.4 151.8 L666.8 151.6 L667.1 151.7 L667.5 152.0 L667.9 152.7 L668.2 153.6 L668.6 154.7 L669.0 156.0 L669.4 157.4 L669.8 159.0 L670.1 160.5 L670.5 162.1 L670.9 163.5 L671.2 164.9 L671.6 166.1 L672.0 167.0 L672.4 167.7 L672.8 168.1 L673.1 168.2 L673.5 168.1 L673.9 167.6 L674.2 166.9 L674.6 165.9 L675.0 164.7 L675.4 163.3 L675.8 161.8 L676.1 160.2 L676.5 158.7 L676.9 157.2 L677.2 155.8 L677.6 154.5 L678.0 153.5 L678.4 152.7 L678.8 152.2 L679.1 151.9 L679.5 152.0 L679.9 152.4 L680.2 153.1 L680.6 154.0 L681.0 155.2 L681.4 156.5 L681.8 158.0 L682.1 159.5 L682.5 161.1 L682.9 162.6 L683.2 164.0 L683.6 165.3 L684.0 166.3 L684.4 167.1 L684.8 167.7 L685.1 167.9 L685.5 167.8 L685.9 167.4 L686.2 166.7 L686.6 165.8 L687.0 164.6 L687.4 163.2 L687.8 161.7 L688.1 160.2 L688.5 158.6 L688.9 157.1 L689.2 155.8 L689.6 154.5 L690.0 153.6 L690.4 152.8 L690.8 152.4 L691.1 152.3 L691.5 152.5 L691.9 153.0 L692.2 153.7 L692.6 154.8 L693.0 156.0 L693.4 157.5 L693.8 159.0 L694.1 160.6 L694.5 162.1 L694.9 163.5 L695.2 164.8 L695.6 165.9 L696.0 166.8 L696.4 167.3 L696.8 167.6 L697.1 167.5 L697.5 167.1 L697.9 166.4 L698.2 165.4 L698.6 164.3 L699.0 162.9 L699.4 161.4 L699.8 159.8 L700.1 158.3 L700.5 156.8 L700.9 155.5 L701.2 154.3 L701.6 153.5 L702.0 152.9 L702.4 152.6 L702.8 152.6 L703.1 153.0 L703.5 153.7 L703.9 154.6 L704.2 155.8 L704.6 157.2 L705.0 158.7 L705.4 160.2 L705.8 161.8 L706.1 163.2 L706.5 164.6 L706.9 165.7 L707.2 166.5 L707.6 167.1 L708.0 167.3 L708.4 167.2 L708.8 166.8 L709.1 166.0 L709.5 165.0 L709.9 163.8 L710.2 162.4 L710.6 160.9 L711.0 159.3 L711.4 157.8 L711.8 156.4 L712.1 155.1 L712.5 154.1 L712.9 153.3 L713.2 152.9 L713.6 152.8 L714.0 153.1 L714.4 153.6 L714.8 154.5 L715.1 155.6 L715.5 157.0 L715.9 158.4 L716.2 160.0 L716.6 161.5 L717.0 163.0 L717.4 164.3 L717.8 165.4 L718.1 166.3 L718.5 166.8 L718.9 167.1 L719.2 166.9 L719.6 166.5 L720.0 165.7" fill="none" stroke="#3b82f6" stroke-width="1.6"/>
<path d="M420.0 60.0 L423.0 71.7 L426.0 80.9 L429.0 88.4 L432.0 94.6 L435.0 99.8 L438.0 104.2 L441.0 108.0 L444.0 111.4 L447.0 114.3 L450.0 116.9 L453.0 119.2 L456.0 121.3 L459.0 123.2 L462.0 124.9 L465.0 126.4 L468.0 127.9 L471.0 129.2 L474.0 130.4 L477.0 131.5 L480.0 132.5 L483.0 133.5 L486.0 134.4 L489.0 135.2 L492.0 136.0 L495.0 136.7 L498.0 137.4 L501.0 138.1 L504.0 138.7 L507.0 139.3 L510.0 139.8 L513.0 140.4 L516.0 140.9 L519.0 141.3 L522.0 141.8 L525.0 142.2 L528.0 142.6 L531.0 143.0 L534.0 143.4 L537.0 143.7 L540.0 144.1 L543.0 144.4 L546.0 144.7 L549.0 145.0 L552.0 145.3 L555.0 145.6 L558.0 145.9 L561.0 146.1 L564.0 146.4 L567.0 146.6 L570.0 146.8 L573.0 147.1 L576.0 147.3 L579.0 147.5 L582.0 147.7 L585.0 147.9 L588.0 148.1 L591.0 148.3 L594.0 148.4 L597.0 148.6 L600.0 148.8 L603.0 149.0 L606.0 149.1 L609.0 149.3 L612.0 149.4 L615.0 149.6 L618.0 149.7 L621.0 149.8 L624.0 150.0 L627.0 150.1 L630.0 150.2 L633.0 150.4 L636.0 150.5 L639.0 150.6 L642.0 150.7 L645.0 150.8 L648.0 150.9 L651.0 151.0 L654.0 151.1 L657.0 151.2 L660.0 151.3 L663.0 151.4 L666.0 151.5 L669.0 151.6 L672.0 151.7 L675.0 151.8 L678.0 151.9 L681.0 152.0 L684.0 152.1 L687.0 152.2 L690.0 152.2 L693.0 152.3 L696.0 152.4 L699.0 152.5 L702.0 152.5 L705.0 152.6 L708.0 152.7 L711.0 152.8 L714.0 152.8 L717.0 152.9 L720.0 153.0" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4 3"/>
<text x="570.0" y="290" text-anchor="middle" font-size="12" fill="currentColor" fill-opacity=".8">envelope ∝ 1/(t + α); sketch, not to scale</text>
</svg>
</div>

**Figure 2** Sketches of the solution families: (a) the real solutions $u = n\sqrt{3}/(t+\alpha)$ decay to zero for finite $n$; (b) oscillatory solutions with a decaying $1/(t+\alpha)$ envelope. Both are generated in code by `papers/code/navier_stokes_figures.py` and are illustrative sketches rather than numerical solutions.

## Where to next
In the final step of the proof, I showed the solution was the simplest resolution to the governing equations following the conjecture posed in the Millennium Problem. In this paper I solved the Navier-Stokes equations as presented in the original article. It was often believed that it was one of the most difficult problems the industry faced this century. However, by appreciating other attempts up until this point as failed attempts though providing a great contribution to scientific development, I independently showed how my results rose over the universal industry. And though the solution I presented here did not come with the intention of receiving the reward alone, I believe the problem lies in part concerning how problems and questions in mathematics and physics can be resolved using regular intuition, logic, and the fundamental facts we know about the world. Have all factors been considered and if not considered, why weren’t they considered and what does that mean for the future? Is the issue we are trying to solve even possible for computers? There is little doubt that the equations governing fluid flow, such as the one here, could have probably been tackled using other methods (by applying logical fallacies and thus not solving the conjecture nor the fundamental problem in complete terms, as I have done). Would your results have been unique, smooth, and valid in $\mathbb{R}^{3}\ \forall\ \text{time}$ as I have shown here? And of course, check your steps after every step! It is of vital importance that we are apply the appropriate step corrections.

During the presentation of my thesis defence, my good professor and moderator had asked me a question similar to the one that follows this sentence: “Waqas, are your results unique?” Reflecting on it now, the question was a simple one but why did I leave the final presentation room feeling defeated? I didn’t have the answer then, and it never occurred to me that the conjecture in <sup>[3]</sup> had stifled everyone so much to the point that many didn’t even try to attempt the conjecture despite the £1m prize and the flawed assumptions. And even though I may well be justified in my guilt and self-pity in my successful defence, I now only appreciate the questions I faced even more so when I decided to get around to reading the conjecture on a few days before I wrote this. Shortly after, I trialled various techniques before I wrote my solutions ahead of it being approved. But did the supervisors know that I will end up being the only candidate across the whole fluids community capable of writing an award-winning paper? Why did I feel that I have and still have nothing note-worthy to contribute even to this day? It is true that some things we can never come to know, despite being racially targeted by public and private bodies within the governance, however, we may know with certainty that, the non-linear set of partial differential equations were solved analytically and in their full form against all the conditions of conjecture A in paper <sup>[4]</sup>.

## The End – ?//Error
I don’t doubt that at the heart of all problems lies an inability or an intellectual handicap on the reader but also in part lies the faith one places on artificial systems designed to favour some groups over others. Thus, loosely speaking one can say at the core of the problem lies the question – what is the writer telling us about how they are describing a natural process?

Please note the solutions to the governing equations or separately the NS equations are not the only solutions to the problem, and neither do they indicate time is infinite in $\mathbb{R}^{3}$. And though the proof provided here gives real value roots we have explored imaginary solutions. The fundamental equations contain many unknowns, and higher dimensions were not factored in since we cannot realistically understand more than 3 dimensions. It is still unknown, and cannot be verified computationally, whether the resulting equations can even be used to model the exact behaviour of fluid motion though we cannot deny it provides a reasonable approximation when comparing to experimental results. The scientific method is at least, in these moments in history a reasonable bases for verifying (objectively) some of world in motion. But science, intuition and mathematics must be rigorously re-analysed and reviewed for us to continue advancing a truly fascinating endeavour for those who wish to pursue a career in lifelong education. And so, where does that leave the field? What’s next for your investigation? If it is easy to check, as I have done here, that the solution provided is correct, it must also be easy to solve the problem within current computational limitations <sup>[5]</sup>. This, by virtue of the results from this paper, indeed also speaks directly to the $\text{P vs NP}$ *problem* for which the results presented in the summary have also called out and solved, see the **Proof Summary**.

## Final Remarks
I, the author of this paper, have not created this material nor have I shared the results across the web (i.e. [SGS](https://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutionshttps://www.youtube.com/@S.G.Solutions)) for the purposes of anything else but to solve a problematic conjecture posed by the Clay Institute. Since all other solutions in the field often involve unstable solutions and computational breakdowns, particularly at the limit “$lim(t)$“, my results quite clearly go beyond those limitations. Finally, this paper provides a mathematical proof spanning across multiple disciplines involving logic, computation, physics, (geophysical)fluid dynamics, the environmental sciences among many other fields including transportation, interstellar cloud formation, planetary orbits, gravity, and many other functions.

I started writing these solutions in February despite a vow to never be sucked into the field again. But for the reasons explained, I somehow found myself obliged to finish this work in the hope that it would continue pushing the academic rigour the industry requires to solve critical issues within the industry. And by extension of perceived problems from real and imaginary solutions this work had also been extended in rotating double-diffusive convection for which I have also published content through smooth global solutions.

## Notes

1. [Navier-Stokes Equation - Clay Mathematics Institute](https://www.claymath.org/millennium/navier-stokes-equation/)
2. [Navier-Stokes Equation - Clay Mathematics Institute](https://www.claymath.org/millennium/navier-stokes-equation/)
3. [P vs NP - Clay Mathematics Institute](https://www.claymath.org/millennium/p-vs-np/)
4. [P vs NP - Clay Mathematics Institute](https://www.claymath.org/millennium/p-vs-np/)
5. [P vs NP - Clay Mathematics Institute](https://www.claymath.org/millennium/p-vs-np/)
