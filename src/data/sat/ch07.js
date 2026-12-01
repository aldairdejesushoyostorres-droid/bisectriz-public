// Chapter 7: Linear Inequalities (Algebra)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch07-01",
    "chapter": 7,
    "skill": "Writing inequalities",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The total cost, in dollars, to rent a bicycle consists of a \\$15 service fee and a \\$6 per hour rental fee. A person rents a bicycle for $t$ hours and intends to spend a maximum of \\$60 to rent it. Which inequality represents this situation?",
    "options": [
      "$6t \\le 60$",
      "$6 + 15t \\le 60$",
      "$15t \\le 60$",
      "$15 + 6t \\le 60$"
    ],
    "correctAnswer": "$15 + 6t \\le 60$",
    "hint": "The \\$15 is paid once; the \\$6 is paid every hour. “Maximum” means $\\le$.",
    "explanation": "Fee plus hourly cost, at most 60: $15 + 6t \\le 60$.\nWhy the other choices are wrong: B swaps the fee and the rate; A forgets the fee.",
    "origin": "book"
  },
  {
    "id": "ch07-02",
    "chapter": 7,
    "skill": "Writing inequalities",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The maximum value of $y$ is 9 more than 4 times another number $m$. Which inequality shows the possible values of $y$?",
    "options": [
      "$y \\le 4m + 9$",
      "$y \\ge 4m + 9$",
      "$y \\le 4m - 9$",
      "$y \\ge 4m - 9$"
    ],
    "correctAnswer": "$y \\le 4m + 9$",
    "hint": "A maximum is an upper limit: $y$ can be equal to it or below it.",
    "explanation": "“Maximum value” means $y$ can be no greater than $4m + 9$.\nWhy the other choices are wrong: B reverses the direction: a maximum is an upper bound.",
    "origin": "book"
  },
  {
    "id": "ch07-03",
    "chapter": 7,
    "skill": "Writing inequalities",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "On a certain day, the lowest temperature recorded in a city was 12$^\\circ$C, and the highest temperature recorded was 27$^\\circ$C. Which inequality is true for all values of $T$, where $T$ represents a temperature, in degrees Celsius, recorded in the city that day?",
    "options": [
      "$T \\ge 39$",
      "$T \\ge 27$",
      "$0 \\le T \\le 12$",
      "$12 \\le T \\le 27$"
    ],
    "correctAnswer": "$12 \\le T \\le 27$",
    "hint": "Every temperature that day was between the lowest and the highest.",
    "explanation": "Every recorded temperature is between the lowest and the highest.",
    "origin": "book"
  },
  {
    "id": "ch07-04",
    "chapter": 7,
    "skill": "Writing inequalities",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "During a training run, a runner's heart rate varied between 120 beats per minute and 145 beats per minute. Which inequality best represents this situation, where $h$ is the runner's heart rate, in beats per minute, during the run?",
    "options": [
      "$h \\le 25$",
      "$h \\le 120$",
      "$h \\le 145$",
      "$120 \\le h \\le 145$"
    ],
    "correctAnswer": "$120 \\le h \\le 145$",
    "hint": "“Between” needs both a lower and an upper bound.",
    "explanation": "“Between” gives a compound inequality with both bounds.\nWhy the other choices are wrong: A is the width of the range.",
    "origin": "book"
  },
  {
    "id": "ch07-05",
    "chapter": 7,
    "skill": "Writing inequalities",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Four consecutive even integers are listed in increasing order, and the smallest is $x$. Five times the third integer is at least 14 more than the sum of the second and fourth integers. Which inequality represents this situation?",
    "options": [
      "$5(x + 4) \\ge (x + 2) + (x + 6) + 14$",
      "$5(x + 4) \\le (x + 2) + (x + 6) + 14$",
      "$5(x + 2) \\ge (x + 1) + (x + 3) + 14$",
      "$5(x + 2) \\le (x + 1) + (x + 3) + 14$"
    ],
    "correctAnswer": "$5(x + 4) \\ge (x + 2) + (x + 6) + 14$",
    "hint": "Consecutive even integers go up by 2: $x$, $x + 2$, $x + 4$, $x + 6$. “At least” means $\\ge$.",
    "explanation": "Consecutive even integers: $x, x + 2, x + 4, x + 6$. “At least 14 more than” means $\\ge$ the sum plus 14.\nWhy the other choices are wrong: C and D step by 1 instead of 2; B reverses “at least.”",
    "origin": "rewritten"
  },
  {
    "id": "ch07-06",
    "chapter": 7,
    "skill": "Word problems: greatest and least values",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "A club is planning a banquet. It costs the club a onetime fee of \\$48 to rent a hall and \\$12.50 per guest. The club has a budget of \\$400. What is the greatest number of guests possible without exceeding the budget?",
    "correctAnswer": "28",
    "hint": "Write $48 + 12.50g \\le 400$. The number of guests must be a whole number.",
    "explanation": "$48 + 12.5g \\le 400$, so $g \\le 28.16$. The greatest whole number of guests is 28.",
    "origin": "book"
  },
  {
    "id": "ch07-07",
    "chapter": 7,
    "skill": "Word problems: greatest and least values",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A pickup truck can carry a load if the combined weight of the driver and the cargo is no more than 1,800 pounds. What is the maximum number of 45-pound bags of soil the truck can carry with a driver who weighs 180 pounds?",
    "options": [
      "$36$",
      "$37$",
      "$40$",
      "$41$"
    ],
    "correctAnswer": "$36$",
    "hint": "The driver's weight counts toward the 1,800 pounds too.",
    "explanation": "$180 + 45b \\le 1{,}800$, so $b \\le 36$.\nWhy the other choices are wrong: C ignores the driver's weight.",
    "origin": "book"
  },
  {
    "id": "ch07-08",
    "chapter": 7,
    "skill": "Word problems: greatest and least values",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Lucia set a goal to cycle at least 30 kilometers every day to prepare for a race. On a certain day, she plans to cycle at an average speed of 12 kilometers per hour. What is the minimum number of hours Lucia must cycle on that day to meet her goal?",
    "options": [
      "$2.5$",
      "$12$",
      "$18$",
      "$42$"
    ],
    "correctAnswer": "$2.5$",
    "hint": "Distance is speed times time: $12h \\ge 30$.",
    "explanation": "$12h \\ge 30$, so $h \\ge 2.5$.\nWhy the other choices are wrong: C subtracts and D adds the two numbers.",
    "origin": "book"
  },
  {
    "id": "ch07-09",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}y &> 20\\\\ 3x + y &< 11\\end{aligned}$\nThe point $(x, 41)$ is a solution to the system of inequalities in the $xy$-plane. Which of the following could be the value of $x$?",
    "options": [
      "$-11$",
      "$-10$",
      "$10$",
      "$11$"
    ],
    "correctAnswer": "$-11$",
    "hint": "Substitute $y = 41$ into the second inequality and solve for $x$.",
    "explanation": "With $y = 41$: $3x + 41 < 11$, so $x < -10$. Only $-11$ works.\nWhy the other choices are wrong: B gives $3x + y = 11$ exactly, which is not less than 11.",
    "origin": "book"
  },
  {
    "id": "ch07-10",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}y &\\le x + 5\\\\ y &\\ge -3x - 2\\end{aligned}$\nWhich point $(x, y)$ satisfies both inequalities?",
    "options": [
      "$(-12, 0)$",
      "$(0, -12)$",
      "$(0, 12)$",
      "$(12, 0)$"
    ],
    "correctAnswer": "$(12, 0)$",
    "hint": "Test each point in both inequalities. One failure rules a point out.",
    "explanation": "$(12, 0)$: $0 \\le 17$ and $0 \\ge -38$. Each other point fails one inequality.",
    "origin": "rewritten"
  },
  {
    "id": "ch07-11",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The point $(-6, 3)$ in the $xy$-plane is a solution to which of the following systems of inequalities?",
    "options": [
      "$x > 0$ and $y > 0$",
      "$x > 0$ and $y < 0$",
      "$x < 0$ and $y > 0$",
      "$x < 0$ and $y < 0$"
    ],
    "correctAnswer": "$x < 0$ and $y > 0$",
    "hint": "Check the sign of each coordinate.",
    "explanation": "$x = -6 < 0$ and $y = 3 > 0$.",
    "origin": "book"
  },
  {
    "id": "ch07-12",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle 3x - y > 620$\nIn which table does every pair $(x, y)$ satisfy the inequality?",
    "options": [
      "$\\begin{array}{c|ccc} x & 206 & 207 & 208 \\\\ \\hline y & 0 & -2 & -4 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 206 & 208 & 207 \\\\ \\hline y & 0 & -2 & -4 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 208 & 206 & 207 \\\\ \\hline y & 0 & -2 & -4 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 208 & 207 & 206 \\\\ \\hline y & 0 & -2 & -4 \\end{array}$"
    ],
    "correctAnswer": "$\\begin{array}{c|ccc} x & 208 & 207 & 206 \\\\ \\hline y & 0 & -2 & -4 \\end{array}$",
    "hint": "Compute $3x - y$ for each column. All three results must be strictly greater than 620.",
    "explanation": "Values of $3x - y$ for D: $624, 623, 622$, all greater than 620.\nWhy the other choices are wrong: A and B start with $3(206) - 0 = 618$; C has $3(206) + 2 = 620$, which is not greater than 620.",
    "origin": "rewritten"
  },
  {
    "id": "ch07-13",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle y > 3x + 5$\nIn which table does every pair $(x, y)$ satisfy the inequality?",
    "options": [
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 11 & 17 & 23 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 6 & 12 & 18 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 12 & 18 & 24 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 12 & 17 & 24 \\end{array}$"
    ],
    "correctAnswer": "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 12 & 18 & 24 \\end{array}$",
    "hint": "Compute $3x + 5$ for $x = 2, 4, 6$. Each $y$ must be strictly greater.",
    "explanation": "$3x + 5$ gives $11, 17, 23$; C exceeds each by 1.\nWhy the other choices are wrong: A gives equality, which does not satisfy $>$; D fails at $x = 4$.",
    "origin": "rewritten"
  },
  {
    "id": "ch07-14",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{aligned}y &< x\\\\ x &< 15\\end{aligned}$\nIn which table does every pair $(x, y)$ satisfy both inequalities?",
    "options": [
      "$\\begin{array}{c|ccc} x & 12 & 13 & 14 \\\\ \\hline y & 11 & 12 & 13 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 12 & 13 & 14 \\\\ \\hline y & 13 & 14 & 15 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 16 & 17 & 18 \\\\ \\hline y & 15 & 16 & 17 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 16 & 17 & 18 \\\\ \\hline y & 17 & 18 & 19 \\end{array}$"
    ],
    "correctAnswer": "$\\begin{array}{c|ccc} x & 12 & 13 & 14 \\\\ \\hline y & 11 & 12 & 13 \\end{array}$",
    "hint": "Check $x < 15$ first; then check that each $y$ is less than its $x$.",
    "explanation": "A has $x < 15$ and $y < x$ in every row.\nWhy the other choices are wrong: C satisfies $y < x$ but not $x < 15$.",
    "origin": "rewritten"
  },
  {
    "id": "ch07-15",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle y > 11x - 14$\nIn which table does every pair $(x, y)$ satisfy the inequality?",
    "options": [
      "$\\begin{array}{c|ccc} x & 2 & 4 & 7 \\\\ \\hline y & 10 & 30 & 65 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 7 \\\\ \\hline y & 10 & 31 & 65 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 7 \\\\ \\hline y & 8 & 31 & 63 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 7 \\\\ \\hline y & 10 & 29 & 70 \\end{array}$"
    ],
    "correctAnswer": "$\\begin{array}{c|ccc} x & 2 & 4 & 7 \\\\ \\hline y & 10 & 31 & 65 \\end{array}$",
    "hint": "Compute $11x - 14$ for $x = 2, 4, 7$. Equal is not enough; each $y$ must be greater.",
    "explanation": "$11x - 14$ gives $8, 30, 63$; B is above all three.\nWhy the other choices are wrong: A and C contain equalities; D fails at $x = 4$.",
    "origin": "rewritten"
  },
  {
    "id": "ch07-16",
    "chapter": 7,
    "skill": "Testing points and tables",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle y < 4x + 7$\nIn which table does every pair $(x, y)$ satisfy the inequality?",
    "options": [
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 14 & 22 & 30 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 14 & 23 & 30 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 16 & 22 & 30 \\end{array}$",
      "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 15 & 23 & 31 \\end{array}$"
    ],
    "correctAnswer": "$\\begin{array}{c|ccc} x & 2 & 4 & 6 \\\\ \\hline y & 14 & 22 & 30 \\end{array}$",
    "hint": "Compute $4x + 7$ for $x = 2, 4, 6$. Each $y$ must be strictly smaller.",
    "explanation": "$4x + 7$ gives $15, 23, 31$; A is below all three.\nWhy the other choices are wrong: D is exactly on the line.",
    "origin": "rewritten"
  },
  {
    "id": "ch07-17",
    "chapter": 7,
    "skill": "Systems of inequalities in context",
    "satSkill": "linear-inequalities",
    "category": "Algebra",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "An art teacher budgets \\$1,500 to purchase sketchbooks. The teacher must purchase a minimum of 150 sketchbooks to receive a school discount. If small sketchbooks cost \\$5.40 each and large sketchbooks cost \\$12.60 each, what is the maximum number of large sketchbooks the teacher can purchase to stay within the budget and receive the discount?",
    "correctAnswer": "95",
    "hint": "To fit the most large sketchbooks, buy as few small ones as the 150 minimum allows.",
    "explanation": "Buy as few small sketchbooks as allowed: $150 - L$. Then $5.40(150 - L) + 12.60L \\le 1{,}500$, so $810 + 7.2L \\le 1{,}500$ and $L \\le 95.8$. The maximum is 95.",
    "origin": "book"
  }
];
