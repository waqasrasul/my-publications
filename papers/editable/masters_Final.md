Linear Stability Analysis on
Rotating Double-Diffusive
Convection
By Waqas Rasul
Supervised by Professor David Hughes

A dissertation submitted in partial fulfilment of the requirements
of the University of Leeds for the degree of
M.Sc. Atmosphere-Ocean Dynamics
School of Mathematics
University of Leeds
United Kingdom
December 5, 2026

Abstract
Double-diffusive systems are natural phenomenon which arise within a fluid containing two
or more properties which have opposite effects to the vertical density gradient and have
different rates of diffusion. An example of such a system is the thermohaline circulation
of the Earth’s ocean which is driven by density gradients of heat and freshwater fluxes.
Although the linear stability properties of double-diffusive systems have been investigated previously, there is little work done on the effects rotation has on such a system.
The addition of rotation is an interesting case to consider in double-diffusion since it could
allow us to better understand the growth rate of finger formation in large planets. Some
of the more recent works for which rotation is included in the equations for momentum
have been carried out by Moll and Garaud (2016) and Sengupta and Garaud (2018), for
example. However, a full stability analysis is yet to be carried out. This paper considers
some of the effects rotation has on the dynamics on rotating double-diffusive convection
and its role at the onset of instability to various non-dimensional parameters.

ii

Acknowledgements
I would like to extend my thanks toward professor David Hughes whose guidance, insight
and patience was paramount to the completion of this work. To my wonderful girlfriend
Sarah, for all of your support throughout the project. And to my family, who provided
all the distractions I needed.

iii

Declaration
I understand the nature of plagiarism, and I am aware of the University’s policy on this.
I confirm sole authorship of this work except where appropriate credit has been given by
referencing the work of others.

December 5, 2026
Signature

Date

iv

Contents
1 Introduction

1

2 Mathematical background

4

2.1

Conservation equations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5

2.1.1

Mass conservation . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5

2.1.2

Momentum conservation . . . . . . . . . . . . . . . . . . . . . . . . .

6

2.1.3

Energy conservation . . . . . . . . . . . . . . . . . . . . . . . . . . .

7

2.2

Boussinesq approximation . . . . . . . . . . . . . . . . . . . . . . . . . . . .

8

2.3

Perturbation equations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

9

2.4

Scale analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 10

2.5

Non-dimensionalisation

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . 11

3 Thermohaline convection

13

3.1

Linear stability analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 13
3.1.1

Normal modes . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 14

3.1.2

Analysis of the characteristic value problem . . . . . . . . . . . . . . 15

4 The effects of Rotation

20

4.1

Governing equations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

4.2

Analysis into normal modes . . . . . . . . . . . . . . . . . . . . . . . . . . . 22

4.3

Roots of (4.23) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 27

4.4

Analysis of (4.70) after rescaling . . . . . . . . . . . . . . . . . . . . . . . . 32

4.5

4.4.1

T a0 = 0 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 33

4.4.2

Rs0 = 0 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 36

4.4.3

Rs0 , T a0 6= 0 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 37

Reintroducing wavenumber dependence . . . . . . . . . . . . . . . . . . . . 41

v

MATH5000M

4.6

201079768

Varying the Prandtl number . . . . . . . . . . . . . . . . . . . . . . . . . . . 47

5 Conclusion

50

5.1

Summary . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 50

5.2

Future work . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 51

Bibliography

53

A MATLAB code

56

A.1 Script corresponding to Figure 3.1 . . . . . . . . . . . . . . . . . . . . . . . 56
A.2 Script corresponding to Figures 4.1 and 4.2 . . . . . . . . . . . . . . . . . . 58
A.2.1

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 60

A.2.2

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 60

A.3 Script corresponding to Figures 4.3–4.7. . . . . . . . . . . . . . . . . . . . . 61
A.3.1

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 64

A.4 Script corresponding to Figures 4.8 and 4.9 . . . . . . . . . . . . . . . . . . 65

vi

Chapter 1

Introduction
Some of the earliest works within the field of double-diffusive convection (DDC) date back
as far as Jevons (1857) and Mendenhall and Mason (1923). The results obtained from
these works, which can be accurately described by DDC, were at the time, wrongly understood. Later, the ‘curious’ findings of Stommel et al. (1956) laid the foundations for the
field, but the double-diffusive phenomenon remained alien. DDC is a form of convection
that takes place within a fluid which contains multiple components that diffuse at different
rates. These components must also have opposite effects to the vertical density gradient
and, in the context of oceanography, consist of salt and temperature. A cooler fluid will be
more dense compared to a warmer fluid and it will sink below if, for example, the cooler
fluid was atop a warmer fluid. In a similar manner, a fluid with higher saline concentration is denser than fresher water and, therefore, will sink below its counterpart. The
additional component of a salt gradient to the convection process opens the door to a field
of convection which builds upon our knowledge of single-component convection (SCC), as
in the classically understood Rayleigh-Bénard set-up. This additional component was not
a simple transition in understanding but had forced many scientists and fluid-dynamicists
to find new methods of understanding how convection occurs within a fluid. For example, diffusion in single-component convection is a stable process but in DDC it can act
to release potential energy from the fluid which is heavier on top (Huppert and Turner,
1981). Counter-intuitively, instabilities can even arise if the density decreases with height,
a process which would be deemed stable in SCC.
Let us now recapture the set-up initially conducted by Stommel et al. (1956) in which
warm salty waters overlie cold fresh water – a scenario which can be found in the subtropical regions of the ocean, where warm-salty surface waters lie above colder and fresher
1

MATH5000M

201079768

waters from the poles. Stommel et al. had pictured lowering a long tube into the region
of cooler fresh water. If the water at this low depth was to be primed then as the fluid
slowly rises, its temperature will equilibrate with the warm waters at that level. This
makes the water in the tube warmer, and fresher and therefore less dense than the warm
saltier waters at the same level. The water in the pipe will continue to rise to the surface
perpetually for as long as there is a source. This is true for the opposite case, where waters
may continually flow down.
Stern (1960) showed that the tube wasn’t necessary for this to be possible because
salt diffuses at a slower rate than heat. It was shown that this lower transfer of salt
horizontally, relative to heat contributed similarly to the motion created in the tube. In
this situation, upward and downward motions can be created within the interior of the
fluid, where the fluid contains gradients of temperature and salt. The slower rate of salt
diffusion in the horizontal lead to a formation of tall, thin, convecting cells, called salt
fingers and their scale was predicted by Stern. It is from this, that the name finger-regime
was associated with the warmer saltier waters above cool fresh.
The diffusive regime is identified by the situation where cold fresh water lies above
warm salty water, a name consequently derived from the fact that the transport of heat
and salt is solely through molecular diffusion. Its behaviour was first considered by Turner
and Stommel (1964). By heating below an initially smooth stable salinity gradient, there
began a formation of layers at the bottom of the tank. The fluid, which is heated from
below, becomes less dense and buoyant relative to its position. As the fluid rises, there is a
point where, due to its high salinity, the excess in temperature can no longer compensate.
As a result of this, the first layer becomes a well mixed layer with high salinity, and near
uniform temperature and salinity distribution. The process of layer formation is due to
to the diffusion of heat relative to salt diffusion. Heat will diffuse faster than salt and
will begin convecting in the new layer, while salt will maintain the stability in the layers
below.
To begin this report, Chapter 2 goes through the fundamental theory upon which DDC
is based. Here, the derivation of the main equations of DDC will be obtained as well as
explanations regarding their relevance and description of parameters. Chapter 3 starts
off with the linearisation of the equations derived in Chapter 2. The states for which
instability will manifest itself is derived and the analytical work for the behaviour of the
roots for each of these states is obtained. At the end of Chapter 3, the stability boundary

2

MATH5000M

201079768

is numerically computed to assess the behaviour of these roots and how stabilities are
exchanged. Essentially, the aim of Chapter 3 is to revisit some of the previous work of
stability analysis on non-rotating DDC. For more detailed works, one could see Baines
and Gill (1969), Turner (1973). Chapter 4 constitutes the largest part of this report, and
for good reason. So far, there is limited research in terms of how rotation affects the
linear stability properties of DDC. We will see how the addition of a single term in the
momentum equation leads to a vast change in our governing equations. In order to make
the analytical solutions simpler to deal with, a scaling is carried out which suppresses
wavenumber dependence. By doing this, one can observe the stability properties without
losing the full sense of the physical system for which it describes. Finally, the inclusion
of a wavenumber dependence is carried out for a range of wavenumbers and the system is
solved therein. By changing three main parameters, P r, Rs and T a, one is able to better
understand how the onset of instability responds to these changes.

3

Chapter 2

Mathematical background
In this chapter we formulate the most useful equations in the study of DDC. In the case
of analysing the stability of a system, we aim to first consider how it responds to small
perturbations from an initial state of rest. The question here is, once the system has been
disturbed about its rest state, will it return to equilibrium, or grow in amplitude to never
return? In any hydrodynamical system, the condition of stability remains only if there
exists no mode for which it could be unstable, and the condition for instability remains,
even if there is one mode for which it is unstable (Chandrasekhar, 1961).
The point at which the states of stability and instability meet is known as the marginal
state which is the position of neutral stability. This is the point at which a system goes
from being completely unstable to stable. The opposite is also true. If a system is governed
by the parameters X1 , . . . , Xn say, then the locus of marginal states is given as

f (X1 , . . . , Xn ) = 0,

(2.1)

and determining this is the aim of linear stability analysis. The parameters which govern DDC are given by equations in the sections to come. These equations are mainly
dependent on several key properties and include pressure, density, momentum, temperature differences and salt concentration. The classification of the marginal states comes as
either stationary (ordinary) or oscillatory (overstable) convection. This is determined by
the eigenvalues of the system for which the real part of the solution is zero.
We first begin with the governing set of equations in their full, nonlinear, form. We
further reduce these equations through perturbations, non-dimensionalisation, and lineari-

4

MATH5000M

201079768

sation of higher order terms. Further, the analysis of the normal modes of the systems
response to perturbations is crucial within the analysis of the systems stability. Since a
system is only stable for all possible modes of disturbances, we must test its response to all
possible disturbances. This can be done by expressing a superposition of Fourier modes.
If the system is confined between two plates, we can analyse disturbances to the system
in terms of two-dimensional waves (cf. (3.8)). It is then possible to reduce the system to
a characteristic value problem by assessing the conditions of which stationary and oscillatory instability can take place. From here, one can determine the critical Rayleigh values
along which the system manifests either stationary or oscillatory instability.

2.1

Conservation equations

Some of the most useful equations in fluid dynamics are the conservation equations for
mass, momentum, and energy. These equations serve as fundamental foundations from
which the dynamics of DDC can be investigated.

2.1.1

Mass conservation

The first of the conservation equations introduced here is that which governs conservation
of mass. This states that in any fluid dynamical system, or any system in which matter
is contained, mass can neither be created nor destroyed. This is widely referred to as the
continuity equation in a mathematical framework. In terms of its mathematical symbolism,
it can be written as
∂ρ
+ ∇ · (ρu) = 0,
∂t

(2.2)

where ρ is density and u is the velocity vector and ∇· is the divergence operator. So,
for a given closed surface, the rate of change of mass enclosed by the surface is equal to
the mass that leaves. Simply put, the total mass in the system does not change in time
(Paterson, 1983). We can expand (2.2) using the product rule
∂ρ
+ ρ (∇ · u) + (u · ∇) ρ = 0
∂t
Dρ
=⇒
+ ρ (∇ · u) = 0,
Dt

5

(2.3)

MATH5000M

201079768

where Dρ/Dt is the material derivative.
We are interested in DDC within the ocean, therefore one can introduce the incompressibility constraint

∇ · u = 0,

(2.4)

since water, although slightly compressible in average conditions, is considered incompressible (Dijkstra, 2007). In fact, (2.4) puts a constraint on the velocity field which can
be exploited. Namely, incompressible flows follow a solenoidal velocity flow field.
Next, we can also assume a linear equation of state for density

ρ = ρ0 (1 − αT + βS) ,

(2.5)

where ρ0 is the mean density at some arbitrary height. Also, α and β are coefficients of
expansion which are positive for changes in temperature and salinity at constant pressure.
These can be defined as
1
α=−
ρ



∂ρ
∂T



1
, β=
ρ
S, p



∂ρ
∂S


.

(2.6)

T, p

For seawater, the expansion coefficients for heat and salt are α = 2 × 10−4 / ℃ and
β = 8 × 10−4 / S, respectively (Sreenivas et al., 2009). Furthermore, T and S represent
temperature and salt concentration, respectively. Equation (2.5) suggests that for increases
(decreases) in temperature, the density will decrease (increase). In the other situation,
increases (decreases) in salt concentration will increase (decrease) the density level.

2.1.2

Momentum conservation

Since momentum must also be conserved, we can introduce the simplificaion of the NavierStokes equations. In the absence of any rotational effects, the momentum equations are
written as

ρ


∂u
+ (u · ∇) u = −∇p + ρF + µ∇2 u,
∂t

6

(2.7)

MATH5000M

201079768

where p is pressure acting in the opposite direction to the flow, and µ is molecular dynamic
viscosity, which is the measure of internal resistance of a fluid (Gill, 1982). The sum of
external body forces is referred to by F. In the context the ocean we will take F = −gez ,
where g is the acceleration due to gravity acting in the negative vertical direction. For
µ = 0, equations (2.4) and (2.7) are the most notable Euler equations. It is fair to note
that, in the present situation, there are no rotational effects included. This will be taken
into consideration in the next chapter.

2.1.3

Energy conservation

The process of convection makes up half of ‘diffusive-convection’ and two properties (or
more) are essential to flows which are driven by this process. In the context of this work,
the properties which we are interested in are temperature, and salt. As is known, warmer
fluids compared to cooler fluids are less dense and tend to rise, while cooler fluids, which
are denser, will sink. In a similar way, saltier waters are much denser than their fresh-water
counterparts. In the ocean, the interactions between fresher, saltier, warmer, and cooler
parts of the ocean lead to the name: thermohaline convection (THC). These components
have opposing effects to the vertical density gradient and have different rates of diffusion,
therefore satisfying the criteria for DDC. The name thermohaline stems from ‘Thermo’,
meaning the component of temperature, and ‘haline’ which constitutes the component of
salt.
Since heat and salt are forms of matter, these can again be governed by conservation
equations since matter cannot be created nor destroyed. A principle which is a direct
result of the first law of thermodynamics. The law states that the total energy content
of any isolated system must remain constant over time, and can only be transferred or
transformed from one state to another. The processes can be achieved through work or
heat, and Energy can take the form of work and heat. These are the forms that energy
must take in order to be transferred across the system. In this sense, from conservation
of energy, we can define equations for both heat and salt as
∂T
+ (u · ∇) T = κT ∇2 T,
∂t
∂S
+ (u · ∇) S = κS ∇2 S.
∂t

7

(2.8)
(2.9)

MATH5000M

201079768

Here, κT , κS represent the thermal and salt rates of diffusivity where κT  κS since
salt diffuses much more slower than heat (Huppert and Turner, 1981). Typical values
of these diffusive rates are κT = 1.4 × 10− 7 m2 /s, κS = 1.4 × 10− 9 m2 /s. This idea is
quite intuitive as heat can diffuse through solid boundaries, whereas salt cannot. The
temperature and salinity fields, T and S, can be separated into linear stratifications, T̄ (z),
S̄(z) and perturbations about this mean state denoted as T 0 , S 0 . The temperature and
salinity profiles are functions of the vertical.

2.2

Boussinesq approximation

Starting with (2.7), we take F = −gez acting in the negative vertical, and molecular
viscosity µ assumed constant. We aim to perturb pressure by p = p0 + p0 , and density by
ρ = ρ0 + ρ0 , where p0 and ρ0 denote average values, and primes indicate perturbations.
Substituting these into (2.7) we obtain

0

ρ0 + ρ





∂u
+ (u · ∇) u
∂t





= −∇ p0 + p0 − ρ0 + ρ0 gez + µ∇2 u,

(2.10)

and using the hydrostatic approximation, ∇p0 = −ρ0 gez , this reduces to

ρ0 + ρ0

 Du
= −∇p0 − ρ0 gez + µ∇2 u.
Dt

(2.11)

If we divide by ρ0 , we see the that the density variation, ρ0 /ρ0 , appears both in intertia
and that which is multiplied by gravity (buoyancy term). The Boussinseq approximation
suggests to neglect the density ratio in the inertial terms but retaining the buoyancy
combination. Using this approximation, we can obtain the momentum equation in the
Boussinesq approximation for an incompressible fluid
Du
1
ρ0
= − ∇p0 − gez + ν∇2 u.
Dt
ρ0
ρ0

(2.12)

Here, ν = µ/ρ0 is the kinematic viscosity, the ratio of dynamic viscosity to density. We
will now neglect the use of primes for convenience.

8

MATH5000M

2.3

201079768

Perturbation equations

The equations for heat and salt are governed by (2.8) and (2.9). Let’s consider first a
motionless, horizontal layer of fluid, with temperature and salinity as functions of the
vertical; and maintain a steady temperature gradient. So, we take

u ≡ 0 and T ≡ T (z) .

(2.13)

So, the temperature equation in the steady state, with no motion can be written as

∇2 T = 0,
=⇒

∂2T
= 0,
∂z 2

(2.14)

since T is a function of the vertical. This has solution T = Az + T0 , where A is a constant,
and is negative for an adverse temperature gradient, and T (0) = T0 . We aim to now
perturb this by some fluctuating temperature θ(x, z, t) as

T = Az + T0 + θ (x, z, t) = T̄ + θ.

(2.15)

Upon substitution of this perturbed state into the equation for temperature, (2.8), we
obtain
∂θ
∂ T̄
+w
+ u · ∇θ = κT ∇2 θ.
∂t
∂z

(2.16)

Similarly, for the salt equation (2.9), if we define the perturbation Σ(x, z, t), then we
arrive at the following perturbation equation for salt
∂Σ
∂ S̄
+w
+ u · ∇Σ = κS ∇2 Σ.
∂t
∂z

(2.17)

The mean temperature and salinty gradients, ∂z T̄ and ∂z S̄, can either be negative (positive) for the diffusive (fingering) case. These distributions are linear in the vertical between
the upper and lower boundaries – in the absence of convection (Veronis, 1965). In order

9

MATH5000M

201079768

that temperature is a destabilising process and salt stabilising, then they are defined as
strictly positive. So, we have derived the governing equations for mass conservation, fluid
momentum, and energy conservation in their full, nonlinear, Boussinesq form in two dimensions. These are equations (2.4), (2.12), (2.16) and (2.17).

2.4

Scale analysis

We now aim to introduce the scaling arguments which lead to the choices for nondimensionalisation in the next section. Length scales are denoted using hLi, while the
velocity and time scales are hti, hui. Heat, salt, pressure and density have scales hθi, hΣi,
hpi, and hρi. An important part of the scaling here is the thermal diffusivity rate κT ,
which is used to scale both time and velocity. The appearance of this allows the thermal
diffusive rate to occur in both the non-dimensional Rayleigh numbers for temperature and
salinity concentration, (2.25), and the diffusivity ratio τ in (2.27).
Molecular dissipation is critical to double-diffusive convection, and we expect that the
magnitude of the diffusive terms for temperature scales comparably with differences in
temperature (Radko, 2013). The same arguments can be used for salinity. So, we expect
these to scale according to

hθi ∼ hLi∆θ, hΣi ∼ hLi∆Σ.

(2.18)

In (2.5) we should expect that temperature and salinity changes should affect the equation
of state comparably. So, differences of temperature say, are not overwhelming against
salinity changes. That being said, we should expect
hρi
∼ αhθi ∼ βhΣi.
hρ0 i

(2.19)

In (2.12), we expect each term on the right hand side to be of the same order; so the
pressure gradient term 1/ρ0 ∇p, the buoyancy term ρ/ρ0 g, and viscous dissipation ν∇2 u,
should be expected to scale as
hpi
hρi
hui
∼g
∼ν
.
ρ0 hLi
ρ0
hLi2

10

(2.20)

MATH5000M

201079768

Finally, we will use the thermal diffusivity to scale time, and velocities. So, in the nonlinear terms we can expect scaling of the form
1
hui
κT
∼
∼
,
hti
hLi
hLi2

(2.21)

and the use of the thermal diffusive rate in this scale stops the introduction of the Péclet
number (Pe) which is the ratio of advective transport over diffusive transport.

2.5

Non-dimensionalisation

The governing equations are fairly lengthy and so it would be useful to reduce the amount
of parameters within the equations in the form of a few non-dimensional parameters. This
can be done by defining the following non-dimensional variables
 (x, z)
u
t
x0 , z 0 =
, u0 =
, t0 = 2
,
d
κT /d
d /κT
Σ
p
θ
,
Σ0 =
,
p0 =
.
θ0 =
∆θ
∆Σ
κT ρ0 /d2

(2.22)

Here, ∆θ and ∆Σ represent the heat and salt differences between the upper and lower
boundaries. Upon substituting into the equations, and dropping the primes, for mass
(2.4) and momentum (2.12), we obtain

1
Pr



∂u
+ u · ∇u
∂t

∂u ∂w
+
= 0,
∂z
 ∂x

= −∇p + Raθez − RsΣez + ∇2 u.

(2.23)
(2.24)

The non-dimensional thermal and salinity Rayleigh numbers are defined as

Ra =

gα∆θd3
gβ∆Σd3
, Rs =
,
κT ν
κT ν

(2.25)

and the Prandtl number P r = ν/κT , which is the ratio of momentum diffusivity to thermal
diffusivity. Typically, this value is 7.2 for seawater at approximately 20 ◦C. For colder
water, this value is about 10 (Baines and Gill, 1969). Similarly, we obtain the non-

11

MATH5000M

201079768

dimensional equations for temperature and salt,
∂θ
+ u · ∇θ − ∇2 θ = −w,
∂t
∂Σ
+ u · ∇Σ − τ ∇2 Σ = −w.
∂t

(2.26)
(2.27)

where τ = κS /κT is ratio of the salinity and thermal diffusivity. Furthermore, for coldsalty waters, this value is around 0.01.

12

Chapter 3

Thermohaline convection
3.1

Linear stability analysis

Linear stability analysis essentially consists of three parts. Here, we further reduced our
governing equations to form three PDEs where we analyse the disturbances in a complete
set of normal modes, and analyse the stability of a characteristic value problem. Further,
we encounter the principal of exchange of stability and discuss its validity.
In order to linearise the non-dimensional equations we obtained in (2.17)–(2.24) we
neglect the higher order terms. Equation (2.23) is already linear and by this, there is
constraint on the velocity field. Consequently, it is possible to introduce the streamfunction
relationship given by

u=−

∂ψ
∂ψ
, and w =
.
∂z
∂x

∂
∂
By taking ∂x
(vertical)− ∂z
(horizontal) in the momentum equations (2.24), we can express

in terms of the streamfunction. After some cancellations, this can be given as
1
Pr




∂ 2
∂θ
∂Σ
∇ ψ + J (ψ, ∇2 ψ) − ∇4 ψ = −Ra
+ Rs
,
∂t
∂x
∂x

(3.1)

where J (f, g) = [(∂f /∂x)(∂g/∂z) − (∂f /∂z)(∂g/∂x)]. Also, the nonlinear equations for
temperature and salt can be expressed as



∂
∂ψ
2
− ∇ θ + J (ψ, θ) = − ,
∂t
∂x
13

(3.2)

MATH5000M

201079768



∂
∂ψ
− τ ∇2 Σ + J (ψ, Σ) = − .
∂t
∂x

(3.3)

By rearranging and neglecting nonlinear terms, we obtain the following linear set of
equations for (3.1)–(3.3)



∂θ
1 ∂
∂Σ
2
− ∇ ∇2 ψ = −Ra
+ Rs
,
P r ∂t
∂x
∂x


∂
∂ψ
2
−∇ θ =− ,
∂t
∂x


∂ψ
∂
− τ ∇2 Σ = − .
∂t
∂x

(3.4)
(3.5)
(3.6)

The boundary conditions are to be dynamically free and are given at z = 0, 1. These now
become
ψ = 0,

3.1.1

∂2ψ
= 0, θ = Σ = 0.
∂z 2

(3.7)

Normal modes

Solutions to equations (3.4)–(3.6) can be sought through a Fourier representation of the
form

(ψ, θ, Σ) = Re

h

i

ψ̂, θ̂, Σ̂ ei(kx+mz)+pt .

(3.8)

The horizontal and vertical wavenumbers are given by k and m, where the real part of p
represents the growth rate. The Fourier amplitudes are denoted by hat symbols. When
substituting into our governing equations we obtain


2
−kH
4
p − kH
Pr


ψ̂ + iRak θ̂ − iRsk Σ̂ = 0,


2
ik ψ̂ + p + kH
θ̂ = 0,

2
ik ψ̂ + p + τ kH
Σ̂ = 0.

(3.9)
(3.10)
(3.11)

The above linear system, (3.9)–(3.11), can be written as Ac = 0, where A is a 3 × 3 matrix
and c = (ψ̂, θ̂, Σ̂)T . It has non-trivial solutions if and only if det(A) = 0, since, if this does
not equal zero, then the inverse exists and so c = A−1 0 = 0. The characteristic equation

14

MATH5000M

201079768

is found through determining
2
−kH
4
P r p − kH

iRak

−iRsk

ik

2
p + kH

0

ik

0

2
p + τ kH

det A =

(3.12)

2

2
4
= p3 + kH
(1 + P r + τ )p2 + (P r + τ P r + τ )kH
+ (Rs − Ra)k 2 P r/kH p



6
+τ kH
P r + (Rs − τ Ra) k 2 P r = 0,

2 = k 2 + m2 .
and kH

The horizontal boundary conditions given by (3.7), are dynamically free which and
are conducting of both heat and salt (Turner, 1973, Baines and Gill, 1969). For this
reason, the solution into normal modes can be expressed as the products of an exponential
and sine function. Following from this, we can substitute k = πa, and m = πn for our
horizontal and vertical wavenumbers respectively, where n must be an integer. So, the
cubic polynomial in (3.12) is slightly altered with k 2 = π 2 a2 . It should be noted that,
under the conditions of free boundaries, it is only reasonable to appreciate its theoretical
importance, since it does not possess a great deal of physical interest (Chandrasekhar,
1961).
Equation (3.12) indicates that we are now at a characteristic eigenvalue problem. This
is subject to given values of the parameters within this cubic equation: P r, τ , kH , Ra,
Rs and k and the sign of p determines whether the state of the system is either stable,
unstable, or in a marginal state.

3.1.2

Analysis of the characteristic value problem

The stability of the system depends on the sign of p which has the general form p = pr +ipi
and the transition from stability to instability occurs through a stationary state in which
there is a transition of stability. For any given a2 , we need to determine the critical
Rayleigh number, which is found as the minimum with respect to a2 of the characteristic
values. It is at this point where instability (or instability) will show. Finally, for pi 6= 0
(= 0), the system will display oscillatory behaviour.
We can now begin analysis of the cubic in (3.12) by setting pr = 0 in order to determine the critical Rayleigh number. This is the point at which there is neutral stability
(the marginal state) and the system transitions from unstable to stable and vice versa.
15

MATH5000M

201079768

Applying this to (3.12), and rearranging for Ra we obtain

Ra =

π 2 (a2 + n2 )3 Rs
+
,
a2
τ

(3.13)

which needs to be minimised, according to the principle of exchange of stabilities, and the
lowest value occurs when n = 1. So, for Rayleigh numbers existing below (3.13), then
disturbances of mode a will be stable. For Rayleigh values greater than this, the same
modes of disturbance will exhibit instability. Neutral stability will be displayed at values
equating this Rayleigh number. The crtical Rayleigh value will occur as the minimum Ra
with respect to a2 . Therefore, one can write
∂Ra
2π 4 (a2 + 1)3 6π 4 (a2 + 1)2
=
−
+
= 0,
∂a2
a3
a
1
=⇒ 3a2 = a2 + 1, a2 = ,
2

(3.14)

which we substitute back into (3.13) to find the critical Rayleigh number

Rac =

27π 4 Rs
+
.
4
τ

(3.15)

By writing (3.12) as

p3 + a2 p2 + a1 p + a0 = 0,

(3.16)

where

2
a2 = (P r + τ + 1)kH
,

(3.17)

4
2
a1 = (P r + τ P r + τ )kH
− (Ra − Rs)P rπ 2 a2 /kH
,

(3.18)

6
a0 = τ P rkH
+ (Rs − τ Ra)P rπ 2 a2 ,

(3.19)

we will determine the nature of the other two roots along the marginal stability line (3.15),
along which a3 = 0. It is clear that, since a2 > 0, no roots are complex. Therefore, we
must have two roots which can be either both stable, one stable and one unstable, or two

16

MATH5000M

201079768

unstable roots. The latter case is prohibited since it suggests a2 = 0. By writing the roots
of (3.16) as

p(p + p1 )(p + p2 ) = 0,

(3.20)

where p1 and p2 are positive real values, we find that both roots are stable for a1 positive.
This transitions to one root being stable when a1 is negative.
When pr = 0 and pi 6= 0, then the third root cannot be unstable. If we write

(p2 + ip2i )(p − p1 ) = 0,

(3.21)

where p1 is positive, then this implies a1 is negative. So, the only other case is that the
third root be stable which can be shown as follows. If we now write

(p2 + ip2i )(p + p1 ) = 0,

(3.22)

p1 = a1 ,

(3.23)

p2i = a2 ,

(3.24)

p2i p1 = a3 .

(3.25)

the roots can then be written as

So, one of the roots of the cubic is always stable. The other two can change depending on
how a2 and a3 vary. By combining (3.23)–(3.25) we find that

a1 a2 = a3 .

(3.26)

By using the definitions given in (3.17)–(3.19), we can rearrange the relation (3.26) to give

Ra =

6
6
(P r + τ )(P r + τ P r + τ )kH
(P r + τ )kH
Pr + τ
+
+ Rs
.
2
2
2
2
(P r + 1)π a P r
P r(P r + 1)π a
(P r + 1)

17

(3.27)

MATH5000M

201079768

The minimum Ra with respect to which oscillatory convection takes place occurs for n = 1
and a2 = 1/2. We can then substitute this into (3.27) and rearrange to give the critical
Rayleigh number for the onset of oscillatory instability

Rac =


Pr + τ
τ  27π 4
Rs + (1 + τ ) 1 +
.
Pr + 1
Pr
4

(3.28)

Observing (3.23)–(3.25) we can clearly see that one root, p = −a1 , is always stable. The
other two roots can be determined by observing changes in a2 and a3 . Considering the
case where we have three real roots, then a3 must be negative and it is negative when a2
is also negative. This case is governed by the condition

Ra >

27π 4 Rs
+
,
4
τ

(3.29)

for which two roots are stable and one is unstable. The roots are given given as

p1 = −a1 ,
√
p 2 = a2 ,
√
p 3 = − a2 .

(3.30)
(3.31)
(3.32)

When a2 > 0 then we have a pair of complex conjugate roots given by

p1 = −a1 ,
√
p2 = i a2 ,
√
p3 = −i a2 .

(3.33)
(3.34)
(3.35)

At the point in the stability boundary where the marginal lines are equal, we can see
that a2 = 0. This is due to the fact that at this point a3 = 0, and using (3.26), then
a2 = 0 since a1 cannot be zero. This allows us to write

p2 (p + a1 ) = 0.

18

(3.36)

MATH5000M

201079768

So, at the point where the marginal lines meet we have two zero roots, with one stable
root; this is given as p = −a1 .

Figure 3.1: Plot of the stability boundary for the solutions of (3.15) and (3.28). Here,
P r = 7 and τ = 0.1. The black line indicates the part of the stability boundary where
there is zero growth rate and the system is stable. The red line is where there is zero
growth rate but the system is unstable. The blue line indicates that all roots are real, and
is drawn to show the exchange in stability as the lines cross. It is not part of the stability
boundary.
By covering a large range of Rs values for (3.15) and (3.28) in (3.16) and solving, we
can determine how the solutions behave numerically. Figure 3.1 was obtained in this way
and the colour coordination is explained therein. The plot was produced using the code
which can be found in Appendix A.1. For large negative values the line which is blue has
solutions which confirm with the analytical theory suggested. Namely, on this line, one of
the roots is given by (3.30) and we have an equal and opposite pair given by (3.31) and
(3.32). When the blue and black lines cross there is a change in behaviour for both sets of
solutions. The initially blue line transitions to a marginal stability line whose real root is
given by (3.33). The stationary line (steeper line) is initially stable but, upon intersecting
with the oscillatory line, becomes unstable.

19

Chapter 4

The effects of Rotation
In this chapter we will consider the effects of rotation on the linear stability properties in
DDC. We will see how the addition of a rotation in the momentum equations lead to new
dynamics within the stability diagram. Next, we will analyse the onset of stationary and
oscillatory instability to discover, in the presence of rotation, how the instability in such
a system will manifest.
The Taylor–Proudman theorem states that for an inviscid fluid, for which the motion
is steady, and non-linear terms are neglected in (4.2), then there can be no variation of
motion in the direction of the vertical. The theorem is neatly concluded as

(Ω · ∇) u = 0,

(4.1)

so that all motions are necessarily two-dimensional, and Ω = Ωez acts in the vertical,
where Ω is the characteristic angular velocity.

4.1

Governing equations

Since we are now accounting for a rotational reference frame then, in the Boussinesq
approximation, (2.12) becomes

1 
ρ0
ρ
Du
=− ∇ p−
|Ω × u|2 − gez + ν∇2 u + 2Ω × u.
Dt
ρ0
2
ρ0

(4.2)

Here, the term − 21 |Ω × u|2 is the centrifugal force and it deflects objects away from the
axis of rotation. The Coriolis force, 2Ω × u deflects objects moving horizontally to either
20

MATH5000M

201079768

the right or left of their path with Ω pointing either upwards or downwards. In the same
manner as conducted in the previous chapter, we can reduce the momentum equation above
using the dimensionless quantities as defined by (2.22). From now on, we will assume that
the centrifugal term is almost insignificant in the presence of gravity. By doing so, the
effect of rotation will be limited to Coriolis acceleration, with the centrifugal acceleration
assumed to be absorbed into the pressure term (Vadasz, 1998). In dimensionless form, we
obtain
1
Pr



∂u
+ u · ∇u
∂t



= −∇p + Raθez − RsΣez + ∇2 u +

√

T aez × u.

(4.3)

We have now introduced a new dimensionless term in the presence of rotation in the
momentum equations, known as the Taylor number. It is defined as

Ta =

4d4 Ω2
,
ν2

(4.4)

which is a measure of inertial forces due to rotation, to viscous forces. A large Taylor
number will indicate that rotation is dominant relative to viscous forces. The addition of
rotation to our system does not affect the equations for continuity, heat conduction, and
salt.
By linearising and taking the curl (∇×) of equation (4.3) we obtain
√ ∂u
1 ∂ω
= Ra∇ × θez − Rs∇ × Σez + ∇2 ω + T a .
P r ∂t
∂z

(4.5)

Now, taking ∇× (4.5) we obtain

h 

i
h 

i
1 ∂ 2
∇ u = −Ra ∇ ∇ · θez − ∇2 θez + Rs ∇ ∇ · Σez − ∇2 Σez
P r ∂t
+ ∇4 u −

√
Ta

∂ω
. (4.6)
∂z

By multiplying (4.5) and (4.6) in the unit vertical we obtain the vertical vorticity and

21

MATH5000M

201079768

momentum equations:
√ ∂w
1 ∂ζ
= ∇2 ζ + T a
,
P r∂t
∂z 

 2
√ ∂ζ
1 ∂ 2
∂2
∂2
∂2
∂
+
θ
−
Rs
+
Σ + ∇4 w − T a ,
∇ w = Ra
2
2
2
2
P r ∂t
∂x
∂y
∂x
∂y
∂z

(4.7)
(4.8)

where ζ and w are the vertical components of vorticity and velocity. The equations for
continuity, temperature and salt remain unchanged in the addition of rotation, which
remain as (2.23), (3.5) and (3.6). The boundary conditions for salt, heat and velocity on
z = 0 and z = d are such that they vanish. In addition, on a free surface, we have
∂2w
=0
∂z 2
∂ζ
= 0.
∂z

4.2

(4.9)
(4.10)

Analysis into normal modes

We analyse arbitrary disturbances into a set of normal modes in terms of two-dimensional
periodic waves. The perturbations for w, ζ, θ and Σ are presumed to take the following
forms

h
ih
i
(w, ζ, θ, Σ) = W (z), Z(z), Θ(z), S(z) ei(kx x+ky y)+pt .

(4.11)

Substitution into equations (4.7), (4.8), (3.5) and (3.6), we obtain

p
Pr



 2
2
√ dZ
d2
d
2
2
2
2
− kH W − T a
= 0,
kH − 2 W − RakH Θ + RskH S +
2
dz
dz
dz


√ dW
p
d2
2
+ kH − 2 Z − T a
= 0,
Pr
dz
dz


d2
2
p + kH − 2 Θ = W,
dz



d2
2
p + τ kH − 2
S = W.
dz

(4.12)
(4.13)
(4.14)
(4.15)

The horizontal wavenumber component is defined as kH . The boundary conditions are
such that we can substitute in directly a solution which satisfies the differential equations.

22

MATH5000M

201079768

We assume the following relations

W ∼ ept sin πz,

(4.16)

Z ∼ ept cos πz,

(4.17)

Θ, S ∼ ept sin πz.

(4.18)

This yields

2
p
2
2
2
2
kH
+ π 2 Ŵ − RakH
Θ̂ + RskH
Ŝ + kH
+ π 2 Ŵ
Pr
√
+π T aẐ = 0,
 p

√
2
+ kH
+ π 2 Ẑ − π T aŴ = 0,
Pr

2
p + kH
+ π 2 Θ̂ − Ŵ = 0,


2
p + τ (kH
+ π 2 ) Ŝ − Ŵ = 0,

(4.19)
(4.20)
(4.21)
(4.22)

which gives non-trivial solutions for the determinant equalling zero. Upon solving this we
obtain

p4 + a3 p3 + a2 p2 + a1 p + a0 = 0,

(4.23)

where

a3 = (2P r + τ + 1)K,

(4.24)


 k2
π2
a2 = K 2 P r2 + 2P r + τ (2P r + 1) + H (Rs − Ra)P r + P r2 T a,
K
K
 2

3
2
2
2
2
a1 = K P r + τ (P r + 2P r) + kH (Rs − Ra)P r + kH (Rs − τ Ra)P r
+ π 2 (1 + τ )P r2 T a,
 2

a0 = K k H
(Rs − τ Ra)P r2 + π 2 P r2 τ T a + K 3 P r2 τ ,

23

(4.25)

(4.26)
(4.27)

MATH5000M

201079768

2 + π 2 . At the onset of stationary convection, p = 0. Substituting this in, we
and K = kH

then obtain

Ra =

 Rs
1  2
(kH + π 2 )3 + π 2 T a +
2
τ
kH

(4.28)

2 = π 2 x, (4.28) can be reduced
which reduces to (3.13) upon setting T a = 0. By defining kH

to


Rs
Ta
π4
3
(1 + x) + 4 +
.
Ra =
x
π
τ

(4.29)

The minimum Ra with respect to x occurs as the roots of

2x3 + 3x2 = 1 +

Ta
,
π4

(4.30)

which will give the critical Rayleigh number for onset of steady convection. For various
Taylor values, the roots of (4.30) will minimise (4.29), providing the critical Rayleigh
number for the onset stationary convection. It is also worth realising that, by setting
T a = 0, the roots become

(x + 1)2 (2x − 1) = 0.

(4.31)

Therefore, x = 0.5 defines the critical wavenumber, which agrees with (3.14) and, in
approximate agreement, with the results in Tables 4.1 and 4.2 for T a = 0.
A useful technique in analysing the roots of (4.30) would be to analyse the asymptotic
behaviour in the limit of T a → ∞ and the use of O notation. Writing the left hand side
as f (x), the leading order term follows O(x3 ). As T a becomes very large 2x3 ∼ T a/π 4
which gives

xc =

Ta
2π 4

1/3
, as T a → ∞.

24

(4.32)

MATH5000M

201079768

Substitution of this into (4.29) and retaining only the leading order term in T a, we obtain

Rac = 3π 4



Ta
2π 4

2/3
(4.33)

2 , the lowest characteristic value is
and using the definition of kH

2
kH
=
c



π2T a
2

1/3
.

(4.34)

2

2 − d )(p +
Where no salt is present in our system, multiplying (4.12) by ( Ppr + kH
dz 2
2

2 − d ), we can obtain a single equation for W . The solutions to this which satisfy the
kH
dz 2

boundary condition in (4.9) follow A sin πz where A is a constant. Thus, we obtain
 

2
 p

p
2
2
(p + a) a
+ a + T aπ = RakH
+a .
Pr
Pr

(4.35)

By letting
x=

2
kH
p
Ra
Ta
, iσ = 2 , R = 4 , T = 4 ,
π2
π
π
π

(4.36)

where σ is real, then (4.35) can be rewritten as




1
iσ
P rT
R = (1 + x) (1 + x)
+1+x +
.
x
Pr
iσ + P r(1 + x)

(4.37)

After collecting real and imaginary parts we obtain
(
1+x
P rT P r(1 + x)2 + σ 2
σ2
R=
(1 + x)2 −
+
x
P r (1 + x) σ 2 + P r2 (1 + x)2

)
P r (1 − P r)
1
+ iσ
(1 + x) (P r + 1) − T 2
. (4.38)
Pr
σ + P r2 (1 + x)2

By definition, R must be real and so the relations between the real and imaginary parts
suggest that both vanish separately. This gives us


1+x
P rT P r(1 + x)2 + σ 2
σ2
2
R=
(1 + x) −
+
,
x
P r (1 + x) σ 2 + P r2 (1 + x)2

25

(4.39)

MATH5000M

201079768


1
(1 − P r)
(1 + x) 1 +
= P rT 2
.
Pr
σ + P r2 (1 + x)2

(4.40)

Equation (4.39) can be reduced to


 2
1
1
σ
3
R=
(1 + x) + T − (1 + x) 2 +
,
x
Pr Pr

(4.41)

and from (4.40), we can obtain

σ2 =

P r2 T (1 − P r)
− P r2 (1 + x)2 .
(1 + x) P r + 1

(4.42)

At the onset of oscillatory convection, we can, upon using (4.42) in (4.41), obtain


2(P r + 1)
P r2
3
R=
(1 + x) + T
.
x
(P r + 1)2

(4.43)

From (4.42), and since σ must be real, solutions to (4.43) do not permit oscillatory convection if
T 1 − Pr
< 1.
1 + x 1 + Pr

(4.44)

For P r > 1, (4.44) implies that σ is imaginary, therefore, the onset of stationary convection
remains the only case at which instability will manifest. We obtain real values for σ when

T >

1 + Pr
(1 + x)3 ,
1 − Pr

(4.45)

therefore, oscillatory solutions are only possible for x < x∗ where

(1 + x∗ )3 = T

1 − Pr
.
1 + Pr

(4.46)

When x = x∗ then σ 2 = 0 and (4.41) reduces to (4.29) – the onset of stationary convection
corresponding to a wavenumber x∗ .
Equation (4.29) defines a locus of states for stationary convection to occur. From this,

26

MATH5000M

201079768

oscillatory solutions will branch off at the point x∗ , and for x < x∗ , oscillatory solutions
can be written as

Ro = Rc − σ 2 (1 + 2P r)

1+x
,
x

(4.47)

where Rc is defined by (4.29) and Ro defines the solutions given by (4.43). From (4.47),
Ro is always less than Rc , and the branch point of Ro from Rc can either occur before or
after the value of critical xc which corresponds to the minimum of Rc . If x∗ > xc , then for
all x < x∗ , then the onset of instability will be as oscillatory convection Chandrasekhar
(1961). For x∗ < xc , then we must investigate the parameter P r to determine the state
at which instability will manifest.
To determine whether instability will manifest itself as stationary or oscillatory convection, we must determine the curve of Ro , given a P r, for which the minimal of the
two curves Rc and Ro are equal. If the branch point x∗ occurs for a value of x less than
this curve we can disregard oscillatory instability, and if the branch point occurs for an x
greater than the curve we can disregard stationary convection as the onset of instability.
By returning to our full equations, then, in addition to the asymptotic behaviour given
by (4.33), the asymptotic behaviour for oscillatory convection is given as

P r2
Ta
Rao = 6(P r + 1)
2(P r + 1)2 π 4


 32
,

(4.48)

and for Rao → Rac as T a → ∞ requires that

P r ≈ 0.67659.

(4.49)

We will explore some the consequences of the theory discussed here further in Section 4.6.

4.3

Roots of (4.23)

Equation (4.23) can permit multiple solution types. In general, we can have four real roots,
two real roots and a pair of complex conjugate roots, or two pairs of complex conjugate
roots.
The onset of stationary convection is determined as the part of the solution within
27

MATH5000M

201079768

which the real and imaginary part of the growth rate vanishes (p = 0). By writing the
rest of the solutions of (4.23) as three real roots: p1 , p2 and p3 , we can see that the system
cannot permit three unstable roots since

p(p − p1 )(p − p2 )(p − p3 ) = 0,

(4.50)

implies that the coefficient a3 < 0, but this is not true. Similarly, we cannot have an
unstable root accompanied by a pair of purely imaginary roots as this also suggests a3 < 0.
Now, consider the case where one root is stable and two unstable. If we write

p(p + p1 )(p − p2 )(p − p3 ) = 0,

(4.51)

then

a3 = p1 − p2 − p3 ,

(4.52)

a2 = p 2 p 3 − p 1 p 2 − p 1 p 3 ,

(4.53)

a1 = p1 p2 p3 ,

(4.54)

provided that p1 > p2 + p3 then this suggests a2 < 0 and a1 > 0. At the point where
a1 = 0 then either p2 or p3 can be zero and by setting the latter to be zero we reduce
the roots to a pair of zero roots, while the other two are stable and unstable and a2 < 0.
When a2 > 0, we move from two unstable and one stable, to three stable roots where each
of the coefficients

a3 = p1 + p2 + p3 ,

(4.55)

a2 = p2 p3 + p1 p2 + p1 p3 ,

(4.56)

a1 = p1 p2 p3

(4.57)

are positive. At the point when a3 is zero then two cases are possible: either one of the
roots p1 , p2 , p3 are zero or two are zero. When one of the roots is zero then there are three
zero roots and one non-zero root which stable. If two of the roots are zero then we have
3 zero roots and one stable. When the solutions permit two stable and one unstable root
28

MATH5000M

201079768

then we can write

a3 = p1 + p2 − p3 ,

(4.58)

a2 = p1 p2 − p2 p3 − p1 p3 ,

(4.59)

a1 = −p1 p2 p3 ,

(4.60)

where a1 is negative and p3 < p1 + p2 . From (4.59),

p1 p2 − p3 (p1 + p2 ) < 0

(4.61)

when a2 is negative. In the case where one root is stable and we have a pair of complex
conjugate solutions, we can write

p(p + p1 )(p2 + p2i ) = 0

(4.62)

p 1 = a3 ,

(4.63)

p2i = a2 ,

(4.64)

p1 p2i = a1 .

(4.65)

where

Combining these implies a3 a2 = a1 and rearranging for Ra gives

Ra =

h
i Pr + τ
2K 3
(2
+
2τ
+
P
r)P
r
+
(1
+
τ
)(1
+
τ
+
τ
/2P
r)
+
Rs
2 (P r + 1)
Pr + 1
kH
+

2P r2 π 2
2 (P r + 1) T a. (4.66)
kH

When a1 < 0 then we have two stable roots and one unstable root. When a1 > 0 we have
a pair of complex conjugate roots with one unstable root. When a1 = 0 then a2 must
also be zero since a3 is never zero. In Chapter 3, for stationary convection, it had been
shown that the roots could not allow for two purely imaginary roots. By taking T a = 0
this should also be the case for our current problem and it can be confirmed as follows.
29

MATH5000M

201079768

Upon setting the Taylor number to be zero, we can see from (4.13) that, additionally to
p = 0, we have a stable root p = −P rK. Replacing p1 with this root in (4.63), we can
find a contradiction, since it implies that P r + τ + 1 = 0 but this cannot happen.
We will now turn to the case of the onset of oscillatory convection, which is determined
by the real part of the growth rate being zero and the imaginary part non-zero (p = iσ). By
substituting this in our quartic dispersion relation (4.23), and collecting real and imaginary
parts, we obtain

σ 4 − a2 σ 2 + a0 = 0,

(4.67)

a1 σ − a3 σ 3 = 0.

(4.68)

From (4.68), we obtain σ 2 = a1 /a3 . Since a3 is positive and σ is real then a1 must also be
positive for this relation to hold. Substituting this into (4.67) we obtain

a21 − a3 a2 a1 + a23 a0 = 0.

(4.69)

This gives a quadratic equation for the onset of oscillatory instability

r2 Ra2 − r1 Ra + r0 = 0,

(4.70)

where

4
r2 = P r2 kH
(P r + τ )(P r + 1)
(4.71)
n h
i
2
2
r1 = P rkH
(2P r + τ + 1) K 3 τ (P r2 + 2P r) + P r2 + P rkH
(P r + 1)Rs
o
+ P r2 π 2 (τ + 1)T a
n h
i
o
2
2
− 2P rkH
(P r + τ ) K 3 τ (P r2 + 2P r) + P r2 + P rkH
(P r + 1)Rs + P r2 π 2 (τ + 1)T a
2
2
− P r2 K 3 kH
τ (2P r + τ + 1)2 + P rkH
(P r + τ )
n h
i
o
2
× K 3 2P r + P r2 + τ (2P r + 1) + P rkH
Rs + P r2 π 2 T a (2P r + τ + 1)
n h
i
o2
2
r0 = − K 3 τ (P r2 + 2P r) + P r2 + P rkH
(P r + 1)Rs + P r2 π 2 (τ + 1)T a


2
− τ P r2 K 6 + P r2 K 3 kH
Rs + τ π 2 P r2 K 3 T a (2P r + τ + 1)2

30

(4.72)

MATH5000M

201079768

n h
i
o
2
+ (2P r + τ + 1) K 3 2P r + P r2 + τ (2P r + 1) + P rkH
Rs + P r2 π 2 T a
n h
i
o
2
× K 3 τ (P r2 + 2P r) + P r2 + P rkH
(P r + 1)Rs + P r2 π 2 (τ + 1)T a
(4.73)

which we will analyse in Section 4.4. It is also worth noting that solutions to (4.23) cannot
allow for two pairs of complex conjugate roots,

(p2 + p2i )(p2 + σ 2 ) = 0,

(4.74)

where pi and σ are real, since this would mean a3 = 0. Also, a3 cannot be negative, so
it is impossible to have two unstable roots when we have a pair of complex conjugate.
However, we can have two stable roots with a pair of complex roots where

(p2 + σ 2 )(p + p1 )(p + p2 ) = 0,

(4.75)

and so

a3 = p1 + p2 ,

(4.76)

a2 = p1 p2 + σ 2 ,

(4.77)

a1 = σ 2 (p1 + p2 ),

(4.78)

a0 = p1 p2 σ 2 ,

(4.79)

where all coefficients are strictly positive. This changes to a stable and unstable pair when
a0 is negative and we can see this when

a3 = p1 − p2 ,

(4.80)

a2 = σ 2 − p1 p2 ,

(4.81)

a1 = σ 2 (p1 − p2 ),

(4.82)

a0 = −σ 2 (p1 p2 ).

(4.83)

31

MATH5000M

4.4

201079768

Analysis of (4.70) after rescaling

We begin by rescaling our non-dimensional variables by defining

Ra0 =

2
2
kH
kH
π2
p
0
0
Ra,
Rs
=
Rs,
T
a
=
T a, q = .
3
3
3
K
K
K
K

(4.84)

Using this scale, the onset of stationary instability (4.29) can be expressed as

Ra0 = 1 + T a0 +

Rs0
,
τ

(4.85)

and (4.35) can be written as

0

Ra

 q



1
+ 1 = (q + 1)
(q + P r)2 + T a0
Pr
P r2



(4.86)

which, at the onset of stationary convection (q = 0) and setting Rs0 = 0, reduces to (4.85).
Furthermore, it is possible to reduce (4.70) to

2

b2 Ra0 − b1 Ra0 + b0 = 0,

(4.87)

where

b2 = (P r + τ )(P r + 1)
(4.88)
i
h
b1 = (2P r + τ + 1) τ (P r + 2) + P r + (P r + 1)Rs0 + P r(τ + 1)T a0
i
h
− 2(P r + τ ) τ (P r + 2) + P r + (P r + 1)Rs0 + P r(τ + 1)T a0 − τ (2P r + τ + 1)2
h
i
+ (P r + τ ) 2 + τ (2 + 1/P r) + Rs0 + P r(1 + T a0 ) (2P r + τ + 1)
(4.89)

2 

b0 = − τ (P r + 2) + P r + (P r + 1)Rs0 + P r(τ + 1)T a0 − Rs0 + τ (1 + T a0 )
h
i
× (2P r + τ + 1)2 + 2 + τ (2 + 1/P r) + Rs0 + P r(1 + T a0 )
h
i
× τ (P r + 2) + P r + (P r + 1)Rs0 + P r(τ + 1)T a0 (2P r + τ + 1).

(4.90)

The solutions to (4.87) must only permit two real valued solutions since, by definition,
Ra0 cannot be complex. The analysis of the quadratic will be broken into three steps.

32

MATH5000M

201079768

First, in the context of THC with rotation absent. Second, pure thermal convection with
rotation included and thirdly, THC with rotation included. The values of Ra which satisfy
the quadratic are the necessary criteria for the onset of oscillatory instability.

4.4.1

T a0 = 0

When rotation is set to zero, then (4.87),

2

c2 Ra0 − c1 Ra0 + c0 = 0,

(4.91)

remains a quadratic equation for the onset of oscillatory instability whereas, in direct
contrast, we obtained a linear relation in the absence of rotation, see (3.27). The coefficient
c2 is equal to (4.88) while c1 and c0 are given as
i
h
c1 = (2P r + τ + 1) τ (P r + 2) + P r + (P r + 1)Rs0
i
h
− 2(P r + τ ) τ (P r + 2) + P r + (P r + 1)Rs0
h
i
− τ (2P r + τ + 1)2 + (P r + τ ) 2 + P r + τ (2 + 1/P r) + Rs0 (2P r + τ + 1)
i2
h
c0 = − τ (P r + 2) + P r + (P r + 1)Rs0 − (τ + Rs0 )(2P r + τ + 1)2
i
ih
h
+ P r + 2 + τ (2 + 1/P r) + Rs0 τ (P r + 2) + P r + (P r + 1)Rs0
× (2P r + τ + 1) = 0.

(4.92)

(4.93)

Upon rescaling, we can reduce the right hand side (RHS) of (3.27) to
Pr + τ
λ=
Pr


1+τ +


Pr
0
Rs .
Pr + 1

(4.94)

Therefore, the solutions to
c1 0 c0
Ra +
=0
c2
c2

(4.95)

(Ra0 − λ)(Ra0 − r) = 0.

(4.96)

2

Ra0 −

must follow

33

MATH5000M

201079768

where r is real. By comparing to (4.95), we obtain the following relations
c1
r=
− λ,
c2


c0
c1
−λ = .
λ
c2
c2

(4.97)
(4.98)

The root r in (4.97) can be written as

r=

Pr + 1
Rs + 2(P r + 1).
Pr + τ

(4.99)

To begin our analysis it would be ideal to use the following three cases: where c0 > 0,
c0 < 0, c0 = 0 to see how c1 , λ and r change. The fourth case will be a special case to see
the behaviour when c1 = 0.
In the first case, where c0 > 0, the RHS of (4.98) is positive because c2 > 0. We can
instantly say that λ 6= 0 and λ 6= c1 /c2 since this would mean c0 /c2 = 0 which, contrary to
hypothesis, indicates c0 = 0, therefore we can disregard this possibility in this situation.
If, however, λ > 0 then
c1
−λ
c2
c1
=⇒ λ < .
c2
0<

(4.100)
(4.101)

If c1 is negative then (4.101) implies λ < 0, but our initial statement was λ > 0; thus,
c1 < 0 and (4.97) indicates that the second root r is positive, since λ < c1 /c2 . If λ < 0
then we can write
c1
+λ<0
c2
=⇒ λ < −

(4.102)
c1
.
c2

(4.103)

If c1 is negative, then (4.103) implies λ > 0 which is a contradiction, so c1 must be negative.
Consequently, the second root r is positive.
When c0 < 0 then the RHS of (4.98) is negative and so the two possibilities of λ can

34

MATH5000M

201079768

again be broken down as follows. If λ > 0 then
c1
−λ<0
c2
c1
< λ,
=⇒
c2

(4.104)
(4.105)

where c1 must be strictly positive for λ > 0 and, in r < 0. If we now take λ < 0 then

0<
=⇒ −

c1
+λ
c2

c1
< λ.
c2

(4.106)
(4.107)

We can see that by taking c1 < 0, then (4.107) implies that λ > c1 /c2 , but this is not true.
Therefore, c1 > 0 and r > 0.
In the third case, where c0 = 0, λ can take two possible values. From (4.98) we can
see that either λ = 0 or λ = c1 /c2 . In the first instance, λ is zero when

Rs =

1
(P r + 1) (τ + 1),
Pr

(4.108)

and the second root reduces to r = c1 /c2 . This is given as



Pr + τ
Pr + 1
1
r=
+
Rs0 + 2(P r + 1) +
(P r + τ ) (τ + 1).
Pr + 1 Pr + τ
Pr

(4.109)

One can see that when λ 6= 0, the first term in the bracket and the last term will vanish
with the values in (4.94). When λ = c1 /c2 then, by (4.97), the second root is zero. This
occurs when

Rs = −2(P r + τ )

(4.110)

When λ = c1 /c2 we can obtain a linear relation for Rs0


2P r + 1
Pr − 1 +
Rs0 + 2(P r + 1) = 0.
Pr + τ

35

(4.111)

MATH5000M

201079768

In our final case, when c1 = 0, (4.97) implies that r = −λ and so (4.96) can be written
as

(Ra0 − λ)(Ra0 + λ) = 0.

(4.112)

We can therefore write

2

Ra0 − λ2 = 0,

(4.113)

which must, by the physical meaning of Ra0 , hold real value solutions and so λ2 > 0. This
then puts an implication on c0 because (4.98) indicates λ2 = −c0 /c2 and so c0 < 0.

4.4.2

Rs0 = 0

In the second case, pure thermal convection in the presence of rotation and the absence
of salt, we begin by setting Rs0 = 0. The equation for oscillatory instability for thermal
convection in the presence of rotation is given as

2

c2 Ra0 − c1 Ra0 + c0 = 0.

(4.114)

Here, c2 remains unchanged while c1 and c0 are given as
h
i
c1 = (2P r + τ + 1) τ (P r + 2) + P r + P r(τ + 1)T a0
h
i
− 2(P r + τ ) τ (P r + 2) + P r + P r(τ + 1)T a0 − τ (2P r + τ + 1)2
h
i
+ (P r + τ ) 2 + τ (2 + 1/P r) + P r(1 + T a0 ) (2P r + τ + 1)
h
i2
c0 = − τ (P r + 2) + P r + P r(τ + 1)T a0 − τ (1 + T a0 )(2P r + τ + 1)2
h
ih
i
+ 2 + τ (2 + 1/P r) + P r(1 + T a0 ) τ (P r + 2) + P r + P r(τ + 1)T a0
× (2P r + τ + 1).

(4.115)

(4.116)

When p is pure imaginary, and there is no rotation present, we can obtain a simplifi-

36

MATH5000M

201079768

cation of (4.43) for oscillatory instability using (4.84). We can therefore obtain

Ra0 = 2(P r + 1) + 2P r2

T a0
.
Pr + 1

(4.117)

Equation (4.117) must also be a factor of (4.114) and the roots will follow the same
principals in accordance with the coefficients of (4.114) denoted by c2 , c1 and c0 . As
before, c2 > 0 and now λ will be taken to correspond to the RHS of (4.117). The root r
is now given as

r = Pr


(1 + τ )
τ 
T a0 + (τ + 1) 1 +
.
(P r + τ )
Pr

(4.118)

When c0 = 0 then either λ = 0 or λ = c1 /c2 . The root λ will be zero when

Ta = −

1
(P r + 1)2 ,
P r2

(4.119)

and the second root will take the form

r=



2P r2
(1 + τ )
τ 
+ Pr
T a0 + 2(P r + 1) − (τ + 1) 1 +
.
Pr + 1
(P r + τ )
Pr

(4.120)

If λ = c1 /c2 , we can rearrange to give



1+τ
2P r(1 − P r)
τ
Pr
+
T a0 − 2(P r2 + 1) + (τ + 1)(1 +
) = 0.
Pr + τ
Pr + 1
Pr

4.4.3

(4.121)

Rs0 , T a0 6= 0

The main interest of this report is to observe the behaviour of THC in the presence of
rotation, but so far we have only looked at THC and thermal convection with rotation as
two separate cases. We will now merge the two cases by setting Rs0 , T a0 6= 0 and return
our attention to (4.23) which, following the scaling in (4.84), can be rewritten as

q 4 + a3 q 3 + a2 q 2 + a1 q + a0 = 0,

37

(4.122)

MATH5000M

201079768

where

a3 = 2P r + τ + 1,

(4.123)

a2 = P r2 + 2P r + τ (2P r + 1) + (Rs0 − Ra0 )P r + P r2 T a0 ,

(4.124)

a1 = P r2 + τ (P r2 + 2P r) + (Rs0 − Ra0 )P r2 + (Rs0 − τ Ra0 )P r,
+ (1 + τ )P r2 T a0
a0 = (Rs0 − τ Ra0 )P r2 + P r2 τ T a0 + P r2 τ.

(4.125)
(4.126)

Now, equation (4.122) has no wavenumber dependence and its solutions can be obtained
numerically for various values of the solutal Rayleigh and Taylor numbers. The problem
is, therefore, simpler and without the loss of generality, we can plot the stability boundary
over a range of Rs. In this manner, we can obtain Figures 4.1 and 4.2, where the values
P r = 7 and τ = 0.1 have been used.
For each Ra, obtained in (4.85) and (4.87), and solving the quartic at these values,
one can define the regions where the system is stable, or unstable. Since the condition
for oscillatory instability does not necessarily imply that there is a zero root on the entire
region of this line, the code has been designed to account for this. It depicts regions
on which the roots are not part of the stability boundary, by defining two further cases.
One, where all roots are real, and the second, where there are complex solutions. The
different parts of the boundary can be made easier to understand by using the colour
scheme described in Figure 4.1 and the code can be found in Appendix A.2.
Figure 4.1 is plotted over a range of Rs which was found to best observe the behaviour
at T a = 0. Initially, the range was chosen to be the same as Figure 4.2 but, with very large
values, it was difficult to distinguish between the intersections of these lines. The plots
generated showed that these lines were all crossing at the same point so it was decided to
use a smaller range of values for which these intersections could easily be identified. We can
see that, additionally to the two lines seen in Figure 3.1 where there is no rotation present,
there are in fact three lines which form part of the boundary. This had been anticipated
from the theory developed in 4.4.1. From left to right, the root which is initially blue is
given by (4.94). The root which is initially green is given by (4.99). At a certain negative
value of Rs these two lines cross and the root which allows for complex and real solutions
transitions to permitting only real solutions. However, despite the condition upon which

38

MATH5000M

201079768

this root was derived, i.e. p = ±iσ, it still does not form part of the stability boundary.
Upon its intersection with the stationary line (initially black), there is no change in the
behaviour of the roots. The part of the solution which is initially blue, remains the same
upon intersection with the green line. It then transitions to being stable, with two pure
imaginary roots, after intersecting with the stationary line. In fact, this must be the case
since this would indicate a discrepancy between the theory in Chapters 3 and 4, since,
for some negative values of Rs the line dispplays only real solutions. Therefore, in the
absence of rotation, the stability properties of (4.23) behave in accordance with the cubic
(3.16) considered in Chapter 3.

Figure 4.1: Plot of the stability boundary where there is no rotation present. The black
lines indicate the part of the boundary where the growth rate is zero and all other solutions
are stable. The red line is where the solutions are unstable and there is zero growth rate.
Along the green line, we have have two real and two complex solutions and the growth
rate is non-zero. On the blue line, all roots are real. The green and blue lines are included
here to observe the change in behaviours of the roots as the lines intersect.
Figure 4.2 is plotted over a very large range of Rs values. Here, T a = 105 was chosen
since, for smaller values of T a, the behaviour was similar to Figure 4.1. As T a becomes
large enough, though, we see different behaviour. For negative Rs, the two solutions of Ra
in (4.87) do not intersect. This time, upon intersecting with the stationary line, the line
which is blue (all roots real) does not become stable, but in fact remains the same. The

39

MATH5000M

201079768

solution which is initially green intersects the stationary line and becomes stable. When
the two solutions of (4.87) intersect, there is a transition in roots. The line where all roots
are real (blue), upon intersection, becomes stable with a pair of purely imaginary roots.

Figure 4.2: The stability boundary for T a = 105 . Additionally to the behaviour seen in
Figure 4.1, when the two solutions of (4.87) meet, there is a transition in stability.
The intersection of the curves governing oscillatory instability indicate only one solution of Ra at this point. We can investigate the occurrence of this intersection for the
limiting behaviour as T a approaches infinity. Therefore, when rotation is very large and
dominant, we can reduce the coefficients, (4.88)–(4.90), in equation (4.87) to

b2 = (P r + τ )(P r + 1)

(4.127)

b1 = P r [(τ + 1)(P r + 1) + 2P r(P r + τ )] T a0

2 

b0 = − τ (P r + 2) + P r + (P r + 1)Rs0 + P r(τ + 1)T a0 − Rs0 + τ (1 + T a0 )
h
i
× (2P r + τ + 1)2 + 2 + τ (2 + 1/P r) + Rs0 + P r(1 + T a0 )
h
i
× τ (P r + 2) + P r + (P r + 1)Rs0 + P r(τ + 1)T a0 (2P r + τ + 1).

(4.128)

(4.129)

Now, at the point where the two curves which govern oscillatory instability meet, there is

40

MATH5000M

201079768

only one solution of Ra. Therefore, we can write

b21 = 4a0 a2 ,

(4.130)

hence, the solution of Ra at this point, in the limit of T a, can be written as

Ra0 = P r

4.5




τ +1
Pr
T a0 .
+
2(P r + τ ) P r + 1

(4.131)

Reintroducing wavenumber dependence

In this section, we will return our attention to the equations governing the onset of stationary and oscillatory instability without scaling, as described by (4.29) and (4.70). The
code used in this section can be found in Appendix A.3. Tables 4.1 and 4.2 span a range
of T a values for a fixed Rs, and gives the corresponding critical Ra, x and kH values. The
values P r = 0.025 and τ = 0.1 are used to produce the Figures in this section.

Figure 4.3: Plot of the wavenumbers against Ra for stationary (black) and oscillatory
(blue) instability for Rs = 0 and a range of T a from 0 to 106 . As the value for T a
increases the critical Rayleigh values increase for both stationary and oscillatory solutions.
This increase is larger for stationary solutions compared to oscillatory.
Figure 4.3 and 4.6 are plots of Ra against the values of kH for stationary and oscillatory
41

MATH5000M

201079768

convection for a range of T a. For a fixed Rs, and a range of x values, we can identify
the critical value of kH which corresponds to the minimum Ra. This defines the critical
Rayleigh number above which instability will manifest and below which it will be stable.
Observing Figure 4.3, we see that the critical values increase. As T a is increased, kH
increases. For smaller values of T a, the onset of instability for the chosen values manifests
itself as stationary convection. As T a gradually increases, the onset of instability is always
oscillatory and this can be seen more clearly in Figure 4.4. Here, the critical values for
Rac , obtained in Tables 4.1 and 4.2, are plotted against log T a. When the rotation rate
is small, instability manifests itself as stationary convection. But, as the Taylor number
increases, the onset of instability is always oscillatory.
By taking Rs to be non-zero, one can see that the critical values for the onset of
oscillatory convection are always lower than that of stationary convection. This is evident
from plots produced in Figures 4.6 and 4.7. Here, one can see that the minimum for the
onset of oscillatory convection is always less than the value for stationary convection.

Figure 4.4: Plot of log Rac against log T a from Tables 4.1 and 4.2 for the case Rs = 0.
The black dots represent the onset of stationary convection and red represents the onset
of oscillatory convection.

42

MATH5000M

201079768

Figure 4.5: Plot of log T a against kHc from Tables 4.1 and 4.2 for the case Rs = 0. The
critical wavenumber for oscillatory convection increases only for T a significantly large.

Figure 4.6: Same as Figure 4.3 but Rs = 1000. The onset of instability here is always
oscillatory convection.

43

MATH5000M

201079768

Figure 4.7: Plot of log T a against log(Rac ) for Rs = 2000. For this value of Rs, one
can clearly see that the onset is always oscillatory. For small T a, the onset of instability
remains the same, but as T a becomes larger, the critical values increase linearly.

44

MATH5000M

201079768

Table 4.1: Critical values for the onset of steady convection for P r = 0.025 and τ = 0.1.
Ta

Rac

xc

kH c

Ta

Rs = −10
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

-9342.5
-9322.6
-9173.6
-8725.2
-8323.9
-7700.9
-6330.2
-4622.7
206.84
11309

0.49531
0.54114
0.69083
1.1111
1.3958
1.7974
2.5455
3.3065
4.8422
7.5179

2.211
2.311
2.6112
3.3115
3.7117
4.2119
5.0123
5.7126
6.9131
8.6139

Rac

xc

kH c

32575
82228
4.047 × 105
1.887 × 106
8.7363 × 106
4.046 × 107
1.8757 × 108
8.7006 × 108
4.0372 × 109

10.99
16.641
36.648
79.564
172.23
371.32
799.86
1724.7
3715.5

10.415
12.816
19.019
28.023
41.229
60.537
88.85
130.47
191.5

37575
87228
4.097 × 105
1.892 × 106
8.7413 × 106
4.0465 × 107
1.8757 × 108
8.7006 × 108
4.0372 × 109

10.99
16.641
36.648
79.564
172.23
371.32
799.86
1724.7
3715.5

10.415
12.816
19.019
28.023
41.229
60.537
88.85
130.47
191.5

42575
92228
4.147 × 105
1.897 × 106
8.7463 × 106
4.047 × 107
1.8758 × 108
8.7007 × 108
4.0372 × 109

10.99
16.641
36.648
79.564
172.23
371.32
799.86
1724.7
3715.5

10.415
12.816
19.019
28.023
41.229
60.537
88.85
130.47
191.5

47575
97228
4.197 × 105
1.902 × 106
8.7513 × 106
4.0475 × 107
1.8758 × 108
8.7007 × 108
4.0372 × 109

10.99
16.641
36.648
79.564
172.23
371.32
799.86
1724.7
3715.5

10.415
12.816
19.019
28.023
41.229
60.537
88.85
130.47
191.5

52575
1.0223 × 105
4.247 × 105
1.907 × 106
8.7563 × 106
4.048 × 107
1.8759 × 108
8.7008 × 108
4.0373 × 109

10.99
16.641
36.648
79.564
172.23
371.32
799.86
1724.7
3715.5

10.415
12.816
19.019
28.023
41.229
60.537
88.85
130.47
191.5

3

3 × 105
106
107
108
109
1010
1011
1012
1013

Rs = −5 × 102
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

-4342.5
-4322.6
-4173.6
-3725.2
-3323.9
-2700.9
-1330.2
377.25
5206.8
16309

0.49531
0.54114
0.69083
1.1111
1.3958
1.7974
2.5455
3.3065
4.8422
7.5179

2.211
2.311
2.6112
3.3115
3.7117
4.2119
5.0123
5.7126
6.9131
8.6139

0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

657.53
677.37
826.35
1274.8
1676.1
2299.1
3669.8
5377.3
10207
21309

0.49531
0.54114
0.69083
1.1111
1.3958
1.7974
2.5455
3.3065
4.8422
7.5179

2.211
2.311
2.6112
3.3115
3.7117
4.2119
5.0123
5.7126
6.9131
8.6139

3 × 105
106
107
108
109
1010
1011
1012
1013
Rs = 0
3 × 105
106
107
108
109
1010
1011
1012
1013

Rs = 5 × 102
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

5657.5
5677.4
5826.4
6274.8
6676.1
7299.1
8669.8
10377
15207
26309

0.49531
0.54114
0.69083
1.1111
1.3958
1.7974
2.5455
3.3065
4.8422
7.5179

2.211
2.311
2.6112
3.3115
3.7117
4.2119
5.0123
5.7126
6.9131
8.6139

3 × 105
106
107
108
109
1010
1011
1012
1013

Rs = 103
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

10658
10677
10826
11275
11676
12299
13670
15377
20207
31309

0.49531
0.54114
0.69083
1.1111
1.3958
1.7974
2.5455
3.3065
4.8422
7.5179

2.211
2.311
2.6112
3.3115
3.7117
4.2119
5.0123
5.7126
6.9131
8.6139

3 × 105
106
107
108
109
1010
1011
1012
1013

45

MATH5000M

201079768

Table 4.2: Critical values for the onset of oscillatory convection for P r = 0.025 and τ = 0.1.
Ta

Rac

xc

kH c

Ta
Rs = −10

0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

-6852.1
-6848.6
-6817.5
-6694.6
-6558.1
-6326.7
-5799.1
-5164.9
-3599
-978.25

0.49531
0.49531
0.54114
0.58901
0.63891
0.80076
1.045
1.3216
1.8838
2.5455

2.211
2.211
2.311
2.4111
2.5111
2.8113
3.2114
3.6116
4.3119
5.0123

Rac

xc

kH c

1473.6
2527.9
8076.4
31520
1.3509 × 105
6.0427 × 105
2.7572 × 106
1.2696 × 107
5.8713 × 107

1.1792
1.2494
2.7527
6.3452
14.145
30.739
67.034
144.21
312.49

3.4115
3.5116
5.2123
7.9136
11.815
17.418
25.722
37.727
55.535

1723.1
2661.1
8170.3
31606
1.3517 × 105
6.0435 × 105
2.7572 × 106
1.2696 × 107
5.8713 × 107

0.85877
1.1792
2.7527
6.3452
14.145
30.739
67.034
144.21
312.49

2.9113
3.4115
5.2123
7.9136
11.815
17.418
25.722
37.727
55.535

1913.1
2786.7
8264
31691
1.3526 × 105
6.0443 × 105
2.7573 × 106
1.2696 × 107
5.8713 × 107

0.80076
1.1792
2.7527
6.3452
14.145
30.739
67.034
144.21
312.49

2.8113
3.4115
5.2123
7.9136
11.815
17.418
25.722
37.727
55.535

2078.8
2905.9
8357.1
31776
1.3534 × 105
6.0452 × 105
2.7574 × 106
1.2696 × 107
5.8713 × 107

0.74478
1.1111
2.6481
6.3452
13.906
30.739
67.034
144.21
312.49

2.7112
3.3115
5.1123
7.9136
11.715
17.418
25.722
37.727
55.535

2229.3
3021.1
8447.6
31860
1.3542 × 105
6.046 × 105 5
2.7575 × 106
1.2696 × 107
5.8713 × 107

0.69083
1.1111
2.6481
6.1858
13.906
30.739
67.034
144.21
312.49

2.6112
3.3115
5.1123
7.8135
11.715
17.418
25.722
37.727
55.535

3

3 × 105
106
107
108
109
1010
1011
1012
1013

Rs = −5 × 102
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

-2752.1
-2749.2
-2723.6
-2621.5
-2508.9
-2316.7
-1885
-1387.9
-261.81
1137.6

0.49531
0.49531
0.49531
0.58901
0.63891
0.74478
0.98087
1.1792
1.5504
1.1792

2.211
2.211
2.211
2.4111
2.5111
2.7112
3.1114
3.4115
3.9118
3.4115

0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

1347.9
1348
1348.2
1349.2
1350.4
1352.9
1360.2
1372.6
1418.3
1566.7

0.49531
0.49531
0.49531
0.49531
0.49531
0.49531
0.49531
0.49531
0.54114
0.63891

2.211
2.211
2.211
2.211
2.211
2.211
2.211
2.211
2.311
2.5111

3 × 105
106
107
108
109
1010
1011
1012
1013
Rs = 0
3 × 105
106
107
108
109
1010
1011
1012
1013

Rs = 5 × 102
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

3677.4
3671.8
3624
3446
3277
3030.8
2618.8
2304.5
1938.8
1834.3

0.49531
0.49531
0.49531
0.4515
0.40971
0.40971
0.36996
0.36996
0.40971
0.54114

2.211
2.211
2.211
2.1109
2.0109
2.0109
1.9109
1.9109
2.0109
2.311

3 × 105
106
107
108
109
1010
1011
1012
1013

Rs = 103
0
10
102
5 × 102
103
2 × 103
5 × 103
104
3 × 104
105

3738.4
3736.7
3721.5
3657.6
3582.6
3444.6
3127.6
2794.2
2295.5
2054.3

0.49531
0.49531
0.49531
0.49531
0.4515
0.4515
0.40971
0.36996
0.36996
0.49531

2.211
2.211
2.211
2.211
2.1109
2.1109
2.0109
1.9109
1.9109
2.211

3 × 105
106
107
108
109
1010
1011
1012
1013

46

MATH5000M

4.6

201079768

Varying the Prandtl number

The value of P r chosen in the previous section is not representative for the entire range
of parameter values for the onset of instability. For various values of this non-dimensional
parameter, the onset of instability can change from either stationary or oscillatory convection. In this section we will analyse the effects of varying P r on the onset of instability.
The code used to produce the figures here can be found in Appendix A.4.

Figure 4.8: Disposition of the curves given by (4.29) and (4.70) for the given values of
T a and Rs, and various P r. The single black curve represents stationary solutions and
as one would expect has no P r dependence. The multicoloured lines represent oscillatory
solutions. From bottom to the top, the P r values are given by: blue 0.1, red 0.3, green
0.51186, light blue 0.65 and dark blue 0.8. For P r = 0.51186, the minimum Rac is equal
for both stationary and oscillatory convection. As the value of P r is increased above
the value for which Rac = Rao , the branch point x∗ is less than the xc for stationary
convection. For any P r less than P r = 0.51186, the onset instability will be as oscillatory
convection.
As had been previously been discussed at the end of Section 4.2, the solutions governing
oscillatory instability will branch off from the stationary curve x∗ . In order to determine
the onset of instability as either stationary or oscillatory convection, we must determine
a value of P r for which the minimum of both solutions Rac and Rao are equal. In
this manner, by varying P r, one can see the branch point of these solutions. If the
branch point occurs after the critical value for stationary convection (where Rac attains its

47

MATH5000M

201079768

minimum) then, for all x < x∗ , oscillatory convection is the state within which instability
will manifest.
Further, by making T a very large (1013 ) and keeping Rs = 0, one can find to within
a few significant figures, the value of P r which makes Rac = Rao can be given by (4.49).
The critical value of Ra for which both states are equal was determined as 4.03 × 109 . For
P r values above this, the onset of instability is stationary.
By making T a and Rs comparable, one can see from Figure 4.9 that the branch point
for the all oscillatory solutions occurs after the critical value of xc for stationary convection
(black). This indicates that the onset of instability will be as oscillatory convection which
is in agreement with theory. One can also find that in a similar setting, but now with
Rs = −104 , the onset of instability will be as pure stationary convection.

Figure 4.9: The same values of P r chosen here are the same as Figure 4.8 but with the
values of T a and Rs given in the title.
By making the value of T a very large and fixing Rs for some large non-zero value, we
can see how the onset of instability will change and the relevance of (4.49) in determining
the onset of instability, even in the presence of Rs.

48

MATH5000M

201079768

Figure 4.10: Same as Figures 4.8 and 4.9 but the range of P r used here is 0.1, 0.3, 0.51186,
0.67659, 0.8, where this time P r = 0.67659 is depicted by the light blue line. The rest of
the colours correspond to the same values of P r defined in Figure 4.8.
As the value of P r approaches (4.49) the critical Rayleigh values for onset of stationary
and oscillatory convection are in agreement. By this it is meant that Rac → Rao for
P r = 0.67659 as T a → ∞. Above this value of P r, the onset of instability will therefore
be as stationary convection. Below this value of P r, the onset of instability will be
oscillatory.

49

Chapter 5

Conclusion
5.1

Summary

The standard double diffusive-system for irrotational THC is governed by a cubic polynomial whose coefficients are determined by non-dimensional parameters and a wavenumber
kH . The addition of a rotational component in the momentum equations (4.3) leads to a
quartic dispersion relation that defines the whole system. The onset of steady and oscillatory convection can be determined by two criteria. The first given by the condition p = 0
in the quartic (4.23) and the second given by a purely imaginary root p = ±iσ. These
conditions lead to two relations for the thermal Rayleigh number Ra along which the system is marginally stable with respect to stationary and oscillatory convection. However,
we have seen that along (4.29) and (4.70), the roots of the quartic may not necessarily
be marginally stable. By scaling the quartic and marginal lines which govern the onset
of instability, we were able to analyse the stability characteristics for a large range of Rs
values and fixed P r and τ . In the case where the Taylor number is set to zero we obtain
the same stability boundary as in ordinary THC with the addition of one stable root.
When the value of T a 6= 0, the system changes its behaviour and Figure 4.2 shows no
significant change in the stability properties of (4.29). When the two solutions of Ra for
(4.70) intersect for large positive Rs, the nature of the roots exchanged properties. For
large enough T a, their intersection can be determined by (4.131) however this has not
been verified numerically.
Section 4.5 reintroduces the wavenumber dependence on the governing equations. By
definition, the critical Rayleigh value is the minimum value for which instability will
manifest itself. Therefore, for various values of the wavenumber, one could plot each
50

MATH5000M

201079768

Ra to determine the state for the onset of instability. In light of this, for the solutal
Rayleigh number equal to zero and for P r = 0.025, the onset of instability was shown to
be stationary for small values of the Taylor number. As T a becomes large, the onset is
as oscillatory convection. For Rs = 103 the results show that the instability at onset is
always oscillatory.
Section 4.6 investigated the importance of the parameter P r since, for certain P r,
the onset of instability may either be as stationary or oscillatory convection. One should
determine for which P r, what state the instability will be at onset. Here, the full parameter
space was not uncovered, nor the theoretical work to draw any firm conclusion. However,
it was noticed that for Rs = 0 and T a = 104 the numerical work had shown the value of
P r for which Rac was equal to Rao was 0.51186. This result conflicted by a few degrees of
precision from previous work and so must be verified. By making T a and Rs comparable
at 104 and for a range of P r, one could see that the onset of instability was oscillatory,
but for T a = 104 and Rs = −104 the onset was as stationary convection. Finally, by
observing the limit of T a as it becomes very large compared to Rs, it was also found that
the value of P r which determines that Rac → Rao is approximated well by (4.49). For
any P r chosen above this value the onset of instability will be as stationary convection.
Below this, for the values chosen in Figure 4.10, the onset of instability was as oscillatory
convection.

5.2

Future work

The work undertaken in this paper was carried out for dynamically free boundary conditions and from this, the complexity of the equations was prevalent. Since these are the
most simple boundary conditions one could use, its physical application to the ocean may
not be the most realistic. It is for this reason that it would be interesting to see the use of
more sophisticated boundary conditions in the stability properties of rotating DDC. For
example, one could investigate the characteristics of two rigid boundaries on which no-slip
occurs or one free boundary and one rigid. For any P r greater than (4.49), it is known
that the onset of instability is given as stationary convection for all T a, but what is not
known is the role of Rs – there could be a finite Rs for which the onset of instability is
oscillatory, for example. The role of rotation on DDC has proven to not only be interesting, but is also relevant for the understanding of the long term growth rate of salt fingers.

51

MATH5000M

201079768

The avenues explored here are all but limited to one paper, but the curious nature from
which the field began still remains.

52

Bibliography
Abu-Zaid, S. A. and Ahmadi, G. (1989), Chaos in a double-diffusive convection model
in the presence of noise, Applied Mathematical Modelling 13(5), 291 – 297. doi: http:
//doi.org/b86r6t.
Baines, P. G. and Gill, A. E. (1969), On thermohaline convection with linear gradients,
Journal of Fluid Mechanics 37(2), 289–306. doi: http://doi.org/dzvp78.
Chandrasekhar, S. (1953), The instability of a layer of layer of fluid heated below and
subject to coriolis forces, Proceedings of the Royal Society A216, 306–27.
Chandrasekhar, S. (1961), Hydrodynamic and hydromagnetic stability, Dover Publications.
Chung, T. J. (2002), Computational Fluid Dynamics, Cambridge University Press. doi:
http://doi.org/b5tg85.
Costa, L. N. D., Knobloch, E. and Weiss, N. O. (1981), Oscillations in double-diffusive
convection, Journal of Fluid Mechanics 109, 25–43. doi: http://doi.org/ct5wd7.
Dijkstra, H. A. (2007), Nonlinear physical oceanography, Springer.
Elder, J. W. (1969), Numerical experiments with thermohaline convection, The Physics
of Fluids 12(12), II–194–II–197. doi: http://doi.org/bbx66f.
Gill, A. E. (1982), Atmosphere-Ocean Dynamics, Academic Press.
Guervilly, C., Hughes, D. W. and Jones, C. A. (2014), Large-scale vortices in rapidly
rotating rayleigh–bénard convection, Journal of Fluid Mechanics 758, 407–435. doi:
http://doi.org/c749.
Huppert, H. E. and Turner, J. S. (1981), Double-diffusive convection, Journal of Fluid
Mechanics 106, 299–329. doi: http://doi.org/fw8987.

53

MATH5000M

201079768

Jevons, W. S. (1857), Ii. on the cirrous form of cloud, The London, Edinburgh, and Dublin
Philosophical Magazine and Journal of Science 14(90), 22–35. doi: http://doi.org/c79x.
Kato, S. (1966), Overstable convection in a medium stratified in mean molecular weight,
Pasj 18, 374.
Mendenhall, C. E. and Mason, M. (1923), The stratified subsidence of fine particles, Proc.
Nat. Acad. Sci. U.S.A. 9, 199–202.
Mirouh, G. M., Garaud, P., Stellmach, S., Traxler, A. L. and Wood, T. S. (2012), A new
model for mixing by double-diffusive convection (semi-convection). i. the conditions for
layer formation, The Astrophysical Journal 750(1), 61. doi: http://doi.org/c745.
Moll, R. and Garaud, P. (2016), The effect of rotation on oscillatory double-diffusive
convection (semiconvection), The Astrophysical Journal 834(1), 44. doi: http://doi.
org/c742.
Ogata, K. (2016), Modern control engineering, 5 edn, Pearson Education.
Paterson, A. R. (1983), A first course in fluid dynamics, Cambridge University Press.
Radko, T. (2003), A mechanism for layer formation in a double-diffusive fluid, Journal of
Fluid Mechanics 497, 365–380. doi: http://doi.org/dr4rqk.
Radko, T. (2013), Double-Diffusive Convection, Cambridge University Press. doi: http:
//doi.org/c744.
Rosenblum, E., Garaud, P., Traxler, A. and Stellmach, S. (2011), Turbulent mixing and
layer formation in double-diffusive convection: three dimensional numerical simulations
and theory, 731(1), 66. doi: http://doi.org/djcnh3.
Sani, R. L. (1965), On finite amplitude roll cell disturbances in a fluid layer subjected to
heat and mass transfer, AIChE Journal 11(6), 971–980. doi: http://doi.org/bnftw8.
Sengupta, S. and Garaud, P. (2018), The effect of rotation on fingering convection in
stellar interiors, The Astrophysical Journal 862(2), 136. doi: http://doi.org/c74z.
Spiegel, E. (1969), Semiconvection, Comments on Astrophysics and Space Physics 1, 57.

54

MATH5000M

201079768

Sreenivas, K. R., Singh, O. P. and Srinivasan, J. (2009), On the relationship between finger
width, velocity, and fluxes in thermohaline convection, Physics of Fluids 21(2), 026601.
doi: http://doi.org/fjjkqx.
Stellmach, S., Traxler, A., Garaud, P., Brummell, N. and Radko, T. (2011), Dynamics of
fingering convection. part 2 the formation of thermohaline staircases, Journal of Fluid
Mechanics 677, 554–571. doi: http://doi.org/cp7rsv.
Stern, M. E. (1960), The “salt-fountain” and thermohaline convection, Tellus 12(2), 172–
175. doi: http://doi.org/dgww4d.
Stommel, H., Arons, A. and Blanchard, D. (1956), An oceanographical curiosity: the
perpetual salt fountain, Deep Sea Research (1953) 3(2), 152–153. doi: http://doi.org/
fdtbh9.
Turner, J. S. (1973), Buoyancy Effects in Fluids, Cambridge Monographs on Mechanics,
Cambridge University Press. doi: http://doi.org/c743.
Turner, J. and Stommel, H. (1964), A new case of convection in the presence of combined
vertical salinity and temperature Gradients, Proceedings of the National Academy of
Science 52, 49–53. doi: http://doi.org/cj895g.
Vadasz, P. (1998), Coriolis effect on gravity-driven convection in a rotating porous layer
heated from below, Journal of Fluid Mechanics 376, 351–375. doi: http://doi.org/
b4d4sp.
Veronis, G. (1965), On finite amplitude instability in thermohaline convection, Journal of
Marine Research 23(1), 1–17.
Veronis, G. (1968), Effect of a stabilizing gradient of solute on thermal convection, Journal
of Fluid Mechanics 34(2), 315–336. doi: http://doi.org/ckvxft.
Walin, G. (1964), Note on the stability of water stratified by both salt and heat, Tellus
16(3), 389–393. doi: http://doi.org/c2gnsh.
Yoshida, J. and Nagashima, H. (2003), Numerical experiments on salt-finger convection,
Progress in Oceanography 56(3), 435–459. Double-Diffusion in Oceanography. doi:
http://doi.org/dh4tnw.

55

Appendix A

MATLAB code
A.1

1

Script corresponding to Figure 3.1

clear ; clc ;

2
3 %

Waqas R a s u l . This s c r i p t p l o t s t h e s t a b i l i t y boundary i n t h e c a s e o f

4 %

thermohaline convection in the abcense of r o t a t i o n .

5
6

Pr =7; tau=0 . 1 ;

7
8 %
9

Rs and Ta r a n g e s

R s s t a r t =-1 e5 ;

Rs end=1e5 ;

n P o i n t s=1e3 ;

10
11

Rs=l i n s p a c e ( R s s t a r t , Rs end , n P o i n t s ) ;

12
13

e r r o r =0. 0 0 0 1 ;

14

h o l d on

15

f o r i = 1 : nPoints

16
17

% Rayleigh

18

Ra = Rs ( i ) / tau +(27∗ p i ˆ 4 ) / 4 ;

19

Ra1 = ( Pr+tau ) ∗Rs ( i ) / ( Pr+1) +(1+tau ) ∗(1+ tau /Pr ) ∗ ( 2 7 ∗ p i ˆ 4 ) / 4 ;

20
21

% Form t h e s c a l e d c u b i c

22

p = [ 1 ( Pr+tau +1) ∗ ( 3 ∗ p i ˆ 2 ) /2 ( Pr+tau ∗Pr+tau ) ∗ ( 9 ∗ p i ˆ 4 ) /4 - . . .

23

(Ra - Rs ( i ) ) ∗Pr /3 tau ∗Pr ∗ ( 2 7 ∗ p i ˆ 6 ) /8+(Rs ( i ) - tau ∗Ra) ∗Pr ∗ ( p i ˆ 2 ) / 2 ] ;

24

56

MATH5000M

201079768

p1 = [ 1 ( Pr+tau +1) ∗ ( 3 ∗ p i ˆ 2 ) /2 ( Pr+tau ∗Pr+tau ) ∗ ( 9 ∗ p i ˆ 4 ) /4 - . . .

25

( Ra1 - Rs ( i ) ) ∗Pr /3 tau ∗Pr ∗ ( 2 7 ∗ p i ˆ 6 ) /8+(Rs ( i ) - tau ∗Ra1 ) ∗Pr ∗ ( p i ˆ 2 ) / 2 ] ;

26
27
28

% Find r o o t s

29

r

30

r ( abs ( r e a l ( r ) )<e r r o r ) =0;

= roots (p) ;

31
32

r1

= r o o t s ( p1 ) ;

33

r 1 ( abs ( r e a l ( r 1 ) )<e r r o r ) =0;

34

% IF s t a t e m e n t s t o f i n d s t a b l e and u n s t b a l e modes f o r v a r i o u s

35

possible
% s o l u t i o n s of the cubic

36
37

i f any ( r e a l ( r )==0) & numel ( r ( r e a l ( r ) <0) )==2 %S t a b l e

38

p l o t ( Rs ( i ) , Ra , ' k . ' )

39

e l s e i f any ( r e a l ( r )==0)

40

p l o t ( Rs ( i ) , Ra , ' r . ' )

41

elseif

42

all ( isreal (r))

p l o t ( Rs ( i ) , Ra , ' b . ' )

43

else

44

p l o t ( Rs ( i ) , Ra , ' g . ' )

45

end

46
47

i f any ( r e a l ( r 1 )==0) & numel ( r 1 ( r e a l ( r 1 ) <0) )==1 %S t a b l e

48

p l o t ( Rs ( i ) , Ra1 , ' k . ' )

49

e l s e i f any ( r e a l ( r 1 )==0)

50

p l o t ( Rs ( i ) , Ra1 , ' r . ' )

51

elseif

52

p l o t ( Rs ( i ) , Ra1 , ' b . ' )

53

else

54

p l o t ( Rs ( i ) , Ra1 , ' g . ' )

55

end

56
57

a l l ( i s r e a l ( r1 ) )

end

58
59

x l a b e l ( ' $ Rs $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )

60

y l a b e l ( ' $ Ra $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )

61 %

saveas ( gcf , ' Stabilityboundary.png ' )

57

MATH5000M

A.2

201079768

Script corresponding to Figures 4.1 and 4.2

1 %

By Waqas Rasul : J u l y 2019

2 %

This s c r i p t p l o t s Rs vs Ra f o r one v a l u e o f Ta

3

clear ; clf ; clc ;

4
5 %
6

Rs and Ta r a n g e s

R s s t a r t =-1 e7 ;

Rs end=1e7 ;

n P o i n t s=1e3 ;

7
8 %

L i n e a r l y s p a c e s p o i n t s between them

9

Rs=l i n s p a c e ( R s s t a r t , Rs end , n P o i n t s ) ;

10

Ta=1e5 ;

11
12 %

S e t non dim p a r a m e t e r s

13

tau=0 . 1 ; Pr =7;

14

e r r o r =0. 0 0 0 1 ;

15 %
16

v e c t o r f o r Ra r e s u l t s

ra1 = [ ] ; ra2 = [ ] ;

17 %

Start loop

18

h o l d on

19

f o r i =1: l e n g t h ( Rs )

20

% Write t h e a n a l y t i c r o o t s f o r when Ta=0 a s c h e c k s . ∗∗ c he ck ed and

21

% correct

22 %

r 1 =(Pr+1)∗Rs ( i ) / ( Pr+tau ) +2∗(Pr+1) ;

% Ra ( 1 ) , f i r s t r o o t f o r Ta=0

23 %

lam=(Pr+tau ) ∗ ( tau+1+Pr∗Rs ( i ) / ( Pr+1) ) /Pr

% Ra ( 2 ) , s e c o n d r o o t f o r Ta

=0
24
25
26

%%%%%%%%%%% O s c i l l a t o r y %%%%%%%%%%%%%%%%

27

% two Ra v a l u e s w i l l g i v e t h e r o o t s lambda and r when Ta=0

28
29

Ra = q u a d r a t i c j u l y ( Rs ( i ) , Ta , Pr , tau ) ;

30

y1=q u a r t i c (Ra ( 1 ) , Rs ( i ) , Ta , Pr , tau ) ;

31

y1 ( abs ( r e a l ( y1 ) )<e r r o r ) =0;

32

y2=q u a r t i c (Ra ( 2 ) , Rs ( i ) , Ta , Pr , tau ) ;

33

y2 ( abs ( r e a l ( y2 ) )<e r r o r ) =0;

34
35

r a 1 =[ r a 1 Ra ( 1 ) ] ;

36

r a 2 =[ r a 2 Ra ( 2 ) ] ;

58

MATH5000M

201079768

37
38

% P l o t Rs vs Ra f o r t h e v a l u e o f Ta

39

% f i r s t r o o t o f Ra ( r o o t r )

40

i f any ( r e a l ( y1 )==0) & numel ( y1 ( r e a l ( y1 ) <0) )==2 %S t a b l e
p l o t ( Rs ( i ) ,Ra ( 1 ) , ' k . ' )

41

e l s e i f any ( r e a l ( y1 )==0)

42

p l o t ( Rs ( i ) ,Ra ( 1 ) , ' r . ' )

43

elseif

44

a l l ( i s r e a l ( y1 ) )

p l o t ( Rs ( i ) ,Ra ( 1 ) , ' b . ' )

45

else

46

p l o t ( Rs ( i ) ,Ra ( 1 ) , ' g . ' )

47

end

48
49
50

% s e c o n d r o o t o f Ra ( r o o t lambda )

51

i f any ( r e a l ( y2 )==0) & numel ( y2 ( r e a l ( y2 ) <0) )==2 %S t a b l e
p l o t ( Rs ( i ) ,Ra ( 2 ) , ' k . ' )

52

e l s e i f any ( r e a l ( y2 )==0)

53

p l o t ( Rs ( i ) ,Ra ( 2 ) , ' r . ' )

54

elseif

55

a l l ( i s r e a l ( y2 ) )

p l o t ( Rs ( i ) ,Ra ( 2 ) , ' b . ' )

56

else

57

p l o t ( Rs ( i ) ,Ra ( 2 ) , ' g . ' )

58

end

59
60
61

%%%%%%%%%%%%% S t a t i o n a r y %%%%%%%%%%%%%%%%%%%%%%

62

Ra=1+Ta+Rs ( i ) / tau ;

63
64

y3=q u a r t i c (Ra , Rs ( i ) , Ta , Pr , tau ) ;

65

y3 ( abs ( r e a l ( y3 ) )<e r r o r ) =0;

66

i f any ( r e a l ( y3 )==0) & numel ( y3 ( r e a l ( y3 ) <0) )==3 %S t a b l e

67
68

p l o t ( Rs ( i ) , Ra , ' k . ' )

69

e l s e i f any ( r e a l ( y3 )==0)
p l o t ( Rs ( i ) , Ra , ' r . ' ) % u n s t a b l e

70

elseif

71

p l o t ( Rs ( i ) , Ra , ' b . ' )

72

else

73

p l o t ( Rs ( i ) , Ra , ' g . ' )

74

end

75
76

a l l ( i s r e a l ( y3 ) )

end

77 %

Make t i t l e and l a b e l a x i s

59

MATH5000M

201079768

78

t i t l e ( [ ' $ Ta = $ ' num2str ( Ta ) ] ,

' i n t e r p r e t e r ' , ' l a t e x ' , ' FontSize ' ,16)

79

x l a b e l ( ' $ Rs $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )

80

y l a b e l ( ' $ Ra $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )

81

yl im ( [ - 3 e7 3 e7 ] )

A.2.1

1

f u n c t i o n y = q u a r t i c (Ra , Rs , Ta , Pr , tau )

2
3

a4 =1;

4

a3=2∗Pr+tau +1;

5

a2=Prˆ2+2∗Pr+tau ∗ ( 2 ∗ Pr+1)+(Rs - Ra) ∗Pr+Pr ˆ2∗Ta ;

6

a1=Prˆ2+tau ∗ ( Prˆ2+2∗Pr ) +(Rs - Ra) ∗Prˆ2+(Rs - tau ∗Ra) ∗Pr+(1+ . . .
tau ) ∗Pr ˆ2∗Ta ;

7
8

a0=(Rs - tau ∗Ra) ∗Prˆ2+Pr ˆ2∗ tau ∗Ta+Pr ˆ2∗ tau ;

9
10

q u a r t i c =[ a4 a3 a2 a1 a0 ] ;

11
12

y=r o o t s ( q u a r t i c ) ;

13

end

A.2.2

1

f u n c t i o n Ra = q u a d r a t i c j u l y ( Rs , Ta , Pr , tau )

2
3

r 2 =(Pr+tau ) ∗ ( Pr+1) ;

4
5

r 1 = -(2∗ Pr+tau +1) ∗ ( tau ∗ ( Pr+2)+Pr+(Pr+1)∗Rs+Pr ∗ ( tau +1)∗Ta )+ . . .

6

2 ∗ ( Pr+tau ) ∗ ( tau ∗ ( Pr+2)+Pr+(Pr+1)∗Rs+Pr ∗ ( tau +1)∗Ta )+ . . .

7

tau ∗ ( 2 ∗ Pr+tau +1) ˆ 2 - ( Pr+tau ) ∗(2+ tau ∗(2+1/ Pr )+Rs+Pr∗(1+Ta ) ) ∗ . . .

8

( 2 ∗ Pr+tau +1) ;

9
10

r 0 = -( tau ∗ ( Pr+2)+Pr+(Pr+1)∗Rs+Pr ∗ ( tau +1)∗Ta ) ˆ2 - . . .

11

( Rs+tau ∗(1+Ta ) ) ∗ ( 2 ∗ Pr+tau +1)ˆ2+(2+ tau ∗(2+1/ Pr )+Rs+Pr∗(1+Ta ) ) ∗ . . .

12

( tau ∗ ( Pr+2)+Pr+(Pr+1)∗Rs+Pr ∗ ( tau +1)∗Ta ) ∗ ( 2 ∗ Pr+tau +1) ;

13
14

y=[ r 2 r 1 r 0 ] ;

60

MATH5000M

201079768

15
16

Ra=r e a l ( r o o t s ( y ) ) ;

17

end

A.3

Script corresponding to Figures 4.3–4.7.

The results from Table’s 4.1 and 4.2 can be obtained from this code by changing the values
of Ta within the script.

1

clear ;

2

clf ;

3

close all

4 %

Waqas Rasul : August 2019

5
6 %

This s c r i p t p l o t s a r a n g e o f kh a g a i n s t t h e R a y l e i g h number t o f i n d t h e

7 %

c r i t i c a l v a l u e s : Ra c , x c and k h c and p r o d u c e s t h e s e a s a t a b l e . The

8 %

code p r o d u c e s p l o t s o f Ra vs kh f o r a r a n g e o f i n c r e a s i n g Ta v a l u e s .
The

9 %

code a l s o p r o d u c e s p l o t s from t h e t a b l e o f v a l u e s i t g e n e r a t e s . Namely ,

10 %

i t p l o t s l o g ( Ta ) a g a i n s t k h c and l o g ( Ta ) vs Ra c

11
12 %
13

S e t p r e a m b l e s : Ta v e c t o r and kh r a n g e

n P o i n t s=2e3 ;

14
15
16

Ta=[0 1 e1 1 e2 5 e2 1 e3 2 e3 5 e3 1 e4 3 e4 1 e5 3 e5 1 e6 1 e7 1 e8 . . .
1 e9 1 e10 1 e11 1 e12 1 e13 ] ;

17
18

kh=l i n s p a c e ( 0 . 0 1 , 2 0 0 , n P o i n t s ) ;

19
20

Rs=2e4

21

tau=0 . 1 ;

22

Pr=0 . 0 2 5 ;

23
24

f i g u r e ( 1 ) , h o l d on

25

f i g u r e ( 2 ) , h o l d on

26

f i g u r e ( 3 ) , h o l d on

27
28

h o l d on

29

f o r i =1: l e n g t h ( Ta)

61

MATH5000M

201079768

30
31

%%% S t a t i o n a r y c o n v e c t i o n %%%%

32

% C r e a t e an empty v e c t o r f o r e v e r y v a l u e o f Ta i n t h e l o o p

33

ra = [ ] ;

34

% n e s t e d l o o p t o s o l v e o v e r r a n g e o f kh

35

f o r j =1: l e n g t h ( kh )

36

% Define K

37

K=kh ( j ) ˆ2+ p i ˆ 2 ;

38

Ra=(Kˆ3+ p i ˆ2∗Ta ( i ) ) /kh ( j ) ˆ2 +Rs/ tau ;

39
40
41

% Save e v e r y v a l u e o f Ra o v e r r a n g e o f kh

42

r a =[ r a Ra ] ;

43
44

end

45
46

% Find c r i t i c a l v a l u e s f o r x , t h e i r c o r r e s p o n d i n g Rs v a l u e and Ra c
and

47

% s a v e them

48

[ a , b]=min ( r a ) ;

49

k h c=kh ( b ) ;

50

s t a t x c=kh ( b ) ˆ2/ p i ˆ 2 ;

51

T a v a l u e s=Ta ( i ) ;

52

Ra c=min ( r a ) ;

53
54

% p l o t s f o r d i f f e r e n t v a l u e s o f Ta

55

i f Ta ( i )<=1e6

56

figure (1)

57

p l o t ( kh , ra , ' k . ' )

58

end

59
60

figure (2)

61

p l o t ( l o g ( Ta( i ) ) , l o g ( abs ( Ra c ) ) , ' k . ' )

62

figure (3)

63

p l o t ( l o g ( Ta( i ) ) , kh c , ' k . ' )

64
65

% Add r e s u l t s t o a t a b l e

66

T( i , : ) = t a b l e ( T a v a l u e s , Ra c , s t a t x c , k h c ) ;

67
68

%%% O s c i l l a t o r y c o n v e c t i o n %%%%

69

62

MATH5000M

70

ra1 = [ ] ;

71

R1 = [ ] ;

72

f o r j =1: l e n g t h ( kh )

201079768

73

Ra1=min ( quad wave num ( Rs , Ta ( i ) , Pr , tau , kh ( j ) ) ) ;

74

r a 1 =[ r a 1 Ra1 ] ;
end

75
76
77

% f i n d c r i t i c a l numbers and add t o t a b l e

78

[ a , b]=min ( r a 1 ) ;

79

Ra c1=min ( r a 1 ) ;

80

k h c=kh ( b ) ;

81

i f Ta ( i )<=1e6

82
83

figure (1)

84

p l o t ( kh , ra1 , ' b . ' )
end

85
86
87

figure (2)

88

p l o t ( l o g ( Ta( i ) ) , l o g ( abs ( Ra c1 ) ) , ' r . ' )

89
90

figure (3)

91

p l o t ( l o g ( Ta( i ) ) , kh c , ' r . ' )

92

o s c i l x c=kh ( b ) ˆ2/ p i ˆ 2 ;

93
94

% Add r e s u l t s t o a t a b l e

95

T2 ( i , : ) = t a b l e ( T a v a l u e s , Ra c1 , o s c i l x c , k h c ) ;

96
97

end

98
99 %
100

T

101

T2

p r i n t t h e t a b l e s i n t h e command window , T and T2

102
103

figure (1)

104

x l a b e l ( ' $k H$ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

105

y l a b e l ( ' $Ra$ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

106

t i t l e ( [ ' $ Rs = $ ' num2str ( Rs(end) ) ] , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )
;

107 % %
108 %

y limits

yl im ( [ 0 5 e5 ] )

109

63

MATH5000M

201079768

110

figure (2)

111

x l a b e l ( ' $ \ l o g ( Ta ) $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

112

y l a b e l ( ' $ \ l o g ( Ra c ) $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

113

t i t l e ( [ ' $ Rs = $ ' num2str ( Rs(end) ) ] , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )
;

114
115

figure (3)

116

x l a b e l ( ' $ \ l o g ( Ta ) $ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

117

y l a b e l ( ' $k {H c}$ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' FontSize ' ,16) ;

118

t i t l e ( [ ' $ Rs = $ ' num2str ( Rs(end) ) ] , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 )
;

A.3.1

1

f u n c t i o n Ra = quad wave num ( Rs , Ta , Pr , tau , kh )

2
3

c1=Pr+tau ;

4

c2=Pr +1;

5

c3 =(2∗Pr+tau +1) ;

6

c4= tau ∗ ( Prˆ2+2∗Pr )+Pr ˆ 2 ;

7

c5=p i ˆ 2 ∗ ( tau +1) ;

8

c6=2∗Pr+Prˆ2+tau ∗ ( 2 ∗ Pr+1) ;

9
10 K=k h . ˆ2+ p i ˆ 2 ;
11
12

r 2= ( Pr ˆ2∗ k h . ˆ4∗ c1 ∗ c2 ) ;

13
14

r 1= ( - Pr∗ k h . ˆ2∗ c 3 . ∗ ( K. ˆ3∗ c4+Pr∗ k h . ˆ2∗ c2 ∗Rs+Pr ˆ2∗ c5 ∗Ta ) +2∗Pr∗ k h . ˆ2∗ c 1 . ∗ . . .

15

( K. ˆ3∗ c4+Pr∗ k h . ˆ2∗ c2 ∗Rs+Pr ˆ2∗ c5 ∗Ta )+Pr ˆ2∗ K. ˆ3 . ∗ k h . ˆ2∗ tau ∗ c3 ˆ2 - Pr∗ . . .

16

k h . ˆ2∗ c 1 . ∗ ( K. ˆ3∗ c6+Pr∗ k h . ˆ2∗ Rs+Pr ˆ2∗ p i ˆ2∗Ta ) ∗ c3 ) ;

17
18

r 0 = -( K. ˆ3∗ c4+Pr∗ k h . ˆ2∗ c2 ∗Rs+Pr ˆ2∗ . . .

19

c5 ∗Ta ) . ˆ 2 - ( tau ∗Pr ˆ2∗ K.ˆ6+Pr ˆ2∗ K. ˆ3 . ∗ k h . ˆ2∗ Rs+ . . .

20

tau ∗ p i ˆ2∗ Pr ˆ2∗ K. ˆ3∗Ta ) ∗ c3 ˆ2+(K. ˆ3∗ c6+Pr∗ k h . ˆ2∗ Rs+Pr ˆ2∗ p i ˆ2∗Ta ) . ∗ . . .

21

( K. ˆ3∗ c4+Pr∗ k h . ˆ2∗ c2 ∗Rs+Pr ˆ2∗ c5 ∗Ta ) ∗ c3 ;

22
23

Ra=r o o t s ( [ r 2 r 1 r 0 ] ) ;

24

end

64

MATH5000M

A.4

Script corresponding to Figures 4.8 and 4.9

1

clear ; clc ;

2

clf ;

3

close all

4 %

201079768

Waqas Rasul : August 2019

5
6 %

This s c r i p t p l o t s a r a n g e o f kh a g a i n s t t h e R a y l e i g h number t o

7 %

demonstrate the d i s p o s i t i o n o f the curves f o r marginal s t a b i l i t y . I t
uses

8 %

a s p e c i f i c v a l u e o f Ta , Rs and a r a n g e o f Pr v a l u e s

9
10 %
11

Set preambles

n P o i n t s=1e4 ;

12
13

Ta=1e4 ;

14

Rs=0;

15
16

kh=l i n s p a c e ( 0 . 0 1 , 1 0 , n P o i n t s ) ;

17
18

tau=0 . 1 ;

19

Pr =[0 . 1 0 . 3 0 . 5 1 1 8 6 0 . 6 5 0 . 8 ] ;

20
21

h o l d on

22

f o r i =1: l e n g t h ( Pr )

23
24

%%% S t a t i o n a r y c o n v e c t i o n %%%%

25

% C r e a t e an empty v e c t o r f o r e v e r y v a l u e o f Ta i n t h e l o o p

26

ra = [ ] ;

27

ra1 = [ ] ;

28

R= [ ] ;

29

% n e s t e d l o o p t o s o l v e o v e r r a n g e o f kh

30

f o r j =1: l e n g t h ( kh )

31

% Define K

32

K=kh ( j ) ˆ2+ p i ˆ 2 ;

33
34

Ra=(Kˆ3+ p i ˆ2∗Ta ) /kh ( j ) ˆ2 +Rs/ tau ;

35
36

% Save e v e r y v a l u e o f Ra o v e r r a n g e o f kh

65

MATH5000M

201079768

r a =[ r a Ra ] ;

37
38
39

Ra1=min ( quad wave num ( Rs , Ta , Pr ( i ) , tau , kh ( j ) ) ) ;

40

r a 1 =[ r a 1 Ra1 ] ;

41

i f Ra1<Ra

42

R=[R Ra1 ] ;

43

end

44

end

45
46

p l o t ( kh , ra , ' k . ' )

47

p l o t ( kh ( 1 : l e n g t h (R) ) ,R, ' b . ' )

48
49

% min v a l u e f o r s t a t i o n a r y c o n v e c t i o n

50

[ a , b]=min ( r a ) ;

51

k h c=kh ( b ) ;

52

s t a t x c=kh ( b ) ˆ2/ p i ˆ 2 ;

53

T a v a l u e=Ta ;

54

Ra c=min ( r a ) ;

55

T1 ( i , : ) =t a b l e ( Ta value , Ra c , s t a t x c , kh c , Pr ( i ) ) ;

56
57
58

[ a , b]=min (R) ;

59

k h c=kh ( b ) ;

60

s t a t x c=kh ( b ) ˆ2/ p i ˆ 2 ;

61

T a v a l u e=Ta ;

62

Ra c=min (R) ;

63

T2 ( i , : ) =t a b l e ( Ta value , Ra c , s t a t x c , kh c , Pr ( i ) ) ;

64
65

end

66
67

T1

68

T2

69
70

x l a b e l ( ' $k H$ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

71

y l a b e l ( ' $Ra$ ' , ' i n t e r p r e t e r ' , ' l a t e x ' , ' F o n t S i z e ' , 1 6 ) ;

72

t i t l e ( [ ' $Ta = $ ' num2str ( Ta ) ' $ Rs = $ ' num2str ( Rs ) ] , ' i n t e r p r e t e r ' , . . .

73
74

' l a t e x ' , ' FontSize ' ,16) ;
yl im ( [ 0 1 e5 ] )

66