// Chapter 22: Right-Triangle Trigonometry (Geometry & Trigonometry)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch22-01",
    "chapter": 22,
    "skill": "Trigonometric ratios",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Right triangles $ABC$ and $DEF$ are similar, where $A$ corresponds to $D$, and angles $B$ and $E$ are right angles. If $\\tan A = \\dfrac{5}{12}$, what is the value of $\\tan D$?",
    "options": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{12}{5}$"
    ],
    "correctAnswer": "$\\dfrac{5}{12}$",
    "hint": "Corresponding angles of similar triangles are equal, so their trig ratios are equal.",
    "explanation": "Corresponding angles are equal, so their trigonometric ratios are equal.\nWhy the other choices are wrong: D is $\\tan C$.",
    "origin": "book"
  },
  {
    "id": "ch22-02",
    "chapter": 22,
    "skill": "Trigonometric ratios",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Right triangles $FGH$ and $JKL$ are similar, with the right angles at $G$ and $K$ and with angle $F$ matching angle $J$. Given the following equation, what is $\\sin J$?\n$\\sin F = \\dfrac{20}{29}$",
    "options": [
      "$\\dfrac{21}{29}$",
      "$\\dfrac{20}{29}$",
      "$\\dfrac{29}{20}$",
      "$\\dfrac{29}{21}$"
    ],
    "correctAnswer": "$\\dfrac{20}{29}$",
    "hint": "Matching angles in similar triangles have the same sine.",
    "explanation": "$\\angle J = \\angle F$.\nWhy the other choices are wrong: A is $\\cos F$.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-03",
    "chapter": 22,
    "skill": "Trigonometric ratios",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "In the right triangle shown, what is the value of $\\cos A$?",
    "image": "/question-images/sat/ch22-03.svg",
    "correctAnswer": "15/17",
    "hint": "Cosine is adjacent over hypotenuse.",
    "explanation": "$\\cos A = \\tfrac{\\text{adjacent}}{\\text{hypotenuse}} = \\tfrac{15}{17}$. Enter 15/17, .8823, or .8824.",
    "origin": "book"
  },
  {
    "id": "ch22-04",
    "chapter": 22,
    "skill": "Trigonometric ratios",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "In the right triangle shown, what is the value of $\\tan P$?",
    "image": "/question-images/sat/ch22-04.svg",
    "options": [
      "$\\dfrac{20}{29}$",
      "$\\dfrac{21}{29}$",
      "$\\dfrac{20}{21}$",
      "$\\dfrac{21}{20}$"
    ],
    "correctAnswer": "$\\dfrac{20}{21}$",
    "hint": "Tangent is opposite over adjacent, measured from angle $P$.",
    "explanation": "$\\tan P = \\tfrac{\\text{opposite}}{\\text{adjacent}} = \\tfrac{20}{21}$.\nWhy the other choices are wrong: A is $\\sin P$; D is $\\tan R$.",
    "origin": "book"
  },
  {
    "id": "ch22-05",
    "chapter": 22,
    "skill": "Trigonometric ratios",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Right triangle $XYZ$ has its right angle at $Z$, and side $\\overline{YZ}$ is 16 units long. If $\\tan X = \\dfrac{8}{15}$, find the perimeter of the triangle, in units.",
    "options": [
      "$120$",
      "$80$",
      "$64$",
      "$40$"
    ],
    "correctAnswer": "$80$",
    "hint": "$\\tan X = \\dfrac{YZ}{XZ}$. Find $XZ$, then the hypotenuse.",
    "explanation": "$\\tan X = \\tfrac{YZ}{XZ}$, so $XZ = 30$. Then $XY = \\sqrt{16^2 + 30^2} = 34$, and the perimeter is $16 + 30 + 34 = 80$.\nWhy the other choices are wrong: D is the perimeter of the 8–15–17 triangle itself, before scaling by 2.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-06",
    "chapter": 22,
    "skill": "Trigonometric ratios",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In the right triangle shown, what is the value of $\\sin A$?",
    "image": "/question-images/sat/ch22-06.svg",
    "options": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{13}{12}$",
      "$\\dfrac{12}{5}$"
    ],
    "correctAnswer": "$\\dfrac{12}{13}$",
    "hint": "Sine is opposite over hypotenuse.",
    "explanation": "$\\sin A = \\tfrac{\\text{opposite}}{\\text{hypotenuse}} = \\tfrac{12}{13}$.\nWhy the other choices are wrong: A is $\\cos A$, using the missing leg 5.",
    "origin": "book"
  },
  {
    "id": "ch22-07",
    "chapter": 22,
    "skill": "Complementary angles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "Triangle $JKL$ has a right angle at $J$, and the following equation is true. Find $\\cos L$.\n$\\cos K = \\dfrac{20}{29}$",
    "correctAnswer": "21/29",
    "hint": "Angles $K$ and $L$ are complementary, so $\\cos L = \\sin K$. Find the missing side first.",
    "explanation": "$K$ and $L$ are complementary, so $\\cos L = \\sin K$. The missing leg is $\\sqrt{29^2 - 20^2} = 21$, so $\\sin K = \\tfrac{21}{29}$. Enter 21/29, .7241, or .7242.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-08",
    "chapter": 22,
    "skill": "Complementary angles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Which of the following expressions is equivalent to the expression below?\n$(\\sin 32^\\circ)(\\cos 58^\\circ) + (\\cos 32^\\circ)(\\sin 58^\\circ)$",
    "options": [
      "$2(\\cos 58^\\circ)(\\sin 32^\\circ)$",
      "$2(\\cos 58^\\circ) + 2(\\cos 32^\\circ)$",
      "$(\\cos 58^\\circ)^2 + (\\cos 32^\\circ)^2$",
      "$(\\cos 58^\\circ)^2 + (\\sin 32^\\circ)^2$"
    ],
    "correctAnswer": "$(\\cos 58^\\circ)^2 + (\\cos 32^\\circ)^2$",
    "hint": "$32^\\circ$ and $58^\\circ$ are complementary: $\\sin 32^\\circ = \\cos 58^\\circ$ and $\\sin 58^\\circ = \\cos 32^\\circ$.",
    "explanation": "$32^\\circ + 58^\\circ = 90^\\circ$, so $\\sin 32^\\circ = \\cos 58^\\circ$ and $\\sin 58^\\circ = \\cos 32^\\circ$. The expression becomes $(\\cos 58^\\circ)^2 + (\\cos 32^\\circ)^2$.\nWhy the other choices are wrong: A and D both equal $2(\\cos 58^\\circ)^2$.",
    "origin": "book"
  },
  {
    "id": "ch22-09",
    "chapter": 22,
    "skill": "Complementary angles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "In right triangle $RST$, angles $R$ and $S$ add up to $90^\\circ$, and the following equation is true. Find $\\cos S$.\n$\\sin R = \\dfrac{\\sqrt{21}}{5}$",
    "options": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{\\sqrt{21}}{2}$",
      "$\\dfrac{\\sqrt{21}}{5}$",
      "$\\dfrac{5}{\\sqrt{21}}$"
    ],
    "correctAnswer": "$\\dfrac{\\sqrt{21}}{5}$",
    "hint": "For complementary angles, the sine of one equals the cosine of the other.",
    "explanation": "Complementary angles: $\\cos S = \\sin R$.\nWhy the other choices are wrong: A is $\\cos R$.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-10",
    "chapter": 22,
    "skill": "Special right triangles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "An equilateral triangle has a perimeter of 360 centimeters. Its height can be written as $k\\sqrt{3}$ centimeters. What is $k$?",
    "correctAnswer": "60",
    "hint": "The height splits the triangle into two 30–60–90 triangles. The height is $\\tfrac{\\sqrt{3}}{2}$ times a side.",
    "explanation": "Each side is $360 \\div 3 = 120$ centimeters. The height cuts the triangle into two 30–60–90 triangles, so the height is $\\tfrac{\\sqrt{3}}{2}(120) = 60\\sqrt{3}$. Therefore $k = 60$.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-11",
    "chapter": 22,
    "skill": "Special right triangles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "The perimeter of an isosceles right triangle is $36 + 36\\sqrt{2}$ inches. How long, in inches, is each leg?",
    "options": [
      "$18$",
      "$18\\sqrt{2}$",
      "$36$",
      "$36\\sqrt{2}$"
    ],
    "correctAnswer": "$18\\sqrt{2}$",
    "hint": "With legs $x$, the hypotenuse is $x\\sqrt{2}$. Try each choice in $2x + x\\sqrt{2}$.",
    "explanation": "Legs $x$, hypotenuse $x\\sqrt2$: $x(2 + \\sqrt2) = 36(1 + \\sqrt2)$. Since $2 + \\sqrt2 = \\sqrt2(\\sqrt2 + 1)$, $x = \\tfrac{36}{\\sqrt2} = 18\\sqrt2$. Check: the hypotenuse is 36, and $18\\sqrt2 + 18\\sqrt2 + 36 = 36 + 36\\sqrt2$.\nWhy the other choices are wrong: C is the hypotenuse.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-12",
    "chapter": 22,
    "skill": "Special right triangles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "An isosceles right triangle has a hypotenuse of length $10\\sqrt{2}$ inches. What is the perimeter, in inches, of the triangle?",
    "options": [
      "$20 + 10\\sqrt{2}$",
      "$30$",
      "$10 + 20\\sqrt{2}$",
      "$30\\sqrt{2}$"
    ],
    "correctAnswer": "$20 + 10\\sqrt{2}$",
    "hint": "In an isosceles right triangle, hypotenuse $=$ leg $\\times \\sqrt{2}$.",
    "explanation": "Each leg is $\\tfrac{10\\sqrt2}{\\sqrt2} = 10$, so the perimeter is $10 + 10 + 10\\sqrt2$.\nWhy the other choices are wrong: C swaps the roles of leg and hypotenuse.",
    "origin": "book"
  },
  {
    "id": "ch22-13",
    "chapter": 22,
    "skill": "Special right triangles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "A rectangle is inscribed in a circle with a radius of 10 units. A diagonal of the rectangle forms a $30^\\circ$ angle with each of the longer sides of the rectangle. What is the length, in units, of each of the shorter sides of the rectangle?",
    "correctAnswer": "10",
    "hint": "The diagonal of an inscribed rectangle is a diameter. The shorter side is opposite the $30^\\circ$ angle.",
    "explanation": "The diagonal is a diameter, 20. It is the hypotenuse of a 30–60–90 triangle whose shorter leg (opposite $30^\\circ$) is half of it: 10.",
    "origin": "book"
  },
  {
    "id": "ch22-14",
    "chapter": 22,
    "skill": "Special right triangles",
    "satSkill": "right-triangles-trig",
    "category": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "All three corners of an equilateral triangle with a perimeter of 360 centimeters lie on a circle. The circle's radius is $w\\sqrt{3}$ centimeters. What is $w$?",
    "correctAnswer": "40",
    "hint": "The circle's center is two-thirds of the way down the triangle's height.",
    "explanation": "Each side is 120 centimeters and the height is $\\tfrac{\\sqrt{3}}{2}(120) = 60\\sqrt{3}$. The center of the circle is $\\tfrac{2}{3}$ of the way from a vertex along the height, so the radius is $\\tfrac{2}{3}(60\\sqrt{3}) = 40\\sqrt{3}$. Therefore $w = 40$.",
    "origin": "rewritten"
  },
  {
    "id": "ch22-15",
    "chapter": 22,
    "skill": "Radians and the unit circle",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The measure of angle $R$ is $\\dfrac{3\\pi}{4}$ radians. The measure of angle $T$ is $\\dfrac{\\pi}{6}$ radians greater than the measure of angle $R$. What is the measure of angle $T$, in degrees?",
    "options": [
      "$30$",
      "$135$",
      "$165$",
      "$330$"
    ],
    "correctAnswer": "$165$",
    "hint": "Add the radian measures, then multiply by $\\tfrac{180}{\\pi}$.",
    "explanation": "$\\tfrac{3\\pi}{4} + \\tfrac{\\pi}{6} = \\tfrac{11\\pi}{12}$, and $\\tfrac{11}{12}\\cdot 180 = 165^\\circ$.\nWhy the other choices are wrong: B is angle $R$; A is the difference.",
    "origin": "book"
  },
  {
    "id": "ch22-16",
    "chapter": 22,
    "skill": "Radians and the unit circle",
    "satSkill": "circles",
    "category": "Geometry & Trigonometry",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "What is the value of $\\sin\\left(\\dfrac{5\\pi}{6}\\right)$?",
    "options": [
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "correctAnswer": "$\\dfrac{1}{2}$",
    "hint": "$\\tfrac{5\\pi}{6}$ is $150^\\circ$. What is its reference angle, and is sine positive there?",
    "explanation": "$\\tfrac{5\\pi}{6} = 150^\\circ$, in quadrant II where sine is positive, with reference angle $30^\\circ$: $\\sin 150^\\circ = \\tfrac12$.\nWhy the other choices are wrong: D uses the cosine's size; B has the wrong sign.",
    "origin": "book"
  }
];
