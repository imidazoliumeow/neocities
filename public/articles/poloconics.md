# poloconics of an isoptic cubic

first we define a poloconic wrt a cubic and a point $P$ on it as the conic through P, all the points where the tangents from $P$ to the cubic touch the cubic, and the locus of harmonic conjugates of $P$ wrt the other two intersections of a line through $P$ wrt to the cubic.

## proof that poloconic of the point at infinity along the newton line of an isoptic cubic is a circumrectangular hyperbola:

take the line at infinity $\mathcal{L}_\infty$, let this intersect the isoptic cubic at $\infty_{\tau}, I, J$ where $I,J$ are circle points. then this has to intersect the poloconic $\mathcal{C}$ at two points $\infty_P=\infty_{\tau}, \infty_Q$ such that $(\infty_P, \infty_Q; I, J)$ harmonic by definition of a poloconic; in other words $\infty_P, \infty_Q$ are 90 degrees apart.

<span style="color: #9a00ff;">edit: this generalizes to any point on the newton line, actually</span>

## proof that poloconic of the miquel point of an isoptic cubic is a circle:

let $\ell$ be a line through the miquel point $M$ that intersects the cubic again at $X,Y$ and intersects the poloconic at $P=M,Q$, then we have that $(M, Q; X, Y) = -1$; we are trying to find the locus of $Q$.

claim: the poloconic is the image of the newton line under clawson-schmidt conjugation $\Phi$ (inversion at the miquel pt + reflection).

since this preserves harmonics we have that $$(\Phi(M), \Phi(Q); \Phi(X), \Phi(Y)) = (\infty_{\tau}, \text{midpoint of X', Y'}; X', Y') = -1$$ where $X', Y'$ are the isogonal conjugates of $X,Y$ by definition, and are obviously still collinear with $M$ since we inverted there.\
thus we can reword as "Prove that a line through the miquel point that intersects the cubic again at $X',Y'$ has the midpoint of $\overline{X'Y'}$ on the newton line, which is true since $XX'$ and $YY'$ have midpoints on the newton line by definition, and then we get XX'YY' parallelogram by group law on point at infinity along Newton line.

this can be used to prove that for two isogonal conjugates in ABC that are collinear with the point at infinity along $BC$, the midpoint of those points lies on a hyperbola
