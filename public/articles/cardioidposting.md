# cardioidposting

the miquel inversion quadrilateral's inscribed parabola is a cardioid tangent to the four circumcircles of the parabola.

let's prove this!!

## lemma 1: inverting a parabola about its focus gives a cardioid

We define a parabola as the locus of centers of circles tangent to a directrix, going through the focus. inversion at the focus sends the green circle and blue directrix to a green tangent line and a blue circle. similarily, we define a cardioid as the locus of a fixed point on the red circle as it rolls across the blue circle. note by symmetry (the arc on the red circle between D' and the tangency point = the arc on the blue circle between C and the tangency point, since rolling without slipping), that segment D'C is bisected by the tangent line. so we can just redefine the cardioid as reflection of C over the tangency line as the tangent line varies along the blue circle, which is just the image of the center of the green circle under the inversion.

![](/cardioid-lemma1.png)

## lemma 2: focus of a complete quadrilateral's inscribed parabola is at its Miquel point.
 to prove,this, just note that a parabola inscribed in triangle ABC must have focus F on its circumcircle and directrix as the Steiner line of F in ABC (line through the reflections of F across sides) since the three touch-points on the parabola and the sides of ABC are equidistant from the Steiner line and P by reflection. now just apply this lemma to all four component triangles of the complete quadrilateral and you get that the focus has to be at the Miquel point and the directrix has to be the line connecting all four orthocenters of component triangles (steiner line of the quadrilateral)

![](/cardioid-lemma2.png)


now after inversion the four sides of the quadrilateral go to their circumcircles, and since inversion preserves tangency, the clawson-schmidt conjugate of the inscribed parabola is just inversion at its focus so it becomes a cardioid tangent to these circumcircles. yay :D

![](/cardioid.png)
