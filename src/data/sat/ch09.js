// Chapter 9: Quadratic Equations (Advanced Math)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch09-01",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "$\\displaystyle z^2 + 6z - 27 = 0$\nWhat is one of the solutions to the given equation?",
    "correctAnswer": "3",
    "acceptedAnswers": [
      "-9"
    ],
    "hint": "Factor: find two numbers that multiply to $-27$ and add to 6.",
    "explanation": "$(z + 9)(z - 3) = 0$, so $z = 3$ or $z = -9$. Either answer earns credit.",
    "origin": "book"
  },
  {
    "id": "ch09-02",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "If the following equation is true, what is the positive value of $x - 1$?\n$(3x - 3)^2 = 144$",
    "correctAnswer": "4",
    "hint": "Factor 3 out of $3x - 3$: $(3x - 3)^2 = 9(x - 1)^2$.",
    "explanation": "$(3x - 3)^2 = 9(x - 1)^2 = 144$, so $(x - 1)^2 = 16$ and the positive value is $x - 1 = 4$.",
    "origin": "book"
  },
  {
    "id": "ch09-03",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "$\\displaystyle (x - 1)^2 = 5x + 19$\nWhat is the smallest solution to the given equation?",
    "correctAnswer": "-2",
    "hint": "Expand the left side, move everything to one side, and factor.",
    "explanation": "$x^2 - 2x + 1 = 5x + 19$ gives $x^2 - 7x - 18 = 0$, or $(x - 9)(x + 2) = 0$. The smaller solution is $-2$.",
    "origin": "book"
  },
  {
    "id": "ch09-04",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle \\dfrac{x^2}{16} = 49$\nWhat is a solution to the given equation?",
    "options": [
      "$7$",
      "$28$",
      "$784$",
      "$1{,}568$"
    ],
    "correctAnswer": "$28$",
    "hint": "Multiply both sides by 16, then take the square root.",
    "explanation": "$x^2 = 784$, so $x = \\pm 28$.\nWhy the other choices are wrong: C is $x^2$; A forgets to multiply by 16.",
    "origin": "book"
  },
  {
    "id": "ch09-05",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle -3x^2 - 5x = -28$\nWhat is the positive solution to the given equation?",
    "options": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{7}{3}$",
      "$4$",
      "$7$"
    ],
    "correctAnswer": "$\\dfrac{7}{3}$",
    "hint": "Rewrite as $3x^2 + 5x - 28 = 0$ and factor.",
    "explanation": "$3x^2 + 5x - 28 = 0$ factors as $(3x - 7)(x + 4) = 0$. The positive solution is $\\tfrac73$.\nWhy the other choices are wrong: C drops the sign of the root $-4$.",
    "origin": "book"
  },
  {
    "id": "ch09-06",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "$\\displaystyle (p - 18)(p + 18) - 5 = -5$\nWhat is a solution to the given equation?",
    "correctAnswer": "18",
    "acceptedAnswers": [
      "-18"
    ],
    "hint": "Add 5 to both sides first. When is a product equal to 0?",
    "explanation": "Add 5: $(p - 18)(p + 18) = 0$, so $p = 18$ or $p = -18$.",
    "origin": "book"
  },
  {
    "id": "ch09-07",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle m^2 - 38 = 158$\nWhat is the positive solution to the given equation?",
    "options": [
      "$196$",
      "$98$",
      "$60$",
      "$14$"
    ],
    "correctAnswer": "$14$",
    "hint": "Add 38 to both sides, then take the square root.",
    "explanation": "$m^2 = 196$, so $m = 14$.\nWhy the other choices are wrong: A stops at $m^2$; B divides by 2 instead of taking the square root.",
    "origin": "book"
  },
  {
    "id": "ch09-08",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle (x + 4)(x - 7)(x + 11) = 0$\nWhat is a positive solution to the given equation?",
    "options": [
      "$4$",
      "$7$",
      "$11$",
      "$22$"
    ],
    "correctAnswer": "$7$",
    "hint": "Set each factor equal to 0.",
    "explanation": "Each factor gives a solution: $-4$, $7$, $-11$. Only 7 is positive.\nWhy the other choices are wrong: A and C drop the signs.",
    "origin": "book"
  },
  {
    "id": "ch09-09",
    "chapter": 9,
    "skill": "Solving quadratic equations",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle x - 41 = (x - c)(x - 41)$\nWhich of the following are solutions to the given equation, where $c$ is a constant and $c > 42$?\n$\\begin{array}{l} \\text{I.}\\quad c \\\\[0.8em] \\text{II.}\\quad c + 1 \\\\[0.8em] \\text{III.}\\quad 41 \\end{array}$",
    "options": [
      "I and II only",
      "I and III only",
      "II and III only",
      "I, II, and III"
    ],
    "correctAnswer": "II and III only",
    "hint": "Do not divide by $x - 41$. Move everything to one side and factor out $x - 41$.",
    "explanation": "Move everything to one side: $(x - 41)(x - c) - (x - 41) = (x - 41)(x - c - 1) = 0$. Solutions: $41$ and $c + 1$.\nWhy the other choices are wrong: Dividing both sides by $x - 41$ loses the solution 41.",
    "origin": "book"
  },
  {
    "id": "ch09-10",
    "chapter": 9,
    "skill": "The quadratic formula",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle x^2 - 4x - 8 = 0$\nThe equation has a solution of the form $2 + \\sqrt{k}$ for some constant $k$. What is $k$?",
    "options": [
      "$8$",
      "$12$",
      "$24$",
      "$48$"
    ],
    "correctAnswer": "$12$",
    "hint": "Use the quadratic formula, then simplify the square root part by dividing by 2.",
    "explanation": "$x = \\tfrac{4 \\pm \\sqrt{16 + 32}}{2} = 2 \\pm \\tfrac{\\sqrt{48}}{2} = 2 \\pm \\sqrt{12}$.\nWhy the other choices are wrong: D is the discriminant, before dividing by 2.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-11",
    "chapter": 9,
    "skill": "The quadratic formula",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle w^2 + 14w - 26 = 0$\nWhich of the following is a solution to the given equation?",
    "options": [
      "$7 - 5\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$75$",
      "$-7 + 5\\sqrt{3}$"
    ],
    "correctAnswer": "$-7 + 5\\sqrt{3}$",
    "hint": "Complete the square: add 49 to both sides of $w^2 + 14w = 26$.",
    "explanation": "Complete the square: $(w + 7)^2 = 75$, so $w = -7 \\pm \\sqrt{75} = -7 \\pm 5\\sqrt{3}$.",
    "origin": "book"
  },
  {
    "id": "ch09-12",
    "chapter": 9,
    "skill": "The quadratic formula",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "$\\displaystyle 3x^2 - 12x - 5 = 0$\nOne of the equation's solutions equals $\\dfrac{12 - \\sqrt{k}}{6}$ for a constant $k$. Find $k$.",
    "correctAnswer": "204",
    "hint": "In the quadratic formula, $k$ is the discriminant $b^2 - 4ac$.",
    "explanation": "$x = \\tfrac{12 \\pm \\sqrt{144 + 60}}{6} = \\tfrac{12 \\pm \\sqrt{204}}{6}$.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-13",
    "chapter": 9,
    "skill": "Sum of solutions",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\displaystyle x(x + 2) - 45 = 4x(x - 6)$\nWhat is the sum of the solutions to the given equation?",
    "correctAnswer": "26/3",
    "hint": "Write the equation in standard form; the sum of the solutions is $-\\dfrac{b}{a}$.",
    "explanation": "$x^2 + 2x - 45 = 4x^2 - 24x$ gives $3x^2 - 26x + 45 = 0$. Sum of solutions: $-\\tfrac{b}{a} = \\tfrac{26}{3}$. Enter 26/3, 8.666, or 8.667.",
    "origin": "book"
  },
  {
    "id": "ch09-14",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\displaystyle x^2 - 22x + c = 0$\nFor the constant $c$, the equation shown has no real solutions exactly when $c > n$. What is $n$?",
    "correctAnswer": "121",
    "hint": "No real solutions means the discriminant is negative.",
    "explanation": "No real solutions when $b^2 - 4ac < 0$: $(-22)^2 - 4(1)(c) = 484 - 4c < 0$, so $c > 121$. Therefore $n = 121$.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-15",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle 4x^2 + 12x + 15 = 0$\nHow many different real numbers $x$ satisfy the equation?",
    "options": [
      "Exactly one",
      "Exactly two",
      "Infinitely many",
      "Zero"
    ],
    "correctAnswer": "Zero",
    "hint": "Compute the discriminant $b^2 - 4ac$ and check its sign.",
    "explanation": "$b^2 - 4ac = 144 - 4(4)(15) = 144 - 240 = -96 < 0$, so no real number satisfies the equation.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-16",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle -4x^2 + 24x + c = 0$\nIf the equation shown has exactly one real solution, what is the constant $c$?",
    "options": [
      "$6$",
      "$0$",
      "$-36$",
      "$-144$"
    ],
    "correctAnswer": "$-36$",
    "hint": "Exactly one solution means the discriminant equals 0.",
    "explanation": "$b^2 - 4ac = 24^2 - 4(-4)(c) = 576 + 16c = 0$, so $c = -36$.\nWhy the other choices are wrong: D uses $576 + 4c = 0$, dropping the factor $-4$ from $a$; B gives two solutions, $x = 0$ and $x = 6$; A confuses $c$ with the solution $x = 3$ doubled.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-17",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\displaystyle -x^2 + bx - 441 = 0$\nFor a positive integer $b$, the equation shown has no real solutions. What is the largest value $b$ can have?",
    "correctAnswer": "41",
    "hint": "Write the discriminant in terms of $b$ and require it to be negative.",
    "explanation": "$b^2 - 4(-1)(-441) = b^2 - 1{,}764 < 0$, so $b^2 < 1{,}764 = 42^2$ and $b < 42$. The largest positive integer is 41.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-18",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which quadratic equation has no real solutions?",
    "options": [
      "$x^2 + 12x - 36 = 0$",
      "$x^2 - 12x + 36 = 0$",
      "$4x^2 - 12x - 36 = 0$",
      "$4x^2 - 12x + 36 = 0$"
    ],
    "correctAnswer": "$4x^2 - 12x + 36 = 0$",
    "hint": "Compute $b^2 - 4ac$ for each choice and look for a negative value.",
    "explanation": "D: $144 - 576 < 0$. B has exactly one solution; A and C have two.",
    "origin": "book"
  },
  {
    "id": "ch09-19",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle x^2 = -625$\nHow many different real numbers $x$ satisfy the equation?",
    "options": [
      "Exactly one",
      "Exactly two",
      "Infinitely many",
      "Zero"
    ],
    "correctAnswer": "Zero",
    "hint": "Can the square of a real number be negative?",
    "explanation": "A real square is never negative.",
    "origin": "rewritten"
  },
  {
    "id": "ch09-20",
    "chapter": 9,
    "skill": "The discriminant",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\displaystyle x(kx - 30) = -25$\nThe equation shown, where $k$ is an integer, has no real solution. What is the smallest possible value of $k$?",
    "correctAnswer": "10",
    "hint": "Rewrite as $kx^2 - 30x + 25 = 0$ and require the discriminant to be negative.",
    "explanation": "$kx^2 - 30x + 25 = 0$ has no real solution when $(-30)^2 - 4(k)(25) = 900 - 100k < 0$, so $k > 9$. The smallest integer is 10. (If $k = 0$ the equation is linear and has a solution, so that case does not apply.)",
    "origin": "rewritten"
  },
  {
    "id": "ch09-21",
    "chapter": 9,
    "skill": "Quadratic word problems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The product of two positive integers is 480. If the first integer is 4 greater than 3 times the second integer, what is the smaller of the two integers?",
    "options": [
      "$4$",
      "$12$",
      "$40$",
      "$120$"
    ],
    "correctAnswer": "$12$",
    "hint": "If the smaller integer is $s$, the other is $3s + 4$. Their product is 480.",
    "explanation": "$s(3s + 4) = 480$ gives $3s^2 + 4s - 480 = 0$, or $(s - 12)(3s + 40) = 0$. So $s = 12$.\nWhy the other choices are wrong: C is the larger integer.",
    "origin": "book"
  },
  {
    "id": "ch09-22",
    "chapter": 9,
    "skill": "Quadratic word problems",
    "satSkill": "nonlinear-equations",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "A rectangular patio covers 216 square feet. Its length is 5 feet shorter than four times its width. How wide, in feet, is the patio?",
    "correctAnswer": "8",
    "hint": "With width $w$, the length is $4w - 5$. Set the area $w(4w - 5)$ equal to 216.",
    "explanation": "$w(4w - 5) = 216$ gives $4w^2 - 5w - 216 = 0$, or $(w - 8)(4w + 27) = 0$. So $w = 8$.",
    "origin": "rewritten"
  }
];
