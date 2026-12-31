# Counting the general number of tangents to a degree-n projective curve

Suppose you have a degree-n smooth algebraic curve $\mathcal{K}$ and a sufficiently general point P in the complex projective plane. We will prove the following theorem in a very overkill way.

***Theorem: There are generally (n)\*(n-1) tangents to the curve which can be drawn through P.***

### The standard proof .

Let $\frac{\partial K}{\partial x}, \frac{\partial K}{\partial y}, \frac{\partial K}{\partial z}$ be the three partial derivatives of $\mathcal{K}$. Consider the *first polar curve* of P wrt. this algebraic curve, defined as $$P_x\frac{\partial K}{\partial x}+P_y\frac{\partial K}{\partial y}+P_z\frac{\partial K}{\partial z}=0$$.

Since this curve is of degree (n-1) and intersections with it and the original curve correspond to tangent lines through P, we have n\*(n-1) tangents by Bezout's theorem.

### A proof with Riemann-Hurwitz

Define a rational map from the curve to the Riemann sphere via projection through P onto some unspecified line. Then, we will have each tangent (up to multiplicity) is actually a degree-2 ramification point of this map, so we can count it with Riemann-Hurwitz!

We have by Riemann-Hurwitz, where chi(K) is the Euler characteristic of our curve and e_P is the number of preimages of a point P: $$\chi(\mathcal{K})=N \cdot 2 - \sum_{P \in K} (e_P-1).$$.

By the genus-degree formula and Euler characteristic formula, we will have

$$g(\mathcal{K}) = \frac{(N-1)(N-2)}{2} \implies \chi(\mathcal{K}) = 2-(N-1)(N-2) =N \cdot 2 - \sum_{P \in \mathcal{K}} e_P-1.$$

$$\sum_{P \in \mathcal{K}} e_P-1 = 2-(N-1)(N-2) -N \cdot 2 = N(N-1) .$$
