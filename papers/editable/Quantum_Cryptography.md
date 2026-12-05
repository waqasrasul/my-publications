Quantum Computation and
Cryptography
By Waqas Rasul
Supervised by Dr Colin Wilmott

NTUCrest.png

A dissertation submitted in partial fulfilment of the requirements
of Nottingham Trent University for the degree of
B.Sc. (Hons) Mathematics
School of Science and Technology
Nottingham Trent University
United Kingdom
December 5, 2026

Abstract
The premise of quantum cryptography is to make use of quantum mechanical
principles in order to carry out cryptographic protocols. The term quantum
cryptography (QC) is often synonymously used with the term quantum key
distribution (QKD), however QKD is a method which guarantees the construction of a shared, unbreakable key between two communicating parties.
This dissertation is split into two main parts, classical and quantum, where
we will make relations between both throughout, and discussing why quantum is theoretically better than classical computation. To begin, we introduce ideas from classical computing and cryptography whilst providing a
brief overview of the time complexity analysis of algorithms. We then introduce some of the ideas of quantum mechanics and investigate its applications
in computation and cryptography.

Acknowledgements
I would like to express my thanks and appreciation towards my professor,
Dr Colin Wilmott; your moral support and guidance has been of great value
and is duly noted. I would also like to thank my parents for their continued
assistance through the tough times, I could not have made it to the end
without you both.

Attestation
I understand the nature of plagiarism, and I am aware of the University’s
policy on this. I certify that this dissertation reports work by me during my
University project except where specifically indicated.

Signature

December 5, 2026
Date

To Charlie, a true friend and inspiration to all.
You will live long in my memory.

2

Contents
List of Figures

5

List of Tables

6

1 Introduction

7

2 Classical Computing

10

2.1

Classical Cryptography

. . . . . . . . . . . . . . . . . . . . .

10

2.2

RSA . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

11

2.3

Computational Complexity Theory . . . . . . . . . . . . . . .

11

2.3.1

14

Complexity Classes . . . . . . . . . . . . . . . . . . . .

3 Quantum Mechanics

17

3.1

Hilbert Spaces . . . . . . . . . . . . . . . . . . . . . . . . . .

18

3.2

Qubits . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

20

3.2.1

24

Multiple Qubits . . . . . . . . . . . . . . . . . . . . . .

4 Quantum Computing

27

4.1

Current Quantum Computers . . . . . . . . . . . . . . . . . .

28

4.2

Quantum Gates . . . . . . . . . . . . . . . . . . . . . . . . . .

30

4.3

Quantum Algorithms . . . . . . . . . . . . . . . . . . . . . . .

33

3

4.3.1

Factoring . . . . . . . . . . . . . . . . . . . . . . . . .

34

4.3.2

The Discrete Fourier Transform . . . . . . . . . . . . .

35

4.3.3

Continued Fractions . . . . . . . . . . . . . . . . . . .

36

4.3.4

Shor’s Algorithm . . . . . . . . . . . . . . . . . . . . .

38

4.3.5

Efficiency of Shor’s Algorithm . . . . . . . . . . . . . .

43

5 Quantum Key Distribution

54

5.1

BB84 Protocol . . . . . . . . . . . . . . . . . . . . . . . . . .

56

5.2

B92 Protocol . . . . . . . . . . . . . . . . . . . . . . . . . . .

59

5.3

No Cloning . . . . . . . . . . . . . . . . . . . . . . . . . . . .

62

6 Conclusion

63

Bibliography

65

4

List of Figures
1.1

The communication channel . . . . . . . . . . . . . . . . . . .

8

3.1

Schrödinger’s cat . . . . . . . . . . . . . . . . . . . . . . . . .

22

3.2

The Bloch sphere . . . . . . . . . . . . . . . . . . . . . . . . .

23

4.1

Cerebris QKD Server . . . . . . . . . . . . . . . . . . . . . . .

29

4.2

Pauli-X gate . . . . . . . . . . . . . . . . . . . . . . . . . . . .

32

4.3

Absolute value of g(c) . . . . . . . . . . . . . . . . . . . . . .

41

4.4

Quantum Fourier on a two qubit system . . . . . . . . . . . .

48

4.5

Bloch sphere representation of the Hadamard gate acting on
a single qubit. . . . . . . . . . . . . . . . . . . . . . . . . . . .

48

4.6

Quantum fourier transform acting on a general m qubit system. 49

4.7

Classical vs quantum factoring methods. . . . . . . . . . . . .

52

5.1

Communication model for QKD . . . . . . . . . . . . . . . . .

55

5.2

BB84 Bases . . . . . . . . . . . . . . . . . . . . . . . . . . . .

57

5

List of Tables
5.1

BB84 possible test outcomes . . . . . . . . . . . . . . . . . . .

58

5.2

The BB84 protocol . . . . . . . . . . . . . . . . . . . . . . . .

58

5.3

B92 possible test outcomes . . . . . . . . . . . . . . . . . . .

60

5.4

The B92 protocol . . . . . . . . . . . . . . . . . . . . . . . . .

61

6

Chapter 1

Introduction
“There are two kinds of cryptography in this world: cryptography
that will stop your kid sister from reading your files, and cryptography that will stop major governments from reading your files.”
—Bruce Schneier

For many thousands of years, humanity has had a fascination with privacy
and security. One of the earliest and the most famous methods in cryptography is the Caesar cipher, attributed to Julius Caesar. The cipher, of
great historical importance within the field, was a fairly simple trick. His
method was to shift each letter of the alphabet by three places; this allowed
Caesar to communicate in secrecy with his allies. Although cryptography
has advanced dramatically since then, most elementary courses in cryptography almost always start with the cipher as a fun introductory insight into
cryptography.
Cryptography is one of the most important fields in mathematics as it is
concerned with the privacy and security of personal information. It allows
the entrusting of a person’s private data to another without, if successful,

7

the threat of an untrusted third party. As society advances
Throughout history the impacts of cryptography have been felt throughout
society. Why are high ranking officials so interested in being able to crack
secret codes, especially in warfare? Does gaining access to secret codes
and messages really change anything? Examples such as the case of the
Babington Plot in 1586 [1], where Mary, Queen of Scots had plotted to
assassinate her cousin, Queen Elizabeth, in order to usurp the thrown. Mary
had communicated with co-conspirators through a cipher code which, in the
end, was decrypted leading to her ultimate demise. Other more notable
effects of good cryptography in recent history is the Enigma. It was invented
by Arthur Scherbius, and for many years was thought to be an unbreakable
cryptosystem until it was deciphered near the end of the war, giving the
allied forces vital information on the plans of their enemies, which ultimately
lead to victory.
Figure 1.1: The communication channel

Figure 1.1 demonstrates the most basic channel for communicating in cryptography and is the conventional way to describe the interaction between two
communicating parties, which we name Alice and Bob. Alice wishes to send
some information to Bob over a public channel, as denoted by the arrowed
lines. The public channel is any type of channel which may be vulnerable
and susceptible to third party infiltration. For example, communicating via
a telephone call, the Internet, or mail are all types of public channels. Alice
encrypts her message using her chosen method and sends the message over
a public channel, which is susceptible to Eve, the Eavesdropper. The idea
of encrypting is to make the information distorted in such a way that Eve
is unable to make sense of the information. Bob then receives the intended
8

message through the use of decryption which reshuffles the information back
to its original form.

9

Chapter 2

Classical Computing
“Do not worry about your difficulties in Mathematics. I can assure
you mine are still greater.”
—Albert Einstein

2.1

Classical Cryptography

Cryptography is a branch of mathematics concerned with the idea of privacy
and security of information. When talking about classical cryptography,
what is really meant is any type of current or past use of cryptography mainly
designed for the implementation on current, classical, computers. Since
the main objective is to discuss the key differences between classical and
quantum we must first understand how society currently handles matters
of security, for it is necessary to allow the construction of a well grounded
conclusion.

10

2.2

RSA

The RSA algorithm is one of the most widely used and accepted cryptosystems to date used by many international corporations worldwide. It is a
method developed by Rivest, Shamir and Adleman in 1977 in response to
the public key cryptosystem proposed by Diffe and Hellman [2]. The security of this system is entirely based on the fact that computing the factors
of large numbers is strenuous to the mind and computational power.
The idea is to compute the prime factors of some number n. If this number
was large, say a googol? How long could this take? One can maybe try all
different possible combinations until the two prime factors are obtained. But
this will be wasteful and a strain on resources, since you may just be trying
for a long time. To understand the nature of this strain; in 1977 the authors
of RSA made a challenge to anyone who could factor some specified large
n within 5 years. The factorisation methods used at the time would have
taken 4 × 106 years [2], which is longer than the existence of the universe!
A brief look at the best known classical method will be stated later and
then a more thorough comparison will be made with the impact quantum
computing has in factoring. The quantum algorithm, which will be shown,
is successfully able to factor n in polynomial-time. We will also investigate
what is meant by polynomial-time in Section 2.3.

2.3

Computational Complexity Theory

At the time of writing this report, the number field sieve is regarded as
the most efficient classical algorithm to date. By efficient we mean that
the algorithm requires the smallest amount of steps to successfully com11

plete a factorisation of some number, when compared to all other classical
algorithms.
During this section, a discussion of some of the basics of computational
complexity theory (CCT) will be undertaken, and how the number field
sieve algorithm is categorised within this field. The CCT should also aid in
understanding the efficiency of Shor’s algorithm, allowing for comparisons
in regards to Shor’s and the number field sieve which is discussed in Section
4.3.5.
CCT is a branch in computer science which enables one with the ability to
classify and analyse all types of algorithms. The science also has a branch
which places algorithms into their relative groups, based on their behaviour
and completion time; which, by definition, is known as the complexity class.
Categorising algorithms into relative classes enables us with the ability to
understand more about the behaviour and nature of algorithms and whether
or not it would be of any use in application.
It is common practice to use the notation O to assess the behaviour, relative
speed and time taken to finish an algorithm, based on some input, which
will be called f (n). From the simplest to the most complex of cases, the
main concern is the part of an input which has the most effect on a given
algorithm. In essence these terms will be of higher order with the exclusion
of small order and constant terms.

Definition 2.3.1. Given two functions f (n) and g(n) with n ∈ Z. Then it
can be said that f (n) = O(g(n)) ⇔ ∃ c ∈ R and some integer n0 > 0 which

12

satisfies the inequality

0 ≤ f (n) ≤ cg(n)

(2.1)

∀n > n0 .
Remark. This demonstrates how to determine the order O of some input
f (n) [3].
The goal is to find some real number,c, and integer,n, such that the inequality in equation 2.1 is satisfied. If this can be done, given two functions, then
it is said that the order is g(n). The concept of order can be demonstrated
and understood with a short example.

Example 2.3.1. Show that the function 5n2 + 6n − 4 is O(n2 ). It can be
easily observed that this might be the case since, the highest order is n2 and
this number will have the most significance. In other words it tends towards
zero more quickly and so the highest order is considered the important bit
of the function. A value for c and n0 must now be found such that the
following is satisfied

5n2 + 6n − 4 ≤ cn2
=⇒ 5 +

4
6
− 2 ≤c
n n

There is a possibility to try different values and combinations of c and n0
which satisfy this inequality. For example one option may be to let n0 = 2,
then the value for c must be greater than 6 in order to satisfy this inequality.
But we must find the smallest integer for n0 ; this is 1 so c ≥ 10. To conclude,

13

the polynomial is bounded by

3n2 + 4n − 2 ≤ 6n2

∀n > n0 , which is O(n2 ).
An extension of these ideas can be elaborated on to higher degree polynomials by the following useful properties [3]. Given a random polynomial of
highest order k, then the polynomial is said to be of order k. Also by logic,
it can be deduced that if some function f (n) is order h(n) and h(n) is order
y(n) then f (n) = O(y(n)), by the transitive law. Also, if given a sum of
functions g(n) + ... + h(n). Assuming that g(n) is of highest order, then the
summation takes the order of g(n).

2.3.1

Complexity Classes

In cryptography and number theory the ability to test efficiency is crucial
to ensuring the stability and strength of algorithms. It is perhaps more
vital to cryptography as it provides information to cryptanalysts about the
nature of its security. Cryptanalysis is a field which is concerned with the
strength and exploitation of cryptosystems. Algorithms can, in short, be
seen to be efficient or oppositely inefficient. We will now explore some of
the most important classes, especially when dealing in cryptography. Also
it is worth noting that when categorising algorithms there will usually be
added constraints such as bounds. These can be thought of as worst case
scenarios since algorithms may work faster or slower, based on certain known
or unknowns.
Example 2.3.1 was a demonstration of something which was of order O(n2 ).

14

But does this belong to any particular class of algorithms? In the case of
complexity analysis, any algorithm of this order is said to be a polynomialtime algorithm. The general form of this type of class is O(nk ) and is the
worst possible running time [4]. Algorithms in this class are usually said to
be efficient or even good. Within this class, the set of linear time algorithms
exist, which as one could guess, would follow O(n).
Contrary to efficient, there are inefficient algorithms which are usually associated with exponential-time. Algorithms in this class are usually useless in
solving complex problems and have the form 2p(n) , where p(n) is the general
form of any arbitrary polynomial [4]. However, these time complexity classes
instead provide help for showing the strength of certain cryptosystems such
as the showing the security of RSA.
Finally, another class worth mentioning is the sub exponential-time which
at first sight does not look very different to the exponential-time class. In
fact the sub-exponential class is asymptotically faster. By asymptotically
faster we mean that this may not be faster at the beginning for small steps.
But for very large n tending to infinity, we can say it’s faster. For example,
n2 grows asymptotically faster than 10n as n goes to infinity. The set
is of sub-exponential time are usually of the form Lq [α, c] = O(exp((c +
O(1))(ln(q)α (lnln(q))1−α )) with worst case running time exp(O(n)) [4].
The L notation used is very similar to the O notation but is usually denoted
for a bound on the integer q tending towards infinity. The value α, takes a
number between 0 and 1 [4]. Also q and c are the input integers and positive
constants respectively. In this notation when α = 0 the polynomial-time
class is derived and for α = 1 the fully exponential-time is also derived.
As mentioned previously, the best classical factoring algorithm is the general

15

number field sieve which has time complexity of the form [5]

Lq [1/3, c] = exp((c + O(1))(ln(q))1/3 (lnln(q))2/3 )

(2.2)

√
where c = 13 (92 + 26 13)1/2 ln2 ≈ 1.32. Equation 2.2 is a subexponentialtime algorithm. The fact that the best algorithm is not able to make any
progress within a short time gives leading corporations and governments the
confidence in its safety (for now).

16

Chapter 3

Quantum Mechanics
“If you think you understand quantum mechanics, you don’t understand quantum mechanics.”
—Richard Feynman

The upcoming chapters will introduce the next generation of ideas for computation and security. The strange nature of the quantum world will be
studied and how we are able to exploit these ideas for computation and
security. Also, we will study how quantum computation will allow for the
breaking of the most secure classical key generating methods, the RSA cryptosystem.
What is quantum mechanics? The laws of Newton and many other notables,
used to describe the macroscopic world, from planetary orbits to the swinging of a pendulum, seem to break down when trying to assess the quantum
world. It is a mathematical formalism used to quantise and understand
the nature of the very small, and these very small are the building blocks
of everything we see, feel and sense. We usually call these building blocks
quantum systems which can be attributed by atoms, neutrons or photons.
17

Quantum mechanics is not limited in the sense that it can only describe
microscopic systems [6]. It is also able to describe macroscopic quantum
systems such as superfluids and superconductors. In the case of this dissertation, we will see how microscopic quantum systems, described by photons,
aid in information security.

3.1

Hilbert Spaces

What is known of the quantum world is only directly the result of many
experimental and computational procedures, which has allowed for the expression of systems in terms of probabilities [7]. It is thought that the only
thing known of the quantum world is in terms of probabilities. The Hilbert
space is a concept which is able to deal with this quantum strangeness, making it one of the most important concepts in quantum mechanics. It extends
upon the ideas of vector and inner product spaces, which could not possibly
represent an arbitrary quantum system. The Hilbert space generalises these
concepts to allow for further, multiple dimensions so that any quantum state
can be represented in terms of the Hilbert space.
David Hilbert (1862–1943) was a German mathematician and logician. Some
of his areas of research include his earliest interest, on the theory of invariants. He also made contributions in abstract algebra, number theory and
functional analysis, as well as the Hilbert space [8].
Interpretation rule one of [6] tells us that every quantum system can be
expressed in terms of a state space. The quantum system, defined by the
quantum bit which we will see later, exists within this complex region, and is
referred to as the Hilbert space. The state space is similar to what we know

18

from vector spaces, but with more structure and an added scalar product. It
is also stated that the correspondence of a quantum system in its associated
vector space is not unique. Meaning that two quantum systems may be
described by the same space, with the same scalar product.
The second rule tells us that each quantum system can be expressed by some
nonzero vector in a Hilbert space and is called a state vector. The vector
describing the system is expressed in terms of time, using Dirac notation. So
any vector is written as |ψ(t)i. The state vector exhibits everything which
can possibly be known about the quantum system, but not known in terms
of a determined outcome, but information in determining a result. Definition 3.1.1 and 3.1.2 are based on [7].

Definition 3.1.1. A complete inner product space H satisfies the usual 3
axioms of an inner product. It also introduces on H the norm and Euclidean
distance, which is satisfied given any sequence {ϕi }∞
i=1 where ϕi ∈ H and
the property that if limi,j→∞ kϕi − ϕj k = 0 then there exists a unique ϕ ∈ H
such that limi→∞ kϕ − ϕi k = 0.
Remark. A Hilbert space H is a complete inner product space equipped with
an inner product h·|·i: H × H → C.

19

Definition 3.1.2. Given two vectors |xi and |yi of dimension n and m,
existing in a Hilbert space H, then |xi ⊗ |yi is the tensor product of the
combined vectors, defined by




 x1 y1 


     ... 




 x1   y1  

 .   .   x1 yn 

.  . 
|xi ⊗ |yi = 
 . ⊗ . =

     x2 y1 


 . 
xm
yn
 .. 




xm yn

(3.1)

Remark. The above is a general definition of the tensor product. Whereby
each component of the vectors are multiplied.
Mainly in physics we denote vectors using the bra-ket, or Dirac, notation.
This type of notation was first introduced by Paul Dirac in 1939 and is
one of the most basic ways to express quantum sates and systems. They
obey all the usual rules of vectors and are usually represented using the
binary numbers 0 and 1. It is also possible to replace these using decimal
equivalents as we shall see in Section 4.3. Phillip [11] provides more details
on Dirac notation.

3.2

Qubits

Contrary to the classical bit which is represented by the bits 0 and 1, a
quantum bit (qubit), is the basic unit of measurement in quantum computing, and is a two state quantum mechanical system. By two state quantum
mechanical system it is implied that the qubit has the ability to exist in a

20

quantum superposition of the two quantum base states.
Since each quantum mechanical system is represented in a Hilbert space, the
qubit is said to exist within a 2-dimensional Hilbert space. Moreover the
description of the state of the qubit can be presented as a linear combination
of the basis states, using the bra-ket notation, as

|ψi = α |0i + β |1i ∈ H

(3.2)

where α, β ∈ C, and the basis is B = {|0i , |1i}, which is an orthogonal basis,
since the inner product is 0. A question one may now have is, what is a
qubit physically? Or what is a superposition? To tackle the first question, a
qubit is simply just a representation of quantum particles such as photons,
neutrons, or electrons. Hence the name ‘quantum bit’. In quantum key distribution (QKD), which will discussed in Chapter 5, the qubit is represented
by a photon.
At the quantum level, there are many problems which arise when trying to
measure a quantum mechanical object since there are many uncertainties
in the precise location and actual behaviour of the qubit. This is due to
the fact that particles at the quantum level do not behave as objects which
can be described by classical physics. The reasoning behind this is not
yet known, but the behaviour of these particles has only been determined
through many experiments. One of the principles in quantum mechanics
which describes the strange behaviour of particles is known as Heisenberg’s
uncertainty principle.
The superposition state is most famously described by Erwin Schrödinger’s
thought experiment which describes a scenario where a cat is placed inside
a box, with some radioactive poison. The poison can either be released or
21

not with equal probability, and until the outcome is observed there is no
way of knowing the state of the cat. We therefore, describe the cat as being
both alive and dead at once. Many thought experiments are used especially
within quantum mechanics as the behaviour of quantum objects generally
defy human reasoning and intuition.

Figure 3.1: Schrödinger’s cat
Equation 3.2 describes the general state of the qubit, but how can a measurement be made on such a strange system? An interesting fact of quantum
mechanics, based on the Copenhagen interpretation [9], states that given
any system of the form of 3.2, then making a measurement collapses it to
either |0i or |1i. Also the probability of finding the qubit in the state |0i is
|α|2 and for the state |1i is |β|2 ; these are normalised by |α|2 + |β|2 = 1. It
should also be noted that |α|2 = αα† and |β|2 = ββ † , where † denotes the
complex conjugate. The same idea is also applied to systems of qubits.
One way of visually representing a pure quantum 2-level system1 is in terms
of a unit sphere, more commonly referred to as the Bloch sphere, named
after Felix Bloch. Due to the normalisation constraint on the system and
the fact that the the overall phase of the system does not matter, it is possible
1
A pure quantum system is any system that which can be expressed individually in
terms of its tensor product.

22

Figure 3.2: The Bloch sphere
to let either α or β be chosen to be real [9]. This leads to an acceptable
parametrisation of equation 3.2 [10]
 
 
θ
θ
iφ
|0i + e sin
|1i
|ψi = cos
2
2

(3.3)

Where θ is the angle between the z axis and the vector |ψi. Similarly φ is
the angle between the x axis and |ψi; this is the dotted line on the x-y plane
at z = 0. From calculus it is known that a full rotation around a sphere is
equivalent to 2π radians, and half of a sphere is π radians. Fixing the angle
for a full rotation to be 4π, 6π, ... is needless since these are essentially equal
to 2π. It is therefore possible to parametrise these angles as 0 ≤ θ ≤ π and
0 ≤ φ ≤ 2π; justifying why the overall phase does not matter. Now any
single qubit, described by |ψi can be expressed uniquely as a unit vector
along all points on the surface of the Bloch sphere [9]. The sphere seems as
though it may be a reasonable and reliable method of representing states of
qubits, however it does come with a limitation. The Bloch sphere is only
able to describe a single qubit and does not extend beyond this for systems

23

of qubits. Current areas of research involve trying to find suitable ways of
visualising higher systems of qubits, but for now this is not the case.

3.2.1

Multiple Qubits

For practical purposes, it would be ideal to work with many qubits as this is
where quantum computation will far exceed classical computation. For large
amounts of qubits the computational power is far greater than that of any
modern computer (in fact its power is exponential). This will demonstrate
how it is possible to work with large amounts of qubits and how we are able
to generate them.
Recall Equation 3.2 for a single qubit. Is there a possible technique or mathematical tool which enables one with the ability to work with higher dimensional quantum systems? One particular method equipped with this property is the tensor product. It works by combining vector spaces, which in
turn create larger, higher dimensional vector spaces [10]. It is also equipped
with the ability to combine elements of Hilbert spaces, creating a Hilbert
space of higher dimension.
When referring to a mutli-qubit system, what is meant is simply a system
of n qubtis which may be referred to as a quantum register. A single qubit
in the form of Equation 3.2 is described by two complex numbers, α and
β, so it will be reasonable to assume that, for a system of n qubits, there
will be 2n complex numbers which describe the whole register2 . This can
2

Why? Since each qubit will have the form of Equation 3.2 and each is described by
two complex numbers

24

be written [9]

αi |0i + βi |1i

(3.4)

where {αi , βi }1≤i≤n specifies the whole n-qubit register.
Suppose that there are two Hilbert spaces H1 and H2 of dimension m and
n respectively. The tensor product of the combined system is [11]

H1 ⊗ H 2

(3.5)

which is a higher dimensional Hilbert space of dimension mn. It has vectors
which are tensor products of H1 and H2 . If there were a system of n-qubits,
it is possible to take the tensor product of each qubit in the form of 3.4.
The multi-qubit state can therefore be represented as [9]

|ψ1 i ⊗ ... ⊗ |ψn i ∈ C2n

(3.6)

The tensor product between vectors, |ψ1 i ⊗ |ψ2 i are either expressed as
|ψ1 i |ψ2 i, |ψ1 , ψ2 i or |ψ1 ψ2 i for notational use. Finally a general state vector,
leading from Equation 3.6 has the form

|ψi =

X

n

αi1 ,...,in |i1 ...in i ∈ C2

(3.7)

ii,k =0,1

The general state vector of the form 3.7 shows the power of quantum computation. Meaning it has the ability to carry out 2n computations, in comparison to classical computation which can only manage a mere 2n. For
large amounts of qubits, quantum computation has the potential of being
exponentially faster. To understand the nature of this, take a case for when
25

n = 2000; the ratio between the two is 2n /2n which is approximately 10598 .
We know a one qubit system has the basis B = {|0i , |1i}. But for a system of n qubits the basis takes the general form D = {|bn−1 bn−2 . . . b0 i}
[9], where bn−1 , . . . , b0 ∈ {0, 1}. So a general two qubit state has the basis
{|00i , |01i , |10i , |11i}. A system of n qubits, also has the constraint of normalisation, which implies the sum of |αik |2 must equal 1. This can be seen
through an example of a two qubit system.

Example 3.2.1. Suppose there is a two-qubit state of the form
r

1
|00i +
11

r

4
|01i +
11

r

3
|10i +
11

r

3
|11i
11

√1 2
1
What is the probability of measuring 00? This is simply | 11
| = 11
.
4
3
3
Likewise p(01) = 11
, p(10) = 11
and p(11) = 11
. It is easy to see that the

above is normalised since the probabilities sum to 1. Now with two qubits
it is possible to move a step further and ask, what is the probability of
measuring a 0 in the first qubit? This will be

p(00) + p(01) =

26

1
4
5
+
=
11 11
11

Chapter 4

Quantum Computing
“To me quantum computation is a new and deeper and better
way to understand the laws of physics, and hence understanding
physical reality as a whole.”
—David Deutsch

The average commercially available computer chip is made up of billions
of tiny transistors only detectable through a microscope. As the number
of transistors increase, according to Moore’s law, society is rewarded with
smaller and smaller technological devices such as the mobile phone [12].
The only way for this evolution to continue is to study the quantum world.
By definition, quantum mechanics is the study of the very small and it
allows us to study theoretical computation most notably known as quantum
computing.
The basic unit of measurement in quantum computing is the qubit, so a
quantum computer should be a device that can make use of these quantum
mechanical properties in order to compute operations. The limits are almost
endless for this theoretical computer and it soon may be a reality. The

27

opening part of this chapter will focus on some of the current companies
in the quantum computing industry who now claim to have a quantum
computer.

4.1

Current Quantum Computers

Quantum computers are not yet a reality and it may seem like generations
before a completely functional quantum computer is made. By fully functional we mean that it is able to work with large amounts of qubits; this
is not the case since developments are still in infancy. Great multinational
corporations such as Google and Microsoft have invested heavily in the area
and it is now at the height of technological investment. Currently, the two
main companies are D-Wave Systems and ID Quantique (IDQ). But this
section will only provide an overview of a personal favourite, ID Quantique.
IDQ was formed in Geneva, Switzerland in 2001 by four scientists from the
University of Geneva [13]. Initially it began as a small company working on
research projects to prove the security of quantum key distribution (QKD).
In 2003, IDQ, through the help of investments from i2i, were able to develop
QKD products for data centres and conduct the first test implementations.
IDQ have also made progress in quantum-safe cryptography solutions which
are offered for both commercial and governmental use globally. The company remains at the forefront within the market, demonstrated through a
huge investment of $4.5 million, reassuring their position as one of the market leaders. The company is broken into three parts in which they have
world leading experts. These are Quantum-Safe Crypto, Photon Counting,
and Random Number Generators.

28

Quantum Safe Crypto solutions is the unit concerned with the security of
government and commercial data, of which is secured through the use of
quantum mechanics. The techniques used in this secure key generation is
based upon that of the SARG and BB84 protocols, the latter of which will
be discussed in Chapter 5. The company uses four platforms which carry
out the technique of quantum cryptography. The earliest platform is the
Cerberis QKD Server, as depicted in figure 4.1 [13], which has been used
internationally by governments since 2007.

Figure 4.1: Cerebris QKD Server
The second unit mentioned is Photon Counting. When trying to apply
quantum cryptography, there must be a device which is able to read and
measure the quantum states. The QKD protocols we will study make use of
the polarisation of photons and so only seems necessary to include within this
report. This however, is not easy and there must be a decision on whether
to use a gated or free-running photon detector. A gated photon detector is
mostly used when two photon detectors are operating in parallel. It is also
best suited for when measuring the correlations of the photons, before and
after. On the other hand there are the free running photon detectors which
are in general much more efficient and work optimally for lower count rates.
The count rates simply correspond to the amount of photons that the device
is able to detect.
Finally, the last unit within IDQ worth discussing is Random Number Gen29

eration. This perhaps, is one of the most important in the application of
quantum cryptography. Why? Some may believe that any classical computer is able to generate random numbers. This belief is completely wrong
since the functionality of all computers are based upon algorithms; this is
no different for random number generation.

xn+1 = axn + b (mod m)

(4.1)

Equation 4.1 [4] is a demonstration of a recurrence relation for pseudo random number generation (PNRG), for large integers a, b and m. The relation
appears to approximate true randomness, however the sequence will eventually repeat. So the use of the algorithm for security would be illogical, since
any potential hacker or eavesdropper could exploit the lack of randomness
IDQ have a series of hardware devices designed for the implementation of
generating random numbers, known as Quantis [13]. As expected, the family
makes use of the randomness of quantum mechanics. Each hardware device
has been regulated by many recognised bodies globally, to ensure the validity
of the claims. Hardware versions include a USB device, PCI express board
and a PCI board which provide a maximum of up to 16 megabits per second
(Mbps). The range of applications extend beyond that of cryptography to
areas in gaming, numerical simulations and the lottery, to name a few.

4.2

Quantum Gates

This section will be a short insight into quantum gates, with a demonstration
of a few important gates and how they work. The application of these gates
will be shown in Shor’s algorithm. A simple, single quantum gate acts on a

30

single qubit which works by changing the state of the qubit. By definition
it may be possible to say that an arbitrary gate acts as a mapping (on a
qubit) from one state to another. Since a single qubit is represented in
terms of the Bloch sphere; each operation can be seen to manipulate the
states around the Bloch sphere. The notion extends beyond single qubits to
multiple qubits which provides the framework for quantum algorithms.
Classical logic gates manipulate information on a circuit which, given some
logical condition, provides a logical output. Simple logical operations include
AND, IF and XOR. The XOR statement is the exclusive OR which, given
two statements A and B, outputs true if either is true but not both. A
circuit allows for the passing of information on which many of the logic
operations are performed. An example of a circuit in the classical context is
the motherboard. This device is also known as a logic board, which connects
all parts of the computer together, allowing each part to communicate with
each other.
Perhaps the greatest power of computers today is the ability to carry out
many logic operations, since without them there would be no task a computer could perform. The same must also be true for a quantum computer.
The ability of having qubits will mean nothing in terms of operating power
if there is no means of manipulating its state.
What does a classical logic operation do? Depending on whether a statement
is true it will output a 1 and if not then will output a 0. But a general single
qubit system is of the form α |0i + β |1i. After a measurement is made, it
then drops to either the |0i or |1i state. So a quantum gate must consider
the superposition principle of the qubits.
The NOT gate works by interchanging the state of two classical bits by
31

using logical negation, meaning it takes some propositional statement A to
another statement not A. In other words it maps the bit 0 to 1 and 1 to 0.
The Pauli-X gate is the analogous version to the classical NOT gate. It
works by changing the state |0i to |1i and vice versa. The gate applied on
a single qubit may be shown by the mapping [14]

α |0i + β |1i → α |1i + β |0i .

Due to the linearity of quantum gates [10], the Pauli-X as well as all other
quantum gates, may be represented in matrix form as



0 1
X=
.
1 0
It is easy to show that this applies a NOT operation since X |0i = |1i and
likewise X |1i = |0i, which can be visualised as a rotation of π radians (180◦ )
about the Bloch sphere. Its circuit representation is demonstrated by Figure
4.2 [15].

Figure 4.2: Pauli-X gate
Can any matrix be a quantum gate? A gate must consider the superposition
of the qubit and in doing so must preserve length, which is a condition that
not all matrices meet. There are however, certain matrices which do preserve

32

length, known as unitary matrices. Taking the gate X as an example, the
matrix is said to be unitary if X † X = I, where X † is the adjoint of X.

4.3

Quantum Algorithms

Quantum algorithms make use of the many principles of quantum mechanics
and computing in order to carry out tasks of a difficult nature. These problems often include that of entanglement, uncertainty or quantum tunnelling,
to name a few. Uncertainty is from Heisenberg’s principle in which he relates
that both the position and momentum of particles cannot be simultaneously
known. Being certain about one, means being less certain about the other.
In comparison to throwing a tennis ball, which can be mathematically modelled, gathering information of both its momentum and position, without
losing knowledge of either.
Usually the tasks set out for quantum computers are of a difficult nature,
and any attempt by a classical computer would be of great strain. For example, the problem that we face in this chapter is factoring, and we will
see how this provides an exponential speed-up in terms of operating time,
when compared to classical techniques. Most quantum algorithms, such
as Simon’s, also provide exponential speed up over their classical counterparts. Although some provide a quadratic speed-up, with Grover’s working
√
in O( 2n ) compared to the fastest classical of O(2n ) [11].
Peter Shor is an American computer scientist working at the Massachusetts
Institute of Technology. He is most famously known for his work on quantum
computing where he created a viable quantum factoring algorithm. His
other areas of interest lie within computational geometry, combinatorics,

33

and probability theory [16].

4.3.1

Factoring

Although Shor’s algorithm has taken the world by surprise, little credit is
given to Gary Miller who initially made the discovery [17]. Miller had shown
that if the period, r, of a, is obtained then it would be possible to factor that
number, regardless of its size. Where 2 ≤ a ≤ n − 1 and n is the number
we want to factor. In fact, Shor’s algorithm is the quantum twin of Millers
and is described below [9].
Algorithm 1 Miller’s Algorithm
1: Pick a random integer a such that 1 < a < n
2: Find gcd(a, n), and if this differs from 1, terminate algorithm, else continue.
3: Find the order mod(n), if r is odd, go back to step 1, else continue.
4: Compute gcd(ar/2 − 1, n). If this is different from n, then we have found
a factor. If not then start again.
Remark. Repeat steps 1 to 4 for more factors.
Miller’s algorithm states that if there is a nontrivial a and even r with ar ≡ 1
(mod n) then there is a good possibility of being able to factor n, in fact this
probability is shown to be more than 1/2. Assume now that the quantum
computer is able to choose a random a with 1 < a < n − 1. To find the
period the computer may write the sequence 1, a, a2 , a3 , ... (mod n). What
we learn from Miller is that if the there if we find a value such that ar ≡ 1
(mod n) then the sequence must repeat itself every r terms. This idea is the
main driving force in the algorithm.
Another method used for Shor’s algorithm is the exponent factorisation
method. We are to summarise the method in the following algorithm [2].
Given that we have a non-trivial exponent r and positive integer a such that
34

ar ≡ 1 (mod n) then the algorithm finds a factor for n.
Algorithm 2 Exponent factorisation method
1: Write r = 2k m, where m is odd.
2: Let b0 ≡ am (mod n)
3: Define the iteration bu+1 ≡ b2u , where 0 ≤ u ≤ k − 1
4: If b0 ≡ 1(mod n), then method fails
5: If any bu ≡ −1 (mod n) then method fails
6: If bu+1 ≡ 1 (mod n) then gcd(bu − 1, n) is a factor of n.

Remark. The algorithm supposedly works with high probability [2].

4.3.2

The Discrete Fourier Transform

The discrete Fourier Transform (DFT), for some sequence a0 , a1 , ..., a2m −1
of length 2m , where m is an integer, is defined as [2]
m

2 −1
1 X 2πicx
√
F (x) =
e 2m a c
2m c=0

(4.2)

and 0 ≤ x < 2m is a method to find the period of a periodic sequence.
The DFT is the classical analogue of the quantum fourier transform (QFT)
and is also easier to understand. So by investigating the behaviour of the
classical technique first, it should then be easier to understand the general
idea of the quantum method. Given a sequence

2, 4, 7, 9, 2, 4, 7, 9.

From the above sequence it can be determined observationally that it’s of
length 8 and period 4. By definition the DFT finds the period of a periodic
function so the aim is to determine the amount of times the sequence repeats.
This is known as the frequency, and it can be calculated by taking the
length over the period. So 8/4 = 2 is the frequency. Taking note that
35

2m = 8 =⇒ m = 3 it can be derived that the fourier transform, from
equation 4.2, takes the values
−10 + 10i
√
8
−10 − 20i
√
F (6) =
8

44
F (0) = √
8
−8
F (4) = √
8

F (2) =

F (1) = F (3) = F (5) = F (7) = 0.

Analysing the values of F , obtained above, it should be noted that these
are multiples of the frequency. This is because the period is a divisor of the
length of the sequence. The idea extends onto scenarios where the period is
not a divisor of the length. To see this, we plot the absolute values of F , and
conclude that the peaks occur at approximate multiples of the frequency. It
will also be shown that the period is approximately the number of peaks.
Finally, the peaks of F will occur near the fundamental frequency, which
will be denoted as f0 . These observations are crucial, and they will be used
in the quantum fourier transform, see Figure 4.3.

4.3.3

Continued Fractions

The goal is to factor some number n, using Shor’s algorithm. Towards the
end of the algorithm, there will be a necessity for good approximations to
real numbers by using rational numbers. This is exactly the aim of the
continued fractions method. It works for any random real number, say x.
First, let a0 = [x] and x0 = x, the iteration process for continued fractions

36

as described by Trappe [2] is
1
xi − ai

(4.3)

ai+1 = [xi+1 ]

(4.4)

xi+1 =

where the values for each ai are referred to as the quotients. The term [x]
is used to denote the greatest integer which is not larger than x. After
iterating using n steps, an approximation can be found for a real number,
x = pn /qn where
pn
1
= a0 +
1
qn
a1 +
1
a2 +

.

(4.5)

...+ a1
n

For each step of the iteration process, a better approximation for the real
number is achieved. So 1/a1 will give a better approximation to the real
number x than a0 and likewise for further steps.

Example 4.3.1. This example will demonstrate how to compute continued
fractions to approximate real numbers. We will randomly choose to approximate x = 75/67. Begin the iteration by letting x = x0 and citing Equations
4.3 and 4.4. Then a0 = [75/67] = 1, since 75/67 ≈ 1.1194. The algorithm
will continue in the same manner to find all coefficients, until there is some

37

xi = ai . The next steps proceed as
1
67
=
8
−1
67 
67
a1 =
=8
8
1
8
x2 = 67
=
3
−8
8 
8
a2 =
=2
3

x1 = 75

The iteration will terminate for the fourth step since x4 = a4 . The five
quotients for each ai are (1,8,2,1,2). It is now possible to write the continued
fraction expansion using equation 4.5.
75
1
=1+
67
8 + 11
2+

1+ 1
2

28 75
Which gives the approximations 1, 98 , 19
7 , 25 , 67 .

4.3.4

Shor’s Algorithm

The aim is to demonstrate an effective method of being able to factor some
number n. In Cryptography, namely RSA discussed in Section 2.2, this is
usually very large and is the product of two prime numbers. Thus, the goal
is to factor n into a product of its prime factors using a famous algorithm
devised by Peter Shor in 1994.
In order for this algorithm to be regarded as useful, it must be demonstrated
that it is better then all current techniques in cryptography. To make the
outcome more clear and precise, a critical analysis of the algorithm will be
made; showing how and why it is better than the most powerful technique

38

in classical factoring. Many quantum mechanical techniques are used in the
application of this algorithm as well as elements of number theory, of which
have now been covered. Since the algorithm is quantum mechanical in nature, it is only logical that it will also need to make use of some quantum
techniques as well, making it a very probabilistic algorithm.

Example 4.3.2. This example is due to the work of trappe [2]. Let n = 21
be the number we are trying to factor. First choose another number m such
that n2 < 2m < 2n2 which is only satisfied for m = 9 so 212 ≤ 29 ≤ 2 × 212 .
The next step is to pick some random number a between 1 and n and assume
that gcd(a, n) = 1. This assumption is needed since for large n the computer
will not know if this is actually a factor, without going through the steps.
If this is not the case and gcd(a, n) 6= 1 then a non-trivial factor has been
obtained, so the algorithm is not needed. But in reality, it is near impossible
to be this lucky. Let this random number be a = 11. It can now be checked
that the gcd(11, 21) = 1. Since this algorithm is theorised to be carried out
on a quantum computer, it can be presumed that the computer could then
compute all ax (mod n), to obtain

√

1
(|0, 1i + |1, 11i + |2, 16i + |3, 8i + |4, 4i + |5, 2i + |6, 1i + |7, 11i
512
+ |8, 16i + ... + |510, 1i + |511, 11i).

Assume a measurement is made on this system and a value of 2 is received. This measurement could just as easily obtain any of the states
1, 11, 16, 8, 4, 2. Because of the mechanics of the system, it should be known
that when a measurement is made on a quantum state, everything in the
system will drop to the state measured. In this case, everything will drop to
39

the state 2. If the measurement had yielded an 11 then the quantum state
will give everything in state 11. So the measurement gives
1
√ (|5, 2i + |11, 2i + |17, 2i + ... + |497, 2i + |503, 2i + |509, 2i .
85

Since the quantum system holds the normalisation condition, a value should
be obtained to make the above state have length 1. In this case, it is found
√
to be 1/ 85, since there are 85 terms in the system. It is not possible
to make another measurement but if so then this would give |x, ui where
ax ≡ u (mod n) =⇒ 11x ≡ u (mod n). What can be done to the current
system now? One possible device which sounds probable is to use the QFT,
to measure the frequencies. The QFT operates in a similar way to the DFT
however it allows one with the ability to work on state vectors, in other
words systems of qubits. Applying the QFT will give
1
QF T ( √ (|5, 2i + |11, 2i + |17, 2i + ... + |497, 2i + |503, 2i + |509, 2i)
85
511
1 X
g(c) |ci
=
85
c=0

where


X
1
2πicx
g(c) = √
exp
.
512
512 0 ≤ x < 512
x ≡ 5 (mod 6)

When inserting different values for g(c) it can easily be realised that this
simply corresponds to the DFT of the sequence

0, 0, 0, 0, 0, 1, ..., 0, 0, 0, 0, 0, 1, 0, 0.

40

Observing the sequence above, it could be assumed that the period is 6 since
it looks likely that it repeats every 6 terms, but there is still some uncertainty.
This could be classed as a realistic guess for the period, and the length is
known, so the frequency should be approximately 512/6 ≈ 85. As concluded
in the discrete fourier transform, plotting the graph of the absolute value of
g should show that the peaks correspond to the fundamental frequency of
85.

Figure 4.3: Absolute value of g(c)

Figure 4.3 shows that there are sharp peaks at c = 0, 85, 171, 256, 341, 427.
The value of the peak c = 341 is g(341) = 3.111 which is similar to the other
peaks at 85,171,427. The peaks at c = 0 and 256 have similar behaviour
with g(0) = 3.756, which is not shown on the graph since they are above the
range. Using the information from the graph, one could make an accurate
guess and say the peaks are approximate multiples of the frequency, 85, but
cannot say with certainty until a measurement is made. The normalisation
procedure for a two state quantum mechanical system indicates that for
a single qubit system of the form: α |0i + β |1i, then the probability of
measuring the states |0i and |1i is |α|2 and |β|2 respectively. Furthermore

41

it is known that this normalisation condition extends to larger quantum
systems. However, if in this case there is no assumption of normality then
the probability of obtaining |xk i is
|a |2
P k 2.
|aj |

Applying this to the Fourier transform obtained, then the probability of
obtaining either of the peak values at 85,171,341 or 427 is

3.1112
≈ 4 × 0.114 = 0.456.
4× P
|aj |2
A value of 0.456 is quite high which implies that the probability of obtaining
any one of these peak values is also fairly high. Suppose that a value of
c = 427 is received. It is expected that this will be a multiple of some
fundamental frequency f0 where 427 ≈ jf0 . Also the value r, found through
continued fractions, when multiplied by the fundamental frequency should
equal the length: rf0 ≈ 2m = 512, so it possible manipulate the algebra to
obtain the expression
427
j
≈ .
512
r
The method of continued fractions makes it possible to approximate real
numbers with fractions of small denominator. Using this for the above,
shows it is possible to find that 427/512 ≈ 5/6; giving a best r = 6. This
is a good estimate since it is less than n = 21, but greater than all other
denominators in the quotients, see 4.3.3. In general Shor has shown that
the inequality
1
1
c
| m | < m+1 < 2
2
2
2n

42

is satisfied with a high chance of obtaining a value of c/2m . This is satisfied
in our case, and can be seen simply by inputting our value m and found c
value. If the inequality is not fulfilled then the algorithm must be started
again by finding another random a value. It is highly unlikely that this will
be the case. Now using the exponent factorisation method on r = 6 we
obtain 6 = 2k m = 2 and compute b0 ≡ am (mod n). Then square each time
to get the values of b0 , b1 , ... (mod n) until some bi ≡ 1 (mod n) is found.
b0 ≡ 113 ≡ 8 (mod 21)
b1 ≡ 116 ≡ 1 (mod 21)

The algorithm will stop here since b1 ≡ 1 then compute gcd(b0 − 1, n) =
gcd(7, 21) = 7. We conclude that the factorisation of n = 21 = 7 × 3

4.3.5

Efficiency of Shor’s Algorithm

Shor’s algorithm makes use of both quantum mechanics and classical methods from number theory to allow one to factor some n. Albeit this was a
relatively small integer, but the implications it has on the future of cryptography is great. One may now be thinking, yes it is possible to factor
some number, using a quantum computer, but how is this necessarily better
than all current methods? There is no current, classical method which could
potentially outperform Shor’s. However, there still may be a discovery to be
made, which in turn outperforms Shor’s. Since this does not seem to be the
case, for factorisation, it is fair to say quantum mechanics offers a superior
method in factorisation.
When assessing the efficiency of an algorithm there is a need to be able to

43

determine and categorise the amount of operations it requires as seen in
Section 2.3. Shor’s algorithm requires a quantum computer to do two very
important tasks and the rest of the steps could realistically be done by a
classical computer. The first task required of the quantum computer is to
take all ax (mod n), which from now will be denoted as Uf . The quantum
computer is also required to have performed the QFT which will now be
referred to as UQF T . Both of these operations could potentially take a long
time and we will now investigate the class of these operations using the ideas
introduced from computational complexity theory.
There are two possible outcomes of this analysis. If either of the operations
UQF T or Uf , require more basic steps than the number field sieve then the
conclusion would be that Shor’s algorithm is no better than classical techniques. When assessing the first task, Loepp [5] observes that the quantum
computation Uf is just the classical computation of the same function, only
applied to a quantum computer. So the behaviour of this can be analysed
classically. For ease of notation, it is possible to write the approximate binary expansion of n as L = log2 (n), the reasoning of which should be seen
through an example.

Example 4.3.3. The objective is to demonstrate the basic number of steps
needed to square a number in binary. For this example let us pick 13. The
binary representation1 for this is 1011, which has length L = 4. Since the
example requires us to find 132 , this is 1101 × 1101. Multiplying in binary
is very similar to the conventional long multiplication method. The basic
1
Any integer can be represented in terms of the sum of powers of 2. In the above
example the number 13 can be expressed as 20 + 22 + 23 . The value 1101 means that there
is one value for 20 , 22 and 23 with zero for 21 . This is known as the binary representation
or expansion.

44

method is to multiply each bit of 1101 by each bit in 1101, then adding
the collection of products, carrying a 1 whenever there is an addition of
consecutive 1’s.
1

1

0

1

1

1

0

1

1

1

0

1

0

0

0

0

1

1

0

1

1

1

0

1

0

1

0

1

×

1

0

0

1

Remark. 10101001 is the binary representation of 169 since 169 = 20 + 23 +
25 + 27 . We have thus managed to find the 132 in binary.
How many steps are needed to square an L bit number? Considering the
above example that L is a binary expansion, then each of the possible multiplications can be either 0 × 0, 0 × 1, 1 × 0, 1 × 1. In our case adding all the
possible multiplications amounts to 16 which shows 42 possible individual
multiplications. This is the same process for all multiplication in binary and
Loepp [5] confirms that there are L2 multiplications. It is also mentioned
that summating in binary gives rise to approximately L2 addition steps.
Here, we add together 16 terms.
Adding the two together should give the total amount of operations required
to undertake when carrying out a squaring of a number in the binary expansion. This is L2 + L2 = 2L2 , which means there are a fixed number of
gates required for a squaring procedure. So the number of gates required
for Uf can be acquired by simply taking 2L2 × L2 = 2L3 and inferring that
it is bounded by c1 L3 , where c1 is a constant2 .
2

Since it was deduced that each squaring operation includes addition and multiplica-

45

Example 4.3.3 is one of the most basic and easiest ways to square a number
but there are many other more efficient and quicker ways to find the desired
outcome. If however, this method of squaring happened to be the most
efficient it would plausible to stop and conclude that Uf is bounded by
c1 L3 . But there are plenty of more efficient methods giving a shorter bound
on the gates required to perform the operation Uf on a quantum computer
as stated in Equation 4.6 [5].

Uf < c2 L2 (log2 (L))(log2 log2 (L))

(4.6)

for some constant c2 . It is easy to see that the complexity class this belongs
to is within the polynomial time algorithm and is O(n2 ) since the dominant
term is L2 . This is more efficient than the previous algorithm, even though
both belong to the polynomial class, because the less efficient case discussed
works in O(n3 ). This is a good start for the quantum computer as it shows
that it is able to start and finish the problem within a suitable time frame.
An observation on how the QFT behaves on a system of qubits was demonstrated in the example of Shor’s algorithm, see Example 4.3.2. If we now
observe the behaviour on a two qubit system and realise that the QFT is
linear; it should then be possible to write the QFT applied to each state
tion, both of which scale by L2 . Taking the product of these gives our (approximate) total
number of operations, then replacing 2 with c1 .

46

individually as
1
UQF T |00i = [|00i + |01i + |10i + |11i]
2
1
UQF T |01i = [|00i + i |01i − |10i − |11i]
2
1
UQF T |10i = [|00i − |01i + |10i − |11i]
2
1
UQF T |11i = [|00i − |01i − |10i + i |11i].
2

This now looks a lot easier to deal with and there is still room for further
simplicity. Kets are simply vectors, and there is a system of four equations.
So it will be reasonable to write this in matrix form, which can be represented
as


1 1
1
1




1 i −1 −i 


UQF T = 
.


1 −1 1 −1


1 −i −1 i
Earlier in this chapter, we started a brief introduction on quantum gates
and their circuit representations. The usefulness of these ideas will now be
applied in a practical sense. The act of the QFT on two qubits has circuit
representation depicted in Figure 4.4 and can be broken into a series of
familiar quantum gates.
We had shown, in Section 4.3, how the QFT works on a quantum state,
but not with any reference to how this can be represented on a quantum
circuit. Since the whole idea is to be able to implement this onto a quantum
computer, this would need to be translated into a quantum circuit representation, suitable for computation.
Figure 4.4 [5] shows the QFT operation on two qubits by first applying the
47

Figure 4.4: Quantum Fourier on a two qubit system
Haddamard gate on the first qubit. The Haddamrd gate on a single qubit
√
works by acting on states |0i and |1i, transforming them to the state |0i+|1i
2
√
and |0i−|1i
respectively [14].
2

Figure 4.5: Bloch sphere representation of the Hadamard gate acting on a
single qubit.

Figure 4.5 [10] shows the Hadamard gate being performed on a single qubit
√
. A rotation is made around the y axis of π/2 radians
in the state |0i+|1i
2

(90◦ ), changing the state to |1i. The second sphere depicts a reflection in
the x-y plane which finally transforms the original state to |0i.
The second operation shows the T 2 = ( 10 0i ) gate acting on the first qubit,
which is controlled by the second. Meaning, if the second qubit is in the
state |1i, only then will the controlled gate be applied. If the second qubit
is not in the state |1i then the T 2 operation is not applied to the qubit. The

48

controlled gate can be represented by the matrix

1


0

T2 = 

0

0


0 0 0


1 0 0

.

0 1 0

0 0 i

A final Haddamard gate is performed on the second qubit, whilst the quantum SWAP interchanges the two qubits. The QFT can also be extended
further on to a system of m qubits since realistically, a system of two qubits
will not any more better than a classical computer. A good quantum computer would be able to account for larger registers of qubits. The computer
would then be able to perform the QFT effectively and, in return compute
Shor’s algorithm. This is represented by Figure 4.6.

Figure 4.6: Quantum fourier transform acting on a general m qubit system.
Figure 4.6 [5] shows the QFT applied to a system of m qubits and generalising what was seen in Figure 4.4. The term R(k) replaces and extends on
the term T 2 and acts on all qubits, except the last. In other words, the gate
only operates on m − 1 of the qubits in the register but not the mth one.
The R(k) gate is more commonly known as the phase shift gate. This works
similarly to what was seen in the two qubit system which was denoted by
2πi

T 2 . It works by mapping any qubit in the state |1i to e 2k |1i [5]. Since the
state of any single qubit can be represented as a point on the Bloch sphere it

49

can be visualised that the phase shift moves the state around the horizontal
y axis. It should also be noted that the term R(2) = T 2 is the gate defined
by




0 
1
R(k) = 
2πi 
0 e 2k
Once the final Haddamard gate is applied to the mth qubit there is a final
SWAP gate which acts by interchanging all qubits. Now one may ask how
many computations, or steps, are involved in the QFT procedure? To answer
this question, start by analysing Figure 4.6.
There is total of m gates acting on the first qubit. This includes one Haddamard gate, which acts on all quantum bits, then m − 1 phase shift gates
from k = 2, ..., m. The second qubit is then manipulated by a reduced
m − 1 gates. This reduction procedure progresses until there is a single
Haddamard gate on the final qubit. Adding the sum of these gates gives a
.
total of m + (m − 1) + ... + 1 = m(m+1)
2
The SWAP gates increase linearly as the number of qubits increases. This
is good news as it will hace no effect on the overall amount of gates required
to carry out the QFT. For example, if the number of SWAP gates increased
exponentially by simply adding another qubit, then the algorithm would not
be very efficient. The ideal algorithm should exist within polynomial time
to be considered effective. It is completely reasonable to then ignore this
as the interest is in the most important, (dominant) terms, as discussed in
Section 2.3.
The dominant term for the QFT is m2 /2 which belongs to the polynomial
time class of order O(m2 ). Now let the binary expansion be L = log2 (m),
then it is sensible to say that the QFT is bounded by approximately 2L2
50

gates. This is much less than what had been shown for the implementation
of the operation Uf . Meaning, that the bound for UQF T grows more quickly
than the bound for the computation Uf
2L2 < c2 L2 (log2 (L))(log2 log2 (L)).

Computational complexity theory, and intuition, tells us to take the higher
bound since the number of steps for the higher bound to compute will take
longer and the interest is with the worst possible timing. It can therefore
be inferred that the number of gates required for the factorisation of Shor’s
algorithm takes approximately

c3 L2 (log2 (L))(log2 log2 (L))

(4.7)

where c3 is a constant. The class of complexities this set belongs to is the
bounded-error quantum polynomial-time (BQP) [18]. This is comparable
to the class bounded error probabilistic polynomial time (BPP). Both the
BPP and BQP sets are almost identical. So a given algorithm, solvable
by some machine, is bounded in polynomial time. The difference between
the two is that the BPP relates to solvability by a probabilistic Turing
machine3 whilst the BQP class relates to solvability using a theoretical
quantum computer.
A graphical representation of the difference between the two bounds are
drawn on Figure 4.7 [5]. One can see that the quantum algorithm can factor
an integer much more quickly than the best classical factoring method. Up
3

A Turing machine is a theoretical idea of computation, first thought of by famous
mathematician Alan Turing in 1936. The model of this machine can be represented by a
very long abstract tape, comparable to computer memory storage, and is able to imitate
any computer algorithm [19].

51

Figure 4.7: Classical vs quantum factoring methods.
until an integer of length L = 65 the factoring time is generally the same
and one may also notice that the classical method is better around L = 50.
This is actually unimportant since the aim is to see how the algorithms
function for larger integers. However, after the point where both curves
meet, approximately 65, they begin diverge from each other. This is where
the classical method takes an exponential amount of steps, whereas the
quantum method reasonably sits in polynomial time. For example, taking
L = 80 there are a tremendous amount of steps for the number field sieve,
compared to the quantum method.
Does this mean that the quantum algorithm is computationally better? To
understand this question, we will first look at the concepts of two terms:
steps and time. In any discussion of quantum computation, these seem to
be used interchangeably and thought to mean the same thing when speaking
in quantum computational context. However, it is intrinsically wrong to say
this and may actually be misleading to most. The best term of the two is
to say steps since it is not known as of yet, whether a quantum computer
is computationally faster at completing a desired task. Yet it is perfectly
sensible to say that the necessary steps needed for a quantum computer

52

to reach a desired output is exponentially smaller [20]. Since a classical
computer can only carry out a single operation at a time whilst the quantum
computer is able to check many different states at once due to the nature of
the qubit.

53

Chapter 5

Quantum Key Distribution
In the previous chapters there was no discussion of any quantum applications
in cryptography, rather the main objective was discussing different aspects in
computation. Section 4.3 discussed a quantum algorithm which could, given
a theoretical quantum computer, break one of the most secure methods in
cryptography. The RSA algorithm was proved to be breakable in polynomial
time, which is not good news for the security and privacy for the future.
Quantum mechanics takes away current security, but then gives back a whole
new form of security which is truly unbreakable.
In the following sections, a discussion of some methods of quantum mechanical applications in cryptography will be made. However, the word cryptography may be misleading as no cryptography will happen. The correct
term should be quantum key distribution (QKD) as the method considered
is that of distributing a key which in turn allows for cryptography to take
place. In other words, QKD generates a private, unbreakable key between
two parties which then allows for them to communicate privately through
cryptography.
54

The QKD techniques which will be discussed are the BB84 and B92 protocols; both of which are based on some of the fundamental ideas in quantum
mechanics, one principle known as the Heisenberg uncertainty principle [7].
There are, however, other algorithms for QKD, which make use of what
is known as the completeness of quantum mechanics. This stipulates that
quantum mechanics is able to provide maximal possible information of the
state of the system. Any type of interception from Eve, in essence, means
nothing and can be categorised as part of the noisy channel. A protocol
which makes use of this is one created by Arthur Ekert, known as the E91
protocol, which makes use of the entanglement of particles; a concept not
discussed in this dissertation.
Chapter 1 had given a layout to the standard communication channel in
classical cryptography. Whereby the process of securing communication
between Alice and Bob was through a few stages. The first stage involves
the use of encryption, which turns data into ciphertext, leaving the original
information jumbled. As the information is passed along the channel the
interceptor Eve will have access to the ciphertext but not the decryption
key, belonging to Alice and Bob. The ciphertext is finally rearranged into
the original state through the use of a decryption key. We will now turn our
attention to the standard model for communication in QKD. All protocols
within QKD make use of both a classical and quantum channel as described
by Figure 5.1.
Figure 5.1: Communication model for QKD

The communication model for quantum key distribution depicts a perverted
version of what was seen to be the standard communication channel in Chapter 1, now represented by the blue curve. Besides this, it adds an additional
55

interface, the quantum channel. It’s a way of communicating information
between two parties using elements of a quantum nature, described by the
qubit. In the BB84 and B92 algorithms, Alice uses the qubit to describe
an individual photon. She will prepare a machine which sends a series of
photons to Bob, of which he will measure with a polariser1 of his own. Eve,
with her unlimited strength and resources is assumed to have access to both
networks.

5.1

BB84 Protocol

The BB84 protocol was the first QKD technique in quantum cryptography,
developed by Charles Bennett and Gilles Brassard in 1984 [7]. It is used
to create a key between two communicating parties, Alice and Bob. What
truly sets QKD aside from classical key generating protocols is the ability
to detect any third party interference, enabling Alice and Bob to abort
communication accordingly. This is contrary to the classical channel where
the eavesdropper may intercept communication and go undetected. How
is it possible that an outside part can be detected? It will be shown in
the application, that there should be approximately a shared key of n/2
where n is the length of Alice’s random number. Any interception from Eve
will cause errors in the shared key since Alice and Bob’s key will not be
approximately 50%.
In BB84, the quantum channel makes use of the polarisation of photons
in four possible states. These polarised states can be either ↑, →, % and
& each belonging to a particular basis, as shown in Figures 5.2a and 5.2b.
1

A photon polariser is a machine that determines whether an incoming photon will get
polarised, given some random basis.

56

In more familiar linear algebra terminology, the orthogonal bases2 can be
represented as B = {|0i , |1i} = {↑, →} and D = {|00 i , |10 i} = {%, &}.
Where % and & are derived by taking a combination of the vectors from
√
√
and |0i−|1i
. This is represented
basis B and normalising them giving |0i+|1i
2
2

as % and & respectively.
|00 i

|0i

|1i

|10 i
(a) Rectilinear basis

(b) Diagonal basis

Figure 5.2: BB84 Bases
Remark. The Rectilinear and diagonal bases are the terms used to describe
the bases B and D respectively.
To begin the protocol, Alice will start by creating a random binary sequence
of length n. A crucial part to the security of this algorithm is that this
sequence must be random. It will not be sufficient to generate a random
number through, say the use of a classical computer. Considering that
in Chapter 4 we had explored how classical computers generate random
numbers and how this is not truly random, when compared to a series of
coin tosses. If, for instance Alice was to make use of classical computing for
random number generation then it is possible for Eve to ‘spot the pattern’,
and in the process compromising the security of the scheme. How can Alice
reliably create a key of suitable length in a reasonable amount of time? ID
Orthogonal since the states ↑ and → cross at 90◦ , likewise for % and &. Possible to
prove this by taking the inner product of the said orthogonal states.
2

57

Quantique’s Quantis devices are especially designed for this process so she
may wish to use this, or toss a coin. In the spirit of randomness and test
accuracy, the first, second and fourth rows in Table 5.2 will be generated
using a coin toss.
Row one of table 5.2 is Alice’s random number sequence of length 8, and
row two is a corresponding random basis. For each of the bits 0 or 1 there
is a possibility of two bases, either the rectilinear or diagonal. Observing
the bit 0 or 1 in the rectilinear basis yields the polarised states ↑ and →
respectively. Also, the 0 bit in the diagonal basis will give % whilst a 1 in
the same basis outputs the & polarisation. The possible outcomes can be
tabulated as in Table 5.1 [7].

A’s bit
0
1

A’s Basis
B
D
B
D

A polarises
↑
%
→
&

B’s basis
B or D
B or D
B or D
B or D

B measures
↑ or %
↑ or %
→ or &
→ or &

Table 5.1: BB84 possible test outcomes
Remark. The table demonstrates the possible outcomes of the algorithm,
with the probability of Bob measuring in the correct basis being 1/2.
Alice’s random bit
Alice’s random basis
Photon polarisation Alice sends
Bob’s random measuring basis
Photon polarisation Bob measures
Public discussion of basis
Shared key

0
B
↑
D
%

0
B
↑
B
↑

1
D
&
D
&

1
D
&
D
&

0

1

1

1
D
&
B
→

1
D
&
D
&

0
D
%
D
%

1

0

1
B
→
D
&

Table 5.2: The BB84 protocol
Step four involves Bob’s measurement of the incoming photons. He randomly selects the machine to decide between the rectilinear and diagonal
bases without discrimination. Based on Table 5.1 he will receive either of
58

the four possible states. Once Bob has determined these, he will announce
to Alice the positions of which he used his bases and she will inform him
of whether this is the correct basis. For example, his first basis chosen was
diagonal. Since this was not the correct basis, Alice will respond with incorrect. It is of paramount importance that no other information is announced
as this will give Eve more information which could potentially compromise
the security. The places in which the bases match are finally kept for the
shared key.

5.2

B92 Protocol

The B92 protocol, named after its author Bennett, follows a very similar process to the BB84 algorithm in that it makes use of polarisation of photons.
The protocol is also probabilistic in nature, since it is quantum mechanical.
The protocol also assumes, through probabilities, cases where there are similarities between Alice and Bob’s information. We will see, as in the case of
BB84, that some subset of Alice’s random bit, is taken to be the key.
From the BB84 protocol there are the rectilinear and diagonal bases. These
are the bases for which Bob will use to determine, given the value of his
random basis, the polarisation states. Contrary to BB84, when Alice sends
her polarised photons she does not have a choice of all four possible states.
But has a choice of any two of the non-orthogonal polarised states, based
on her random bit number. It is crucial for the security of this protocol
that these states are non-orthogonal. So Alice can either polarise the →
state with % or the ↑ with & and likewise for any combination of nonorthogonal states. She is not able to polarise the states ↑ and → as this
could potentially be hazardous. The reasoning for this will be investigated
59

A’s bit
0

A’s encoding
↑

1

&

B’s bit
0
1
0
1

B’s test
%
→
%
→

Test Results
Random with prob. = 21
Fail with prob. = 1
Fail with prob. = 1
Random with prob. = 21

Table 5.3: B92 possible test outcomes
in Section 5.3. Let’s assume that the possible polarised states Alice is able
to send are the |0i =↑ and |10 i =& states.
To start the protocol Alice will generate a random number string which may
be denoted using vector notation. Let a = (a1 , a2 , ..., an ) be the random
number string Alice has generated, where n is the length of the string. This
must be a truly random string of zeros and ones. Now, for Alice’s string
and for i = 1, ..., n; if any ai = 0 then Alice will send the polarised state ↑
and will send the state & for ai = 1.
Bob will now make his own basis string of length n and will choose, either
the observable basis D for 0, or the observable B for 1. He will test to see
which polarisation Alice has sent. Table 5.3 [7] shows the possible outcomes
with their corresponding probabilities.
Table 5.3 indicates that if Alice has the bit 0 then the she sends the polarised
state ↑ for which there are two possibilities for Bob and the probabilities of
his test. Bob will test to see if Alice polarised in the states % or → for
a B and D. This is done by measuring the incoming photon in the basis
D for a 0 and the basis B for a 1. From quantum experiments in photon
polarisation, a photon polarised in the vertical direction will have half the
photon intensity passing through a detector at 45◦ , hence why there is a
random probability of Alice’s photon being polarised [21].
Any orthogonal states in the experiment have a 0% chance of being polarised
60

in Bob’s detector. The laws of probability indicate that Alice’s and Bob’s
bits are expected to agree at an average of 12 × 12 = 14 [22]. This may not
seem like a lot, but considering that the random bit string will be fairly
large then it should be expected to receive a secret key of good size.

Alice’s Random bit
Alice polarises
Bob’s random bit
Bob’s measuring basis
Test outcome
Shared key

1
&
1
B
R
1

1
&
0
D
F

1
&
0
D
F

0
↑
1
B
F

1
&
1
B
R
1

0
↑
0
D
R
0

0
↑
0
D
R
0

1
&
0
D
F

Table 5.4: The B92 protocol
The outcome of the test shows that there are four occasions where there will
be a 0% chance of Alice’s photon even getting polarised in Bob’s detector.
There are also four times where there is a 50% of this happening. Bob now
communicates with Alice over some public channel and tells her the position
of which there was a detection of photons. In the example this will happen in
positions 1, 5, 6, 7. This allows Alice to disregard all other bits where there is
no agreement. They should now have a shared secret key which allow them
to communicate over any public channel. For this example it is assumed
that these agreed upon positions for the key will be detected. However this
will not always be the case and will only get polarised in Bob’s detector with
a 50% probability, implying that the secret key should be approximately of
length two.

61

5.3

No Cloning

One may now be questioning the validity and strength of quantum key
distribution. This is completely reasonable, since a claim of developing an
unbreakable cryptosystem is outlandish. A question that could have arisen
is, what if Eve was to create such a device that would be able to polarise
each of the photons sent by Alice to Bob, creating duplicates of the quantum
states? Is it possible to clone a quantum state whilst at the same time
making a duplicate of this?
What can a present day classical computer can do? It has the ability to
save, delete, copy and paste any time of information. Quantum mechanics
stipulates that it is impossible to clone unknown arbitrary quantum states
[23]. By this we mean, Eve cannot coppy a quantum state without destroying
the original information.
It is crucial that these states are to be non-orthogonal. There are special
cases to this theorem where Eve would be able to clone a quantum state,
which is the case of orthogonality. This is why QKD makes use of non
orthogonal states so the potential eavesdropper, Eve, does not have the
ability to do this, and in doing so creates errors in Bob’s measurement,
therefore alerting Alice and Bob to abort the protocol.

62

Chapter 6

Conclusion
This dissertation has only briefly provided an overview of this fascinating
subject, discussing the implications of what is known as pure quantum
states. Under this assumption we almost treat quantum systems as isolated. Meaning we presumed that the quantum systems would not interact
with the external environment and would behave exactly how we would
like. But this is not the case and quantum states are very vulnerable to
the environment, causing unwanted changes in a state. This is excellently
explained by quantum decoherence which ultimately tells us that in order to
control quantum bits of information, we must be able to control the external
environment.
A fascinating aspect in quantum mechanics which was not discussed, is that
of entanglement. Whereby given a case where two or more particles interact
in such a way, that the probabilities of a measurement on one has a direct
influence on the outcome of the other, with no physical connection between
them both [23]. The boundaries are non-existent, with the possibility of
faster than light travel, a concept brushed aside by Einstein as spooky action.
63

The mathematical groundwork for quantum computation and cryptography
has thus far been laid out. It has been communicated throughout how it
is theoretically better than all current classical computers in two different
aspects. Through its ability to crack the strongest methods in cryptography
and the ability to return with an unbreakable cryptosystem; it would revolutionise the future of science and technology. It is now up to the quantum
physicists and engineers to make this a reality.

64

Bibliography
[1] The National Archives. The National Archives | Research, education
& online exhibitions | Exhibitions | Secrets and Spies. [Online]. n.d.
[Accessed 5 Feb. 2016]. Available at: http://www.nationalarchives.
gov.uk/spies/ciphers/mary/ma2.htm
[2] Trappe, W.D. and Washington, L.C. Introduction to Cryptography With
Coding Theory, second edn.,: Pearson Education, 2007.
[3] University of Texas at Austin. Data Structures: Lecture 2. [Online].
1998. [Accessed 4 Jan. 2016]. Available at: https://www.cs.utexas.
edu/users/djimenez/utsa/cs1723/lecture2.html
[4] Menezes, A., Van Oorschot, P. and Vanstone, S. Handbook of applied
cryptography. Boca Raton: CRC Press, 1997.
[5] Loepp, S. and Wootters, W. Protecting information. Cambridge: Cambridge University Press, 2006.
[6] Marchildon, L. Quantum mechanics. Berlin: Springer, 2002.
[7] Gruska, J. Quantum Computing. McGraw Hill, 1999.
[8] Encyclopedia.com. David Hilbert Facts. [Online]. 2008. [Accessed 9 Mar.
2016]. Available at: http://www.encyclopedia.com/topic/David_

65

Hilbert.aspx
[9] Sasaki, Y. and Nakahara, M. Quantum Information and Quantum
Computing (Kinki University Series on Quantum Computing). World
Scientific, 2013.
[10] Nielsen, M. and Chuang, I. Quantum computation and quantum information. Cambridge: Cambridge University Press, 2000.
[11] Kaye, P., Laflamme, R. and Mosca, M. An introduction to quantum
computing. Oxford: Oxford University Press, 2007.
[12] YouTube. Quantum Computer in a Nutshell (Documentary). [Online].
2014. [Accessed 15 Oct. 2015]. Available at:

https://youtu.be/

0dXNmbiGPS4?list=PLz2Qu0DtoDsUPQvbIsaCWdiRx38z2ocCu
[13] IDQ. ID Quantique, the home of Quantum-Safe Crypto. [Online]. n.d.
[Accessed 14 Mar. 2016]. Available at: http://www.idquantique.com/
[14] YouTube. Our first quantum gate: the quantum NOT gate. [Online].
2010. [Accessed 17 Oct. 2015]. Available at: https://www.youtube.
com/watch?v=JDDSjsQLv80
[15] Wikipedia. controlled-X gate. [Online]. n.d. [Accessed 17 Oct. 2015].
Available at: https://upload.wikimedia.org/wikipedia/commons/
thumb/6/6d/Qcircuit_CX.svg/293px-Qcircuit_CX.svg.png
[16] MIT MATHEMATICS. Peter Shor - Home Page. [Online]. n.d. [Accessed 9 Feb. 2016]. Available at: http://www-math.mit.edu/~shor/
[17] Carnegie Mellon University. Riemanns Hypothesis and Tests for Primality. [Online]. 1976. [Accessed 14 Mar. 2016]. Available at: http:
//www.cs.cmu.edu/~glmiller/Publications/Papers/Mi76.pdf

66

[18] The University of Chicago. Complexity Limitations on Quantum Computation. [Online]. 2016. [Accessed 1 Apr. 2016]. Available at: http:
//people.cs.uchicago.edu/~fortnow/papers/quantum.pdf
[19] University of Cambridge. What is a Turing machine? [Online]. n.d.
[Accessed 2 Apr. 2016]. Available at: https://www.cl.cam.ac.uk/
projects/raspberrypi/tutorials/turing-machine/one.html
[20] YouTube. How Does a Quantum Computer Work? [Online]. 2013. [Accessed 10 Sep. 2015]. Available at: https://www.youtube.com/watch?
v=g_IaVepNDT4
[21] Davies, P. and Betts, D. Quantum mechanics. Cheltenham, U.K.: Nelson Thornes, 2002.
[22] Levi, A. Applied quantum mechanics. Cambridge: Cambridge University Press, 2006.
[23] Rae, A. Quantum mechanics. New York: Taylor & Francis, 2008.
[24] Landshoff, P., Metherell, A., Rees, G. and Landshoff, P. Essential quantum physics. Cambridge [England]: Cambridge University Press, 1997.
[25] McMahon, D. Quantum computing explained. Hoboken, NJ: WileyInterscience, 2008.
[26] Djordjevic, I. Quantum information processing and quantum error correction. Oxford, UK: Academic Press, 2012.

67