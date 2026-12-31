# Moduli space of circles

<sub style="color:#6d6d6d;">*check out [geometriamafia.xyz](geometriamafia.xyz), the idea for this post was fully developed with the awesome people there*</sub>

Through the Veronese map we have a map from all conics in $\mathbb{P}^2$ to all hyperplanes in $\mathbb{P}^5$. The subspace of all circles in this $\mathbb{P}^5$ will be all hyperplanes through two fixed points. By intersection of these hyperplanes with another arbitrary hyperplane, we obtain a correspondence between all circles in $\mathbb{P}^2$ to all hyperplanes in $\mathbb{P}^3$, and then by taking projective duality, we can view a point in $\mathbb{P}^3$ as a circle.

We can also explicitly construct this map by $Ax^2 + Ay^2 + Dxz + Eyz + Fz^2 = 0 \to (A:D:E:F) \in \mathbb{P}^3$.

Note by the determinant condition on whether a conic is singular, we get a cubic surface of singular circles in $\mathbb{P}^3$. Through a bit of work, it is possible to prove that this cubic surface is factorizable, specifically into a quadric $\mathcal{Q}$ of all point circles and a plane $\mathcal{P}$ of all lines union the line at infinity.

Furthermore, since this map is linear in coefficients, a circle $c$ which can be written as the linear combination of two circles $x,y$ after this map will go to a point on the line connecting the images of $x,y$. Note that two circles are tangent if in the pencil of circles defined through their linear combinations, there exists exactly one point circle.

In other words, two circles are tangent if the line connecting them in $\mathbb{P}^3$ is tangent to $\mathcal{Q}$.

![quadric](/quadric.png)

## An elegant proof of Steiner's porism

The set of all circles tangent to two fixed circles $a,b$ is the intersection of two cones $\mathcal{C}_a, \mathcal{C}_b$ with vertices at $a,b$, consisting of all points $p$ such that $pa, pb$ are both tangent to $\mathcal{Q}$.

There is a well-known result in projective geometry where if two cones share a common inquadric, then their intersection (generically a quartic curve) is factorizable into two conics (prove this by taking homography of the inquadric to a sphere)

Thus the set of all $p$ factors into two conics, for real circles, consisting of one conic corresponding to all circles either both externally or both internally tangent to $a,b$, and the other conic corresponding to all circles externally tangent to $a$ and internally tangent to $b$, or vice-versa.

Now Steiner's porism constructs two circles $B_1, B_2$, and considers a chain of tangent circles $C_i$ internally tangent to $B_1$ and externally tangent to $B_2$, stating that if one such chain exists, then there are infinite chains. Through our map, the set of these circles gives a conic $\mathcal{K}$ in $\mathbb{P}^3$. We have $C_i \in \mathcal{K}$, and since $C_i$ is tangent to $C_{i+1}$, $\overline{C_i C_{i+1}}$ is tangent to $\mathcal{Q}$.

Therefore by considering the cross-section on the plane containing $\mathcal{K}$, we get a Poncelet system with $\mathcal{K}$ as the circumconic and the plane's intersection with $\mathcal{Q}$ as the inconic, and Steiner's porism really just follows from Poncelet's porism.

## Moving circles

It is well-known that any morphism from $\mathbb{P}^1 \to \mathbb{P}^n$ with degree $d$ less than $n$ is degenerate, since we are choosing n+1 sections of the sheaf $\mathcal{O}(d)$ on the projective line, which is a module of rank $d+1$, so $d+1 < n+1$ implies a linear dependence among the sections.

Thus any degree-2 moving circle, will move along a conic C contained in some plane of $\mathbb{P}^3$. This plane will intersect $\mathcal{Q}$ at some conic D. Generally C and D will intersect at four points, implying a degree-2 moving circle will generically be a point circle exactly four times. However, when C and D are bitangent, then the moving circle is tangent to two fixed circles.
