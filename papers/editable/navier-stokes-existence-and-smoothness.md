Screenshots from Navier-Stokes Equation - Clay Mathematics Institute paper

A unique proof for the existence and smoothness of solutions to the Navier-Stokes equations on  .

Author: Waqas Rasul, Review: 23 February 2024.

Introduction

This paper provides a unique solution to conjecture A of C.L. Fefferman’s (CLF) paper – Existence and smoothness of solutions to the Navier Stokes (NS) equations on . The proof against the conjecture posed by C.L. Fefferman in the Clay institute’s millennium prize problem is on Page 3. On this page, I provide a brief background followed by the methodology and summary of the proof before closing remarks (Pages 4-5).

Background

To tackle the problem outlined in point A of the conjecture, we carefully considered the physical components, constraints and assumptions detailed in point A of the conjecture and governing equations. Based on these constraints, I give the underlying rationale in Table 1. Any other assumptions not clearly outlined by the conjecture or information surrounding the paper are explained in the proof. I believe my methods against conjecture A could also be adapted to tackle conjectures B, C and D, thus defining a complete mathematical proof against (5), (8), (9), (10) and (11) – all of which can be found in CLF’s paper.

Explanation

The figure below shows a diagram of the process for solving the set of partial differential equations described by the NS problem. After the natural time limit is imposed on the governing equations, you find there are simple solutions to the equations as time tends towards infinity on  where . Thus, after this paper was released, following my spell of absence from the field many years ago, I followed the classic approach in logic to resolving the Millennium prize problem outlined in Paper ().

Assumptions, definitions, and rationale

Table 1 Assumptions and definitions used in this paper. To see the outputs from this rationale you can see the results I’ve presented on the Smooth Global Solutions channel on YouTube linked here. Given the nature of globally defined solutions, it covers many topics and industries.

1.  no smooth functions  such that the NS equations can be solved by not breaking down into parts.2. After the limit, the equations can be broken down into parts.3. As the limit moves towards infinity the proof shows smooth solutions exist. These are valid for all time in  – point 16, Page 4. 1.  no smooth functions  such that the NS equations can be solved by not breaking down into parts.2. After the limit, the equations can be broken down into parts.3. As the limit moves towards infinity the proof shows smooth solutions exist. These are valid for all time in  – point 16, Page 4. Figure 1 A diagram depicting the steps required to obtain smooth solutions in the NS equations. Before the limit, the NS equations cannot be broken into its individual component parts so that it can be solved and then analysed against the conjecture. By implementing these steps, we avoid making approximations in our analysis.

Note from conjecture A that are dependent on . But since  then let , and thus let velocity  where  is an extremely small perturbation to avoid the velocity “blowing-up” at . This implies the velocity of a fluid parcel at any point in time is dependent on all 3 spatial variables. Similarly, from the conjecture, take . Later, I will prove pressure has no dependence on space, i.e. pressure.

Begin Proof

Begin by noting  can be any divergent-free vector field. Taking for example , then the partial derivative of  with respect to  will satisfy Equation (4) of Conjecture A.

can be re-written .

and then combining with the above point

which is true for any  such that  when .

as   and by analogy  is true for any  and  as long as .

Note for 1.d) that .

The next step (see Figure 1) is noticing that the NS equations are essentially dependent on both space and time; this can be seen by setting the equations equal to  as done in point 4.

Next, consider the governing equations for fluid flow in  when time

Going beyond the limit, then as , each part of the NS equation can be written as (note ).

,

,

Since is identically zero, each of the above is equated to zero such that everything on the left-hand side (LHS) are components of  (the components of external forces such as gravity – this is 0).

Furthermore, since each component of  in  and pressure, , must be dependent on all spatial variables ’ for the solutions to exist (see conjecture A and Table 1), then from

, it follows that

over .

the energy in the system will be bounded by  IFF  in  and since  cannot be negative then as  then  .

For a given region in  between  and  then 6.b) gives  where .

Plugging 6.a) directly into 4.a) and 4.b) gives

.

In both equations, the square roots and  are cancelled out.

Next, the conjecture assumes that for any fluid parcel, pressure on it must, necessarily, be dependent on its location and time, i.e.  where , so pressure can be written as

where  and  is a given initial condition.

So, plugging the above into 4.c):  implying pressure is constant – see point 17.b).

Furthermore, using 6.a) and then plugging this into 4.d) gives

The viscosity vanishes!!

Recall that  where  is the initial condition (this is similar for the other velocities).

Next, by plugging 6.a), 7.a), 7.b) and 9.a) into the NS equations (see (1) in paper ()) gives

,

providing trivial roots  and real roots (

Plugging the  into the solutions and setting , you get

,

, since .

Both the above can only be true if  is a function with roots and  is not a function of . And so, taking an infinite linear combination of the functions only with roots will give one function in . Taking the hats off and dropping the extra dimensions in  you get;

– where, thus satisfying incompressibility.

. Furthermore, looking at equation (6) in C.L.Fefferman;

.

For , C.L.Fefferman also notes in his paper that  is a  divergent vector field on . We know that  so  must be a  divergent vector field. It follows that .

Conjecture A is false based on points 17.a)-17.c) of this proof, as  only one smooth function  on  and one function . Conjecture A will only be logically true IFF .

Proof Summary

The proof provides a unique analytical approach to finding solutions for the existence of smooth functions on as .

I have shown  one smooth function for  on  and a constant pressure function on  where  and . I have shown  by contradiction that conjecture A is false.

Furthermore, 17.a) implies the velocity component goes to 0 if  is finite in  while time .

As a direct consequence of the proof, for a problem, , that couldn’t be solved by a computational model in , I have shown it can be solved analytically in polynomial time  .

Albeit pre-modern theories speculate this might not be true  time and  problems, the proof clearly shows  for the conjecture solved here i.e. regarding the existence and uniqueness theorem for the NS equations.

Since  is no counter example, I conclude   in . The last statement does not apply to higher dimensional problems so I will conclude my summary with a theorem.

Theorem – Higher dimensional problem

Where  polynomial time problems, , that can’t be solved in non-polynomial time with a computer, , then . Thus, it follows that   time and  , where .

General solutions to the Navier Stokes

This section sets out the general solution to the NS equations shown in Equation (1) of the paper by C.L. Fefferman. The fundamental principle of this general solution is breaking the time limit imposed in the governing equations after which the components of velocity can be separated out. See Figure 1.

So, at the limit , you can write . Note that as . Plugging this into the Navier-Stokes equations

.

Here, notice that the vanishing term is pressure since  and . Thus,

.

Dividing by  and noting that as , . Thus, 2 reduces to

.

This has trivial roots at Alternatively, 3 can be written as

,

where the dashes represent spatial derivatives and solutions to the above will be stable. Point 4 can be more expressively written as

,

,

where  and  are constants. Taking  for example, the non-trivial roots, , are  and so solutions for  can be expressed as an infinite linear combination of the non-trivial roots as before. Now, setting  over  then

where , and  is a small positive perturbation. So, velocity in the  directions follow the same profile. At  this will be very large if  and at  the velocity vanishes. Additionally, the Von-Neuman boundary condition also vanishes since the expression in 8 is an integer. Note that the general solution captures the same profile in 17.a) when  and .

For any  and , , the general solution is

,

where  and  is the initial condition and  is found using the boundary conditions along . So, using 5-7, along the boundaries  and ,

,

and

.

Summarising the results

Since each component of velocity follows the same profile – see points 17.a) and 7 on pages 3 and 4 respectively, then for simplicity, and without losing any meaning, let , where  and , describe the horizontal and vertical velocities. I have provided solutions of these plots over time and shared on the SGS channel.

Following this, assuming the velocity profile is sinusoidal, say , which is  when  is odd/ even, then write  such that the velocity is bounded between . It is worthwhile noting that at , the velocity is greater than the speed of light  when  upon neglecting the dimensions.

Extending the proof for imaginary solutions

Point 15 only looked at real solutions. But if the equations allowed for complex solutions, then let  where  is imaginary. Plugging this into point 14 of the proof and upon collecting the real and imaginary terms you find

.

Thus, one can see that the complex part gives  and . And so, as before, by plugging the imaginary roots into 17.a), gives

,

where . Again, the solutions for  describe the motion for horizontal and vertical velocities. One can convince themselves of this result since, in the absence of no external forces i.e. no gravity, horizontal and vertical velocities on  follow the same behaviour. Thus, the solutions below are an extremely small fraction of all the potential solutions.

Potential solutions

Where to next

In the final step of the proof, I showed the solution was the simplest resolution to the governing equations following the conjecture posed in the Millennium Problem. In this paper I solved the Navier-Stokes equations as presented in the original article. It was often believed that it was one of the most difficult problems the industry faced this century. However, by appreciating other attempts up until this point as failed attempts though providing a great contribution to scientific development, I independently showed how my results rose over the universal industry. And though the solution I presented here did not come with the intention of receiving the reward alone, I believe the problem lies in part concerning how problems and questions in mathematics and physics can be resolved using regular intuition, logic, and the fundamental facts we know about the world. Have all factors been considered and if not considered, why weren’t they considered and what does that mean for the future? Is the issue we are trying to solve even possible for computers? There is little doubt that the equations governing fluid flow, such as the one here, could have probably been tackled using other methods (by applying logical fallacies and thus not solving the conjecture nor the fundamental problem in complete terms, as I have done). Would your results have been unique, smooth, and valid in  as I have shown here? And of course, check your steps after every step! It is of vital importance that we are apply the appropriate step corrections.

During the presentation of my thesis defence, my good professor and moderator had asked me a question similar to the one that follows this sentence: “Waqas, are your results unique?” Reflecting on it now, the question was a simple one but why did I leave the final presentation room feeling defeated? I didn’t have the answer then, and it never occurred to me that the conjecture in () had stifled everyone so much to the point that many didn’t even try to attempt the conjecture despite the £1m prize and the flawed assumptions. And even though I may well be justified in my guilt and self-pity in my successful defence, I now only appreciate the questions I faced even more so when I decided to get around to reading the conjecture on a few days before I wrote this. Shortly after, I trialled various techniques before I wrote my solutions ahead of it being approved. But did the supervisors know that I will end up being the only candidate across the whole fluids community capable of writing an award-winning paper? Why did I feel that I have and still have nothing note-worthy to contribute even to this day? It is true that some things we can never come to know, despite being racially targeted by public and private bodies within the governance, however, we may know with certainty that, the non-linear set of partial differential equations were solved analytically and in their full form against all the conditions of conjecture A in paper ().

The End – ?//Error

I don’t doubt that at the heart of all problems lies an inability or an intellectual handicap on the reader but also in part lies the faith one places on artificial systems designed to favour some groups over others. Thus, loosely speaking one can say at the core of the problem lies the question – what is the writer telling us about how they are describing a natural process?

Please note the solutions to the governing equations or separately the NS equations are not the only solutions to the problem, and neither do they indicate time is infinite in . And though the proof provided here gives real value roots we have explored imaginary solutions. The fundamental equations contain many unknowns, and higher dimensions were not factored in since we cannot realistically understand more than 3 dimensions. It is still unknown, and cannot be verified computationally, whether the resulting equations can even be used to model the exact behaviour of fluid motion though we cannot deny it provides a reasonable approximation when comparing to experimental results. The scientific method is at least, in these moments in history a reasonable bases for verifying (objectively) some of world in motion. But science, intuition and mathematics must be rigorously re-analysed and reviewed for us to continue advancing a truly fascinating endeavour for those who wish to pursue a career in lifelong education. And so, where does that leave the field? What’s next for your investigation? If it is easy to check, as I have done here, that the solution provided is correct, it must also be easy to solve the problem within current computational limitations (). This, by virtue of the results from this paper, indeed also speaks directly to the  problem for which the results presented in the summary have also called out and solved, see the Proof Summary.

Final Remarks

I, the author of this paper, have not created this material nor have I shared the results across the web (i.e. SGS) for the purposes of anything else but to solve a problematic conjecture posed by the Clay Institute. Since all other solutions in the field often involve unstable solutions and computational breakdowns, particularly at the limit ““, my results quite clearly go beyond those limitations. Finally, this paper provides a mathematical proof spanning across multiple disciplines involving logic, computation, physics, (geophysical)fluid dynamics, the environmental sciences among many other fields including transportation, interstellar cloud formation, planetary orbits, gravity, and many other functions.

I started writing these solutions in February despite a vow to never be sucked into the field again. But for the reasons explained, I somehow found myself obliged to finish this work in the hope that it would continue pushing the academic rigour the industry requires to solve critical issues within the industry. And by extension of perceived problems from real and imaginary solutions this work had also been extended in rotating double-diffusive convection for which I have also published content through smooth global solutions.
