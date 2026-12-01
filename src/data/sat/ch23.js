// Chapter 23: Circles (Geometry & Trigonometry)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch23-01",
    "chapter": 23,
    "skill": "Arcs, chords, and angles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In the circle shown, $O$ is the center and the radius is 12. The measure of angle $AOB$ is $60^\\circ$. What is the length of minor arc $AB$?",
    "image": "/question-images/sat/ch23-01.svg",
    "options": [
      "$2\\pi$",
      "$4\\pi$",
      "$12\\pi$",
      "$24\\pi$"
    ],
    "correctAnswer": "$4\\pi$",
    "hint": "Arc length is the angle's fraction of $360^\\circ$ times the circumference $2\\pi r$.",
    "explanation": "Arc length $= \\tfrac{60}{360}\\cdot 2\\pi(12) = 4\\pi$.\nWhy the other choices are wrong: D is the whole circumference; A uses the radius instead of the diameter.",
    "origin": "book"
  },
  {
    "id": "ch23-02",
    "chapter": 23,
    "skill": "Arcs, chords, and angles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "A circle has center $O$, and points $R$ and $S$ lie on the circle. In triangle $ORS$, the measure of $\\angle ROS$ is $104^\\circ$. What is the measure of $\\angle RSO$, in degrees?",
    "correctAnswer": "38",
    "hint": "$OR$ and $OS$ are both radii, so the triangle is isosceles.",
    "explanation": "$OR = OS$ (radii), so the base angles are equal: $\\tfrac{180 - 104}{2} = 38$.",
    "origin": "book"
  },
  {
    "id": "ch23-03",
    "chapter": 23,
    "skill": "Arcs, chords, and angles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "A circle has a radius of 9 inches. An arc of the circle has a length of $6\\pi$ inches. What is the measure, in degrees, of the central angle that intercepts this arc?",
    "correctAnswer": "120",
    "hint": "What fraction of the full circumference is the arc?",
    "explanation": "Circumference $18\\pi$; $\\tfrac{6\\pi}{18\\pi} = \\tfrac13$ of the circle, and $\\tfrac13 \\cdot 360 = 120$.",
    "origin": "book"
  },
  {
    "id": "ch23-04",
    "chapter": 23,
    "skill": "Arcs, chords, and angles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A circle has center $O$. Line $\\ell$ is tangent to the circle at point $P$, and point $Q$ lies on line $\\ell$. If the measure of $\\angle OQP$ is $34^\\circ$, what is the measure of $\\angle POQ$?",
    "options": [
      "$34^\\circ$",
      "$56^\\circ$",
      "$90^\\circ$",
      "$146^\\circ$"
    ],
    "correctAnswer": "$56^\\circ$",
    "hint": "A tangent line is perpendicular to the radius drawn to the point of tangency.",
    "explanation": "A tangent is perpendicular to the radius at the point of tangency, so $\\angle OPQ = 90^\\circ$ and $\\angle POQ = 180 - 90 - 34 = 56^\\circ$.\nWhy the other choices are wrong: D is the supplement of $34^\\circ$.",
    "origin": "book"
  },
  {
    "id": "ch23-05",
    "chapter": 23,
    "skill": "Arcs, chords, and angles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Points $A$ and $B$ lie on a circle with center $O$ and radius 7. If the measure of $\\angle AOB$ is $90^\\circ$, what is the length of chord $\\overline{AB}$?",
    "options": [
      "$7$",
      "$7\\sqrt{2}$",
      "$14$",
      "$49$"
    ],
    "correctAnswer": "$7\\sqrt{2}$",
    "hint": "Triangle $AOB$ has two sides of length 7 and a right angle between them.",
    "explanation": "Triangle $AOB$ is an isosceles right triangle with legs 7, so $AB = 7\\sqrt2$.\nWhy the other choices are wrong: C is the diameter.",
    "origin": "book"
  },
  {
    "id": "ch23-06",
    "chapter": 23,
    "skill": "Arcs, chords, and angles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Points $Q$ and $R$ lie on a circle with center $P$. The radius of this circle is 11 inches. Triangle $PQR$ has a perimeter of 37 inches. What is the length, in inches, of $\\overline{QR}$?",
    "options": [
      "$\\dfrac{15}{2}$",
      "$15$",
      "$\\dfrac{11}{2}$",
      "$11$"
    ],
    "correctAnswer": "$15$",
    "hint": "Two sides of the triangle are radii.",
    "explanation": "$PQ = PR = 11$, so $QR = 37 - 22 = 15$.",
    "origin": "book"
  },
  {
    "id": "ch23-07",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "In the $xy$-plane, the points $(3, 2)$ and $(3, 16)$ are the ends of a diameter of a circle. The circle's equation is given by the following equation, with $r > 0$.\n$(x - 3)^2 + (y - 9)^2 = r^2$\nFind $r$.",
    "correctAnswer": "7",
    "hint": "Find the length of the diameter, then halve it.",
    "explanation": "The diameter has length $16 - 2 = 14$, so $r = 7$.",
    "origin": "rewritten"
  },
  {
    "id": "ch23-08",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "What is the diameter of the circle in the $xy$-plane with the following equation?\n$(x + 4)^2 + (y - 1)^2 = 36$",
    "options": [
      "$6$",
      "$12$",
      "$36$",
      "$72$"
    ],
    "correctAnswer": "$12$",
    "hint": "The right side is $r^2$. Find $r$, then double it.",
    "explanation": "$r = 6$, so the diameter is 12.\nWhy the other choices are wrong: C is $r^2$; A is the radius.",
    "origin": "book"
  },
  {
    "id": "ch23-09",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A circle in the $xy$-plane has its center at $(-3, 5)$ and is tangent to the $x$-axis. Which of the following is an equation of the circle?",
    "options": [
      "$(x + 3)^2 + (y - 5)^2 = 25$",
      "$(x - 3)^2 + (y + 5)^2 = 25$",
      "$(x + 3)^2 + (y - 5)^2 = 9$",
      "$(x - 3)^2 + (y + 5)^2 = 9$"
    ],
    "correctAnswer": "$(x + 3)^2 + (y - 5)^2 = 25$",
    "hint": "A circle tangent to the $x$-axis has radius equal to the distance from its center to that axis.",
    "explanation": "Tangent to the $x$-axis: the radius is the distance from the center to the axis, $|5| = 5$.\nWhy the other choices are wrong: C uses the distance to the $y$-axis; B and D have the signs reversed.",
    "origin": "book"
  },
  {
    "id": "ch23-10",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\displaystyle x^2 + 3x + y^2 - 3y = \\dfrac{23}{2}$\nIn the $xy$-plane, the equation shown is graphed as a circle. How long is the circle's radius?",
    "correctAnswer": "4",
    "hint": "Complete the square for $x$ and for $y$; add $\\tfrac{9}{4}$ twice to both sides.",
    "explanation": "Complete both squares: add $\\tfrac94$ twice. $\\left(x + \\tfrac32\\right)^2 + \\left(y - \\tfrac32\\right)^2 = \\tfrac{23}{2} + \\tfrac92 = 16$, so $r = 4$.",
    "origin": "rewritten"
  },
  {
    "id": "ch23-11",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "The graph of the following equation in the $xy$-plane is translated 4 units to the left and 1 unit up.\n$(x - 2)^2 + (y + 3)^2 = 25$\nWhich equation represents the resulting graph?",
    "options": [
      "$(x + 2)^2 + (y + 2)^2 = 25$",
      "$(x - 6)^2 + (y + 4)^2 = 25$",
      "$(x + 2)^2 + (y + 4)^2 = 25$",
      "$(x - 6)^2 + (y + 2)^2 = 25$"
    ],
    "correctAnswer": "$(x + 2)^2 + (y + 2)^2 = 25$",
    "hint": "Move the center: left subtracts from $x$, up adds to $y$.",
    "explanation": "The center moves from $(2, -3)$ to $(-2, -2)$.\nWhy the other choices are wrong: B moves right and down.",
    "origin": "book"
  },
  {
    "id": "ch23-12",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "In the $xy$-plane, the graph of the following equation is a circle.\n$(x - 4)^2 + (y + 1)^2 = 25$\nThe point $(a, 2)$ lies on the circle, where $a$ is a constant. Which of the following could be the value of $a$?",
    "options": [
      "$-4$",
      "$0$",
      "$4$",
      "$5$"
    ],
    "correctAnswer": "$0$",
    "hint": "Substitute $y = 2$ and solve for $a$.",
    "explanation": "$(a - 4)^2 + 9 = 25$, so $(a - 4)^2 = 16$ and $a = 0$ or $8$.",
    "origin": "book"
  },
  {
    "id": "ch23-13",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The graph of circle $A$ is shown. Circle $B$ has the same center as circle $A$ and a radius twice as long. Which equation represents circle $B$?",
    "image": "/question-images/sat/ch23-13.svg",
    "options": [
      "$(x - 2)^2 + (y - 1)^2 = 6$",
      "$(x - 2)^2 + (y - 1)^2 = 18$",
      "$(x - 2)^2 + (y - 1)^2 = 36$",
      "$(x + 2)^2 + (y + 1)^2 = 36$"
    ],
    "correctAnswer": "$(x - 2)^2 + (y - 1)^2 = 36$",
    "hint": "Read the center and radius of circle $A$ from the graph. Double the radius, then square it.",
    "explanation": "Circle $A$ has center $(2, 1)$ and radius 3. Circle $B$ has radius 6, so $r^2 = 36$.\nWhy the other choices are wrong: A uses $r$ instead of $r^2$; B doubles $r^2$.",
    "origin": "book"
  },
  {
    "id": "ch23-14",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "For the following circle in the $xy$-plane, which choice correctly states its center and radius?\n$(x - 11)^2 + (y - k)^2 = 49$",
    "options": [
      "The center is at $(11, k)$ and the radius is 7.",
      "The center is at $(k, 11)$ and the radius is 7.",
      "The center is at $(11, k)$ and the radius is 49.",
      "The center is at $(-11, -k)$ and the radius is 49."
    ],
    "correctAnswer": "The center is at $(11, k)$ and the radius is 7.",
    "hint": "In $(x - h)^2 + (y - k)^2 = r^2$, the center is $(h, k)$ and the radius is $r$, not $r^2$.",
    "explanation": "$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$.",
    "origin": "rewritten"
  },
  {
    "id": "ch23-15",
    "chapter": 23,
    "skill": "Equations of circles",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle x^2 + 10x + y^2 = 8y + 62$\nThe equation shown describes a circle in the $xy$-plane. What is its radius?",
    "options": [
      "$\\sqrt{62}$",
      "$\\sqrt{103}$",
      "$\\sqrt{144}$",
      "$103$"
    ],
    "correctAnswer": "$\\sqrt{103}$",
    "hint": "Move $8y$ to the left side, then complete the square for $x$ and for $y$.",
    "explanation": "$x^2 + 10x + y^2 - 8y = 62$. Add 25 and 16: $(x + 5)^2 + (y - 4)^2 = 103$.\nWhy the other choices are wrong: D forgets the square root.",
    "origin": "rewritten"
  },
  {
    "id": "ch23-16",
    "chapter": 23,
    "skill": "Inscribed figures",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "All four corners of a square lie on a circle whose radius is $\\dfrac{9\\sqrt{2}}{2}$ inches. How long, in inches, is each side of the square?",
    "options": [
      "$\\dfrac{9}{2}$",
      "$\\dfrac{9\\sqrt{2}}{2}$",
      "$9$",
      "$9\\sqrt{2}$"
    ],
    "correctAnswer": "$9$",
    "hint": "The square's diagonal is a diameter of the circle, and a square's diagonal is its side times $\\sqrt{2}$.",
    "explanation": "The square's diagonal is the diameter, $9\\sqrt2$. A square's diagonal is side $\\times \\sqrt2$, so the side is 9.\nWhy the other choices are wrong: D is the diagonal.",
    "origin": "rewritten"
  }
];
