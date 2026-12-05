Modelling internal wave attractors using MATLAB
Waqas Rasul
December, 2026

1

Introduction

The main reason for an interest in this research topic is largely due to the works of [4], [3] and [5] in
which we try to replicate and mimic the results obtained therein. The journal, [4], is a fairly lengthy
paper in which many geometric methods were used to understand the behaviour of wave attractors
in different domains. One of these approaches, not discussed in this report, was the use of a wave
tracing algorithm by making use of reflected characteristics. This was done by using the method
of characteristics to solve (1) where characteristics pass through each successive surface intersections
defined by the map (4), see Section 2.2.
The program is designed to be as user friendly as possible in which an experimental type of behaviour can be appreciated. For example, the user is free to choose from many initial conditions
within the confines of the domain, and initial directions, whether leftward or rightward. This in practice, should allow one to see how the system may respond to changes in input values. In total, the
program consists of around 350 lines of code with around 130 comments making it a fairly large program. This is split into three function files, Appendix A.2, A.3 and A.4, as well as the main script
from which the user interacts with, see Appendix A.1.

1.1

A wave attractor experiment

One of the most widely known experiments of internal wave attractors was carried out by [5] in
which the geometrical results investigated in [4] were confirmed. The experiment consisted of a tank
in a uniformly stratified fluid with a slanting wall. The tank was vertically displaced with varying
frequencies and after a certain amount of periods we see, at specific frequencies, focusing become
dominant. The wave rays reflect off the boundary to form the wave attractor as can be seen in
Appendix B.2, Figure 8. In a dynamical context this can be seen as the rays forming closed orbits and
we intend to model them by their surface intersections in a simplified domain.

1.2

Geophysical relevance

In the context of environmental modelling, the geophysical application of wave attractors must be
appreciated in order to understand its relevance, and why such a topic has been chosen as the basis
of this project. The Earth contains a liquid outer core with constant density which can be modelled
as a homogeneous fluid in a spherical shell [3]. In this geometry, we can understand wave attractors
which support inertial waves. The boundaries in this setting also allow for focusing to dominate
over defocusing, and the occurrence of focusing in mixing processes in the Ocean is thought to drive
eastward zonal currents. Wave attractors have also been observed in small lakes [1] as well as confirmed
in experiments, see Figure 8.

1

SOEE5821M

2

201079768

Mathematical background

In this section a brief overview of the most useful equations will be outlined with a clear explanation
of their meanings. For more information about the derivation of these equations, see [4].

2.1

Governing equations

The governing equation of internal wave attractors in a confined domain, filled with stably stratified
fluid is non-dimensionally given by
∂2Ψ ∂2Ψ
−
= 0.
∂z 2
∂x2

(1)

This is familiar to the usual wave equation, only this time determined in spatial coordinates x, and y.
Along the boundary, δS, we apply
Ψ = 0 at z = 0, −τ h(x),

(2)

so the streamfunction Ψ vanishes, and τ is the depth of the basin topography which we are working
in. The shape of the domain is given by h(x), and in a symmetrically shaped topography h(±1) = 0,
where −1 ≤ x ≤ 1.

2.2

Obtaining a two parameter map

The map of successive surface intersections will be defined as S(x0 ) = {xn , xn+1 , ...}, for integer n. By
forward and backward iteration of this map, following characteristics passing through this point, we
are able to detect focusing or defocusing. Focusing can be thought of as the maps approach toward a
limit cycle through its reflecting characteristics. This limit cycle can be characterised by the number of
surface intersections it has, known as the period. The limit cycle also constitutes as the wave attractor
in a dynamical context.
If we define the non-dimensional topography as H(x) = τ h(x), then a two-parameter bucket-shaped
topography can be given as

 µ(1 − x), x ∈ (d, 1)
µ(1 − d), x ∈ (−d, d) .
H(x) =
(3)

µ(1 + x), x ∈ (−1, −d)
Compared to the width of the basin the bottom is flat. The relative size of the basin is d, and does
not change. Equation (3) is also defined by a second parameter µ which is the tangent of the angle of
the sloping side wall [4]. This parameter is restricted to an upper bound of µ = 1/(1 − d) which limits
reflections at the bottom to at most two reflections prior to reaching the surface. The dimensionless
depth is given by τ = µ(1 − d). Finally, the bi-modal map for which we can construct the bifurcation
(Poincaré) and Lyapunov plots can be summarised as

(X(x), s),
if s = +1, −1 ≤ x ≤ xs



(Y (x), −s),
if s = +1, xs ≤ x ≤ 1
T(x, s) =
.
(4)
(−X(−x),
s),
if s = −1, −xs ≤ x ≤ 1



(−Y (−x), −s), if s = −1, −1 ≤ x ≤ −xs
The rightward (leftward) map is defined for s = +1 (−1) and
X(x) = x + 2µ(1 − d).

(5)

Also,
(
Y (x) =

1+µ
d−µ+dµ
1−µ x + 2µ µ−2 ,
1−µ
µ
1+µ x − 2µ(1 − d) + 2 1+µ ,

2

x ∈ (xs , d(1 + µ) − µ)
,
x ∈ (d(1 + µ) − µ, 1)

(6)

SOEE5821M

201079768

and
xs = 1 − 2µ(1 − d)

(7)

is the point that is mapped onto the corner of the basin.
If we begin iterating the map (4) in an initial rightward direction, s0 = +1, then iteration in the
rightward mode is continued until we obtain a value for x ∈ [xs , 1). Upon reaching this we shift to the
leftward mode, s0 = +1, until we reach an x ∈ (−1, −xs ]. From here, we return to the rightward mode
again. So, when in a rightward (leftward) mode, reflection is usually accompanied with sign changes
of s. This idea is key, and serves as the basis for the code in Appendix A.2 and A.3.

2.3

Bifurcation diagram and Lyapunov exponents

The limit cycles (attractors) occur as a result of a ray trajectory leading to focusing which results in the
same surface intersections being visited periodically. For the map of successive surface intersections
S(x0 ), we can iterate this for a large amount of times over a range of the variable quantity µ to
investigate which values of µ a simple, low-period, attractor occurs.
For initially rightward moving characteristics, s0 , we define the Lyapunov exponent, λ+ , as
N −1

dT1 (xn , sn )
1 X
ln
,
N →∞ N
dx
n=0

λ+ = lim

(8)

which measures the absolute convergence and divergence of neighbouring characteristics. For s0 = −1,
we define its associated Lyapunov exponent in the same manner, λ− . Essentially, the Lyapunov plots
should be used together with its associated Poincaré plot to further analyse the response of the system
for certain values of the parameter µ.

3

Overview of the program

The program takes in six inputs from a user for which two plots are generated, the Poincaré diagrams
and their respected Lyapunov plots. In essence, the diagrams are generated with the help of the bimodal map (4) for which rays reflect at the bottom of the basin at most twice prior to reaching the
surface. The program initially outlines the details and basic information for the user to start inputting
values. The main script from which the user interacts makes use of several conditional statements to
ensure that the user can only enter the correct values, limited by the ideas discussed in Section 2. This
is done through the use of WHILE statements so the program does not self-terminate upon an invalid
entry. Below is a section of code giving an example of this type of statement from Appendix A.1.
1
2
3
4
5
6
7

% Second mu value.
mu2 = input('Enter an end value for mu: ');
% Repeat if user enters wrong format.
while ( isnan(mu2) | | mu2 <= mu1 | | mu2 > 1/(1 - d) )
disp('mu2 must be greater than mu1, and have an upper bound of mu2 = 1/(1 - d)');
mu2 = input('Enter an end value for mu: ');
end

Once the user has entered a value for all inputs, the Poincaré, and Lyapunov diagrams are produced
using the function files in Appendix A.2 and A.3. When produced, the menu bar will be suppressed
so no settings can be altered. In the lower left corner, the user has the option to save the figure and
is then prompted to name the file for which it saves in the working directory. This makes use of the
function file in Appendix A.4. An example of code which suppresses the menu bar and provides the
option to save a figure is given below.

3

SOEE5821M

1
2
3
4

201079768

% Set title and label axis with latex interpreter.
title('Bifurcation diagram')
xlabel('$ \mu $', 'interpreter', 'latex')
ylabel('$ x $', 'interpreter', 'latex')

5
6
7
8
9
10
11

% Close menubar to stop user from altering settings.
set(gcf, 'menubar', 'none', 'numbertitle', 'off')
% Allow user to save figure by placing a save 'pushbutton' in the lower
% left corner.
save = uicontrol('position', [10 10 40 40], 'style', 'pushbutton', ...
'string', 'Save', 'CallBack', @SaveFigure);

3.1

Using the program

In order to use the program, rigorous testing was carried out to make sure it worked sufficiently. Since
the function files were very large, some of the biggest obstacles included finding out where a specific
problem occurred. For example, many attempts were made at trying to produce Figure 2 before
finding the problem. This was a very easy mistake to make considering the amount of equations and
conditional statements in the program. To overcome this, it was a good idea to run sections of code to
see where the problem was. Figures 1 and 2 were produced to determine whether the results matched
against [4], and Figures 3–6 were produced to visually confirm the deductions made in this paper.
By running the program for a choice of inputs outlined in Figures 1–6, we can characterise the
attractor by its surface reflections. Figure 1 shows regions of constant-period attractors separated with
windows of high-period. Within these windows, one may be quick to assume chaos. But, by examining
the respected Lyapunov exponents, we can see a similar pattern of behaviour, with exponents always
remaining below zero. A positive exponent indicates chaos. If we observe Figures 1 and 2 we can see
that for the high-period windows, there is a strong convergence rate toward zero. For the low-period
regions, the Lyapunov exponents diverge away from zero negatively.

Figure 1: Bifurcation diagram for the bucket shaped basin. Here, we used the initial condition x0 =
0.15, with 1 ≤ µ ≤ 5 and 300 linearly spaced points between them. Also, we take d = 0.8 and start the
iteration for initially rightward moving characteristics, s0 = +1. Its bifurcation plot resembles Figure
7 in Appendix B.1, and confirms the analysis produced by [4].
4

SOEE5821M

201079768

Figure 2: Lyapunov plot for the bucket shaped basin. The same input values used for Figure 1. Over
the range of µ, the Lyapunov exponents almost exactly replicate the behaviour of the low and high
period regions seen in Figure 1. In regions of low-period attractors, the Lyapunov exponents strongly
diverge in the negative direction and for the high-period windows, the exponents converge toward zero.

Figure 3: Bifurcation diagram for the bucket shaped basin. Same input values used as Figure 1 but
with d = 0.9 and 500 linearly spaced points between 1 ≤ µ ≤ 10. We have chosen d to be close to one
and, in line with the conclusions of [4], it resembles the same behaviour of a rectangular topography.

5

SOEE5821M

201079768

Figure 4: Lyapunov plot for the bucket shaped basin. The same input values used for Figure 3. Again,
the Lyapunov exponents match their respected Poincaré plots in regions of low and high periods.

Figure 5: Bifurcation diagram for the bucket shaped basin. Same input values used as Figure 1 but
with d = 0.5. Because of the upper bound on µ, this leads to 1 ≤ µ ≤ 2. Here, the explosive highperiod windows have vanished and we have period-two orbits for all frequencies. This behaviour will
remain for all d ≤ 0.5, and also confirms the deductions of [4].

6

SOEE5821M

201079768

Figure 6: Lyapunov plot for the bucket shaped basin. The same input values used for Figure 5. The
Lyapunov exponents begin very small and negative, and slowly increase following a logarithmic-type
behaviour.

4

Discussion

4.1

Limitations

Some of the limitations of this program is in its numerical and computational strain on a system,
and the power needed due to the complexity of its computations. This stems from the bi-modal map
itself because of the conditional statements required at every step, coupled with the fact that many
iterations must be computed within a nested loop. Additionally, due to this complexity, one may feel
restricted to analysing only the Poincaré and Lyapunov plots in only one domain at one time. The
initial aim of this report was to allow the user to choose from many closed domains, where the program
would produce specific plots accordingly. The possibilities of making a program suited for multiple
topographies is possible, however, the computational strains only increase for more complex domains
and would require even larger amounts of code since they will be defined by different maps to equation
(4). In a simpler domain, like the parabolic basin for example, the bi-modal map for which the code
is largely based on, is completely different to the case used in this report. This would almost certainly
double the workload, putting greater strain on computational power.

4.2

Further work

In section 1.2 the idea of inertial waves was vaguely discussed. Now, for the purposes of this report,
we aimed to characterise wave attractors by their surface intersections in a closed, relatively simple,
domain. We also limited the supercritical topography for waves to reflect off the basin at most twice.
This was done by placing an upper bound of µ = 1/(1 − d). For complex situations, closer to real
world phenomenon like the Earth’s core, one can consider the study of inertial wave attractors. Such
a geometry could support periodic orbits of inertial waves [3]. It also provides greater insight into the
nature of wave attractors.

7

SOEE5821M

201079768

References
[1] P. D. Fricker and H. M. Nepf. Bathymetry, stratification, and internal seiche structure. Journal of
Geophysical Research: Oceans, 105(C6):14237–14251. doi: 10.1029/2000JC900060. URL https:
//agupubs.onlinelibrary.wiley.com/doi/abs/10.1029/2000JC900060.
[2] Stephen Lynch. Dynamical systems with applications using MATLAB. Boston : Birkhäuser, 2004.
ISBN 3764343214 (alk. paper). Includes bibliographical references (p. [429]-441) and index.
[3] Leo Maas. Wave attractors: Linear yet nonlinear. 15:2757–2782, 09 2005.
[4] Leo Maas and Frans-Peter Lam. Geometric focusing of internal waves. 300:1 – 41, 10 1995.
[5] Leo R. M. Maas, Dominique Benielli, Joël Sommeria, and Frans-Peter A. Lam. Observation of
an internal wave attractor in a confined, stably stratified fluid. Nature, 388:557–561, 1997. URL
http://dx.doi.org/10.1038/41509.

A

MATLAB code

Due to the size of some of the equations, a consistent approach was attempted for the formatting of
code, aimed at finding the best way to aid in visual clarity.

A.1
1
2
3
4
5
6
7
8
9
10
11
12
13

Main script

% This is the main script which the user will interact from. It
% provides a detailed explanation of the program, inluding the aims of the
% program, and explanation of varaibles as well as where the user can find
% more information.
% ----------------------------------------------------------------------- %
% This script takes in six inputs from the user for which it produces the
% corresponding bifurcation and Lyapunov plots. If the user does not choose
% an appropriate entry, the program will force a correct entry without
% terminating using a WHILE loop.It surpresses output of the menubar in the
% figure window and allows the user to save this in the working directory.
% The program is designed to give the user as much flexibility as possible
% when choosing certain values.
% ----------------------------------------------------------------------- %

14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29

clear;
% Leave some space for visual clarity.
disp(' ');
% ------------------ Detailed explanation of program. ------------------- %
disp('The outcome of the program is to produce bifurcation diagrams and');
disp('Lyapunov exponents of a wave attractor in a bucket shaped basin.');
disp('This is based on an article titled Geometric focusing of internal');
disp('waves by Leo R.M Maas and Fran-Peter A. Lam.');
disp('Please ensure you have the appropriate function .m files stored.');
disp('Finally, d represents the relative size of the interval for the');
disp('bucket shapred topography. mu is the tangent of the angle of the');
disp('sloping side wall. s = +1 (-1) starts the iteration for rightward');
disp('(leftward) moving characteristics.');
% Leave some space.
disp(' ');

30
31
32
33
34

% --------------------- Begin getting user inputs. ---------------------- %
% Get initial condition.
x = input('Choose an initial condition: ');
% Force correct format for initial condition if not a real number.

8

SOEE5821M

35
36
37
38

201079768

while ( isnan(x) | | x < -1 | | x > 1 )
disp( 'Real numbers between -1 and 1 please' );
x = input('Initial condition: ');
end

39
40
41
42
43
44
45
46

% Get a value for d.
d = input('Enter a value for d: ');
% If user doesnt enter a correct value for d, try again...
while ( isnan(d) | | d < 0 | | d > 1 )
disp( 'd must be a real number between 0 and 1' );
d = input('Enter a value for d: ');
end

47
48
49
50
51
52
53
54

% Get first mu value.
mu1 = input('Enter a start value for mu: ');
% Again, force a correct entry based on the specifications on mu1.
while ( isnan(mu1) | | mu1 < 0 )
disp('Positive real numbes only');
mu1 = input('Enter a start value for mu: ');
end

55
56
57
58
59
60
61
62

% Second mu value.
mu2 = input('Enter an end value for mu: ');
% Repeat if user enters wrong format.
while ( isnan(mu2) | | mu2 <= mu1 | | mu2 > 1/(1 - d) )
disp('mu2 must be greater than mu1, and have an upper bound of mu2 = 1/(1 - d)');
mu2 = input('Enter an end value for mu: ');
end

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

% How many steps between these points?
muStep = input(...
'How many points between these values? 100 < n, recommended : ');
% Try again if wrong fromat used.
while ( isnan(muStep) | | fix(muStep) ~= muStep | | muStep < 0 )
disp('Only positive integers please')
muStep = input...
('Enter how many points you want between these values: ');
end

73
74
75
76
77
78
79
80

% Get value for s.
s = input('Pick either s = +1 or s = -1: ');
% s can only be one of two values so promt user to choose one of two.
while ( s < -1 | | s == 0 | | s > 1 | | isnan(s) | | fix(s) ~= s )
disp('Only the integers +1, -1 are accepted.');
s = input('Pick either s = +1 or s = -1: ');
end

81
82

% -------------------- End of obtaining user inputs. -------------------- %

83
84
85

% If all inputs have been taken correctly, the program will produce the
% required plots.

86
87

% ------------------------- Start plotting. ----------------------------- %

88
89
90

% --------- 1. Plot the bifurcation diagram in a single window. --------- %
figure(1)

91
92
93

% Call the bifurcation function from user input values.
f = BucketBifurcationApril(mu1, mu2, muStep, d, s, x);

94
95
96
97
98

% Set title and label axis with latex interpreter.
title('Bifurcation diagram')
xlabel('$ \mu $', 'interpreter', 'latex')
ylabel('$ x $', 'interpreter', 'latex')

99

9

SOEE5821M

100
101
102
103
104
105

201079768

% Close menubar to stop user from altering settings.
set(gcf, 'menubar', 'none', 'numbertitle', 'off')
% Allow user to save figure by placing a save 'pushbutton' in the lower
% left corner.
save = uicontrol('position', [10 10 40 40], 'style', 'pushbutton', ...
'string', 'Save', 'CallBack', @SaveFigure);

106
107
108

% -------- 2. Plot the Lyapunov exponents in a seperate window. --------- %
figure(2)

109
110
111
112
113
114

% Need to convert some of the input values to step size in order to plot
% Lyapunov exponents.
h = (mu2 - mu1)/muStep;
% Call the function from user input values.
LE = LyapunovExponentsApril(mu1, mu2, h, d, s, x);

115
116
117
118

% Plot Lyapunov exponent over required range in black.
plot(mu1:h:mu2, LE, 'k-');
axis tight;

119
120
121
122
123
124
125
126
127
128

% Set title and label axis with latex interpreter.
title('Lyapunov exponents')
xlabel('$ \mu $', 'interpreter', 'latex')
if s == 1
% s = +1 (-1) corresponds to lamda + (lambda -)
ylabel('$ \lambda + $', 'interpreter', 'latex')
else
ylabel('$ \lambda - $', 'interpreter', 'latex')
end

129
130
131
132
133
134
135

% Close menubar to stop user from altering settings.
set(gcf, 'menubar', 'none', 'numbertitle', 'off')
% Allow user to save figure by placing a save 'pushbutton' in the lower
% left corner.
save = uicontrol('position', [10 10 40 40], 'style', 'pushbutton', ...
'string', 'Save', 'CallBack', @SaveFigure);

136
137

% -------------------------- End of program. ---------------------------- %

A.2
1
2
3
4
5
6
7
8

Bifurcation function

% The aim of this function file is to plot the surface intersections for
% wave attractor in parabolic basin over a range of mu values in a bucket
% shaped basin using a nested for loop. The aim here is to run for a large
% amount of iterations and plotting only the last 200 iterations. The
% function takes in six variables for which it produces the required plot.
% These are requested in the MainCourseworkFile.m. Here, s = +1 (-1) starts
% the loop for initial rightward (leftward) moving characteristics.
% ----------------------------------------------------------------------- %

9
10
11

% Name the function and define required input values.
function f = BucketBifurcationApril(mu1, mu2, muStep, d, s, x)

12
13
14
15

% Number of iterations.
nIterations = 1100;
finalits
= 200;

16
17
18

% We use this to plot the last 200 iterations.
finits
= nIterations - (finalits - 1);

19
20
21

% Range of mu values we want to cover.
mu
= linspace(mu1, mu2, muStep);

10

SOEE5821M

22
23

201079768

% Calculate the length of this vector.
nPoints
= length(mu);

24
25
26
27
28

% Predefine vector lengths.
xn
= zeros(1, nIterations);
xs
= zeros(1, nPoints);
f
= zeros(1, nPoints);

29
30
31

% Hold on.
hold on

32
33
34
35
36
37
38

% Run the loop over the required range of mu given by the user.
for k = 1:nPoints
% Set the initial condition based on user input.
xn(1)
= x;
% xs changes as mu changes.
xs(k)
= 1 - 2*mu(k)*(1 - d);

39
40
41
42

for n = 1:nIterations - 1
% 1. For xn and s satisfying a range of conditions the iterative
% map xn and sign, s, changes between maps xn, and sign s.

43
44

% Begin the IF statements...

45
46
47
48

if ( s == 1 && -1 <= xn(n) && xn(n) <= xs(k) )
% See 1.
xn(n + 1) = xn(n) + 2*mu(k)*(1 - d);

49
50
51

% No sign change for s.
s = 1;

52
53
54
55
56
57

elseif ( s == 1 && xs(k) < xn(n) && xn(n) < d*(1 + mu(k)) - ...
mu(k) )
% See 1.
xn(n + 1) = (1 + mu(k))*xn(n)/(1 - mu(k)) + 2*mu(k)*(d - ...
mu(k) + d*mu(k))/(mu(k) - 1);

58
59
60

% Sign change for s.
s = -1;

61
62
63
64
65

elseif ( s == 1 && d*(1 + mu(k)) - mu(k) < xn(n) && xn(n) < 1 )
% See 1.
xn(n + 1) = (1 - mu(k))*xn(n)/(1 + mu(k)) - 2*mu(k)*(1 - d)...
+ 2*mu(k)/(1 + mu(k));

66
67
68

% Sign change for s.
s = -1;

69
70
71
72

elseif ( s == -1 && -xs(k) <= xn(n) && xn(n) <= 1 )
% See 1.
xn(n + 1) = xn(n) - 2*mu(k)*(1 - d);

73
74
75

% No sign change for s.
s = -1;

76
77
78
79
80
81

elseif ( s == -1 && -d*(1 + mu(k)) + mu(k) < xn(n) && xn(n) < ...
-xs(k) )
% See 1.
xn(n + 1) = (1 + mu(k))*xn(n)/(1 - mu(k)) - 2*mu(k)*(d - ...
mu(k) + d*mu(k))/(mu(k) - 1);

82
83
84

% Sign change for s.
s = 1;

85
86

elseif ( s == -1 && -1 < xn(n) && xn(n) < -d*(1 + mu(k)) + ...

11

SOEE5821M

201079768

mu(k) )
% See 1.
xn(n + 1) = (1 - mu(k))*xn(n)/(1 + mu(k)) + 2*mu(k)*(1 - d) ...
- 2*mu(k)/(1 + mu(k));

87
88
89
90
91

% Sign change for s.
s = 1;

92
93

end
end
% Make plots (the biufrcation diagram).
f = plot(mu(k)*ones(finalits), xn(finits:nIterations), '.',...
'MarkerSize', 1);

94
95
96
97
98
99
100
101

end
end
% ------------------------ End of function file. ------------------------ %

A.3
1
2
3
4
5
6

Lyapunov exponent function

% This function calculates the Lyapunov exponents for the Bi-modal map in a
% bucket shaped basin over a range of mu values by using a nested for loop.
% Please note that s = +1 (-1) starts the iteration for initial rightward
%(leftward) moving characteristics and is further explained in the
% MainCourseworkFile.m.
% ----------------------------------------------------------------------- %

7
8
9

% Name the function and define required input values.
function LE = LyapunovExponentsApril(mu1, mu2, muStep, d, s, x)

10
11
12
13
14

% Range of mu values required.
mu = mu1:muStep:mu2;
% Calculate length of this vector.
nPoints = length(mu);

15
16
17

% Number of iterations.
nIterations = 1200;

18
19
20
21
22

% Create initial length of vectors for increasing speed of computations.
LE
= zeros(1, nPoints);
xn
= zeros(1, nIterations);
xs
= zeros(1, nPoints);

23
24
25
26
27
28
29
30
31

% Begin the iteration.
for k = 1:nPoints
% Set the initial condition based on user input.
xn(1) = x;
% Initially, the sum is zero.
sum
= 0;
% xs changes as mu changes.
xs(k) = 1 - 2*mu(k)*(1 - d);

32
33
34
35
36

% Begin the inner loop to cover the range of mu values.
for n = 1:nIterations - 1
% 1. For xn and s satisfying a range of conditions the iterative
% map xn and sign, s, changes between maps xn, and sign s.

37
38

% Begin the IF statements...

39
40
41
42

if ( s == 1 && -1 <= xn(n) && xn(n) <= xs(k) )
% See 1.
xn(n + 1) = xn(n) + 2*mu(k)*(1 - d);

43
44

% Calculate the sum if this step is satisfied.

12

SOEE5821M

45

201079768

sum = sum + log(abs( 1 ));

46
47
48

% No sign change for s.
s = 1;

49
50
51
52
53
54

elseif ( s == 1 && xs(k) < xn(n) && xn(n) < d*(1 + mu(k)) - ...
mu(k) )
% See 1.
xn(n + 1) = (1 + mu(k))*xn(n)/(1 - mu(k)) + 2*mu(k)*(d - ...
mu(k) + d*mu(k))/(mu(k) - 1);

55
56
57

% Calculate the sum if this step is satisfied.
sum = sum + log(abs( (1 + mu(k))/(1 - mu(k)) ));

58
59
60

% Sign change for s.
s = -1;

61
62
63
64
65

elseif ( s == 1 && d*(1 + mu(k)) - mu(k) < xn(n) && xn(n) < 1 )
% See 1.
xn(n + 1) = (1 - mu(k))*xn(n)/(1 + mu(k)) - 2*mu(k)*(1 - d)...
+ 2*mu(k)/(1 + mu(k));

66
67
68

% Calculate the sum if this step is satisfied.
sum = sum + log(abs( (1 - mu(k))/(1 + mu(k)) ));

69
70
71

% Sign change for s.
s = -1;

72
73
74
75

elseif ( s == -1 && -xs(k) <= xn(n) && xn(n) <= 1 )
% See 1.
xn(n + 1) = xn(n) - 2*mu(k)*(1 - d);

76
77
78

% Calculate the sum if this step is satisfied.
sum = sum + log(abs( 1 ));

79
80
81

% No sign change for s.
s = -1;

82
83
84
85
86
87

elseif ( s == -1 && -d*(1 + mu(k)) + mu(k) < xn(n) && xn(n) ...
< -xs(k) )
% See 1.
xn(n + 1) = (1 + mu(k))*xn(n)/(1 - mu(k)) - 2*mu(k)*(d - ...
mu(k) + d*mu(k))/(mu(k) - 1);

88
89
90

% Calculate the sum if this step is satisfied.
sum = sum + log(abs( (1 + mu(k))/(1 - mu(k)) ));

91
92
93

% Sign change for s.
s = 1;

94
95
96
97
98
99

elseif ( s == -1 && -1 < xn(n) && xn(n) < -d*(1 + mu(k)) + ...
mu(k) )
% See 1.
xn(n + 1) = (1 - mu(k))*xn(n)/(1 + mu(k)) + 2*mu(k)*(1 - d)...
- 2*mu(k)/(1 + mu(k));

100
101
102

% Calculate the sum if this step is satisfied.
sum = sum + log(abs( (1 - mu(k))/(1 + mu(k)) ));

103
104
105
106
107
108
109

% Sign change for s.
s = 1;
end
end
% Calculate the Lyapunov exponent after the first step.
LE(k) = sum/nIterations;

13

SOEE5821M

110
111
112

end
end
% ------------------------ End of function file. ------------------------ %

A.4
1
2
3
4
5
6
7
8
9
10
11
12
13

201079768

Save figure function

% This function will allow the user to save a figure in the programs UI in
% the figure window.
% ----------------------------------------------------------------------- %
function SaveFigure(~, ~)
% Promt user to name the figure.
FigNameInput = input('Enter filename to save: ', 's');
% Format the name into string.
name = sprintf('%s.png', FigNameInput);
% ... and save it as a png.
saveas(gcf, name, 'png')
% Inform user that the figure has been saved and start new line.
fprintf('Figure saved in working directory\n')
end

B

Parabolic basin

The results and any analysis in this appendix section is taken from previous work and is merely
intended to serve as means of further understanding the concept of wave attractors. It is also intended
to draw parallels with some of the results obtained in the report.

B.1

Poincaré plot

Figure 7: This figure was produced for the MATH5458M project and serves as a visual comparison to
the Poincaré plot in Figure 1. This plot uses 1600 τ values with s0 = +1. Also, 1100 iterations used,
and we plot the last 200 points with x0 = 0.123456789

14

SOEE5821M

B.2

201079768

A wave attractor experiment

Figure 8: An image of a wave attractor in a tank with one sloping boundary. The dye lines make
visible the closed rectangular loop which forms the wave attractor. Figure taken from [5].

15