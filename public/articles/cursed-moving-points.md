# Counting the general number of tangents to a degree-n curve: through cursed moving points

This is a continuation of the first blog post and is slightly deranged.

Recall that a moving point in the projective plane can be given by a regular map from P1 into P2. A geometric condition (i.e. collinearity) can be given by a function in the function field of P2, which pulls back through some moving point, to a function on P1 with certain degree (defined as its number of zeroes).

This is a technique common in olympiad geometry, where degree+1 "cases" can be checked to prove the function on P1 is always zero.

For a degree-n smooth algebraic curve $\mathcal{K}$, we can do the same thing.

However the annoying thing is due to Bezout's theorem, a degree-1 condition in P2 will give a degree-n condition on $\mathcal{K}$ (since the zero set of the condition will intersect the curve n times). Now the pullback through a "moving point" (a regular map from K to P2) will give a rational function $\varphi$ on the function field of K with degree $nd$.

As an example, let P be a point in the plane and let's count the number of points A with the tangent at A passing through P. This tangent line can be given by the (n-1)th polar of A in K, which as a map from P2 into dual of P2 is a degree n-1 map. A line in P2 passing through a point in P2 is a degree 1 function. Therefore the function on $\mathcal{K}$ corresponding to the condition has degree $n(n-1)(1)$, so we are done.

This is all rigorizable with effective and principal divisors but whatever. oh and btw a linear system of a degree-2 divisor somehow characterizes all pairs of "involutions" on a curve but there's still a lot to figure out. (i don't actually know any intersection theory so I assume for smooth enough curves linear and rational equivalence are basically the same thing and rational equivalence of divisors is basically just two evaluations of the same moving point.)
