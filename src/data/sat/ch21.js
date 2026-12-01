// Chapter 21: Lines, Angles, and Triangles (Geometry & Trigonometry)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch21-01",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "In the figure shown, line $c$ intersects parallel lines $s$ and $t$. What is the value of $x$?",
    "image": "/question-images/sat/ch21-01.svg",
    "correctAnswer": "122",
    "hint": "Find the angle at the lower intersection that corresponds to $58^\\circ$. Angle $x$ is next to it on a straight line.",
    "explanation": "The $58^\\circ$ angle corresponds to the angle to the right of $c$ on line $t$; $x$ is its supplement: $180 - 58 = 122$.",
    "origin": "book"
  },
  {
    "id": "ch21-02",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In the figure, line $t$ crosses the parallel lines $m$ and $n$. Find $x$.",
    "image": "/question-images/sat/ch21-02.svg",
    "options": [
      "$41$",
      "$49$",
      "$129$",
      "$139$"
    ],
    "correctAnswer": "$139$",
    "hint": "Angles that sit side by side along a straight line add up to $180^\\circ$.",
    "explanation": "$x$ is supplementary to the angle that corresponds to $41^\\circ$: $x = 139$.\nWhy the other choices are wrong: B treats the angles as complementary.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-03",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "In the figure shown, line $m$ is parallel to line $n$. What is the value of $x$?",
    "image": "/question-images/sat/ch21-03.svg",
    "options": [
      "$22$",
      "$38$",
      "$66$",
      "$114$"
    ],
    "correctAnswer": "$38$",
    "hint": "The two labeled angles are on opposite sides of the transversal, between the parallel lines. How are they related?",
    "explanation": "The two marked angles are alternate interior angles, so they are equal, so $3x = 114$ and $x = 38$.\nWhy the other choices are wrong: C uses $3x = 180 - 114$.",
    "origin": "book"
  },
  {
    "id": "ch21-04",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Lines $m$ and $n$ in the figure are parallel. Given the following equations, find $z$.\n$\\begin{aligned}x &= 5k + 12\\\\y &= 7k - 20\\end{aligned}$",
    "image": "/question-images/sat/ch21-04.svg",
    "options": [
      "$16$",
      "$36$",
      "$88$",
      "$92$"
    ],
    "correctAnswer": "$88$",
    "hint": "Angles $x$ and $y$ are equal. Solve for $k$, then use the straight line through $y$ and $z$.",
    "explanation": "$x$ and $y$ are equal: $5k + 12 = 7k - 20$ gives $k = 16$, so $x = y = 92$. Angle $z$ forms a straight line with $y$: $z = 88$.\nWhy the other choices are wrong: A is $k$; D is $x$.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-05",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In the figure, lines $p$ and $q$ are parallel and are intersected by line $r$. What is the value of $x$?",
    "image": "/question-images/sat/ch21-05.svg",
    "options": [
      "$23$",
      "$67$",
      "$113$",
      "$157$"
    ],
    "correctAnswer": "$113$",
    "hint": "Angle $x$ and the $67^\\circ$ angle combine to form a straight line.",
    "explanation": "$x = 180 - 67 = 113$.\nWhy the other choices are wrong: A treats the angles as complementary.",
    "origin": "book"
  },
  {
    "id": "ch21-06",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Two straight lines cross at a point, forming the vertical angles labeled 1 and 2. If angle 1 measures $64^\\circ$, how large is angle 2?",
    "image": "/question-images/sat/ch21-06.svg",
    "options": [
      "$64^\\circ$",
      "$116^\\circ$",
      "$128^\\circ$",
      "$296^\\circ$"
    ],
    "correctAnswer": "$64^\\circ$",
    "hint": "Vertical angles are opposite each other where two lines cross.",
    "explanation": "Vertical angles are equal.\nWhy the other choices are wrong: B is the supplement.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-07",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "In right triangle $ABC$, the right angle is at $B$. Point $D$ is on $\\overline{AC}$ and point $E$ is on $\\overline{BC}$, with $\\overline{DE}$ parallel to $\\overline{AB}$. If angle $ACB$ measures $52^\\circ$, what is the measure, in degrees, of angle $ADE$?",
    "correctAnswer": "142",
    "hint": "Because $\\overline{DE} \\parallel \\overline{AB}$, angle $DEC$ is a right angle. Find angle $EDC$ in triangle $DEC$ first.",
    "explanation": "Since $\\overline{DE} \\parallel \\overline{AB}$ and $\\overline{AB} \\perp \\overline{BC}$, angle $DEC = 90^\\circ$. In triangle $DEC$: angle $EDC = 180 - 90 - 52 = 38^\\circ$. Angles $ADE$ and $EDC$ form a straight line along $\\overline{AC}$, so angle $ADE = 180 - 38 = 142^\\circ$.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-08",
    "chapter": 21,
    "skill": "Lines, angles, and parallel lines",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "A straight road crosses two parallel railroad tracks, making four acute angles and four obtuse angles. Each acute angle measures $(6x - 250)^\\circ$. One acute angle and three obtuse angles together measure $440^\\circ$. What is $x$?",
    "correctAnswer": "50",
    "hint": "If an acute angle is $a$, each obtuse angle is $180 - a$. Write one equation for $a$ first.",
    "explanation": "If the acute angle is $a$, each obtuse angle is $180 - a$: $a + 3(180 - a) = 440$, so $a = 50$. Then $6x - 250 = 50$ gives $x = 50$.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-09",
    "chapter": 21,
    "skill": "Triangle angles and congruence",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "In triangles $PQR$ and $STU$, angles $Q$ and $T$ each have measure $50^\\circ$, and $PQ = ST$. Which additional piece of information is sufficient to prove that triangle $PQR$ is congruent to triangle $STU$?",
    "options": [
      "$PR = SU$",
      "$QR = TU$",
      "The measure of angle $P$ is $70^\\circ$.",
      "The measure of angle $U$ is $60^\\circ$."
    ],
    "correctAnswer": "$QR = TU$",
    "hint": "You already have a side and an angle. Which extra fact gives side-angle-side?",
    "explanation": "$PQ = ST$, angle $Q =$ angle $T$, and $QR = TU$ give side-angle-side.\nWhy the other choices are wrong: A gives side-side-angle, which is not a congruence rule; C and D describe only one triangle each.",
    "origin": "book"
  },
  {
    "id": "ch21-10",
    "chapter": 21,
    "skill": "Triangle angles and congruence",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In triangle $ABC$, the measure of angle $B$ is $48^\\circ$ and the measure of angle $C$ is $23^\\circ$. What is the measure of angle $A$?",
    "options": [
      "$25^\\circ$",
      "$71^\\circ$",
      "$109^\\circ$",
      "$132^\\circ$"
    ],
    "correctAnswer": "$109^\\circ$",
    "hint": "The angles of a triangle add up to $180^\\circ$.",
    "explanation": "$180 - 48 - 23 = 109$.\nWhy the other choices are wrong: B is the sum of the two given angles.",
    "origin": "book"
  },
  {
    "id": "ch21-11",
    "chapter": 21,
    "skill": "Triangle angles and congruence",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "In a triangle, the measure of one angle is $64^\\circ$. Which of the following could be the measure of another angle in the triangle?",
    "options": [
      "$60^\\circ$",
      "$116^\\circ$",
      "$120^\\circ$",
      "$130^\\circ$"
    ],
    "correctAnswer": "$60^\\circ$",
    "hint": "The other two angles must add to $180 - 64$, and each one must be positive.",
    "explanation": "The other two angles add to $116^\\circ$, so each must be less than $116^\\circ$.\nWhy the other choices are wrong: B would leave $0^\\circ$ for the third angle.",
    "origin": "book"
  },
  {
    "id": "ch21-12",
    "chapter": 21,
    "skill": "Triangle angles and congruence",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Triangles $EFG$ and $JKL$ are congruent, where $E$, $F$, and $G$ correspond to $J$, $K$, and $L$, respectively. The measure of angle $E$ is $38^\\circ$ and the measure of angle $F$ is $27^\\circ$. What is the measure of angle $J$?",
    "options": [
      "$27^\\circ$",
      "$38^\\circ$",
      "$115^\\circ$",
      "$142^\\circ$"
    ],
    "correctAnswer": "$38^\\circ$",
    "hint": "Congruent triangles have equal corresponding angles. Which angle corresponds to $J$?",
    "explanation": "$J$ corresponds to $E$.\nWhy the other choices are wrong: C is angle $G$ (and $L$).",
    "origin": "book"
  },
  {
    "id": "ch21-13",
    "chapter": 21,
    "skill": "Triangle angles and congruence",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Triangle $ABC$ is congruent to triangle $DEF$, with $A$ matching $D$. Angles $B$ and $E$ are both right angles, and angle $A$ measures $31^\\circ$. What is the measure of angle $F$?",
    "options": [
      "$31^\\circ$",
      "$59^\\circ$",
      "$90^\\circ$",
      "$149^\\circ$"
    ],
    "correctAnswer": "$59^\\circ$",
    "hint": "Angle $D$ equals angle $A$. Then use the angle sum in triangle $DEF$.",
    "explanation": "Angle $D = 31^\\circ$ and $E = 90^\\circ$, so $F = 59^\\circ$.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-14",
    "chapter": 21,
    "skill": "Similar triangles",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Right triangle $LMN$ is similar to right triangle $PQR$, with $L$ matching $P$ and $M$ matching $Q$. If angle $M$ measures $61^\\circ$, what is the measure of angle $Q$?",
    "options": [
      "$29^\\circ$",
      "$61^\\circ$",
      "$119^\\circ$",
      "$151^\\circ$"
    ],
    "correctAnswer": "$61^\\circ$",
    "hint": "Similar triangles have equal corresponding angles.",
    "explanation": "Corresponding angles of similar triangles are equal.\nWhy the other choices are wrong: A is the complement.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-15",
    "chapter": 21,
    "skill": "Similar triangles",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Triangles $ABC$ and $DEF$ are similar, where $A$ corresponds to $D$ and $B$ corresponds to $E$. The measure of angle $A$ is $40^\\circ$ and the measure of angle $E$ is $75^\\circ$. What is the measure of angle $C$?",
    "options": [
      "$40^\\circ$",
      "$65^\\circ$",
      "$75^\\circ$",
      "$115^\\circ$"
    ],
    "correctAnswer": "$65^\\circ$",
    "hint": "Angle $B$ equals angle $E$. Then use the angle sum in triangle $ABC$.",
    "explanation": "$B = E = 75^\\circ$, so $C = 180 - 40 - 75 = 65^\\circ$.\nWhy the other choices are wrong: D is the sum of $A$ and $E$.",
    "origin": "book"
  },
  {
    "id": "ch21-16",
    "chapter": 21,
    "skill": "Similar triangles",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Right triangles $PQR$ and $STU$ are similar, where $P$ corresponds to $S$. If the measure of angle $Q$ is $24^\\circ$, what is the measure of angle $S$?",
    "image": "/question-images/sat/ch21-16.svg",
    "options": [
      "$24^\\circ$",
      "$66^\\circ$",
      "$76^\\circ$",
      "$156^\\circ$"
    ],
    "correctAnswer": "$66^\\circ$",
    "hint": "Find angle $P$ in triangle $PQR$; angle $S$ equals it.",
    "explanation": "$S = P = 180 - 90 - 24 = 66^\\circ$.\nWhy the other choices are wrong: A is angle $T$, which corresponds to $Q$.",
    "origin": "book"
  },
  {
    "id": "ch21-17",
    "chapter": 21,
    "skill": "Similar triangles",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "Triangle $ABC$ is similar to triangle $DEF$, where $A$, $B$, and $C$ correspond to $D$, $E$, and $F$, respectively. If $AB = 12$, $DE = 30$, and $BC = 10$, what is the length of $\\overline{EF}$?",
    "correctAnswer": "25",
    "hint": "Find the scale factor from $DE$ and $AB$, then apply it to $BC$.",
    "explanation": "Scale factor $\\tfrac{30}{12} = 2.5$; $EF = 2.5 \\times 10 = 25$.",
    "origin": "book"
  },
  {
    "id": "ch21-18",
    "chapter": 21,
    "skill": "Similar triangles",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Triangles $PQR$ and $LMN$ are graphed in the $xy$-plane. Triangle $PQR$ has vertices $P$, $Q$, and $R$ at $(2, 3)$, $(2, 6)$, and $(6, 3)$, respectively. Triangle $LMN$ has vertices $L$, $M$, and $N$ at $(2, 3)$, $(2, 6 + 3k)$, and $(6 + 4k, 3)$, respectively, where $k$ is a positive constant. Which of the following is equal to the measure of angle $LMN$?",
    "options": [
      "The measure of angle $QPR$",
      "The measure of angle $PQR$",
      "The measure of angle $PRQ$",
      "$180^\\circ$ minus the measure of angle $PQR$"
    ],
    "correctAnswer": "The measure of angle $PQR$",
    "hint": "Compute the leg lengths of both right triangles. Are they in the same ratio? Which vertex matches $M$?",
    "explanation": "Both are right triangles at $P$ and $L$. $PQR$ has legs 3 and 4; $LMN$ has legs $3 + 3k$ and $4 + 4k$, the same ratio. So they are similar with $M$ corresponding to $Q$.\nWhy the other choices are wrong: A is the right angle.",
    "origin": "book"
  },
  {
    "id": "ch21-19",
    "chapter": 21,
    "skill": "Similar triangles",
    "satSkill": "lines-angles-triangles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Equilateral triangle $T$ is made by multiplying every side of equilateral triangle $S$ by the same scale factor $k$. Triangle $T$ is larger than triangle $S$. Which value could $k$ have?",
    "options": [
      "$-2$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$2$"
    ],
    "correctAnswer": "$2$",
    "hint": "To make a figure larger, the scale factor must be greater than 1.",
    "explanation": "Enlargement requires $k > 1$.\nWhy the other choices are wrong: C shrinks the triangle.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-20",
    "chapter": 21,
    "skill": "The Pythagorean theorem",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "For the right triangle shown, $a = 6$ and $b = 7$. Which expression represents the value of $c$?",
    "image": "/question-images/sat/ch21-20.svg",
    "options": [
      "$\\sqrt{6 + 7}$",
      "$(6)(7)$",
      "$6 + 7$",
      "$\\sqrt{6^2 + 7^2}$"
    ],
    "correctAnswer": "$\\sqrt{6^2 + 7^2}$",
    "hint": "Pythagorean theorem: $c^2 = a^2 + b^2$.",
    "explanation": "$c^2 = a^2 + b^2$.",
    "origin": "book"
  },
  {
    "id": "ch21-21",
    "chapter": 21,
    "skill": "The Pythagorean theorem",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "The legs of a right triangle measure 18 centimeters and 27 centimeters. Its hypotenuse is $9\\sqrt{d}$ centimeters long for an integer $d$. Find $d$.",
    "correctAnswer": "13",
    "hint": "Both legs are multiples of 9: factor the 9 out before you square.",
    "explanation": "$\\sqrt{324 + 729} = \\sqrt{1{,}053} = \\sqrt{81 \\cdot 13} = 9\\sqrt{13}$.",
    "origin": "rewritten"
  },
  {
    "id": "ch21-22",
    "chapter": 21,
    "skill": "The Pythagorean theorem",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A right triangle has legs with lengths of $\\sqrt{5}$ inches and $2\\sqrt{15}$ inches. What is the area, in square inches, of the triangle?",
    "options": [
      "$5\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$\\sqrt{65}$",
      "$15$"
    ],
    "correctAnswer": "$5\\sqrt{3}$",
    "hint": "Area is $\\tfrac{1}{2} \\times \\text{leg} \\times \\text{leg}$. Then simplify the radical.",
    "explanation": "$\\tfrac12 \\cdot \\sqrt5 \\cdot 2\\sqrt{15} = \\sqrt{75} = 5\\sqrt3$.\nWhy the other choices are wrong: B forgets the $\\tfrac12$; C is the hypotenuse.",
    "origin": "book"
  },
  {
    "id": "ch21-23",
    "chapter": 21,
    "skill": "The Pythagorean theorem",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A right triangle has legs with lengths $4\\sqrt{3}$ and $4\\sqrt{6}$. What is the length of the hypotenuse?",
    "options": [
      "$4\\sqrt{9}$",
      "$8\\sqrt{3}$",
      "$12$",
      "$144$"
    ],
    "correctAnswer": "$12$",
    "hint": "Square each leg: $(4\\sqrt{3})^2 = 16 \\cdot 3$.",
    "explanation": "$(4\\sqrt3)^2 + (4\\sqrt6)^2 = 48 + 96 = 144$, so the hypotenuse is 12.\nWhy the other choices are wrong: A adds the radicands; D forgets the square root.",
    "origin": "book"
  },
  {
    "id": "ch21-24",
    "chapter": 21,
    "skill": "The Pythagorean theorem",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A right triangle has a hypotenuse of 140 millimeters, and one leg is 39.2 millimeters long. How long, in millimeters, is the other leg?",
    "options": [
      "$39.2$",
      "$100.8$",
      "$134.4$",
      "$179.2$"
    ],
    "correctAnswer": "$134.4$",
    "hint": "Leg $= \\sqrt{\\text{hypotenuse}^2 - \\text{other leg}^2}$.",
    "explanation": "$\\sqrt{140^2 - 39.2^2} = \\sqrt{18{,}063.36} = 134.4$. (It is a 7–24–25 triangle scaled by 5.6.)\nWhy the other choices are wrong: B subtracts the lengths; D adds them.",
    "origin": "rewritten"
  }
];
