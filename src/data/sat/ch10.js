// Chapter 10: Other Nonlinear Equations and Systems (Advanced Math)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch10-01",
    "chapter": 10,
    "skill": "Absolute value equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "$\\displaystyle |x - 8| = 13$\nWhat is one possible solution to the given equation?",
    "correctAnswer": "21",
    "acceptedAnswers": [
      "-5"
    ],
    "hint": "The expression inside the bars is either 13 or $-13$.",
    "explanation": "$x - 8 = 13$ or $x - 8 = -13$, so $x = 21$ or $x = -5$.",
    "origin": "book"
  },
  {
    "id": "ch10-02",
    "chapter": 10,
    "skill": "Absolute value equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle |q| + 47 = 52$\nWhich value is a solution to the given equation?",
    "options": [
      "$\\dfrac{52}{47}$",
      "$5$",
      "$99$",
      "$104$"
    ],
    "correctAnswer": "$5$",
    "hint": "Subtract 47 first to get $|q|$ by itself.",
    "explanation": "$|q| = 5$, so $q = 5$ or $q = -5$.\nWhy the other choices are wrong: C adds 47 instead of subtracting it.",
    "origin": "book"
  },
  {
    "id": "ch10-03",
    "chapter": 10,
    "skill": "Absolute value equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle |-4x + 9| = 57$\nWhat is the sum of the solutions to the given equation?",
    "options": [
      "$-\\dfrac{33}{2}$",
      "$-12$",
      "$0$",
      "$\\dfrac{9}{2}$"
    ],
    "correctAnswer": "$\\dfrac{9}{2}$",
    "hint": "Solve $-4x + 9 = 57$ and $-4x + 9 = -57$ separately, then add the two solutions.",
    "explanation": "$-4x + 9 = 57$ gives $x = -12$; $-4x + 9 = -57$ gives $x = \\tfrac{33}{2}$. Sum: $\\tfrac{9}{2}$.\nWhy the other choices are wrong: B is only one of the two solutions; C assumes the solutions are opposites.",
    "origin": "book"
  },
  {
    "id": "ch10-04",
    "chapter": 10,
    "skill": "Radical and rational equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "$\\displaystyle \\dfrac{48}{x + 2} = x$\nWhat is the positive solution to the given equation?",
    "correctAnswer": "6",
    "hint": "Multiply both sides by $x + 2$ and solve the quadratic.",
    "explanation": "$48 = x^2 + 2x$, so $(x + 8)(x - 6) = 0$. The positive solution is 6.",
    "origin": "book"
  },
  {
    "id": "ch10-05",
    "chapter": 10,
    "skill": "Radical and rational equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle \\sqrt{p - 4} + 6 = 11$\nWhat value of $p$ is the solution to the given equation?",
    "options": [
      "$9$",
      "$21$",
      "$25$",
      "$29$"
    ],
    "correctAnswer": "$29$",
    "hint": "Isolate the square root, then square both sides.",
    "explanation": "$\\sqrt{p - 4} = 5$, so $p - 4 = 25$ and $p = 29$.\nWhy the other choices are wrong: A forgets to square; C stops before adding 4.",
    "origin": "book"
  },
  {
    "id": "ch10-06",
    "chapter": 10,
    "skill": "Radical and rational equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle \\dfrac{x^2}{\\sqrt{x^2 - d^2}} = \\dfrac{d^2}{\\sqrt{x^2 - d^2}} + 25$\nFor a positive constant $d$, which value of $x$ satisfies the equation?",
    "options": [
      "$-d$",
      "$-d^2 - 625$",
      "$-\\sqrt{625 - d^2}$",
      "$-\\sqrt{d^2 + 625}$"
    ],
    "correctAnswer": "$-\\sqrt{d^2 + 625}$",
    "hint": "Move the $d^2$ fraction to the left: the two fractions share a denominator. Then simplify $\\dfrac{x^2 - d^2}{\\sqrt{x^2 - d^2}}$.",
    "explanation": "Subtract: $\\tfrac{x^2 - d^2}{\\sqrt{x^2 - d^2}} = \\sqrt{x^2 - d^2} = 25$. So $x^2 = d^2 + 625$ and $x = \\pm\\sqrt{d^2 + 625}$.\nWhy the other choices are wrong: A makes the denominator zero, so it is not allowed.",
    "origin": "rewritten"
  },
  {
    "id": "ch10-07",
    "chapter": 10,
    "skill": "Linear–quadratic systems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}x - 4 &= 5\\\\(x - 4)^2 &= y\\end{aligned}$\nWhich ordered pair $(x, y)$ is a solution to the given system of equations?",
    "options": [
      "$(9, 25)$",
      "$(9, 5)$",
      "$(9, 10)$",
      "$(9, 81)$"
    ],
    "correctAnswer": "$(9, 25)$",
    "hint": "The first equation tells you $x - 4$ directly. Square it.",
    "explanation": "$y = (x - 4)^2 = 5^2 = 25$.\nWhy the other choices are wrong: D squares $x$ instead of $x - 4$.",
    "origin": "book"
  },
  {
    "id": "ch10-08",
    "chapter": 10,
    "skill": "Linear–quadratic systems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}y &= 45\\\\y &= x^2 - 4\\end{aligned}$\nThe graphs of the given equations in the $xy$-plane intersect at the point $(x, y)$. What is a possible value of $x$?",
    "options": [
      "$-\\dfrac{45}{4}$",
      "$-7$",
      "$4$",
      "$45$"
    ],
    "correctAnswer": "$-7$",
    "hint": "Set $x^2 - 4 = 45$ and solve.",
    "explanation": "$x^2 = 49$, so $x = \\pm 7$.",
    "origin": "book"
  },
  {
    "id": "ch10-09",
    "chapter": 10,
    "skill": "Linear–quadratic systems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}x &= 6\\\\y &= x^2 + 10\\end{aligned}$\nThe graphs of these two equations cross at the point $(x, y)$. What is $y$?",
    "options": [
      "$6$",
      "$16$",
      "$36$",
      "$46$"
    ],
    "correctAnswer": "$46$",
    "hint": "Substitute $x = 6$ into the second equation.",
    "explanation": "$y = 36 + 10 = 46$.\nWhy the other choices are wrong: B doubles instead of squaring.",
    "origin": "rewritten"
  },
  {
    "id": "ch10-10",
    "chapter": 10,
    "skill": "Linear–quadratic systems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The graph shows part of a line and part of a curve from a system of two equations. Which of the following ordered pairs $(x, y)$ is a solution to the system?",
    "image": "/question-images/sat/ch10-10.svg",
    "options": [
      "$(0, 0)$",
      "$(0, 13)$",
      "$(4, 5)$",
      "$(6.5, 0)$"
    ],
    "correctAnswer": "$(4, 5)$",
    "hint": "A solution lies on both graphs, so look for the point where they cross.",
    "explanation": "The line and the curve cross at $(4, 5)$, so $(4, 5)$ satisfies both equations.\nWhy the other choices are wrong: D is where the line meets the $x$-axis, which is not on the curve; A and B are not on the curve either.",
    "origin": "rewritten"
  },
  {
    "id": "ch10-11",
    "chapter": 10,
    "skill": "Linear–quadratic systems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "$\\begin{aligned}y &= 3x\\\\y &= x^2 - 18\\end{aligned}$\nA solution to the given system of equations is $(x, y)$, where $x > 0$. What is the value of $x$?",
    "correctAnswer": "6",
    "hint": "Set $3x = x^2 - 18$, factor, and keep the positive solution.",
    "explanation": "$x^2 - 3x - 18 = 0$, so $(x - 6)(x + 3) = 0$ and $x = 6$.",
    "origin": "book"
  },
  {
    "id": "ch10-12",
    "chapter": 10,
    "skill": "Linear–quadratic systems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The graph shows $y = |x| + 3$ and a line. Which point $(x, y)$ lies on both graphs?",
    "image": "/question-images/sat/ch10-12.svg",
    "options": [
      "$(0, 8)$",
      "$\\left(\\dfrac{5}{3}, \\dfrac{14}{3}\\right)$",
      "$\\left(-\\dfrac{5}{3}, \\dfrac{14}{3}\\right)$",
      "$(-1, 4)$"
    ],
    "correctAnswer": "$\\left(\\dfrac{5}{3}, \\dfrac{14}{3}\\right)$",
    "hint": "Find the line's equation from the graph. Since they meet where $x > 0$, use $|x| = x$.",
    "explanation": "The graphs are $y = |x| + 3$ and $y = -2x + 8$. They meet where $x \\ge 0$: $x + 3 = -2x + 8$, so $x = \\tfrac53$ and $y = \\tfrac{14}{3}$.\nWhy the other choices are wrong: A is the line's $y$-intercept; D lies on only one graph.",
    "origin": "rewritten"
  },
  {
    "id": "ch10-13",
    "chapter": 10,
    "skill": "Tangency: exactly one or no intersection",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "In the $xy$-plane, the graph of the following equation intersects the line $y = c$ at exactly one point.\n$y = -x^2 + 7x - 50$\nWhat is the value of $c$?",
    "options": [
      "$-\\dfrac{249}{4}$",
      "$-50$",
      "$-\\dfrac{151}{4}$",
      "$-\\dfrac{7}{2}$"
    ],
    "correctAnswer": "$-\\dfrac{151}{4}$",
    "hint": "A horizontal line touches a parabola at exactly one point only at the vertex.",
    "explanation": "A horizontal line meets a parabola once only at the vertex. $x = \\tfrac72$ and $y = -\\tfrac{49}{4} + \\tfrac{49}{2} - 50 = -\\tfrac{151}{4}$.\nWhy the other choices are wrong: D is the $x$-coordinate of the vertex; B is the $y$-intercept.",
    "origin": "book"
  },
  {
    "id": "ch10-14",
    "chapter": 10,
    "skill": "Tangency: exactly one or no intersection",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "$\\begin{aligned}y &= -2.5\\\\y &= x^2 + 8x + a\\end{aligned}$\nFor a positive constant $a$, the system shown has exactly one real solution. Find $a$.",
    "correctAnswer": "13.5",
    "hint": "The horizontal line must pass through the vertex of the parabola.",
    "explanation": "The vertex of $y = x^2 + 8x + a$ is at $x = -4$, where $y = 16 - 32 + a = a - 16$. Exactly one solution means the line $y = -2.5$ touches the vertex: $a - 16 = -2.5$, so $a = 13.5$. Enter 13.5 or 27/2.",
    "origin": "rewritten"
  },
  {
    "id": "ch10-15",
    "chapter": 10,
    "skill": "Tangency: exactly one or no intersection",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}y &= 3x^2 - 20x + 40\\\\y &= 4x + a\\end{aligned}$\nFor some constant $a$, the parabola and the line in the system shown touch at exactly one point $(x, y)$. What is $x$?",
    "options": [
      "$-8$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "correctAnswer": "$4$",
    "hint": "Set the equations equal. One shared point means the resulting quadratic has a single (double) root at $x = -\\dfrac{b}{2a}$.",
    "explanation": "$3x^2 - 24x + (40 - a) = 0$ has one solution when it is a perfect square, and then $x = \\tfrac{24}{2 \\cdot 3} = 4$.\nWhy the other choices are wrong: D uses $\\tfrac{24}{3}$ without the 2.",
    "origin": "rewritten"
  },
  {
    "id": "ch10-16",
    "chapter": 10,
    "skill": "Tangency: exactly one or no intersection",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\begin{aligned}y &= -3.5\\\\y &= x^2 + 8x + k\\end{aligned}$\nSuppose $k$ is a positive integer and the system shown has no real solution. What is the smallest possible value of $k$?",
    "correctAnswer": "13",
    "hint": "The parabola opens up. Its lowest point must stay above the line $y = -3.5$.",
    "explanation": "The parabola's minimum is at $x = -4$, where $y = 16 - 32 + k = k - 16$. There is no solution when this minimum is above the line: $k - 16 > -3.5$, so $k > 12.5$. The smallest integer is 13.",
    "origin": "rewritten"
  }
];
