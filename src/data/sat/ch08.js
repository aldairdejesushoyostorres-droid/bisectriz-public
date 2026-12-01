// Chapter 8: Equivalent Expressions (Advanced Math)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch08-01",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$(8x^3 + 5x) - (5x^3 - 4x)$",
    "options": [
      "$3x^3 + x$",
      "$13x^3 + 9x$",
      "$3x^3 + 9x$",
      "$13x^3 + x$"
    ],
    "correctAnswer": "$3x^3 + 9x$",
    "hint": "Distribute the minus sign to both terms in the second parentheses before combining.",
    "explanation": "Distribute the minus sign: $8x^3 + 5x - 5x^3 + 4x = 3x^3 + 9x$.\nWhy the other choices are wrong: A subtracts $4x$ instead of adding it.",
    "origin": "book"
  },
  {
    "id": "ch08-02",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$25w - (6w + 4w)$",
    "options": [
      "$15w$",
      "$19w$",
      "$23w$",
      "$35w$"
    ],
    "correctAnswer": "$15w$",
    "hint": "Combine the terms inside the parentheses first.",
    "explanation": "$25w - 10w = 15w$.\nWhy the other choices are wrong: C subtracts only $6w$ and then subtracts $4w$ with the wrong sign.",
    "origin": "book"
  },
  {
    "id": "ch08-03",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$14x^4 - 9x^4$",
    "options": [
      "$5x^4$",
      "$23x^4$",
      "$5x^8$",
      "$23x^8$"
    ],
    "correctAnswer": "$5x^4$",
    "hint": "Like terms: subtract the coefficients and keep the exponent.",
    "explanation": "Like terms: subtract the coefficients, keep the power.\nWhy the other choices are wrong: C adds the exponents.",
    "origin": "book"
  },
  {
    "id": "ch08-04",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$(6x^4 + 9) - (x^4 - 3)$",
    "options": [
      "$6x^4 + 6$",
      "$5x^4 + 12$",
      "$6x^4 + 12$",
      "$5x^4 + 6$"
    ],
    "correctAnswer": "$5x^4 + 12$",
    "hint": "Subtracting $(x^4 - 3)$ means subtracting $x^4$ and adding 3.",
    "explanation": "$6x^4 + 9 - x^4 + 3 = 5x^4 + 12$.\nWhy the other choices are wrong: D subtracts 3 instead of adding it.",
    "origin": "book"
  },
  {
    "id": "ch08-05",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$(x^2 + 7)^2 + (x - 4)(x + 4)$",
    "options": [
      "$x^4 + 15x^2 + 33$",
      "$x^4 + 15x^2 + 65$",
      "$x^4 + x^2 + 33$",
      "$x^4 + 8x^2 + 33$"
    ],
    "correctAnswer": "$x^4 + 15x^2 + 33$",
    "hint": "Expand $(x^2 + 7)^2$ carefully (it has a middle term), and use the difference of squares for the second product.",
    "explanation": "$(x^2 + 7)^2 = x^4 + 14x^2 + 49$ and $(x - 4)(x + 4) = x^2 - 16$. Sum: $x^4 + 15x^2 + 33$.\nWhy the other choices are wrong: C squares without the middle term $14x^2$; B uses $+16$.",
    "origin": "book"
  },
  {
    "id": "ch08-06",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$(4x^3 + 6x + 9) + (5x^3 + 2x^2 - 3)$",
    "options": [
      "$9x^6 + 2x^2 + 6x + 6$",
      "$9x^3 + 8x^2 + 6$",
      "$9x^6 + 2x^2 - 6x - 27$",
      "$9x^3 + 2x^2 + 6x + 6$"
    ],
    "correctAnswer": "$9x^3 + 2x^2 + 6x + 6$",
    "hint": "Combine only terms with the same power of $x$.",
    "explanation": "Combine only like terms.\nWhy the other choices are wrong: A adds exponents; B combines $2x^2$ and $6x$.",
    "origin": "book"
  },
  {
    "id": "ch08-07",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$(3x^2 - 2x + 7) + (x^2 + 5x - 4)$",
    "options": [
      "$3x^2 + 3x + 11$",
      "$3x^2 + 7x + 3$",
      "$4x^2 + 3x + 11$",
      "$4x^2 + 3x + 3$"
    ],
    "correctAnswer": "$4x^2 + 3x + 3$",
    "hint": "Add the $x^2$ terms, the $x$ terms, and the constants separately.",
    "explanation": "$4x^2 + 3x + 3$.",
    "origin": "book"
  },
  {
    "id": "ch08-08",
    "chapter": 8,
    "skill": "Polynomial operations",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$12(x + 13)$",
    "options": [
      "$12x + 25$",
      "$12x + 156$",
      "$12x + 1$",
      "$12x + 13$"
    ],
    "correctAnswer": "$12x + 156$",
    "hint": "Multiply 12 by both terms inside the parentheses.",
    "explanation": "Distribute to both terms: $12x + 156$.\nWhy the other choices are wrong: D multiplies only the $x$.",
    "origin": "book"
  },
  {
    "id": "ch08-09",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$9x^7y^3 + 18x^2y^3$",
    "options": [
      "$9x^2y^3(2x^5)$",
      "$9x^2y^3(x^5)$",
      "$9x^2y^3(x^5 + 2)$",
      "$9x^2y^3(x^7 + 2)$"
    ],
    "correctAnswer": "$9x^2y^3(x^5 + 2)$",
    "hint": "Factor out $9x^2y^3$ and divide each term by it.",
    "explanation": "GCF $9x^2y^3$; the quotients are $x^5$ and $2$.\nWhy the other choices are wrong: D divides $x^7$ by $x^2$ incorrectly.",
    "origin": "book"
  },
  {
    "id": "ch08-10",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "The polynomial $2x^3 + 26x^2 + 84x$ has $x + b$ as a factor for two different positive constants $b$. What is the smaller of these values of $b$?",
    "correctAnswer": "6",
    "hint": "Factor out the greatest common factor first, then factor the quadratic that remains.",
    "explanation": "$2x^3 + 26x^2 + 84x = 2x(x^2 + 13x + 42) = 2x(x + 6)(x + 7)$. The factors of the form $x + b$ with $b > 0$ are $x + 6$ and $x + 7$, so the smaller value is 6.",
    "origin": "rewritten"
  },
  {
    "id": "ch08-11",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$7x^2 + 4x$",
    "options": [
      "$x(7x + 4)$",
      "$4x(7x + 1)$",
      "$7x(x + 4)$",
      "$x^2(7x + 4)$"
    ],
    "correctAnswer": "$x(7x + 4)$",
    "hint": "What do $7x^2$ and $4x$ have in common?",
    "explanation": "Factor out $x$.",
    "origin": "book"
  },
  {
    "id": "ch08-12",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "For a constant $b$, the quadratic $6x^2 + bx - 35$ factors as $(hx + k)(x + j)$, where $h$, $k$, and $j$ are all integers. Which of the following must also be an integer?",
    "options": [
      "$\\dfrac{b}{h}$",
      "$\\dfrac{b}{k}$",
      "$\\dfrac{35}{h}$",
      "$\\dfrac{35}{k}$"
    ],
    "correctAnswer": "$\\dfrac{35}{k}$",
    "hint": "Expand $(hx + k)(x + j)$ and match the $x^2$ coefficient and the constant term.",
    "explanation": "Expanding gives $hx^2 + (hj + k)x + kj$, so $h = 6$ and $kj = -35$. Then $\\tfrac{35}{k} = -j$ is an integer.\nWhy the other choices are wrong: C: $\\tfrac{35}{6}$ is not an integer.",
    "origin": "rewritten"
  },
  {
    "id": "ch08-13",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$18x^4y^2 + 12xy$",
    "options": [
      "$6xy(3xy + 2)$",
      "$6xy(3x^3y + 2)$",
      "$12xy(3x^3y + 1)$",
      "$12xy(6x^3y + 1)$"
    ],
    "correctAnswer": "$6xy(3x^3y + 2)$",
    "hint": "The GCF of 18 and 12 is 6; the smallest powers are $x^1$ and $y^1$.",
    "explanation": "GCF $6xy$: $\\tfrac{18x^4y^2}{6xy} = 3x^3y$ and $\\tfrac{12xy}{6xy} = 2$.",
    "origin": "book"
  },
  {
    "id": "ch08-14",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$4x^6 - 7x^5 + 9x^4$",
    "options": [
      "$x^5(4x - 7)$",
      "$x^4(4x^2 - 7x + 9)$",
      "$9x^4(4x^2 - 7x + 1)$",
      "$5x^6 - 7x^5 + 9x^4 + 1$"
    ],
    "correctAnswer": "$x^4(4x^2 - 7x + 9)$",
    "hint": "The smallest power of $x$ in all three terms is $x^4$.",
    "explanation": "Factor out $x^4$ from all three terms.\nWhy the other choices are wrong: A drops the third term.",
    "origin": "book"
  },
  {
    "id": "ch08-15",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$17x^3 + 5x^2 + 11x$",
    "options": [
      "$17x(x^2 + 5x + 11)$",
      "$11x(17x^3 + 5x^2 + 1)$",
      "$x(17x^2 + 5x + 11)$",
      "$33(x^3 + x^2 + x)$"
    ],
    "correctAnswer": "$x(17x^2 + 5x + 11)$",
    "hint": "Every term has at least one factor of $x$.",
    "explanation": "Factor out $x$.",
    "origin": "book"
  },
  {
    "id": "ch08-16",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "The expression $84y^6 - 36y^5$ is equivalent to the following expression, where $r$ is a constant.\n$ry^5(7y - 3)$\nWhat is the value of $r$?",
    "correctAnswer": "12",
    "hint": "Expand $ry^5(7y - 3)$ and match the $y^6$ term.",
    "explanation": "$ry^5 \\cdot 7y = 84y^6$ gives $r = 12$.",
    "origin": "book"
  },
  {
    "id": "ch08-17",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The area $A$, in square meters, of a rectangular garden can be represented by the expression $x(x + 12)$, where $x$ is the width, in meters, of the garden. Which expression represents the length, in meters, of the garden?",
    "options": [
      "$x(x + 12)$",
      "$x$",
      "$12$",
      "$x + 12$"
    ],
    "correctAnswer": "$x + 12$",
    "hint": "Area is width times length, and the width is $x$.",
    "explanation": "Area $=$ width $\\times$ length, and the width is $x$.",
    "origin": "book"
  },
  {
    "id": "ch08-18",
    "chapter": 8,
    "skill": "Factoring",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Which of the following expressions has a factor of $x + 3b$, where $b$ is a positive integer constant?",
    "options": [
      "$2x^2 + 5x + 15b$",
      "$2x^2 + 30x + 15b$",
      "$2x^2 + 45x + 15b$",
      "$2x^2 + 53x + 15b$"
    ],
    "correctAnswer": "$2x^2 + 53x + 15b$",
    "hint": "If $x + 3b$ is a factor, the other factor must be $2x + 5$ (to make $2x^2$ and $15b$). Expand and compare middle terms.",
    "explanation": "The factor must be $(x + 3b)(2x + 5) = 2x^2 + (6b + 5)x + 15b$. Only $53 = 6b + 5$ gives a positive integer, $b = 8$.",
    "origin": "book"
  },
  {
    "id": "ch08-19",
    "chapter": 8,
    "skill": "Exponents and radicals",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to $a^{5/9}$, where $a > 0$?",
    "options": [
      "$\\sqrt[5]{a^9}$",
      "$\\sqrt[9]{a^5}$",
      "$\\dfrac{a^5}{9}$",
      "$9a^5$"
    ],
    "correctAnswer": "$\\sqrt[9]{a^5}$",
    "hint": "In a fractional exponent, the denominator is the index of the root.",
    "explanation": "$a^{m/n} = \\sqrt[n]{a^m}$: the denominator is the root.",
    "origin": "book"
  },
  {
    "id": "ch08-20",
    "chapter": 8,
    "skill": "Exponents and radicals",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression, where $a$, $b$, and $c$ are positive?\n$(a^3b^4c^{-2})(a^2bc^5)$",
    "options": [
      "$a^6b^4c^{-10}$",
      "$a^5b^5c^3$",
      "$a^5b^4c^3$",
      "$a^6b^4c^{-3}$"
    ],
    "correctAnswer": "$a^5b^5c^3$",
    "hint": "When multiplying powers of the same base, add the exponents. $b$ means $b^1$.",
    "explanation": "Add exponents: $a^{3+2}b^{4+1}c^{-2+5}$.\nWhy the other choices are wrong: A multiplies exponents; C forgets $b = b^1$.",
    "origin": "book"
  },
  {
    "id": "ch08-21",
    "chapter": 8,
    "skill": "Exponents and radicals",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "The expression $\\sqrt[4]{2^4x^{28}} \\cdot \\sqrt[3]{5^3x^6}$ is equivalent to $ax^b$, where $a$ and $b$ are positive constants and $x > 1$. What is the value of $a + b$?",
    "correctAnswer": "19",
    "hint": "Simplify each root on its own: $\\sqrt[4]{2^4x^{28}} = 2x^{28/4}$.",
    "explanation": "$\\sqrt[4]{2^4x^{28}} = 2x^7$ and $\\sqrt[3]{5^3x^6} = 5x^2$. Product: $10x^9$, so $a + b = 19$.",
    "origin": "book"
  },
  {
    "id": "ch08-22",
    "chapter": 8,
    "skill": "Exponents and radicals",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "If the following equation is true, what is the value of $5x$?\n$3\\sqrt{2x} = 18$",
    "options": [
      "$30$",
      "$60$",
      "$90$",
      "$180$"
    ],
    "correctAnswer": "$90$",
    "hint": "Divide by 3, then square both sides.",
    "explanation": "$\\sqrt{2x} = 6$, so $2x = 36$, $x = 18$, and $5x = 90$.\nWhy the other choices are wrong: A uses $x = 6$.",
    "origin": "book"
  },
  {
    "id": "ch08-23",
    "chapter": 8,
    "skill": "Exponents and radicals",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "If the following equation is true, what is the value of $c$?\n$\\sqrt{12c} = 2\\sqrt{21}$",
    "correctAnswer": "7",
    "hint": "Square both sides; remember $(2\\sqrt{21})^2 = 4 \\cdot 21$.",
    "explanation": "Square both sides: $12c = 4 \\cdot 21 = 84$, so $c = 7$.",
    "origin": "book"
  },
  {
    "id": "ch08-24",
    "chapter": 8,
    "skill": "Exponents and radicals",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression, where $h > 0$ and $q > 0$?\n$\\dfrac{h^{12}q^5}{h^4q^{15}}$",
    "options": [
      "$\\dfrac{h^8}{q^{10}}$",
      "$\\dfrac{h^3}{q^3}$",
      "$h^8q^{10}$",
      "$h^3q^3$"
    ],
    "correctAnswer": "$\\dfrac{h^8}{q^{10}}$",
    "hint": "When dividing powers of the same base, subtract the exponents.",
    "explanation": "Subtract exponents: $h^{8}q^{-10}$.\nWhy the other choices are wrong: B divides the exponents.",
    "origin": "book"
  },
  {
    "id": "ch08-25",
    "chapter": 8,
    "skill": "Rational expressions",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression, where $x > 4$?\n$\\dfrac{5x(x - 4) - 2(x - 4)}{3x - 12}$",
    "options": [
      "$\\dfrac{x - 4}{3}$",
      "$\\dfrac{5x - 2}{3}$",
      "$\\dfrac{5x^2 - 2x - 8}{3x - 12}$",
      "$\\dfrac{5x^2 - 22x - 8}{3x - 12}$"
    ],
    "correctAnswer": "$\\dfrac{5x - 2}{3}$",
    "hint": "Factor $x - 4$ out of the numerator and 3 out of the denominator.",
    "explanation": "Numerator $(x - 4)(5x - 2)$; denominator $3(x - 4)$. Cancel $x - 4$.\nWhy the other choices are wrong: D expands with a sign error: the constant should be $+8$.",
    "origin": "book"
  },
  {
    "id": "ch08-26",
    "chapter": 8,
    "skill": "Rational expressions",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression?\n$\\dfrac{y + 10}{x - 6} + \\dfrac{y(x - 6)}{x^2y - 6xy}$",
    "options": [
      "$\\dfrac{xy + y + 10}{x^3y - 12x^2y + 36xy}$",
      "$\\dfrac{xy + 11y + 10}{x^2y - 6xy + x - 6}$",
      "$\\dfrac{xy^2 + 11xy - 6y}{x^2y - 6xy}$",
      "$\\dfrac{xy^2 + 11xy - 6y}{x^3y - 12x^2y + 36xy}$"
    ],
    "correctAnswer": "$\\dfrac{xy^2 + 11xy - 6y}{x^2y - 6xy}$",
    "hint": "Simplify the second fraction first: $x^2y - 6xy = xy(x - 6)$.",
    "explanation": "The common denominator is $x^2y - 6xy = xy(x - 6)$. First fraction: $\\tfrac{xy(y + 10)}{xy(x - 6)}$. Sum of numerators: $xy^2 + 10xy + xy - 6y = xy^2 + 11xy - 6y$.\nWhy the other choices are wrong: A and B add numerators and denominators separately.",
    "origin": "book"
  },
  {
    "id": "ch08-27",
    "chapter": 8,
    "skill": "Rational expressions",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "If $\\dfrac{x}{6} = 4$, what is the value of $\\dfrac{6}{x}$?",
    "correctAnswer": "0.25",
    "hint": "$\\dfrac{6}{x}$ is the reciprocal of $\\dfrac{x}{6}$.",
    "explanation": "$\\tfrac{6}{x}$ is the reciprocal of $\\tfrac{x}{6}$: $\\tfrac14$. Enter 1/4 or .25.",
    "origin": "book"
  },
  {
    "id": "ch08-28",
    "chapter": 8,
    "skill": "Rational expressions",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which expression is equivalent to the following expression, where $k > 0$?\n$\\dfrac{30a}{k} + 30ak$",
    "options": [
      "$\\dfrac{60a}{k}$",
      "$\\dfrac{60ak^2}{k}$",
      "$\\dfrac{30a(k + 1)}{k}$",
      "$\\dfrac{30a(k^2 + 1)}{k}$"
    ],
    "correctAnswer": "$\\dfrac{30a(k^2 + 1)}{k}$",
    "hint": "Write $30ak$ as a fraction with denominator $k$, then add.",
    "explanation": "$\\dfrac{30a}{k} + \\dfrac{30ak^2}{k} = \\dfrac{30a(1 + k^2)}{k}$.\nWhy the other choices are wrong: C writes $30ak$ as $\\tfrac{30ak}{k}$ instead of $\\tfrac{30ak^2}{k}$; A and B add the terms as if they were like terms.",
    "origin": "book"
  },
  {
    "id": "ch08-29",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle \\dfrac{1}{5b} = \\dfrac{13x}{y}$\nThe given equation relates the positive numbers $b$, $x$, and $y$. Which equation correctly expresses $x$ in terms of $b$ and $y$?",
    "options": [
      "$x = \\dfrac{5by}{13}$",
      "$x = y - 65b$",
      "$x = \\dfrac{y}{65b}$",
      "$x = 65by$"
    ],
    "correctAnswer": "$x = \\dfrac{y}{65b}$",
    "hint": "Cross-multiply, then divide to isolate $x$.",
    "explanation": "Cross-multiply: $y = 65bx$, so $x = \\tfrac{y}{65b}$.",
    "origin": "book"
  },
  {
    "id": "ch08-30",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle 9j + 4k = m$\nThe given equation relates the numbers $j$, $k$, and $m$. Which equation correctly expresses $k$ in terms of $j$ and $m$?",
    "options": [
      "$k = \\dfrac{m - 9j}{4}$",
      "$k = \\dfrac{1}{4}m - 9j$",
      "$k = \\dfrac{(9 - j)m}{4}$",
      "$k = 4m - 9j$"
    ],
    "correctAnswer": "$k = \\dfrac{m - 9j}{4}$",
    "hint": "Subtract $9j$ from both sides, then divide the whole right side by 4.",
    "explanation": "$4k = m - 9j$; divide the whole right side by 4.\nWhy the other choices are wrong: B divides only $m$ by 4.",
    "origin": "book"
  },
  {
    "id": "ch08-31",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle \\dfrac{12x}{4y} = 3w + 15$\nThe given equation relates the distinct positive real numbers $w$, $x$, and $y$. Which equation correctly expresses $w$ in terms of $x$ and $y$?",
    "options": [
      "$w = \\dfrac{x}{y} - 5$",
      "$w = \\dfrac{3x}{y} - 15$",
      "$w = \\dfrac{x}{y} - 15$",
      "$w = \\dfrac{3x}{4y} - 5$"
    ],
    "correctAnswer": "$w = \\dfrac{x}{y} - 5$",
    "hint": "Simplify $\\dfrac{12x}{4y}$ first, then divide every term by 3.",
    "explanation": "$\\tfrac{3x}{y} = 3w + 15$; divide by 3: $\\tfrac{x}{y} = w + 5$.\nWhy the other choices are wrong: C divides only the first term by 3.",
    "origin": "book"
  },
  {
    "id": "ch08-32",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle P = N(23 - C)$\nThe given equation relates the positive numbers $P$, $N$, and $C$. Which equation correctly expresses $C$ in terms of $P$ and $N$?",
    "options": [
      "$C = \\dfrac{23 + P}{N}$",
      "$C = \\dfrac{23 - P}{N}$",
      "$C = 23 + \\dfrac{P}{N}$",
      "$C = 23 - \\dfrac{P}{N}$"
    ],
    "correctAnswer": "$C = 23 - \\dfrac{P}{N}$",
    "hint": "Divide both sides by $N$, then solve for $C$.",
    "explanation": "$\\tfrac{P}{N} = 23 - C$, so $C = 23 - \\tfrac{P}{N}$.",
    "origin": "book"
  },
  {
    "id": "ch08-33",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle \\dfrac{15}{n} - \\dfrac{3}{t} = -\\dfrac{3}{w}$\nThe given equation relates the variables $n$, $t$, and $w$, where $n > 0$, $t > 0$, and $w > t$. Which expression is equivalent to $n$?",
    "options": [
      "$15tw$",
      "$5(t - w)$",
      "$\\dfrac{w - t}{5tw}$",
      "$\\dfrac{5tw}{w - t}$"
    ],
    "correctAnswer": "$\\dfrac{5tw}{w - t}$",
    "hint": "Move the $t$ term to the right, combine into one fraction, then take reciprocals.",
    "explanation": "$\\tfrac{15}{n} = \\tfrac{3}{t} - \\tfrac{3}{w} = \\tfrac{3(w - t)}{tw}$. Take reciprocals: $\\tfrac{n}{15} = \\tfrac{tw}{3(w - t)}$, so $n = \\tfrac{5tw}{w - t}$.\nWhy the other choices are wrong: C forgets to take the reciprocal.",
    "origin": "book"
  },
  {
    "id": "ch08-34",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle p = \\dfrac{k}{3j + 7}$\nThe given equation relates the distinct positive numbers $p$, $k$, and $j$. Which equation correctly expresses $3j + 7$ in terms of $p$ and $k$?",
    "options": [
      "$3j + 7 = \\dfrac{k}{p}$",
      "$3j + 7 = kp$",
      "$3j + 7 = k - p$",
      "$3j + 7 = \\dfrac{p}{k}$"
    ],
    "correctAnswer": "$3j + 7 = \\dfrac{k}{p}$",
    "hint": "Solve for the whole expression $3j + 7$; you never need $j$ by itself.",
    "explanation": "Multiply by $3j + 7$ and divide by $p$. Solve for the whole expression, not for $j$.",
    "origin": "book"
  },
  {
    "id": "ch08-35",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle y - 43 = rx$\nThe given equation relates the positive numbers $r$, $x$, and $y$. Which equation correctly expresses $y$ in terms of $r$ and $x$?",
    "options": [
      "$y = 43x + r$",
      "$y = rx + 43$",
      "$y = 43rx$",
      "$y = \\dfrac{rx}{43}$"
    ],
    "correctAnswer": "$y = rx + 43$",
    "hint": "Add 43 to both sides.",
    "explanation": "Add 43 to both sides.",
    "origin": "book"
  },
  {
    "id": "ch08-36",
    "chapter": 8,
    "skill": "Rearranging formulas",
    "satSkill": "equivalent-expressions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle 9m = 4(n + p)$\nThe given equation relates the positive numbers $m$, $n$, and $p$. Which equation correctly gives $m$ in terms of $n$ and $p$?",
    "options": [
      "$m = \\dfrac{4(n + p)}{9}$",
      "$m = 4(n + p)$",
      "$m = 4(n + p) - 9$",
      "$m = 4 - n - p - 9$"
    ],
    "correctAnswer": "$m = \\dfrac{4(n + p)}{9}$",
    "hint": "Divide both sides by 9.",
    "explanation": "Divide both sides by 9.\nWhy the other choices are wrong: C subtracts 9 instead of dividing.",
    "origin": "book"
  }
];
