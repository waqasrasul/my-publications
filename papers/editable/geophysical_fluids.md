Internal wave attractors
Waqas Rasul
December, 2026
Abstract
When internal waves are confined within a certain geometry, its wave path, in the form of webs
of characteristics, can form a closed orbit, known as an internal wave attractor. Along this, wave
energy is carried along by its characteristics, and its construction can be considered similar to the
classical billiard problem, where its ray path obeys the specular law of reflection, see Appendix A,
Figure 12. The spatial structure of an internal wave attractor is governed by a hyperbolic equation
in a confined domain of uniformly stratified fluid and its characteristic web can be drawn by the
iteration of a two-parameter map upon which, its solution vanishes at the boundary. The main
part of this paper is focused on [10] and [9]. The aim is to analyse the behaviour of an internal
wave attractor in a simplified domain, namely, the parabolic basin.

1

Introduction

The analysis of internal gravity waves is usually conducted in the context of simplified set-ups in which
three-dimensional, non-linear scenarios are simplified to two-dimensional set ups. By doing this we can
gain qualitative similarities for the real situations as opposed to quantitative which only exists for a
limited amount of cases [7]. Some of the early work includes [15] in which trapped modes in a rotating
fluid were studied. A trapped mode is localised solution in a fixed fluid structure. These modes form
an infinite set of degenerate modes and the rays converge to a closed path. In [10], the paper which
this report is largely based upon, considers the effects of internal gravity waves which lead to focusing.
By focusing, it is meant that the wave rays in a fluid reflect off a given boundary which form a closed,
localised, motion. The main aim of this report is to understand the limiting behaviour of a wave
attractor in a parabolic basin in the form of replicating the Lyapunov exponents and Poincaré plots
as conducted in [10].
We begin by overviewing some of the basic theory of internal waves and deduce the governing
equation for which we solve in a closed domain. We show a specific example where we can solve
analytically in Section 2.2, and then introduce a more general method for any particular domain, in
Section 3.1. We finally introduce the main example considered in this paper, the parabolic basin, in
Section 3.2, and introduce a two parameter map for which we can iterate two produce a closed ray
convergence.

1.1

A wave attractor experiment

Internal gravity waves propagating in a tank with one sloping side wall filled with a uniformly stratified
fluid are found to cause internal wave rays in the fluid to become focused or defocused. This is as a
consequence of following multiple reflections from these rays off a boundary. The waves follow specific
closed orbits, forming what is now known as the wave attractor, whose location is specified only by
its frequency. One of the most well known experiments was conducted by [12] where the existence of
an internal wave attractor was confirmed. The experiment included filling a tank with a uniformly
stratified fluid with one sloping side wall. The tank was vibrated at different frequencies and after
1

MATH5458M

201079768

approximately 300 oscillation periods, the wave motion resulted in closed localised motion, known as
the internal-wave attractor. This was made visible by the dye-lines, as can be seen in Figure 1.

Figure 1: A side view of a trapezoidal tank showing the displacement of dye lines from the initial
position. The closed rectangular loop which forms the wave attractor is made visible by the dye lines.
This loop is the closed orbit formed by the reflection of internal wave rays off the boundary of the
domain. This Figure is taken from [12].

1.2

Geophysical relevance

The existence of internal wave attractors in uniformly stratified and rotating fluids has been observed
in experiments and field observations in a small lake, see [5]. It is suggested by [11] that its presence
could be the cause of inertial oscillations in the ocean, and can have applications in the atmosphere, as
well as stars and planets [14]. This is because attractors localise energy, which contribute to mixing,
and drive mean flows. As a consequence of this, it can also have applications in turbomachinery [9].
Wave attractors not only appear in closed domains, but can also appear in half open domains. In this
way, [3] studied the response of baroclinic signals on a continental slope.

2

Internal gravity waves

In many geophysical fluid flows, variations in density will change according to the vertical scale height.
Such flows can be defined as stratified in the direction of gravity. In the ocean, for example, fluctuations
in both heat and salt levels directly affect density. Since saltier and cooler fluids are denser, the flux
of both saline and fresh water create momentum as the denser fluid sinks below the less dense fluid.
When speaking about stratification in density, we can also think of the Earth’s angular momentum
field as stratified since, due to the rotation of the Earth, even in the absence of density stratification,
oceanic flows would still have momentum. This report we will read into linearised, inviscid solutions
where we can derive analytical and numerical results, in symmetric domains such as the parabolic
basin.
When modelling the real ocean, it would not be a good approximation to solve a 2-dimensional
model analytically because we would need to account for gravitational and Coriolis mechanisms so,
we could only approximate the 3-dimensional problem. The inability to solve this analytically is
largely due to nonlinear effects that arise in the model equations. The aim here is to try and gain

2

MATH5458M

201079768

an understanding in a simplified set-up before considering, or drawing any comparisons to the real
oceanic case.

2.1

Derivation of governing equations in 2D

We begin by considering a fluid initially at rest in a stably stratified medium with density ρ = ρ0 (z)
assumed in hydrostatic balance dp0 /dz = −gρ0 . The density in the ocean varies slightly around some
mean state, ρ̄, and ρ = ρ̄ + ρ0 (x, z, t) where ρ0 is the variation and ρ0  ρ̄. Using the fact that the
ocean slightly varies in density we can make the Boussinesq approximation which states the density
differences are only needed when multiplied by gravity. So, in a Boussinesq fluid, we have the following
equations for momentum conservation, incompressibility, and mass conservation
Du
= −∇p − ρgez ,
Dt
∇ · u = 0,
Dρ
= 0,
Dt

(1)

ρ̄

(2)
(3)

which is system of five equations in two dimensions with gravity acting negatively in the vertical
direction [6].
Since we are investigating wave attractors in an incompressible fluid such as that of the ocean, it
is most reasonable to approximate the flow as incompressible. Thus, we shall assume the density of a
fluid parcel remains constant, Dρ/Dt = 0, and so, from conservation of mass, deduce the constraint
∇ · u = 0. If we perturb this parcel of fluid vertically by δ(t) from z = z∗ being the initial position
and assume δ(t) to be small, then we can derive the following equation of motion
ρ0

d2 δ
dP0
= −gρ0 (z∗ ) −
dt2
dz

.

(4)

z∗ +δ

After Taylor expanding about the perturbed state and cancelling where necessary we obtain an equation
describing harmonic motion for stably stratified fluid, dρ0 /dz < 0,


dP0
d2 δ
−1
≈ gρ0 (z∗ )
,
(5)
dt2
dz
z∗ +δ
and the buoyancy (Brunt-Väisälä) frequency
r
N=

−gρ−1
0

dρ0
.
dz

(6)

Next, we aim to derive, from the Boussinesq equations (1)–(3), a linearised set of equations by
considering a basic state and applying a disturbance. By basic state we mean that the fluid is at
rest such that velocity u = 0, pressure p = p0 (z), and density ρ = ρ0 (z) which we perturb by taking
u = 0+u0 , ρ = ρ0 (z)+ρ0 , p = p0 (z)+p0 . Here, primes indicate a small perturbation. Upon substituting
the perturbed states into (1)–(3) and retaining only leading order balances we obtain
∂p
∂u
=− ,
∂t
∂x
∂w
∂p
=−
+ b,
∂t
∂z
∂u ∂w
+
= 0,
∂x
∂z
∂b
+ wN 2 = 0,
∂t
3

(7)
(8)
(9)
(10)

MATH5458M

201079768

where primes have been dropped for convenience and b = −gρ/ρ̄. Because of the constraint (9), we
can introduce the streamfunction
u=−

∂ψ
,
∂z

w=

∂ψ
.
∂x

By seeking single-frequency solutions of the form, as stated in [9],
ψ = Ψ(x, z)e−iωt ,
p = −iωΠ(x, z)e

−iωt

−iωt

b = B(x, z)e

(11)
,

,

(12)
(13)

and substituting (13) into (10) we obtain b = −iwN 2 /ω. Similarly, if we now substitute into (7) and
(8) and cancel where necessary, we respectively obtain
∂Π
∂Ψ
=
,
∂z
∂x
 2

N − ω 2 ∂Ψ
∂Π
=
.
2
ω
∂x
∂z

(14)
(15)

∂
∂
Taking ∂z
(14) and ∂x
(15), then subtracting these results, we obtain a single equation for the streamfunction field,
 2

∂2Ψ
N − ω 2 ∂Ψ2
−
= 0.
(16)
∂z 2
ω2
∂x2

By considering a continuously stratified fluid, we take N as a constant. Assuming a plane wave solution
of the form Ψ = ei(kx+mz) , then, upon substitution we obtain
 2

N − ω2
m2 −
k 2 = 0,
ω2
k2
ω2
= 2
,
=⇒
2
N
k + m2
which is the dispersion relation, and we can use the identity k = κ(cos α, sin α) to show the wave
frequency to be dependent solely on its angle α. Using this identity we can determine that w/N 2 =
cos2 α. We can also verify that the group and phase velocities move perpendicular by noting
cg · cp =

mN
ω
(m, −k) · 2 k = 0.
3
κ
κ

We can obtain a more standard form of (16) through non-dimensionalising the spatial variables
by x = LX, z = DZ. Here, L is half of the basin width and D provides a stretching of the vertical
coordinate and is defined to be [9]
D= √

ωL
.
N 2 − ω2

After substitution, we obtain the wave equation
∂2Ψ
∂2Ψ
−
= 0,
2
∂Z
∂X 2

(17)

which is governed purely in terms of its spatial structure. The above is solved with the no-penetration
condition along the boundary (basin wall), δS, where
Ψ = 0 at Z = 0, −τ h(X).
4

(18)

MATH5458M

201079768

h(X) represents the shape of the domain after non-dimensionalisation, with −1 ≤ X ≤ 1. At the ends
of the basin h(±1) = 0, for a symmetric domain like the rectangle and parabolic basin discussed in
Section 2.2 and 3.2. The depth, τ is defined as the scaled aspect aspect ratio which we define by taking
the basin’s deepest point, H0 , over the non-dimensional depth given as
√
N 2 − ω2
H0
=
.
(19)
L
ω
When including Earth’s rotating effects, the Coriolis frequency, f , generalises (19) to become [10]
s
H0
N 2 − ω2
.
(20)
=
L
ω2 − f 2
The depth changes for different values of frequency, ω. Equation (17) is different to the familiar form
of the wave equation whose future behaviour is dependent on time. But, in the present situation,
(17) determines the streamfunction’s spatial structure, i.e. in terms of X, Y , which we solve in some
domain of choosing. In the next section we will see this solved in a rectangular domain.

2.2

Explicit solution in rectangle

When working in a rectangular domain, the solution to the hyperbolic equation (17) can be solved
by introducing a separable solution of the form ψ = F (X)G(Z) = F G. If we define the domain
simply as −1 ≤ X ≤ 1 and −τ ≤ Z ≤ 0, in which we will fill with a uniformly stratified fluid, and
non-dimensionalise our spatial variables as X 0 = (X + 1)/2 and Z 0 = Z/τ we find the solution to the
wave equation (17),
Ψ=

∞ X
∞
X

Am,n sin nπX 0 sin mπZ 0 ,

(21)

m=1 m=1

for non-zero integers n, m and constant Am,n determined through the boundary conditions 18, and
provided that τ = 2m/n.
The rectangle is one of a few cases where we can use analytical methods but others, where these
approaches have been obtained, are the circle [1], triangle [4] and the square [2]. However, given an
arbitrary domain, an effective method aimed at finding meaningful solutions whereby we can predict
the general shape of the hyperbolic equation (17) in any domain shape [16], is discussed in Section 3.1.

Figure 2: Streamfunction: n = 3, m = 1 and τ = 2/3. Contour plot generated in matlab using code
found in Appendix B.1

5

MATH5458M

201079768

3

Solutions in an arbitrary domain

3.1

Characteristics

For (17) there are two families of characteristic curves, X − Z = c1 (leftward moving) and X + Z = c2
(rightward moving) for the real variables X, Z and constants c1 , c2 . We have the general solution
Ψ = f (X − Z) + g(X + Z)

(22)

for arbitrary functions f and g given that the fluid is confined within the domain. At the boundary of
the domain, δS, we require the streamfunction to vanish, Ψ = 0. By this, we can infer, for a particular
characteristic at an arbitrary boundary point,
−g(c2 ) = f (c1 ).

(23)

So, the two characteristics reflect. If we then trace the characteristics in a particular direction we find
that it is only necessary to prescribe the pressure at a single point along the boundary. This could be
understood by following the characteristic, say X − Z = c3 , which gives f (c3 ) = −g(c2 ) but, from (23),
we deduce that f (c1 ) = f (c3 ). This procedure is carried forward for every point along the boundary
and similarly for the function g, and in turn it is concluded that the functions are invariant along every
point along the boundary. This leads us on to the ideas of the fundamental interval which is simply
defined as the region between two successive surface intersections [10].
More succinctly, at the surface of the basin, applying the boundary condition (18) yields
Ψ(X, Z) = f (X − Z) − f (X + Z).

(24)

Application of the boundary condition at Z = −τ h(X) provides a functional relationship for f (X)
f (x + τ h(X)) = f (x − τ h(X)),

(25)

and denoting the map of successive surface intersections as S(X0 ) = {Xn , Xn+1 , ...}, for integer n, we
can define the implicit map
Xn+1 − Xn
= sτ h(X̄),
2

(26)

where
X̄ =

Xn+1 + Xn
.
2

(27)

We refer to the map of successive surface intersections from the characteristics as the web belonging
to X0 . For (26), s = ±1 determines whether the map (26) is either a rightward (+) or leftward (−)
propagating characteristic. Using X̄ in (25) shows f to be invariant under the implicit map (26),




Xn+1 + Xn
Xn+1 − Xn
Xn+1 + Xn
Xn+1 − Xn
+
=f
−
,
(28)
f
2
2
2
2
=⇒ f (Xn+1 ) = f (Xn ).

(29)

Before moving on, it must be noted, when referring to characteristics as having motion we must
consider the fact that (17) indicates no real motion and simply explains its spatial structure, so no
real movement of the fluid actually occurs.

6

MATH5458M

3.2

201079768

Parabolic basin

In this section we describe the method of [10] for a parabolic basin, for which we define an explicit
two-parameter map. Among others, include the rectangle, and the ellipse, also covered in [10]. This is
one of a few simplified topographies where such explicit relations can be made. Iteration of this map
will allow us to understand the behaviour of wave attractors by their surface intersections in a simple
domain. Finally, it should be noted that, in this simplified set-up, the depth value will be restricted
to τ ≤ 1 for simplicity. For higher values of τ one must create another map since characteristics may
not reflect from the bottom at most twice before reaching the surface. For 0.5 ≤ τ ≤ 1 characteristics
will reflect at most twice before reaching the surface.
3.2.1

An explicit bi-modal map for the parabolic basin

We begin by defining the non-dimensional topography as
h(X) = τ (1 − X 2 ),
and substituting into (26), with (27) in mind, we find the roots
r
1
4Xn
1
+ 2 2 + 4.
Xn+1 = −(Xn + ) ±
sτ
sτ
s τ

(30)

(31)

This gives an explicit map for rightward (s = +1) and leftward (s = −1) propagating characteristics.
For s = +1 we require Xn+1 > Xn and for s = −1 we require Xn+1 < Xn . For each root let’s define
Xr,l (x) ≡ Xn+1 (Xn ) and x ≡ Xn . So, the explicit map (31) is now
r
1
4x
1
Xr (x) = −x − +
+ 4 + 2,
(32)
τ
τ
τ
r
1
4x
1
Xl (x) = −x + − −
+ 4 + 2 ≡ −Xr (−x),
(33)
τ
τ
τ
with Xl (x) ≡ −Xr (−x) true for symmetric domains like the parabolic basin or rectangle. The forward
map is straightforward for a subcritical domain (see Figure 3) since the characteristics are attracted by
the two ends of the basin. For the supercritical case the corners no longer act as fixed points, except
when
r
1
−4
1
2
Xl (1) = −1 + − −
+ 4 + 2 = − 3 ≡ xs .
(34)
τ
τ
τ
τ
So, for x < xs we can use the map (32)–(33) for which characteristics will lie within the domain. But,
for x > xs , Xr will be defined by two pre-images since its surface intersection lies outside the domain.
[10] adds these pre-images to obtain an explicit relation,
Y (x) =

2
− x − 2Xr (x).
τ

(35)

The critical characteristic divides an up-slope region where the bottom is supercritical from a downslope region where it is subcritical. Its intersection with the bottom is
xc =

3
− τ.
4τ

(36)

The critical points are used to calculate the fundamental intervals [9]. For (35), xc is a fixed point. and
any reflection along this will reflect back along the same ray. Reflection for rightward, and leftward,
characteristics result in sign changes of s, so for a rightward map, reflection results in switching to the

7

MATH5458M

201079768

leftward mode. Likewise, for an initial leftward map, reflection results in switching to the rightward
map. The two parameter map for a supercritical topography is defined as

(Xr (x), s),
if s = +1, −1 ≤ x ≤ xs



(Y (x), −s),
if s = +1, xs ≤ x ≤ 1
T(x, s) =
.
(37)
(−X
(−x),
s),
if s = −1, −xs ≤ x ≤ 1

r


(−Y (−x), −s), if s = −1, −1 ≤ x ≤ −xs
By iterating this map in both forward (n > 0) and backward (n < 0) directions we are able to produce
the bifurcation and Lyapunov diagrams. We can start the iteration in a forward (backward) direction,
where n > 0 (n < 0) corresponds to the initial direction s0 = +1 (−1).
If we start in an initial rightward mode, s0 = +1, we continue in the rightward mode until an
x ∈ [xs , 1) has been obtained, upon which we shift to the leftward mode. To shift back, an x ∈ (−1, −xs ]
must be obtained. The rightward modes refer to the two upper curves in Figure 4, where sign changes
occur between xs ≤ x ≤ 1. Likewise, the leftward mode is shown as the two lower curves, where sign
changes occur for −xs ≤ x ≤ 1.

Figure 3: Map of successive surface intersections for the subcritical case, τ < 0.5. x0 = 0.8 for the
upper curve Xr (x) and −Xr (−x). It is said to be subcritical since the topography makes an angle with
the horizontal which is less than 45°. This is in contrast to the supercritical case where the waves do
not approach the corners, instead bouncing around the basin, and, in certain cases, approach a limit
cycle. Here, the corners x = ±1 act as fixed points where the rightward moving characteristics (above
curve) and leftward moving (below curve) are attracted to +1 (−1). In other words, the fixed points
are attractors.

8

MATH5458M

201079768

Figure 4: Bi-modal map (37) showing a series of successive surface reflections. The map stays in the
rightward mode (upper curves) until x ∈ [xs , 1) where it shifts to the leftward mode (lower curves).
Here, τ = 0.7, x0 = −0.99 for n ∈ {0, 1, 2, 3}. The code in Appendix B.2 can be ammended to obtain
this, where we only plot for an initially rightward moving characteristic.

3.3

Constructing the web

The set of successive surface intersection S(x0 ) = {..., x−2 , x−1 , x0 , x1 , x2 , ...}, given an initial value
x0 , can be used to construct Figure 5 by forward and backward iteration of (37). The limit cycle
approached here, is considered as the attractor which can be identified according to the number of
surface intersections it has. In this way, the approach toward the limit cycle can be further elaborated
in Figures 6 and 7.

Figure 5: Example of a web in a parabolic basin constructed through iteration of the map, where the
characteristics contract onto a limit cycle as produced by [10]. Solid (dashed) lines indicate initially
rightward (leftward) moving characteristics. An initial value of x0 = 0.15 is used with τ = 0.9. The
arrows indicate which direction the attactor is moving.
9

MATH5458M

201079768

Figure 6: A direct iteration of the map depicting the approach toward the limit cycle for a sequence of
successive surface intersections. This is defined as a 2-cycle and is constructed for τ = 0.9, x0 = 0.15,
corresponding to Figure 5. It shows that, regardless of initial direction, both characteristics approach
the same limit cycle. Dashed (solid) lines indicate initial rightward (leftward) moving characteristics,
likewise for Figure 7.

Figure 7: Another limit cycle constructed through direct iteration of the map showing the case of
a 3-cycle. Both initial leftward, and initial rightward, characteristics approach their own, separate,
attractors. Here, τ = 0.72, and x0 = 0.

10

MATH5458M

3.4

201079768

Poincaré plots

When referring to the period, we mean how many times the ray bounces off the basin before returning
to its position at the surface, to some degree of accuracy. Since the wave rays might not reach the
exact same position, it is a good idea to have a degree of precision here. The limit cycles (attractors)
occur as a result of the same point being visited periodically and we can summarise these by their
limiting characteristics through a Poincaré plot. For an initial rightward moving characteristic, we can
iterate the map (37) for a large amount of times, following the code in Appendix B.3, for a range of
depth values 0.5 ≤ τ ≤ 1. For τ < 0.5, we have the subcritical case, where the corners of the basin act
as the attractor, see Figure 3. Waves whose frequency equate to the depth value, τ , will end up being
drawn in from around the basin to form part of the attractor.
For an initially rightward moving characteristic s0 = +1, we iterate the map (37) for a large number
of times to create Figures 8 and 9, showing that the surface reflections can be given by a limiting set,
consisting of the same points being returned periodically. The result of the explosive regions (windows)
shows a complex relationship between the parameter τ and the period of the attractor, where simple
period regions are followed by explosive tangent bifurcations, then upon returning to constant period
attractors. Upon observing Figure 8 one may assume these high-period windows to be chaotic, with
no order. But, by enlarging a certain region, Figure 9, we see at a smaller scale, there being similar
behaviour in high and low period regions. It is implied from [9] that these explosive windows are in
fact wave attractors, but with high, indefinite period. We will understand this logic more by examining
the Lyapunov exponents.

Figure 8: A Poincaré plot with 1600 τ values used for an initial rightward moving characteristic. Also,
1100 iterations used, and plotting the last 200 points with initial condition x0 = 0.123456789

11

MATH5458M

201079768

Figure 9: Another Poincaré plot, but this time using 1200 τ values to cover the range 2/3 ≤ τ ≤
√
5 − 3/2. The code used 800 iterations, and plotted the last 200 iterations with inital condition
x0 = 0.123456789

3.5

Lyapunov exponent

Figures 8 and 9 at first glance seem to display characteristics of chaotic behaviour similar to the
logistic map. However, we can examine the behaviour of the map for varying values of the parameter
τ , by examining the Lyapunov exponents which measures the overall convergence or divergence of
neighbouring characteristics. Here, we will look at the Lyapunov exponent λ+ , for initially rightward
moving characteristics. The counterpart λ− , can also be obtained for initially leftward moving, but
the behaviour is very similar and so is omitted. The code in Appendix B.4 is annotated in detail and
can be amended to verify this.
We define the Lyapunov exponent, λ+ , as
N −1

1 X
dT1 (xn , sn )
ln
,
N →∞ N
dx
n=0

λ+ = lim

(38)

where T1 (xn , sn ) defines iteration of the map (37) for the nth iterates, and n > 0 corresponds to an
initial rightward moving characteristic, s0 = +1. It should be noted that the same Lyapunov exponent
will be obtained regardless of the initial condition, even though it is, in essence, a function of x0 . Chaos
is associated with positive values, and we see that, in the case of the parabolic basin, it is always less
than zero.
Figures 10 and 11 show the Lyapunov exponents and its enlargement from which we can draw
comparisons with Figures 8 and 9. For example, in regions where the period of the attractor is
relatively large, the corresponding region in the Lyapunov exponent is almost zero but never positive.
In regions where the attractor period is two, for τ approximately greater than 0.875, we see very small
Lyapunov values. So, the exponents show relatively strong attractions
√ for low period regions since it is
more negative. Similarly, for Figure 9, over the range 2/3 ≤ τ ≤ 5 − 3/2 when the period is six, for
example, the associated Lyapunov exponent decreases to around −0.5, showing the same attraction
for relatively low-period regions, corresponding to its Poincaré plot, Figure 9. Essentially, this is the

12

MATH5458M

201079768

self-similarity of the Lyapunov exponents, which brings the idea that complicated wave attractors of
indefinite period exists within the non-chaotic windows seen in Section 3.4.

Figure 10: Lyapunov exponent for x0 = 0.12345. Here, 5000 iterations are used and τ is incremented
by 1/100000. The code used to generate the Lyapunov exponents can be found in Appendix B.4.

Figure 11: Enlargement of 10 between 2/3 ≤ τ ≤
self similar nature of the Lyapunov exponent.

√

13

5 − 3/2, corresponding to Figure 9. It shows the

MATH5458M

4

201079768

Conclusion

The main emphasis of this report was to investigate the limiting behaviour of characteristics through
Poincaré sections (bifurcation diagrams) and computing the Lyapunov exponents. However, it is noted
in [10] that these methods may not be the best when trying to gain information about entire webs
of characteristics. Firstly, Poincaré sections, like that of Figures 8 and 9 only give information about
the asymptotic part of the limit cycle. Second, the Lyapunov exponents are computed for one initial
value. Although the case studied here, the computed exponents were the same regardless of the initial
condition used, we should still take this into account when considering more general cases. A method
suggested to gain more information for the whole x0 –τ plane is to use integral measures, in the form
of the sum of iterates.
Stationary, internal waves can be considered similar to oscillating, surface-gravity waves in an enclosed basin where we can describe them in terms of resonance [13]. In the context of ray tracing,
resonance is a situation where, given a point along an interval, a wave ray would return to its initial
point after following the wave ray along the basin. The wave attractor arises by following waves,
described by their ray path whose mathematical description is understood through means of characteristics. When following the wave rays as they reflect off the boundaries by iterating the bi-modal
map (37), the limiting orbits constitute the wave attractor. Where the attractor occurs in a closed
system is largely dependent on the parameter τ , introduced in Section 2.1, and, in two dimensions,
occurs for waves of any frequency [9]. When observing the Lyapunov exponents of the bi-modal map,
the outcome indicates non-chaotic behaviour since the values are less than zero, and its self-similarity
compared with the Poincaré plots, indicate wave attractors at a much smaller scale.
Finally, the existence of other solutions for which wave attractors exist, in non-symmetrical domains
as well as three-dimensional spherical geometries have been studied. For example, [8] conducted an
experiment in a parabloidal tank and concluded ray tracing as being a useful tool in the prediction
of wave patterns. In a separate experiment, these patterns were found to focus into a wave attractor.
The study of wave attractors is not only an interesting research topic into its geometrical insights but
is also observed in nature, and has a wide range of applications including understanding oscillations
in the Eart’s liquid core and the stability of a spinning spacecraft filled with fluid [12].

References
[1] Victor Barcilon. Axi-symmetric inertial oscillations of a rotating ring of fluid. Mathematika, 15
(1):93–102, 1968. doi: 10.1112/S0025579300002436.
[2] D. Bourgin and R. Duffin. The Dirichlet problem for the vibrating string equation. 45:851–859,
10 1939.
[3] Sybren Drijfhout and Leo R. M. Maas. Impact of channel geometry and rotation on the
trapping of internal tides. Journal of Physical Oceanography, 37(11):2740–2763, 2007. doi:
10.1175/2007JPO3586.1. URL https://doi.org/10.1175/2007JPO3586.1.
[4] Joel N Franklin. Axisymmetric inertial oscillations of a rotating fluid. Journal of Mathematical Analysis and Applications, 39(3):742 – 760, 1972. ISSN 0022-247X. doi: https://doi.org/
10.1016/0022-247X(72)90195-3. URL http://www.sciencedirect.com/science/article/pii/
0022247X72901953.
[5] P. D. Fricker and H. M. Nepf. Bathymetry, stratification, and internal seiche structure. Journal of
Geophysical Research: Oceans, 105(C6):14237–14251. doi: 10.1029/2000JC900060. URL https:
//agupubs.onlinelibrary.wiley.com/doi/abs/10.1029/2000JC900060.
[6] Ulbricht H. Paterson, a. r., a first course in fluid dynamics. cambridge et al., cambridge university
press 1983. vii, 528 s., £ 30.00 b h/c. us $ 59.50 (isbn 0 521 254167); £ 12.50 a p/b. us $ 24.95
14

MATH5458M

201079768

(isbn 0 521 2734249). ZAMM - Journal of Applied Mathematics and Mechanics / Zeitschrift
für Angewandte Mathematik und Mechanik, 65(1):48–48. doi: 10.1002/zamm.19850650119. URL
https://onlinelibrary.wiley.com/doi/abs/10.1002/zamm.19850650119.
[7] Jeroen Hazewinkel, Nicolas Grisouard, and Stuart B. Dalziel. Comparison of laboratory and
numerically observed scalar fields of an internal wave attractor. European Journal of Mechanics B/Fluids, 30(1):51 – 56, 2011. ISSN 0997-7546. doi: https://doi.org/10.1016/j.euromechflu.2010.
06.007. URL http://www.sciencedirect.com/science/article/pii/S0997754610000749.
[8] Jeroen Hazewinkel, Leo R. M. Maas, and Stuart B. Dalziel. Tomographic reconstruction of internal
wave patterns in a paraboloid. Experiments in Fluids, 50(2):247–258, Feb 2011. ISSN 1432-1114.
doi: 10.1007/s00348-010-0909-x. URL https://doi.org/10.1007/s00348-010-0909-x.
[9] Leo Maas. Wave attractors: Linear yet nonlinear. 15:2757–2782, 09 2005.
[10] Leo Maas and Frans-Peter Lam. Geometric focusing of internal waves. 300:1 – 41, 10 1995.
[11] Leo R. M. Maas. Wave focusing and ensuing mean flow due to symmetry breaking in rotating
fluids. Journal of Fluid Mechanics, 437:13–28, 2001. doi: 10.1017/S0022112001004074.
[12] Leo R. M. Maas, Dominique Benielli, Joël Sommeria, and Frans-Peter A. Lam. Observation of
an internal wave attractor in a confined, stably stratified fluid. Nature, 388:557–561, 1997. URL
http://dx.doi.org/10.1038/41509.
[13] Matthias Münnich. On the influence of bottom topography on the vertical structure of internal
seiches. PhD thesis, ETH Zurich, 1993. Diss. Naturwiss. ETH Zürich, Nr. 10434, 1993. Ref.: D.
M. Imboden ; Korref.: H. C. Davies.
[14] G. I. Ogilvie and D. N. C. Lin. Tidal dissipation in rotating giant planets. The Astrophysical
Journal, 610(1):477, 2004. URL http://stacks.iop.org/0004-637X/610/i=1/a=477.
[15] K. Stewartson. On trapped oscillations of a rotating fluid in a thin spherical shell. Tellus, 23(6):
506–510. doi: 10.1111/j.2153-3490.1971.tb00598.x. URL https://onlinelibrary.wiley.com/
doi/abs/10.1111/j.2153-3490.1971.tb00598.x.
[16] Arno Swart. Internal waves and the Poincare equation. PhD thesis, 01 2007.

A

θ1

θ2

Figure 12: A ray path approaching a horizontal boundary showing the angle of reflection (blue)
equalling that of incidence (red), known as Snell’s law.

15

MATH5458M

B

Matlab code

B.1

Code used for Figure 2

1

201079768

% Script which plots the streamfuction in a rectangluar domain.

2
3
4

clear;
n = 3; m = 1; tau = 2*m/n;

5
6

X=linspace(-1,1,1000); Y=linspace(-tau,0,1000);

7
8

[x,y] = meshgrid(X,Y);

9
10
11
12

% u velocity function.
u = -((m*pi)/tau)*sin(n*pi*(1 + x)/2).*cos(m*pi*y/tau);
%u = -3*y.ˆ2-3*(x.ˆ2-1);

13
14
15
16

% v velocity function
v = ((n*pi)/2)*cos(n*pi*(1 + x)/2).*sin(m*pi*y/tau);
%v = 6*y.*x;

17
18
19
20

figure
hold on
quiver (x,y,u,v)

21
22
23
24

%stream function
psi = ((m*pi)/tau)*sin(n*pi*(1 + x)/2).*sin(m*pi*y/tau);
%psi = (y.*(y.ˆ2+3*(x.ˆ2-1)));

25
26
27
28

contourf(x, y, psi)
axis([-1 1 -tau 0])
colorbar;

29
30
31

xlabel('$x$', 'interpreter', 'latex')
ylabel('$z$', 'interpreter', 'latex')

B.2
1
2
3
4
5

Code used to create Figures 4, 6 and 7

% This code attempts to create the bimodal map obtained from Geometric
% Focusing of Internal waves by L.R.M. Maas and F.P.A. Lam 1995. This is a
% two parameter map and I attempt to create a graph of succesive surface
% intersections for varying values of tau and the initial conditions xn(1).
% From this code I create Figures 4, 7a, and 7b.

6
7
8

clear;
nmax = 200; halfm = nmax/2;

9
10
11
12

% Predefine vectors sizes for speed.
xn = zeros(1, nmax); xn1 = zeros(1, nmax); xn2 = zeros(1, nmax);
yn = zeros(1, nmax); yn1 = zeros(1, nmax); yn2 = zeros(1, nmax);

13
14
15
16
17
18

% tau is the scaled aspect ratio representing the depth of the basin.
tau = 0.72;
% xs is the value which is mapped onto the right corner of the basin.
xs = 2*((tau)ˆ-1) - 3;
axis([-1 1 -1 1]);

19
20
21

% Set the initial conditions.
xn(1) = 0;

16

MATH5458M

22

201079768

yn(1) = xn(1);

23
24

hold on

25
26
27
28
29

% Choose initial directions. Rightward (leftward) moving corresponds to s=1
% (s1 = -1).
s = 1;
s1 = -1;

30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55

for n = 1:nmax - 1
% IF statement to start the iteration for an initial rightwardly moving
% characterisitc. This essentially tells you which map to alternate to
% once a condition has been met.
if (s > 0 && (-1 <= xn(n) && xn(n) <= xs))
% X(x)
xn(n + 1) = -xn(n) - 1/tau + sqrt(4*xn(n)/tau + 4 + 1/tauˆ2);
s = 1;
elseif (s > 0 && (xs <= xn(n) && xn(n) <= 1))
% Y(x)
xn(n + 1) = 4/tau + xn(n) - 2*sqrt(4*xn(n)/tau + 4 + 1/tauˆ2);
% Once an x value between this range has been found we set s = -1
% to alternate to the lower curve.
s = -1;
elseif (s < 0 && (-xs <= xn(n) && xn(n) <= 1))
% -X(-x)
xn(n + 1) = -xn(n) + 1/tau - sqrt(-4*xn(n)/tau + 4 + 1/tauˆ2);
s = -1;
elseif (s < 0 && (-1 <= xn(n) && xn(n) <= -xs))
% -Y(-x)
xn(n + 1) = xn(n)- 4/tau + 2*sqrt(-4*xn(n)/tau + 4 + 1/tauˆ2);
% Once an x value between this range has been found we set s = 1
% to alternate to the upper curve.
s = 1;
end

56

% We use the same structure for an initial leftward moving
% characterisitcs.
if (s1 > 0 && (-1 <= yn(n) && yn(n) <= xs))
% X(x)
yn(n + 1) = -yn(n) - (1/tau) + sqrt(4*yn(n)/tau + 4 + 1/tauˆ2);
s1 = 1;
elseif (s1 > 0 && (xs <= yn(n) && yn(n) <= 1))
% Y(x)
yn(n + 1) = 4/tau + yn(n) - 2*sqrt(4*yn(n)/tau + 4 + 1/tauˆ2);
s1 = -1;
elseif (s1 < 0 && (-xs <= yn(n) && yn(n) <= 1))
% -X(-x)
yn(n + 1) = -yn(n) + 1/tau - sqrt(-4*yn(n)/tau + 4 + 1/tauˆ2);
s1 = -1;
elseif (s1 < 0 && (-1 <= yn(n) && yn(n) <= -xs))
% -Y(-x)
yn(n + 1) = yn(n) - 4/tau + 2*sqrt(-4*yn(n)/tau + 4 + 1/tauˆ2);
s1 = 1;
end

57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
76

end

77
78
79
80
81

% Create the vectors in order to plot the succesive surface intersections
for j = 1:halfm
xn1(2*j - 1) = xn(j);
xn1(2*j) = xn(j);

82

yn1(2*j - 1) = yn(j);
yn1(2*j) = yn(j);

83
84
85

end

86

17

MATH5458M

87
88
89
90
91

201079768

xn2(1) = 0; xn2(2) = (xn(2));
yn2(1) = 0; yn2(2) = (yn(2));
for j = 2:halfm
xn2(2*j - 1) = xn(j);
xn2(2*j) = xn(j+1);

92

yn2(2*j - 1) = yn(j);
yn2(2*j) = yn(j+1);

93
94
95

end

96
97
98
99
100

% Plot the initially rightward moving.
plot(xn1, xn2, 'red--')
% Plot the initial leftward moving.
plot(yn1, yn2, 'red-')

101
102
103

xlabel(['$ x $'], 'interpreter', 'latex')
ylabel(['$ \mathbf{T}(x,s) $'], 'interpreter', 'latex')

104
105
106
107
108

% Create the range of x values in order to create the bi-modal map so we
% can see the characteristics reflect.
X = linspace(-1, 2/tau - 3, 100); X1 = linspace(-2/tau + 3, 1, 100);
X2 = linspace(2/tau - 3, 1, 100); X3 = linspace(-1, -2/tau + 3, 100);

109
110
111
112
113
114
115
116
117
118
119
120
121
122
123
124
125
126
127

% Plot the bi-modal map
for k = 1:length(X)
% X(x)
x(k) = -X(k) - (1/tau) + sqrt(4*X(k)/tau+ 4 + 1/tauˆ2);
end
for k = 1:length(X1)
% -X(-x)
y(k) = -X1(k) + (1/tau) - sqrt(-4*X1(k)/tau + 4 + 1/tauˆ2);
end
for k = 1:length(X2)
% Y(x)
z(k) = 4/tau + X2(k) - 2*sqrt((4*X2(k))/tau + 4 + 1/tauˆ2);
end
for k = 1:length(X3)
% -Y(-x)
zz(k) = -4/tau + X3(k) + 2*sqrt(-4*X3(k)/tau + 4 + 1/tauˆ2);
end
plot(X, x, 'k', X1, y, 'k', X2, z, 'k', X3, zz, 'k');

128
129
130
131

% Plot line y = x for visual clarity.
k = linspace(-1, 1, 100); l = k;
plot(k, l, 'k')

B.3
1
2
3
4

Code used for Figures 8 and 9

% Surface intersections for parabolic basin over a range of r values (tau
% in notes) in an attempt to produce a poincare plot of surface
% intersections. The aim here is to run for a large amount of iterations
% and plotting only the last 200 iterations.

5
6

clear;

7
8
9
10
11
12

% Number of iterations.
nIterations = 800;
finalits
= 200;
% We use this to plot the last 200 iterations when plotting.
finits
= nIterations - (finalits - 1);

13
14

% Range of tau values of which we want to cover.

18

MATH5458M

15
16

rValues
nPoints

201079768

= linspace(2/3, sqrt(5)-3/2, 1200);
= length(rValues);

17
18
19
20

% Predefine vector lengths.
xn
= zeros(1, nIterations);
xs
= zeros(1, nPoints);

21
22
23

% s = 1 starts off the rightward moving characteristics.
s
= 1;

24
25
26
27
28
29

% Now run the code over the length tau values and plot.
hold on
for k = 1:nPoints
xn(1)
= 0.123456789;
xs(k)
= 2*((rValues(k)).ˆ-1) - 3;

30

for n = 1:nIterations

31
32

if (s > 0 && (-1 <= xn(n) && xn(n) <= xs(k)))
% X(x)
xn(n + 1) = -xn(n) - 1/rValues(k) + sqrt(4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
s = 1;

33
34
35
36
37
38

elseif (s > 0 && (xs(k) <= xn(n) && xn(n) <= 1))
% Y(x)
xn(n + 1) = 4/rValues(k) + xn(n) - 2*sqrt(4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
s = -1;

39
40
41
42
43
44

elseif (s < 0 && (-xs(k) <= xn(n) && xn(n) <= 1))
% -X(-x)
xn(n + 1) = -xn(n) + 1/rValues(k) - sqrt(-4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
s = -1;

45
46
47
48
49
50

elseif (s < 0 && (-1 <= xn(n) && xn(n) <= -xs(k)))
% -Y(-x)
xn(n + 1) = xn(n) - 4/rValues(k) + 2*sqrt(-4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
s = 1;

51
52
53
54
55
56

end
end
plot(rValues(k)*ones(finalits), xn(finits:nIterations), '.',...
'MarkerSize', 1)

57
58
59
60
61

end

62
63
64
65

xlabel(['$ \tau $'],'interpreter','latex')
ylabel(['$ x $'],'interpreter','latex')
% saveas(gcf,'Figure9 Poincare.png')

B.4
1
2
3

Code used for Figures 10 and 11

% This function runs the Lyapunov exponents for the Bi-modal map in a
% parabolic basin. In order to run this function you can use the following
% script as a guide:

4
5
6
7
8

% rStart = 0.5;
% rEnd = 1;
% rStep = 1/50000;
% LE = LyapunovExponentsForMap( rStart, rEnd, rStep );

19

MATH5458M

9
10
11

201079768

% plot( rStart:rStep:rEnd, LE, 'k-' ); axis tight;
% xlabel(['$ \tau $'],'interpreter','latex')
% ylabel(['$ \lambda + $'],'interpreter','latex')

12
13

function LE = LyapunovExponentsForMap( rStart, rEnd, rStep )

14
15
16
17
18

rValues = rStart:rStep:rEnd;
nPoints = length(rValues);
% Number of iterations
nIterations = 1200;

19
20
21
22
23

% Create initial length of vectors for increasing speed of computations
LE
= zeros(1, nPoints);
xn
= zeros(1, nIterations + 1);
xs
= zeros(1, nPoints);

24
25
26
27

% Initial direction of characteristic. s = +1 (-1) for initial rightward
% (leftward) moving characteristics
s = 1;

28
29
30
31
32

for k = 1:nPoints
xn(1) = 0.12345;
sum
= 0;
xs(k) = 2*((rValues(k)).ˆ-1) - 3;

33

for n = 1:nIterations
if (s > 0 && (-1 <= xn(n) && xn(n) <= xs(k)))
% X(x)
xn(n + 1) = -xn(n) - 1/rValues(k) + sqrt(4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
% Sum of abs(derivative X(x))
sum = sum + log( abs(-1 + (2/rValues(k))*(4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2)ˆ(-0.5)));
s = 1;

34
35
36
37
38
39
40
41
42
43

elseif (s > 0 && (xs(k) <= xn(n) && xn(n) <= 1))
% Y(x)
xn(n + 1) = 4/rValues(k) + xn(n) - 2*sqrt(4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
% Sum of abs(derivative Y(x))
sum = sum + log(abs(1 - (4/rValues(k))*(4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2)ˆ(-0.5)));
s = -1;

44
45
46
47
48
49
50
51
52

elseif (s < 0 && (-xs(k) <= xn(n) && xn(n) <= 1))
% -X(-x)
xn(n + 1) = -xn(n) + 1/rValues(k) - sqrt(-4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
% Sum of abs(derivative -X(-x))
sum = sum + log(abs(-1 + (2/rValues(k))*(-4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2)ˆ(-0.5)));
s = -1;

53
54
55
56
57
58
59
60
61

elseif (s < 0 && (-1 <= xn(n) && xn(n) <= -xs(k)))
% -Y(-x)
xn(n + 1) = xn(n) - 4/rValues(k) + 2*sqrt(-4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2);
% Sum of abs(derivative -Y(-x))
sum = sum + log(abs(1 - (4/rValues(k))*(-4*xn(n)/...
rValues(k) + 4 + 1/(rValues(k))ˆ2)ˆ(-0.5)));
s = 1;
end

62
63
64
65
66
67
68
69
70

end
LE(k) = sum/nIterations;

71
72
73

end

20

MATH5458M

74

201079768

end

21