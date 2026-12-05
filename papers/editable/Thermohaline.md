Numerical Modelling of the
Thermohaline Circulation

By Waqas Rasul
Supervised by Dr Stephen Griffiths

School of Mathematics
University of Leeds
United Kingdom
December 5, 2026

Contents
1 Introduction
1.1 The loop model . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2
3

2 Background
2.1 Governing equations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
2.2 Non-dimensionalisation . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
2.3 Heaviside step function . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
2.4 Dirac delta function . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
2.5 Runge-Kutta numerical method . . . . . . . . . . . . . . . . . . . . . . . . .

5
5
6
8
8
8

3 Thermal driving
3.1 Heating below cooling – Type 1 convection . . . . . . . . . . . . . . . . . .
3.1.1 Analysis of fixed point (3.16) . . . . . . . . . . . . . . . . . . . . . .
3.1.2 Analysis of fixed points (3.17) and (3.18) . . . . . . . . . . . . . . .
3.2 Heating and cooling at the same level – Type 3 convection . . . . . . . . . .
3.2.1 Stress . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

9
9
11
12
13
17

4 Salt forcing and temperature restoring
4.1 Salt forcing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
4.2 Temperature restoring and the effects of stress . . . . . . . . . . . . . . . .
4.3 Delay in salinity forcing . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

19
19
21
24

5 Summary

27

Bibliography

28

A Python Code
A.1 Input files used to find bifurcations . . . . . . . . . . . . . . . . . . . . . . .
A.1.1 Bifurcation code for pure thermal driving type 1 convection . . . . .
A.1.2 Bifurcation code for pure thermal driving type 3 convection . . . . .
A.1.3 Bifurcation code for pure thermal driven flow with stress . . . . . .
A.1.4 Bifurcation code for salinity driven flow . . . . . . . . . . . . . . . .
A.1.5 Bifurcation code for salinity with temperature restoring . . . . . . .
A.2 RK4 for type 1 and type 3 convection under purely thermal driving . . . . .
A.3 Rung-Kutta scheme used for salinity and temperature restoring . . . . . . .

29
29
32
32
33
34
36
37
39

B Second-order dynamical systems
43
B.1 Fixed-point analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 43
B.2 Bifurcations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 44

1

Chapter 1

Introduction
The ocean circulates masses of water around the earth by means of internal and external
forces acting on it, and we can employ mathematical modelling techniques to simulate
and understand the behaviour of such a process, usually defined as a general ocean circulation models (Ocean GCM). Typically speaking, we employ the Navier-Stokes equations
in polar coordinates because the earth is a rotating sphere, and employ equations from
thermodynamics to account for the various energy sources including, momentum, heat
and salinity.
At the surface, we have wind stresses driving the currents and the forces from gravity
which drive tidal circulations widely known to be the moon [1]. The moon’s force is much
greater than that of the sun because it’s much closer and the tidal currents, just like tides,
are affected by the different phases of the moon. When the moon is at full or new phases,
tidal current velocities are strong. Water density differences drive deep ocean currents
caused by differences in both temperature and levels of salinity, creating horizontal and
vertical flows in motion - commonly recreated in lab experiments by the mixing of two
bodies of fluid, freshwater and saline creating what is known as a density current.
In 1797, Benjamin Thompson, a British physicist, explained the discovery of cold currents
from the poles (1751) which we now know as the thermohaline circulation (THC). Depending on the textbook you read you may come across many definitions of the THC, as
detailed in, but for the general purposes of this report we define it to be the part of the
ocean circulation which involves changes (flux) in surface temperature and differences in
salinity [2].
At the centre of the of the thermohaline circulation lies the Meridional Overturning Circulation (AMOC) which carrries warm salty water to the north via the Atlantic basin where
it is then cooled to make dense, fresher, water and since dense water sinks it forms into
the North Atalntic Deep Water seas before travelling back south. This process contributes
massively to the global climate and it is suggested that without the AMOC, the lack of
heat transporting to the North would increase in the amount of sea ice and would result
in the North Atlantic climate being 5 ◦ C colder [1].
The motivation for this report serves as an attempt to numerically model and understand
the behaviour of the thermohaline circulation. From the most simple case of pure thermaldriven circulation, to then analysing changes in the behaviour of the circulation when we
include physical factors like wind stress and density variations (salinity). We then can pose

2

mathematical questions to investigate what factors influence and cause the thermohaline
system to become unstable and how the the circulation responds to the changes we make.

1.1

The loop model

The loop model used in this report is analogous to the Stommel two-box model and it
necessarily forms as a basis for our set-up. Like Stommel, we aim to provide a simple
model for study of the overturning circulation and many of the ideas and assumptions
overlap. However, our model differs, and it is sensible to say that we lie between that of
Stommel and a three-dimensional ocean GCM.
The loop model here consists of a one-dimensional circular loop of constant cross section
and it is supposed sufficiently thin that we assume there is no cross-sectional temperature
or salinity. We can also ignore all velocity profiles except for w – which flows along the
loop in the azimuthal direction. The loop has radius a, and we apply heating φ+ and
cooling φ− at different levels, which are usually equal and opposite in order to mimic the
case of oceanic flow.

Figure 1.1: The loop model as used in [3] which defines the whole system. It has radius a
and it is sufficiently thin that we only consider flows along the azimuth. φ+ is the heating
source and φ− is the cooling source.
An examination into the circulation driven solely by thermal forcing, or with salinity forcing, can be categorised into three convective types. Type 1 corresponds to the RayleighBérnard convection where heating is applied at a higher pressure level to cooling, which is
thought of as an unstable convection type [4]. Type two is the opposite, where heating is
applied above cooling, and for the purposes of this report will not be included as it results
in almost minimal, weak, circulation. Type 3 convection is possibly the most interesting as
it mimics the oceanic case, where heating and cooling occurs mainly in the upper surface
of the earth. So, for convection type 3, the heating and cooling occur same pressure levels
and we take φ+ = −φ− .
3

In the case of the Rayleigh-Bérnard convection (Type 1), and given our loop model, we
take heating φ+ = pi and cooling φ− = 0. For type 3 convection, φ± = π/4.

4

Chapter 2

Background
2.1

Governing equations

The main driving forces in the thermohaline circulation as discussed in section 1 indicate
a mathematical need to formulate these ideas. Equations (2.1), (2.6), (2.7) and (2.11)
govern density, temperature, salinity and momentum. Although the equation of state
for density of sea water is thought to be a non-linear function of temperature, salinity
and pressure (since seawater is compressible) [1]; for intuition we will define it to be a
linear function of temperature T and salinity S as outlined in (2.1). ∆T and ∆S are the
expansion/contraction coefficients of temperature and salt which are 4 × 10−5 K−1 and
7.9 × 10−4 psu−1 respectively. As defined in [3] let the equation of state for density be
ρ(φ, t) = ρ0 [1 − ∆T T (φ, t) + ∆S S(φ, t)].

(2.1)

The Boussinesq approximation uses the assumption that density variations in the flow
field have no effect in buoyancy-driven flow except in terms multiplied by gravity, ρg.
The Navier-Stokes equation’s govern the motion of fluids and for incompressible fluids is
defined as
∂u
1
+ (u · ∇)u = − ∇p + ν∇2 u + F,
∂t
ρ

(2.2)

where ν = µ/ρ is the kinematic viscosity, and F is the sum of external ‘body forces’
acting on the fluid such as gravity. The Navier-Stokes equation is solved together with
the continuity equation
∂ρ
+ ∇ · (ρu) = 0.
∂t

(2.3)

For incompressible flows, (2.2) is solved together with the incompressibility constraint
∇ · u = 0.

(2.4)

For heat flow in a temperature gradient we define the equation [5]
∂T
+ (u · ∇)T = KT ∇2 T + FT ,
∂t
5

(2.5)

and by neglecting terms other than those dependent in the azimuthal direction, φ, the
above can be expressed in polar coordinates as
∂T
w ∂T
kT ∂ 2 T
+
− 2
= 2πH[δ(φ − φ+ ) − δ(φ − φ− )]h(t)
∂t
a ∂φ
a ∂φ2
+ γ[T ∗ (φ) − T (φ)],

(2.6)

where FT is the forcing distribution equal to the right hand side of the above equation and
KT is thermal diffusion. H is a relaxation parameter and h(t) is the Heaviside function
which turns the heat source and sink on at time t = 0, meaning for t ≥ 0, h(t) = 1. The
delta-function, δ(φ − φ± ), allows us to separate the behaviour of external sources with
restoring terms. Similarly, we find an equation for salinity
∂S w ∂S KS ∂ 2 T
+
− 2
= 2πS0 [δ(φ − φ+ ) − δ(φ − φ− )]h(t − tc ).
∂t
a ∂φ
a ∂φ2

(2.7)

Here, S0 is the strength of the salt forcing and the Heaviside function h(t − tc ) permits
the salt source to turn on at time t ≥ 0.
Since we ignore all flows except those along the azimuth the continuity equation in cylindrical coordinates reduces to [5]
∇·u=

1 ∂w
= 0,
a ∂φ

(2.8)

so, velocity, w, is constant around the loop, i.e. it is constant in φ and so there is no
advection term in the equation for motion which in cylindrical coordinates is
ρ

∂w
∂p
=−
+ g sin φ,
∂t
a∂φ

(2.9)

and we can eliminate pressure by integrating around the loop. We also need to account
for friction and stress in the equation of motion. Stress τ , is uniform and the friction
coefficient  acts against the flow and is proportional to speed. So it is now
ρ

∂w
∂p
=−
+ g sin φ − w + τ.
∂t
a∂φ

(2.10)

Applying the Boussinesq approximation to the above, we obtain
∂w
∂p
=−
+ g[1 − ∆T T + +∆S S] sin φ − w + τ.
∂t
aρ0 ∂φ

2.2

(2.11)

Non-dimensionalisation

Non-dimensionalisation is used to simplify equations through a suitable change of variables.
It is useful when we have a large amount of equations holding physical quantities and many
units of measurement. Often, there is never a unique best choice and some methods may
lead to simpler results over others. Ultimately, the goal is to remove as many units as

6

possible, hence the name non-dimensionalisation. We will dimensionalise our variables as
follows
s
r
aH 0
a 0
T =
T,
t=
t,
g∆T
g∆T H
r
p
g∆T aH 0
w=
w,
τ = ga∆T Hτ 0 ,

r
p
a
0
3
S0.
p = ρ0 g∆T a Hp ,
S = S0
gH∆T
where primes denote dimensionless quantities. Here, T , S, and w represent temperature,
salinity and momentum. Pressure is denoted by p while time and stress – as described
previously, are denoted t and τ .
As an example, we will justify the above for w by first denoting the units of measurements
for each parameter as
r
ms−2 · k −1 · m · ks−1 0
w=
w,
(2.12)
s−1
which simplifies to
√
w=

m2 s−2 w0 .

(2.13)

Since w has units ms−1 , dividing through by the square root yields the dimensionless
quantity, w0 .
We will now substitute the dimensionlised variables above into the governing equations
(2.6), (2.7) and (2.11). Avoiding the algebra, we obtain
∂T 0
∂T 0
∂2T 0
+ w0
− R 2 = 2π[δ(φ − φ+ ) − δ(φ − φ− )]h(t)
0
∂t
∂φ
∂φ
+ γ 0 [T ∗ (φ) − T (φ)],

(2.14)

and
0

r

γ =γ

a
gH∆T

is the stress term.
0
∂S 0
∂2S0
0 ∂S
+
w
−
R
= 2π[δ(φ − φ+ ) − δ(φ − φ− )]h(t0 ).
S
∂t0
∂φ
∂φ2

(2.15)

R and RS are the inverse Rayleigh numbers (Ra) which represent the ratio between diffusive and advective time scales:
s
s
KT2
KS2
,
R
=
.
R=
S
ga3 ∆T H
ga3 ∆T H
F

∂w0
∂p0
=
+ sin φ − T 0 sin φ + DS 0 sin φ − w0 + τ 0
∂t0
∂φ

where
D=

∆S S0
∆T H
7

(2.16)

is the salinity forcing, and τ 0 is stress on the system.
r
g∆T H
a2 
1
Pr =
,
F =
=
.
KT
RPr
a3
The Prandtl number, Pr , is the rate of momentum diffusivity with thermal diffusivity. For
the remainder of the report we will drop the primes for convenience.

2.3

Heaviside step function

The heaviside function h(t − tc ) in the governing salinity equation (2.15) is a useful tool
which will allow us to permit the onset of salinity forcing and we will see in chapter 4
what happens when a delay in salinity forcing on the system occurs, and how it responds
to changes in salt levels once the function permits the onset of salinity. For an integer t,
the Heaviside function is defined as


0, if t < 0,
H(t) = 12 , if t = 0,


1, if t > 0.

2.4

Dirac delta function

The delta function is defined as
(
∞,
δ(t) =
0,

2.5

if t = 0,
if t 6= 0.

Runge-Kutta numerical method

The Runge-Kutta method, otherwise known as RK4 is an implicit numerical method
aimed to approximate the solution of single, or systems of ODEs and we will use the
scheme throughout the report to analyse the systems of ODEs we derive. Where bold
characters are used to denote vectors, given that we have a system of ODEs of the form
dx
= f (x),
dt
with initial conditions x(t0 ) then we apply the RK4 at each step as
1
xn+1 = xn+1 + (K1 + 2K2 + 2K3 + K4 ),
6

(2.17)

(2.18)

where
K1 = f (xn )∆t,
1
K2 = f (xn + K1 )∆t,
2
1
K3 = f (xn + K2 )∆t,
2
K4 = f (xn + K3 )∆t.
8

(2.19)
(2.20)
(2.21)
(2.22)

Chapter 3

Thermal driving
3.1

Heating below cooling – Type 1 convection

We will now consider a simple case where there is no salinity forcing and hence we will
eliminate equation (2.7). We will also disregard stress and restoring. Taking τ 0 = γ 0 =
D = 0 we have a system of two equations
∂T
∂T
∂2T
+w
− R 2 = 2π[δ+ − δ− ]h(t),
∂t
∂φ
∂φ
∂w
∂p
F
=
+ sin φ − T sin φ,
∂t
∂φ

(3.1)
(3.2)

where δ± = δ(φ − φ± ).
T is a periodic function along the loop, so we can express this in terms of a Fourier series
T = T0s +

∞
X

Tns sin(nφ) + Tnc cos(nφ),

(3.3)

n=1

and T0s = 0 by the zero mean value [3]. Substituting the above into (3.1), then multiplying
by cos φ before integrating around the loop we have
Z 2π
Z 2π
∂T
∂T
∂2T
(
+w
− R 2 ) cos φdφ = 2πh(t)
(δ+ − δ− ) cos φdφ.
(3.4)
∂t
∂φ
∂φ
0
0
Using the property of delta-functions
Z
f (x)δ(x − a) = f (a),

(3.5)

the orthogonality conditions
Z 2π
0

(
0, if n 6= 1
cos(nφ) cos(φ) =
π, if n = 1,

and
Z 2π
cos(nφ) sin(mφ) = 0 ∀m, n,
0

9

(3.6)

we obtain the ODE
dT1c
= −wT1s − RT1c + 2h(t)[cos φ+ − cos φ− ].
dt

(3.7)

Similarly, multiplying instead with sin φ to find an ODE for T1s we take note of 3.6 as well
as the following orthogonality condition
(
Z 2π
0, if n 6= 1
sin(nφ) sin(φ) =
π, if n = 1,
0
and upon integrating around the loop we obtain
dT1s
= w0 T1c − RT1s + 2h(t)[sin φ+ − sin φ− ].
dt

(3.8)

Since w is not dependent on φ and there is no discontinuity in pressure, as stated in
Chapter 2.1 we can eliminate pressure by integrating around the loop in equation (2.16).
Thus, we obtain
dw
w
Ts
=− − 1.
dt
F
2F

(3.9)

In Appendix B we briefly discuss the theory of a coupled second-order system which can
be applied to higher order systems. Here, we will apply that theory to our system of 3
ODEs (3.7), (3.8) and (3.9). Omitting the primes for convenience, the fixed points of the
system are given by (w∗ , T1s∗ , T1c∗ ) for which dw
dt = 0 (hereby known as the steady state)
where
 
w
w = T1s  .
(3.10)
c
T1
In the case of ‘type 1’ convection, where φ+ = π and φ− = 0, solving in the steady state,
equation (3.9) gives
T1s∗ = −2w∗ .

(3.11)

If we note that the heaviside function, h(t), is ‘switched on’ for t ≥ 0 then from (3.8) we
have
w∗ (T1c∗ + 2R) = 0,

(3.12)

so either w∗ = 0 or T1c∗ + 2R = 0. If w∗ = 0 then T1s∗ = 0 and so, in the steady state (3.7)
gives
4
T1c∗ = − .
R

(3.13)

For the second case, if T1c∗ = −2R then equation (3.7) gives the final fixed point for w as
p
w ∗ = ± 2 − R2 ,
(3.14)

10

and so if we use equation (3.11) we find
T1s∗ = ∓2

p
2 − R2 .

(3.15)

Thus, the fixed points are given by
4
(0, 0, − ),
R
p
p
( 2 − R2 , −2 2 − R2 , −2R),
p
p
(− 2 − R2 , 2 2 − R2 , −2R),
where R 6= 0 for the first fixed point, and 0 ≤ R ≤
interested in real fixed points.

(3.16)
(3.17)
(3.18)

√
2 for the last two since we are only

√
√
√ √
When R = 0, the
system
has
only
two
fixed
points
(
2,
−2
2,
0),
and
(−
2, 2 2, 0) but
√
√
when 0 ≤ R ≤ 2 we have all three fixed points, and for R ≥ 2 we only have one fixed
point. Therefore we have a change in the behaviour of the system at R = 2, which means
we expect a bifurcation here. This is shown to be a pitchfork bifurcation in Figure 3.1
because at this point the system changes from having three fixed points to one.
By considering a small perturbation from the fixed points we find the general form of the
Jacobian
 1

1
− F − 2F
0
−R
w ,
J =  T1c
(3.19)
s
−T1 −w −R
and the corresponding stability matrices evaluated at each of fixed points described in
equation (3.16)–(3.18) are:
 1

1
− F − 2F
0
− 4 −R
0 ,
(3.20)
R
0
0
−R

1
− F1
− 2F
√ 0
 −2R
2 − R2  ,
√
√−R
2
2
2 2−R − 2−R
−R

(3.21)


1
− F1
− 2F
√ 0
 −2R
− 2 − R2  ,
√
√ −R
−2 2 − R2
2 − R2
−R

(3.22)





respectively.

3.1.1

Analysis of fixed point (3.16)

To assess the stability of each of the fixed points we will analyse the behaviour close to
the fixed points by computing the eigenvalues of the Jacobian, det(J − λI), at each of the
fixed points.
11

The corresponding characteristic polynomial for the fixed point (0, 0, −4/R) is given by
(R + λ)(λ2 + λ(

1
R
2
+ R) + −
),
F
F
RF

(3.23)

which produces the eigenvalues
λ1 = −R,

(3.24)

1
1 1
λ2,3 = − ( + R) ±
2 F
2

r
(

1
R
2
+ R)2 − 4( −
).
F
F
RF

(3.25)

λ1 is both real and negative which implies it is a stable fixed point since R is the Rayleigh
friction coefficient and it holds positive values. Now, λ2,3 has a few options, either it is
stable (unstable) and real, or stable (unstable) and complex. We can quickly deduce that
it will produce non-complex roots, and hence non-oscillatory behaviour, by rearranging
everything in the square root to
(R −

1 2
8
) +
,
F
RF

(3.26)

which is positive.
The Routh-Hurwitz (RH) criterion is an algorithm which determines the stability of a
characteristic polynomial. This criterion suggests that in order for the system to be stable
all of the roots in the characteristic polynomial must lie within the left-hand plane, which
happens if and only if a certain set of algebraic combinations of the coefficients all have
the same sign. In the case of the first fixed point, we will first note that for any coefficient
which is negative then the system will definitely be unstable, and there is no need to apply
the algorithm. Applying this knowledge to the quadratic (3.23), if
R
2
−
<0
F
RF
√
=⇒ R < 2,

(3.27)
(3.28)

then the fixed point for w is unstable, as can be seen in Figure 3.1.

3.1.2

Analysis of fixed points (3.17) and (3.18)

Now we can turn our attention to the final two fixed points in (3.17) and (3.18), which, due
to symmetry of the stability matrices in (3.20) and (3.22), we have the same characteristic
polynomial given by
λ3 + λ2 (2R +

1
R
1
) + λ(2 + ) + (4 − 2R2 ).
F
F
F

(3.29)

To determine the stability of the of the eigenvalues corresponding to our fixed points, this
time we will write out the Routh array for (3.29) which is written as:
λ3
λ2
λ
λ0

1
2R + F1
(2R + F1 )(2 + FR ) − F1 (4 − 2R2 )
1
2
F (4 − 2R )

12

2 + FR
1
2
F (4 − 2R )

and the necessary condition that all roots have negative real part is
(2R +

1
R
1
)(2 + ) > (4 − 2R2 ).
F
F
F

(3.30)

We can rearrange the above by solving for R to give
R>

2F
,
4F 2 + 1

(3.31)

which is the necessary condition for all roots to have negative real part, and hence when
the system is stable. To show
√ this we can observe the change in behaviour in Figure (3.1)
where the fixed points for ± 2 − R2 changes from unstable to stable. In this case we take
F = 0.1, so, using the above condition we find that the fixed points change from unstable
to stable when
R>

5
≈ 0.192,
26

(3.32)

and as F approaches 0 then the fixed point is stable for R > 0. Figure 3.1 uses the
code from Appendix A.1.1
√ using the stability matrices (3.16)–(3.18) and plotting the fixed
points w = 0 and w = ± 2 − R2 .

Figure 3.1: Bifurcation diagram corresponding to type one convection where heating is
applied below cooling. We have
√ three fixed points for w where the fixed point at w = 0
remaining
unstable until R = 2 and then stable thereafter. The fixed points for w =
√
± 2 − R2 are also drawn for varying values of the parameter
√ R. This fixed point goes
from being unstable to to stable before vanishing at R = 2, hence it is a pitchfork
bifurcation. In this diagram we take F = 0.1.

3.2

Heating and cooling at the same level – Type 3 convection

This time we will consider the oceanic case where heating and cooling occurs at the same
level. More specifically, for type 3 convection, we take φ± = ±π/4. We employ the same
13

methods of finding the fixed points as before and solve (3.7), (3.8) and (3.9) in the steady
state. We find the following relationship from (3.9)
T1s = −2w∗ ,

(3.33)

2w∗2
.
R

(3.34)

and substitution into (3.7) gives
T1c =

Finally, substitution into (3.8) produces a cubic for w∗ where fixed points occur at the
roots of the cubic
√
3
w∗ + R2 w∗ + R 2 = 0,
(3.35)
which we will show only has one real root.
Figure 3.2 was plotted using the code from Appendix A.1.2. The general form of the
stability matrix (Jacobian) remains unchanged and since the Jacobian is evaluated at
the fixed points of the system it is not worth computing now as we will not receive any
meaningful solution. So, in order to mimic our analytical understanding from the Jacobian
we plot the roots of the cubic equation which shows one real, stable root, as indicated by
the solid black dots. When the inverse Rayleigh number R is around 1, diffusion toward
the cold sink takes place rapidly and reaches a minimum of around −0.84 for R = 0.9. As
R grows large the solution tends toward 0, indicated by the dashed line, which suggests
that diffusion has forced the flow to settle at a temperature closer to its surroundings
quicker. Since the flow is only governed by temperature forcing, once the temperature is
at equilibrium and diffusion has dominated, the resulting flow is weakened since there are
no differences in temperature for flow to occur.

Figure 3.2
Figure 3.3 was produced using the python code in Appendix A.2 using the Runge-Kutta
numerical method and runs using a step size pf 0.01 and a total of 1000 steps. It shows the
response of momentum w through pure thermal driving. T1s and T1c are also plotted and
we can see that increasing the Rayleigh number R results in the solution tending toward
14

a fixed value much quicker, while for lower values of R we see the solutions depicting
oscillatory behaviour. For R = 0.1, w will settle to approximately −0.545, while for
R = 1, 10 the solution for w will settle at −0.397 and −0.834 respectively.

15

Figure 3.3: Temporal response of the solutions for T1s , T1c and w for R values of 0.1, 1 and
10. As we increase the value of R the solutions settle much quicker. As we expect in a
system that is only driven thermally, w, settles in a weak thermal mode in all cases.

16

3.2.1

Stress

We will now consider the case where we add the effects of stress τ 6= 0 on (2.11) and will
only consider the case where heating and cooling is applied at the same pressure level,
disregarding analysis for type 1 convection. Upon integrating around the loop in the same
manner as before, we obtain the slightly altered ODE for w which is given by
dw
Ts
= −w − 1 + τ,
dt
2

(3.36)

and the ODEs given in (3.7) and (3.8) remain unchanged. Solving the above in the steady
state yields
T1s∗ = −2(w∗ − τ ).

(3.37)

2w∗ (w∗ − τ )
.
R

(3.38)

Then substitution into (3.7) gives
T1c∗ =

Finally, if we add T1s∗ into (3.36) we obtain the following cubic equation
√
w∗3 − w∗2 τ + R2 w∗ − R2 τ + R 2 = 0,

(3.39)

where the fixed points occur at the roots of the polynomial, now reliant on another parameter τ which is our stress term, and we can observe how the behaviour of the system
changes with respect to differing values of stress.
Figure 4.3 plots the roots of the cubic above as a function of the parameter R for differing
values of τ and we can observe the changes in behaviour in the systems stability. The
code used for the plots can be found in Appendix A.1 which, given the general form of the
stability matrix, plots the roots of the cubic (3.39) and determines where the fixed points
are stable. The case where τ = 0 relates to a no-stress system and hence the roots of the
cubic are the same as Figure 3.2. When τ < 0 the thermal driving dominates the system
with no influence from stress – the flow moves from the warm source to the cold sink and
as the thermal diffusivity dominates, the flow weakens. For really large diffusion, where
R → ∞, the flow settles to the value of τ , but when τ is positive the behaviour changes
and we start to see instability appearing for very small values of R. From left to right, this
can be seen in plots 4 and 5 where the system is unstable between w = τ and w = 0 for
very small rates of diffusion. As diffusion starts to grow we see similar behaviour where
thermal driving reinforces the affects of stress and dominates the system. For τ = 2 we
have 3 fixed points which appear for small R, with one stable root above w = 0, indicated
by the red crosses. As diffusion grows large we only have one root which then settles at
w = τ.

17

Figure 3.4: Bifurcation plot of the roots of the cubic (3.39) where the red crosses indicating
where the system is unstable, i.e. when the eigenvalues are negative. In order from the
top, τ = −1, −0.5, 0, 0.5, 1, and 2. The dotted lines represent the values of τ while the
dashed line represents the line w = 0. When R → ∞ all cases converge toward w = τ .

18

Chapter 4

Salt forcing and temperature
restoring
We now turn our attention to the situation suitable for understanding the thermohaline
circulation – which represents similar characteristics to Stommels two-box model [1]. In
this case we include the effects of salinity, governed by (2.7), present through a salt source,
and salt-forcing D 6= 0. Different to the Stommel two-box model, restoring in salinity will
not be included here and we will consider restoring only in temperature, γ 6= 0. Finally,
in section 4.2 we will also observe cases where the effects of stress, τ , are included and
excluded.

4.1

Salt forcing

In the most simple scenario when including salinity effects, we will only consider salinity
forcing, D 6= 0, while excluding restoring in temperature, and stress, so γ = τ = 0. For
salinity S, we define the following Fourier series
S = S0s +

∞
X

Sns sin(nφ) + Snc cos(nφ),

(4.1)

n=1

where, like in the case for the coefficients in temperature, S0s = 0, by the zero mean value
of the salt-source. Upon multiplying by sin φ and cos φ and integrating around the loop,
respectively, we obtain obtain two ODEs for salt
dS1s
= wS1c − Rs S1s + 2h(t − tc )[sin φ+ − sin φ− ],
dt
dS1c
= −wS1s − RS1c + 2h(t − tc )[cos φ+ − cos φ− ].
dt

(4.2)
(4.3)

Equations (3.7) and (3.8) remain unchanged. Since we now include salinity and saltforcing, for (2.16), we obtain a new ODE for momentum
DS1s
Ts
w
dw
=
− 1 − .
dt
2F
2F
F

19

(4.4)

To make the algebra a little simpler, let Rs = R = Rnew . By solving equations (4.2)–(4.3)
in the steady state we find a relationship between S1s and S1c ,
S1c = −

wS1s
.
Rnew

Substitution into (4.2) yields the fixed point for S1s and we then substitute into the above
to find for S1c
√
−2w 2
c∗
S1 = − 2
,
(4.5)
2
w + Rnew
√
2Rs 2
s∗
S1 = − 2
,
(4.6)
2
w + Rnew
which are dependent on the fixed point w∗ . Similarly, we find the remaining fixed points
of the system
√
2w 2
c∗
T1 = − 2
,
(4.7)
2
w + Rnew
√
2R 2
.
(4.8)
T1s∗ = − 2
2
w + Rnew
Now, substitution of S1s∗ and T1s∗ into (4.4) results in the following cubic equations for w
√
2
w∗ (w∗2 + Rnew
) = Rnew (D − 1) 2 = 0,
(4.9)
where the fixed points occur at roots of the cubic.
The general form of the Jacobian is
 1
1
− F − 2F
 T1c
−R

s
J=
−T
 1 −w
 Sc
0
1
s
0
−S1


D
0
0
2F
w
0
0 

−R
0
0 
,
0 −Rs w 
0
−w −R

(4.10)

which gives a stable system for all eigenvalues as we can see by plotting the roots of the
cubic plotted in Figure 4.1.

20

Figure 4.1: The system under salt forcing, with D = 1.5. This seems to mirror the
behaviour of the a system under pure thermal driving alone. The salinity mode acts
positively on w while under pure thermal driving w is less than zero. The flow eventually
in a weak salinity mode near w = 0.

4.2

Temperature restoring and the effects of stress

Stommels model investigated a configuration where restoring was introduced in salt and
temperature, however, we will only consider the set-up involving restoring in temperature
only, and include the affects of stress. In this section we will define γ, τ 6= 0.
The restoring term T ∗ , included in (2.14), is used to regulate temperature T to a prescribed
level. T ∗ is also periodic in φ, so we define the Fourier series
T ∗ = T0∗d +

∞
X

Tn∗d sin(nφ) + Tn∗e cos(nφ),

(4.11)

n=1

where T0∗d = 0. By substituting the above into equation (2.14), then upon integrating
around the loop we obtain a new form for the temperature equations involving T1s and T1c
dT1s
= wT1c − Rnew T1s + 2h(t)[sin φ+ − sin φ− ] + γ[T1d − T1s ],
(4.12)
dt
dT1c
= −wT1s − Rnew T1c + 2h(t)[cos φ+ − cos φ− ] + γ[T1e − T1c ].
(4.13)
dt
We also want to include the effects of stress on our system, and since we include salt, our
equation for w is now
dw
DS1s
Ts
w
τ
=
− 1 − + .
dt
2F
2F
F
F

(4.14)

We can now work to solve our system of 5 ODEs in the steady state. If we let T1e = 0
then (4.13) yields
T1c∗ = −

wT1s∗
.
R+γ

21

(4.15)

If we let T1d = 1, then substitution of the above into equation (4.12) in the steady states
produces
√
(2 2 + γ)(Rnew + γ)
s∗
T1 =
.
(4.16)
w∗2 + (R + γ)2
The fixed points, S1s∗ and S1c∗ are found through a similar process producing
−w∗ S1s∗
,
Rnew
√
2Rnew 2
S1s∗ = 2∗
.
2
w + Rnew
S1c∗ = −

(4.17)
(4.18)

By substituting T1s∗ and S1s∗ into (4.14) we obtain the following quintic equation for w
√
√
1 (2 2 + γ)(Rnew + γ)
Rnew D 2
− w∗ − τ = 0,
(4.19)
−
2
w∗2 + Rnew
2 w∗2 + (Rnew + γ)2
where the fixed points, w∗ occur at the roots of polynomial and the systems stability
matrix is governed by
 1

1
D
−F
− 2F
0
0
2F
 T1c −Rnew − γ
w
0
0 


s
J=
(4.20)
−w
−Rnew − γ
0
0 
−T1
.
 Sc

0
0
−Rnew
w
1
−S1s
0
0
−w
−Rnew
The eigenvalues are found by evaluating the Jacobian at each of the fixed points. Appendix
A.1.5 gives the code used for computing the fixed points of the system and computes the
Jacobian above, for a range of R values showing us where the system is stable. We can
then find the approximate value of the fixed points by running the Runge-Kutta scheme
to see where the fixed point settles. The RK4 scheme is shown in Figure 4.4 when there
is a delay in haline forcing on the system and we observe the response in flow.
For τ = 0 we have three roots of (4.19) when R is small, as can be seen in Figure 4.2a. We
have an unstable salinity and thermal mode, where the salinity mode is fairly weak but
then increases in strength as diffusion increases to around R = 0.3. The unstable thermal
mode, which increases, corresponds to a strong thermal mode driving the flow. The stable
thermal mode for small R is fairly weak but increases as diffusion grows and it dominates
over the unstable thermal and salinity modes which disappear as diffusion increases.
Figure 4.2b plots the real roots of (4.19) which shows, for relatively low diffusion, R, there
are three roots. Around here we have an unstable salinity mode driving the flow down,
and at the same time there is a corresponding, approximately equal and opposite stable
thermal mode driving the flow positively. However these modes roots correspond to weak
modes. The third root begins around w = −1.6 which indicates a strong thermal mode
and it moves from stable to unstable before being stable close to R = 0.4. As the strong
thermal mode driving the flow slows down the weak thermal and salinity modes cease to
exist where the final root settles at τ = −1.

22

(a) Bifurcation diagram for the roots of the quintic equation (4.19), when τ = 0, γ = 1, and D = 1.
F will affect the stability of the fixed points but it varies with the value of R.

(b) The roots of (4.19) where τ = −1 and γ = 1 and salinity forcing D = 1. For small values of R,
salinity forcing dominates over the thermal mode but as R increases the thermal driving dominates
the, which settles at w = τ .

Figure 4.2: Bifurcation diagram for the roots of the quntic (4.19). The stability of the
fixed points are solved using the matrix (4.20) for the parameter R, where the unstable
case is denoted by red crosses. In both 4.2a and 4.2b we take Pr = 10.

23

Figure 4.3: Mimics the cases in Figure 4.2 but with Prandtl number now Pr = 1 to show
that the stability of the system is now dependent on F and Pr . In both cases the strong
and weak thermal modes are stable while the salinity modes are unstable for all values of
R.

4.3

Delay in salinity forcing

The North Atlantic is saltier than the North Pacific and, consequently the (MOC) is far
stronger in the Atlantic Basin than in the Pacific Basin and there are many theories which
have been posed to find out why [6]. Here we wish to discover how sudden (delayed) inputs
of haline forcing has on our system which makes for a good comparison of the MOC.
Figures 4.4 and 4.5 were generated using the RK4 scheme with one delayed onset of salinity
forcing and one with no delay. We can see that the delay in salinity forcing causes the
system to settle into a strong thermal mode, then at t = 50 we see how the affects of salinity
forcing causes the system to oscillate as it attempts to compete with the thermal forcing.
Ultimately, the system settles into a strong thermal mode of approximately w = −1.532.
However, we can see that increasing the salinity forcing D, increases the strength of the
perturbation which causes the system to settle into a weak salinity mode around w = 0.661,
as we can seen in at the bottom plot of Figure 4.4.
24

Figure 4.4: RK4 scheme carried out on the system showing the temporal behaviour with
stress τ = −1, temperature restoring γ = 1, and salinity forcing D = 1, with step size 0.01
over 10000 steps. Salinty forcing is turned on by the heaviside function at time t = 50.
Here we see how salinity forcing on the system affects the flow rate, causing oscillatory
behaviour. The system settles to a weak salinity mode when we increase the forcing term
of salinity to D = 5.

25

Figure 4.5: Same as figure 4.4 but with salinity forcing turned on from the start. We take
D = γ = 1 and τ = −1. The system oscillates between salinity and thermal modes and
finally settles into a weak salinity mode of w = 0.197.

26

Chapter 5

Summary
The one-dimensional geometry investigated in this report through numerical and analytical
methods served as a great way of understanding the thermohaline circulation. However,
modelling of this phenomena served to be very difficult. From the beginning the equations
which governed each system needed to be reduced dramatically which was made easier
through the use of non-dimensionlisation and without this tool, computational and numerical analysis would prove to be major challenge. For simple thermal convection we could
see how adding the affects of stress from external sources caused the system to experience
seemingly great changes in behaviour. The system transitioned from being completely
stable to having its stability depending on another factor which created multiple scenarios
for relatively low diffusive rates. As the system became highly diffusive the response in
each of the systems remained the same.
As we increased the amount of sources and terms in our system, we had created more
complex situations, and needed to make simple assumptions in order to allow for simpler
analysis. We observed, especially in 3.2.1, how relatively small changes in values for
stress changed the complete behaviour and stability of the system. Similar changes from
the simple salt system also occurred when including restoring in temperature, and stress
resulted in unstable behaviour for a relatively weak salinity mode for low diffusive rates.
To enclose, we analysed the behaviour of how the the MOC could respond to salt injections
as a comparison of how Ocean masses would respond as they travel from the Pacfic to the
the North Atlantic Oceans.

27

Bibliography
[1] Dijkstra, H. (2007). Nonlinear physical oceanography. 2nd ed. Dordrecht: Springer.
[2] Wunsch, C. (2002). OCEANOGRAPHY: What Is the Thermohaline Circulation?.
Science, 298(5596), pp.1179-1181.
[3] WUNSCH, C. (2005). Thermohaline loops, Stommel box models, and the Sandstrom
theorem. Tellus A, 57(1), pp.84-99.
[4] Rahmstorf, S., (2006) Thermohaline Ocean Circulation. In: Encyclopedia of Quaternary Sciences, Edited by S. A. Elias. Elsevier: Amsterdam.
[5] Paterson, A. (1997). A first course in fluid dynamics. Cambridge: Cambridge University Press.
[6] Physicstoday.scitation.org. (2017). Why the Atlantic has an overturning current while
the Pacific does not. [online] Available at: http://physicstoday.scitation.org/
do/10.1063/PT.6.1.20171012a/full/ [Accessed 15 Oct. 2017].
[7] Stogatz, S. (1994). Nonlinear Dynamics and Chaos. 1st ed. Reading, Massachusetts:
Perseus Books Publishing L.L.C.
[8] Woods Hole Oceanographic Institution. (2017). Lecture 3. Sandstrom Theory. [online] Available at: http://www.whoi.edu/science/po/people/rhuang/Lecture/
03Sandstr.pdf [Accessed 15 Nov. 2017].
[9] Roquet, F., Lindqvist, R., Pollmann, F., Ferreira, D. and Madec, G. (2017). Stability
of the thermohaline circulation examined with a one-dimensional fluid loop. Tellus A:
Dynamic Meteorology and Oceanography, 69(1), p.1380490.
[10] Schmittner, A., Chiang, J. and Hemming, S. (2017). Introduction: The Ocean’s Meridional Overturning Circulation. [online] Oregon State University. Available at: http:
//people.oregonstate.edu/~schmita2/pdf/S/schmittner07agu_intro.pdf [Accessed 19 Nov. 2017].
[11] Dijkstra, H. and Weijer, W. (2005). Stability of the Global Ocean Circulation: Basic
Bifurcation Diagrams. Journal of Physical Oceanography, 35(6), pp.933-948.

28

Appendix A

Python Code
In appendix A.1 we define the necessary input files for use in subsections A.1.1–A.1.5.
Sections A.2 and A.3 are the RK4 schemes used on the system of ODEs of purely thermal
driven flow and the system with salt added.

A.1

Input files used to find bifurcations

#!/ u s r / b i n / env python3
# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Thu Oct 12 0 9 : 4 3 : 2 2 2017
@author : amtsdg
”””
import numpy a s np
d e f s t e p r k 2 ( a , dt , p a r s ) :
a t 1=c a l c d t ( a , p a r s )
atemp=a +0.5∗ dt ∗ a t 1
a t 2=c a l c d t ( atemp , p a r s )
a o u t=a+dt ∗ a t 2
return a out
d e f s t e p r k 4 ( a , dt , p a r s ) :
a t 1=c a l c d t ( a , p a r s )
atemp=a +0.5∗ dt ∗ a t 1

29

a t 2=c a l c d t ( atemp , p a r s )
atemp=a +0.5∗ dt ∗ a t 2
a t 3=c a l c d t ( atemp , p a r s )
atemp=a+dt ∗ a t 3
a t 4=c a l c d t ( atemp , p a r s )
a o u t=a+dt ∗ ( a t 1 +2∗ a t 2 +2∗ a t 3+a t 4 ) / 6
return a out
def c a l c d t (a , pars ) :
#import numpy a s np
# a [ 0 ] =w, a [ 1 ] = T1s , a [ 2 ] = T1c
F=p a r s . F
R=p a r s .R
a t =0∗a

# i n i t i a l i z e a s same s i z e a s a

a t [0]=( − a [ 0 ] − 0 . 5 ∗ a [ 1 ] ) / F
a t [ 1 ] = a [ 0 ] ∗ a [2] −R∗ a [ 1 ] + 2 ∗ ( np . s i n ( p a r s . phip )−np . s i n ( p a r s . phim ) )
a t [2]= − a [ 0 ] ∗ a [1] −R∗ a [ 2 ] + 2 ∗ ( np . c o s ( p a r s . phip )−np . c o s ( p a r s . phim ) )
return at
d e f c a l c e q (R, phip , phim ) :
t o l =1e−8

# form c u b i c f o r w
temp=np . r o o t s ( [ 1 , 0 ,R∗∗2+np . c o s ( phip)−np . c o s ( phim ) ,R∗ ( np . s i n ( phip )−np . s i n ( p
# o n l y keep r e a l r o o t s
w=temp . r e a l [ abs ( temp . imag)< t o l ]
Ts=−2∗w
Tc=(−w∗Ts+2∗(np . c o s ( phip )−np . c o s ( phim ) ) ) /R
r e t u r n w, Ts , Tc
d e f c a l c e q s t r e s s (R, phip , phim , tau ) :
t o l =1e−5
# form c u b i c f o r w

30

temp=np . r o o t s ([1 , − tau ,R∗∗2+np . c o s ( phip)−np . c o s ( phim ) ,R∗ ( np . s i n ( phip )−np . s i n
# o n l y keep r e a l r o o t s
w=temp . r e a l [ abs ( temp . imag)< t o l ]
Ts=(2∗R∗ ( 2 ∗ ∗ 0 . 5 ) ) / (w∗∗2+R∗ ∗ 2 )
Tc=−(w∗Ts+2∗(np . c o s ( phip )−np . c o s ( phim ) ) ) /R
r e t u r n w, Ts , Tc
d e f c a l c s a l t (R, D, phip , phim ) :
t o l =1e−8
# form c u b i c f o r w
temp=np . r o o t s ( [ 1 , 0 ,R∗ ∗ 2 ,R∗ ∗ 2 ∗ (D−1)∗( np . s i n ( phip)−np . s i n ( phim))+np . c o s ( phip
# o n l y keep r e a l r o o t s
w=temp . r e a l [ abs ( temp . imag)< t o l ]
Ts=−(2∗w∗ 2 ∗ ∗ 0 . 5 ) / (w∗∗2+R∗ ∗ 2 )
Tc=(2∗R∗ 2 ∗ ∗ 0 . 5 ) / (w∗∗2+R∗ ∗ 2 )
Ss=−(2∗R∗ 2 ∗ ∗ 0 . 5 ) / (w∗∗2+R∗ ∗ 2 )
Sc =(2∗w∗ 2 ∗ ∗ 0 . 5 ) / (w∗∗2+R∗ ∗ 2 )
r e t u r n w, Ts , Tc , Ss , Sc
d e f c a l c e q r e s t o r e (R, tau , gam ,D) :
t o l =1e−8

# form c u b i c f o r w
temp=np . r o o t s ([1 , − tau , −(R+gam)∗∗2−R∗ ∗ 2 , ( − 0 . 5 ) ∗ ( 2 ∗ ( 2 ∗ ∗ 0 . 5 ) ∗ (R+gam)+R∗gam+gam
# o n l y keep r e a l r o o t s
w=temp . r e a l [ abs ( temp . imag)< t o l ]
# Ts=−2∗w
# Tc=(−w∗Ts+2∗(np . c o s ( phip )−np . c o s ( phim ) ) ) /R
return w
d e f c a l c t r i a l (R, D, tau , gam ) :
t o l =1e−8
# form c u b i c f o r w
temp=np . r o o t s ([1 , − tau ,R∗∗2+(R+gam ) ∗ ∗ 2 , (R+gam ) ∗ ( ( 2 ∗ ∗ 0 . 5 ) + ( 0 . 5 ∗ gam ) ) − ( ( 2 ∗ ∗ 0 .
# o n l y keep r e a l r o o t s
w=temp . r e a l [ abs ( temp . imag)< t o l ]
Ts =((2∗2∗∗0.5+gam ) ∗ (R+gam ) ) / (w∗∗2+(R+gam ) ∗ ∗ 2 )

31

Tc=−(w∗ ( ( ( 2 ∗ 2 ∗ ∗ 0 . 5 + gam ) ∗ (R+gam ) ) / (w∗∗2+(R+gam ) ∗ ∗ 2 ) ) ) / (R+gam)
Ss =(2∗R∗ ( 2 ∗ ∗ 0 . 5 ) ) / (w∗∗2+R∗ ∗ 2 )
Sc=−(w∗ ( ( 2 ∗R∗ ( 2 ∗ ∗ 0 . 5 ) ) / (w∗∗2+R∗ ∗ 2 ) ) ) / (R)
r e t u r n w, Ts , Tc , Ss , Sc

A.1.1

Bifurcation code for pure thermal driving type 1 convection

#!/ u s r / b i n / env python3
# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Tue Nov 21 1 0 : 2 4 : 0 9 2017
@author : amtsdg
”””
import m a t p l o t l i b . p y p l o t a s pt , numpy a s np , stommel subs Copy a s s t
phip=np . p i
phim=−0∗np . p i
Rmin=0.01
Rmax=2
nR=50
F=0.1
R=Rmin+(Rmax−Rmin ) ∗ np . a r a n g e (nR ) / ( nR−1)
pt . f i g u r e ( 1 )
pt . c l f ( )
f o r Rtemp i n R:
w, Ts , Tc = s t . c a l c e q ( Rtemp , phip , phim )

f o r cm i n np . a r a n g e (w . s i z e ) :
mat=np . a r r a y ( [ [ − 1 /F, −0.5/F , 0 ] , [ Tc [ cm] , −Rtemp , w [ cm ] ] , [ − Ts [ cm] , −w [ cm] , −R
e i g v a l , e i g v e c=np . l i n a l g . e i g ( mat )
i f max( e i g v a l . r e a l ) > 0 :
pt . p l o t ( Rtemp , w [ cm ] , ’ rx ’ )
else :
pt . p l o t ( Rtemp , w [ cm ] , ’ ko ’ )

A.1.2

Bifurcation code for pure thermal driving type 3 convection

#!/ u s r / b i n / env python3
# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Tue Nov 21 1 0 : 2 4 : 0 9 2017
32

@author : amtsdg
”””
import m a t p l o t l i b . p y p l o t a s pt , numpy a s np , stommel subs Copy a s s t
phip=np . p i /4
phim=−np . p i /4
Rmin=0.0001
Rmax=15
nR=1000
F=1
tau=0
R=Rmin+(Rmax−Rmin ) ∗ np . a r a n g e (nR ) / ( nR−1)
pt . f i g u r e ( 1 )
pt . c l f ( )
f o r Rtemp i n R:
w, Ts , Tc = s t . c a l c e q s t r e s s ( Rtemp , phip , phim , tau )

f o r cm i n np . a r a n g e (w . s i z e ) :
mat=np . a r r a y ( [ [ − 1 /F, −0.5/F , 0 ] , [ Tc [ cm] , −Rtemp , w [ cm ] ] , [ − Ts [ cm] , −w [ cm] , −R
e i g v a l , e i g v e c=np . l i n a l g . e i g ( mat )
i f max( e i g v a l . r e a l ) > 0 :
pt . p l o t ( Rtemp , w [ cm ] , ’ rx ’ )
else :
pt . p l o t ( Rtemp , w [ cm ] , ’ ko ’ )
#pt . xlim ( xmin= −0.1 , xmax=2.1)
#pt . x t i c k s ( np . a r a n g e ( −0.1 , 2 . 5 , 0 . 5 ) )
#pt . ylim ( ymin= −0.6 , ymax=1.3)
#pt . y t i c k s ( np . a r a n g e ( −0.6 , 1 . 6 , 0 . 2 ) )
pt . a x h l i n e ( 0 , c o l o r =’k ’ , l i n e s t y l e =’−−’, l i n e w i d t h =0.9)
pt . a x h l i n e ( tau , c o l o r =’k ’ , l i n e s t y l e = ’ : ’ , l i n e w i d t h =0.9)
pt . x l a b e l ( ”R” )
pt . y l a b e l ( ” $w$ ” )

A.1.3

Bifurcation code for pure thermal driven flow with stress

#!/ u s r / b i n / env python3
# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Tue Nov 21 1 0 : 2 4 : 0 9 2017
33

@author : amtsdg
”””
import m a t p l o t l i b . p y p l o t a s pt , numpy a s np , stommel subs Copy a s s t
phip=np . p i /4
phim=−np . p i /4
Rmin=0.0001
Rmax=15
nR=1000
F=1
tau=2
R=Rmin+(Rmax−Rmin ) ∗ np . a r a n g e (nR ) / ( nR−1)
pt . f i g u r e ( 1 )
pt . c l f ( )
f o r Rtemp i n R:
w, Ts , Tc = s t . c a l c e q s t r e s s ( Rtemp , phip , phim , tau )

f o r cm i n np . a r a n g e (w . s i z e ) :
mat=np . a r r a y ( [ [ − 1 /F, −0.5/F , 0 ] , [ Tc [ cm] , −Rtemp , w [ cm ] ] , [ − Ts [ cm] , −w [ cm] , −R
e i g v a l , e i g v e c=np . l i n a l g . e i g ( mat )
i f max( e i g v a l . r e a l ) > 0 :
pt . p l o t ( Rtemp , w [ cm ] , ’ rx ’ )
else :
pt . p l o t ( Rtemp , w [ cm ] , ’ ko ’ )
#pt . xlim ( xmin= −0.1 , xmax=2.1)
#pt . x t i c k s ( np . a r a n g e ( −0.1 , 2 . 5 , 0 . 5 ) )
#pt . ylim ( ymin= −0.6 , ymax=1.3)
#pt . y t i c k s ( np . a r a n g e ( −0.6 , 1 . 6 , 0 . 2 ) )
pt . a x h l i n e ( 0 , c o l o r =’k ’ , l i n e s t y l e =’−−’, l i n e w i d t h =0.9)
pt . a x h l i n e ( tau , c o l o r =’k ’ , l i n e s t y l e = ’ : ’ , l i n e w i d t h =0.9)
pt . x l a b e l ( ”R” )
pt . y l a b e l ( ” $w$ ” )

A.1.4

Bifurcation code for salinity driven flow

# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Mon Dec 18 2 2 : 4 1 : 5 2 2017

34

@author : waqas
”””
import m a t p l o t l i b . p y p l o t a s pt , numpy a s np , stommel subs Copy a s s t
phip=np . p i /4
phim=−np . p i /4
Rmin=0.0001
Rmax=15
nR=1000
Pr=1
tau=0
D=1.5
gam=0
R=Rmin+(Rmax−Rmin ) ∗ np . a r a n g e (nR ) / ( nR−1)
pt . f i g u r e ( 1 )
pt . c l f ( )
f o r Rtemp i n R:
w, Ts , Tc , Ss , Sc = s t . c a l c t r i a l ( Rtemp , D, tau , gam)
f o r cm i n np . a r a n g e (w . s i z e ) :
F=1/(Rtemp∗Pr )
mat=np . a r r a y ( [ [ − 1 /F, −0.5/F , 0 , (D∗ 0 . 5 ) / F , 0 ] ,
[ Tc [ cm] , −Rtemp−gam , w [ cm ] , 0 , 0 ] ,
[−Ts [ cm] , −w [ cm] , −Rtemp−gam , 0 , 0 ] ,
[ Sc [ cm] , 0 , 0 , − Rtemp , w [ cm ] ] ,
[− Ss [ cm] , 0 , 0 , −w [ cm] , −Rtemp ] ] )
e i g v a l , e i g v e c=np . l i n a l g . e i g ( mat )
i f max( e i g v a l . r e a l ) > 0 :
pt . p l o t ( Rtemp , w [ cm ] , ’ rx ’ , l i n e w i d t h =0.5)
else :
pt . p l o t ( Rtemp , w [ cm ] , ’ ko ’ , l i n e w i d t h =0.5)
#tau =0, gam=1, D=0.5/D=1
#pt . xlim ( xmin= −0.1 , xmax=3.1)
#pt . x t i c k s ( np . a r a n g e ( −0.1 , 3 . 6 , 0 . 5 ) )
#pt . ylim ( ymin=−1, ymax=0.6)
#pt . y t i c k s ( np . a r a n g e ( −1 , 0 . 8 , 0 . 2 ) )
#tau=−1, gam=1
#pt . xlim ( xmin= −0.1 , xmax=2.1)
#pt . x t i c k s ( np . a r a n g e ( −0.1 , 2 . 5 , 0 . 5 ) )

35

#pt . ylim ( ymin= −1.6 , ymax=0.3)
#pt . y t i c k s ( np . a r a n g e ( −1.6 , 0 . 6 , 0 . 2 ) )
pt . a x h l i n e ( 0 , c o l o r =’k ’ , l i n e s t y l e =’−−’, l i n e w i d t h =0.9)
pt . a x h l i n e ( tau , c o l o r =’k ’ , l i n e s t y l e = ’ : ’ , l i n e w i d t h =0.9)
pt . x l a b e l ( ”R” )
pt . y l a b e l ( ” $w$ ” )

A.1.5

Bifurcation code for salinity with temperature restoring

# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Mon Dec 18 2 2 : 4 1 : 5 2 2017
@author : waqas
”””
import m a t p l o t l i b . p y p l o t a s pt , numpy a s np , stommel subs Copy a s s t
phip=np . p i /4
phim=−np . p i /4
Rmin=0.0001
Rmax=15
nR=1000
Pr=10
tau=0
D=1
gam=1
R=Rmin+(Rmax−Rmin ) ∗ np . a r a n g e (nR ) / ( nR−1)
pt . f i g u r e ( 1 )
pt . c l f ( )
f o r Rtemp i n R:
w, Ts , Tc , Ss , Sc = s t . c a l c t r i a l ( Rtemp , D, tau , gam)
f o r cm i n np . a r a n g e (w . s i z e ) :
F=1/(Rtemp∗Pr )
mat=np . a r r a y ( [ [ − 1 /F, −0.5/F , 0 , (D∗ 0 . 5 ) / F , 0 ] ,
[ Tc [ cm] , −Rtemp−gam , w [ cm ] , 0 , 0 ] ,
[−Ts [ cm] , −w [ cm] , −Rtemp−gam , 0 , 0 ] ,
[ Sc [ cm] , 0 , 0 , − Rtemp , w [ cm ] ] ,
[− Ss [ cm] , 0 , 0 , −w [ cm] , −Rtemp ] ] )
e i g v a l , e i g v e c=np . l i n a l g . e i g ( mat )
i f max( e i g v a l . r e a l ) > 0 :
pt . p l o t ( Rtemp , w [ cm ] , ’ rx ’ , l i n e w i d t h =0.5)
36

else :
pt . p l o t ( Rtemp , w [ cm ] , ’ ko ’ , l i n e w i d t h =0.5)
#tau =0, gam=1, D=0.5/D=1
pt . xlim ( xmin= −0.1 , xmax=3.1)
pt . x t i c k s ( np . a r a n g e ( −0.1 , 3 . 6 , 0 . 5 ) )
pt . ylim ( ymin=−1, ymax=0.6)
pt . y t i c k s ( np . a r a n g e ( −1 , 0 . 8 , 0 . 2 ) )
#tau =0, gam=−1
#pt . xlim ( xmin= −0.1 , xmax=6)
#pt . x t i c k s ( np . a r a n g e ( −0.1 , 6 , 0 . 5 ) )
#pt . ylim ( ymin= −0.5 , ymax=0.6)
#pt . y t i c k s ( np . a r a n g e ( −0.5 , 1 . 3 , 0 . 2 ) )
#tau=−1, gam=1
#pt . xlim ( xmin= −0.1 , xmax=2.1)
#pt . x t i c k s ( np . a r a n g e ( −0.1 , 2 . 5 , 0 . 5 ) )
#pt . ylim ( ymin= −1.6 , ymax=0.3)
#pt . y t i c k s ( np . a r a n g e ( −1.6 , 0 . 6 , 0 . 2 ) )
pt . a x h l i n e ( 0 , c o l o r =’k ’ , l i n e s t y l e =’−−’, l i n e w i d t h =0.9)
pt . a x h l i n e ( tau , c o l o r =’k ’ , l i n e s t y l e = ’ : ’ , l i n e w i d t h =0.9)
pt . x l a b e l ( ”R” )
pt . y l a b e l ( ” $w$ ” )

A.2

RK4 for type 1 and type 3 convection under purely
thermal driving

# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Sun Nov 12 2 2 : 1 6 : 2 8 2017
@author : mm17wr
”””
import numpy a s np , m a t p l o t l i b . p y p l o t a s pt
from math import s i n , cos , p i
dt = 0 . 0 1
# step s i z e
runtime = 100
# time o v e r which t o run t h e model
n s t e p s = i n t ( runtime / dt )
# parameters
37

F=1
R=0.1
p h i p l u s=p i /4
phiminus=−p i /4
# i n i t i a l conditions :
w=0
t s =0
t c=0
t=0
n=0 # number o f s t e p s taken
wr=np . a r r a y ( [ ] )
t s r=np . a r r a y ( [ ] )
t c r=np . a r r a y ( [ ] )
t r r=np . a r r a y ( [ ] )
d e f f (w, t s ) :
r e t u r n −( t s / 2 . 0 + w) / F
d e f g (w, t s , t c ) :
r e t u r n 2 . 0 ∗ ( s i n ( p h i p l u s ) − s i n ( phiminus ) ) + (w ∗ t c ) − (R ∗ t s )
d e f h (w, t s , t c ) :
r e t u r n 2 . 0 ∗ ( c o s ( p h i p l u s ) − c o s ( phiminus ) ) − (w ∗ t s ) − (R ∗ t c )
d e f rk4 (w, t s , t c ) :
k1 = f (w, t s )
l 1 = g (w, t s , t c )
m1 = h (w, t s , t c )
k2 = f (w + k1 ∗ dt / 2 , t s + l 1 ∗ dt / 2 )
l 2 = g (w + k1 ∗ dt / 2 , t s + l 1 ∗ dt / 2 , t c + m1∗ dt / 2 )
m2 = h (w + k1 ∗ dt / 2 , t s + l 1 ∗ dt / 2 , t c + m1∗ dt / 2 )
k3 = f (w + k2 ∗ dt / 2 , t s + l 2 ∗ dt / 2 )
l 3 = g (w + k2 ∗ dt / 2 , t s + l 2 ∗ dt / 2 , t c + m2∗ dt / 2 )
m3 = h (w + k2 ∗ dt / 2 , t s + l 2 ∗ dt / 2 , t c + m2∗ dt / 2 )
k4 = f (w + k3 ∗ dt / 2 , t s + l 3 ∗ dt / 2 )
l 4 = g (w + k3 ∗ dt / 2 , t s + l 3 ∗ dt / 2 , t c + m3∗ dt / 2 )
m4 = h (w + k3 ∗ dt / 2 , t s + l 3 ∗ dt / 2 , t c + m3∗ dt / 2 )
w new = w + ( dt / 6 . 0 ) ∗ ( k1 + 2∗ k2 + 2∗ k3 + k4 )
t s n e w = t s + ( dt / 6 . 0 ) ∗ ( l 1 + 2∗ l 2 + 2∗ l 3 + l 4 )
tc new = t c + ( dt / 6 . 0 ) ∗ (m1 + 2∗m2 + 2∗m3 + m4)
w = w new
t s = ts new

38

t c = tc new
r e t u r n w, t s , t c
f o r i in range ( nsteps ) :
w, t s , t c = rk4 (w, t s , t c )
t = t + dt
wr=np . append ( wr , w)
t s r=np . append ( t s r , t s )
t c r=np . append ( t c r , t c )
t r r=np . append ( t r r , t )
pt . p l o t ( t r r , wr , ’ r ’ , l a b e l =’w’ )
pt . p l o t ( t r r , t s r , ’ b ’ , l a b e l =’Ts ’ )
pt . p l o t ( t r r , t c r , ’ g ’ , l a b e l =’Tc ’ )
p r i n t wr [ 9 9 9 9 ]
print tsr [9999]
print tcr [9999]
pt . l e g e n d ( )
#pt . t i t l e ( ” rk4 ” )
pt . y l a b e l ( ’ $w , T {1}ˆ{ s } , T {1}ˆ{ c }$ ’ )
pt . x l a b e l ( ’ $t$ ’ )
f i g u r e t e x t = ”R = %s \nF = %s ” % (R, F)
pt . f i g t e x t ( 0 . 8 , 0 . 9 , f i g u r e t e x t )
pt . show ( )

A.3

Rung-Kutta scheme used for salinity and temperature
restoring

# −∗− c o d i n g : u t f −8 −∗−
”””
Created on Sun Nov 12 2 2 : 1 6 : 2 8 2017
@author : mm17wr
”””
import numpy a s np , m a t p l o t l i b . p y p l o t a s pt
from math import s i n , cos , p i
dt = 0 . 0 1
# step s i z e
runtime = 100
# time o v e r which t o run t h e model
n s t e p s = i n t ( runtime / dt )
# parameters
Pr=1
R=0.1
F=1/(R∗Pr )
tau=−1
39

gamma=1
D=1
p h i p l u s=p i /4
phiminus=−p i /4
t c c =50
# i n i t i a l conditions :
w=0
t s =0
t c=0
s s =0
s c=0
t=0
n=0 # number o f s t e p s taken
wr=np . a r r a y ( [ ] )
t s r=np . a r r a y ( [ ] )
t c r=np . a r r a y ( [ ] )
t r r=np . a r r a y ( [ ] )
s s r=np . a r r a y ( [ ] )
s c r=np . a r r a y ( [ ] )

d e f f (w, t s , s s ) :
r e t u r n (− t s / 2 . 0 + (D∗ s s ) / 2 . 0 − w + tau ) / F
d e f g (w, t s , t c ) :
r e t u r n 2 . 0 ∗ ( s i n ( p h i p l u s ) − s i n ( phiminus ) ) + (w ∗ t c ) − (R ∗ t s ) + gamma∗
d e f h (w, t s , t c ) :
r e t u r n 2 . 0 ∗ ( c o s ( p h i p l u s ) − c o s ( phiminus ) ) − (w ∗ t s ) − (R ∗ t c ) − gamma∗
d e f u (w, s s , sc , t ) :
i f t>=t c c :
r e t u r n w∗ sc−R∗ s s + 2 . 0 ∗ ( s i n ( p h i p l u s ) − s i n ( phiminus ) )
else :
r e t u r n w∗ sc−R∗ s s
d e f j (w, s s , sc , t ) :
i f t>=t c c :
r e t u r n −w∗ s s −R∗ s c + 2 . 0 ∗ ( c o s ( p h i p l u s ) − c o s ( phiminus ) )
else :
r e t u r n −w∗ s s −R∗ s c
d e f rk4 (w, t s , tc , s s , s c ) :
k1 = f (w, t s , s s ) #w
l 1 = g (w, t s , t c ) #t s
m1 = h (w, t s , t c ) #t c
n1 = u (w, s s , sc , t ) #s s

40

o1 = j (w, s s , sc , t ) #s c
k2 = f (w + k1 ∗ dt / 2 ,
l 2 = g (w + k1 ∗ dt / 2 ,
m2 = h (w + k1 ∗ dt / 2 ,
n2 = u (w + k1 ∗ dt / 2 ,
o2 = j (w + k1 ∗ dt / 2 ,

t s + l 1 ∗ dt / 2 ,
t s + l 1 ∗ dt / 2 ,
t s + l 1 ∗ dt / 2 ,
s s + n1∗ dt / 2 ,
s s + n1∗ dt / 2 ,

s s + n1∗ dt / 2 )
t c + m1∗ dt / 2 )
t c + m1∗ dt / 2 )
s c + o1 ∗ dt / 2 , t )
s c + o1 ∗ dt / 2 , t )

k3 = f (w + k2 ∗ dt / 2 ,
l 3 = g (w + k2 ∗ dt / 2 ,
m3 = h (w + k2 ∗ dt / 2 ,
n3 = u (w + k2 ∗ dt / 2 ,
o3 = j (w + k2 ∗ dt / 2 ,

t s + l 2 ∗ dt / 2 ,
t s + l 2 ∗ dt / 2 ,
t s + l 2 ∗ dt / 2 ,
s s + n2∗ dt / 2 ,
s s + n2∗ dt / 2 ,

s s + n2∗ dt / 2 )
t c + m2∗ dt / 2 )
t c + m2∗ dt / 2 )
s c + o2 ∗ dt / 2 , t )
s c + o2 ∗ dt / 2 , t )

k4 = f (w + k3 ∗ dt / 2 ,
l 4 = g (w + k3 ∗ dt / 2 ,
m4 = h (w + k3 ∗ dt / 2 ,
n4 = u (w + k3 ∗ dt / 2 ,
o4 = j (w + k3 ∗ dt / 2 ,

t s + l 3 ∗ dt / 2 ,
t s + l 3 ∗ dt / 2 ,
t s + l 3 ∗ dt / 2 ,
s s + n3∗ dt / 2 ,
s s + n3∗ dt / 2 ,

s s + n3∗ dt / 2 )
t c + m3∗ dt / 2 )
t c + m3∗ dt / 2 )
s c + o3 ∗ dt / 2 , t )
s c + o3 ∗ dt / 2 , t )

w new = w + ( dt / 6 . 0 )
t s n e w = t s + ( dt / 6 . 0 )
tc new = t c + ( dt / 6 . 0 )
s s n e w = s s + ( dt / 6 . 0 )
sc new = s c + ( dt / 6 . 0 )

∗
∗
∗
∗
∗

( k1 + 2∗ k2 + 2∗ k3 + k4 )
( l 1 + 2∗ l 2 + 2∗ l 3 + l 4 )
(m1 + 2∗m2 + 2∗m3 + m4)
( n1 + 2∗ n2 + 2∗ n3 + n4 )
( o1 + 2∗ o2 + 2∗ o3 + o4 )

w = w new
t s = ts new
t c = tc new
s s = ss new
s c = sc new
r e t u r n w, t s , tc , s s , s c
f o r i in range ( nsteps ) :
w, t s , tc , s s , s c = rk4 (w, t s , tc , s s , s c )
t = t + dt
wr=np . append ( wr , w)
t s r=np . append ( t s r , t s )
t c r=np . append ( t c r , t c )
t r r=np . append ( t r r , t )
s s r=np . append ( s s r , s s )
s c r=np . append ( s c r , s c )
pt . p l o t ( t r r , wr , ’ r ’ , l a b e l =’$w$ ’ )
#pt . p l o t ( t r r , t s r , ’ b ’ , l a b e l =’$T {1}ˆ{ s }$ ’ )
#pt . p l o t ( t r r , t c r , ’ g ’ , l a b e l =’$T {1}ˆ{ c }$ ’ )
#pt . p l o t ( t r r , s s r , ’ y e l l o w ’ , l a b e l =’ $S {1}ˆ{ s }$ ’ )

41

#pt . p l o t ( t r r , s c r , ’ bla ck ’ , l a b e l =’ $S {1}ˆ{ c }$ ’ )
p r i n t wr [ 9 9 9 9 ]
pt . l e g e n d ( )
#pt . t i t l e ( ” rk4 ” )
pt . x l a b e l ( ’ $t$ ’ )
pt . y l a b e l ( ’ $w$ ’ )
f i g u r e t e x t = ”R = %s \nF = %s ” % (R, F)
pt . f i g t e x t ( 0 . 8 , 0 . 9 , f i g u r e t e x t )
pt . show ( )

42

Appendix B

Second-order dynamical systems
B.1

Fixed-point analysis

In this section we will discuss the general case of a second-order dynamical system of the
form
dx
= f (x, y),
dt
(B.1)
dy
= g(x, y),
dt
and later will apply the same knowledge and analysis to systems of higher order. The
above is defined to have a fixed point if for some values (x∗ , y ∗ ) we obtain
f (x∗ , y ∗ ) = g(x∗ , y ∗ ) = 0.
Now, if we consider a small change, , about each of the fixed points (x∗ , y ∗ ) where ||  1,
we linearise the system (B.1) as

x(t) = x∗ + x̂(t),

(B.2)

∗

(B.3)

y(t) = y + ŷ(t).

By substituting (B.4) into our system (B.1) and Taylor expanding about the fixed points
we obtain
∂f
∂f
dx̂
= f (x∗ , y ∗ ) + x̂ (x∗ , y ∗ ) + ŷ (x∗ , y ∗ ),
dt
∂x
∂y
dŷ
∂g
∂g

= g(x∗ , y ∗ ) + x̂ (x∗ , y ∗ ) + ŷ (x∗ , y ∗ ).
dt
∂x
∂y



(B.4)
(B.5)

Since  is assumed to be small we can disregard higher order terms and since we know
f (x∗ , y ∗ ) = g(x∗ , y ∗ ) = 0 this can be cancelled. Furthermore, dividing by  we can write
(B.4) and (B.5) as the following matrix system :
 
  
d x̂
fx fy
x̂
=
,
(B.6)
gx gy
ŷ
dt ŷ
43

where the 2 × 2 matrix is the Jacobian, J, of the linearised system evaluated at the fixed
points and the subscripts denote the partial derivatives. We determine the behaviour of
the system (B.6) entirely by its eigenvalues λ1 , λ2 with corresponding eigenvectors v1 =
T
T
r1 s1 , v2 = r2 s2 . Its solution is of the form
   
 
x̂
r1 λ1 t
r
=
e + 2 e λ2 t .
ŷ
s1
s2

(B.7)

We can see above that for positive eigenvalues the system will be unstable and for negative
it will experience stable behaviour.
Similarly, for complex eigenvalues of the form λ1,2 = α ± iβ we have the solution :
x̂(t) = eαt (A cos(βt) + B sin(βt))
αt

ŷ(t) = e (C cos(βt) + D sin(βt)),

(B.8)
(B.9)

where A, B, C and D are constants. And so the system will experience oscillations in time
in both x and y and we can see how the sign of the real part, α, determines the behaviour
of the solution. When α is positive the solution will grow in time and for negative α the
solution will decay.

B.2

Bifurcations

A system of ODEs of the form
dx
= f (x, µ),
dt

(B.10)

has a bifurcation if there is an observable change in the behaviour of the systems at some
point µ = µ∗ , usually we judge this ‘change’ by a change in the stability of fixed points.
We usually deal with two general types of bifurcations, when a real eigenvalue becomes
zero and when a pair of complex eigenvalues cross the real axis, known as stationary and
oscillatory respectively.

44