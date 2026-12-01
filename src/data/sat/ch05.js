// Chapter 5: Linear Equations in Two Variables (Algebra)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch05-01",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A science test is worth exactly 90 points. It has only 2-point questions and 5-point questions. If $x$ is the number of 2-point questions and $y$ is the number of 5-point questions, which equation must be true?",
    "options": [
      "$7xy = 90$",
      "$7(x + y) = 90$",
      "$5x + 2y = 90$",
      "$2x + 5y = 90$"
    ],
    "correctAnswer": "$2x + 5y = 90$",
    "hint": "Each 2-point question adds 2 points, so $x$ of them add $2x$ points.",
    "explanation": "Points from 2-point questions: $2x$; from 5-point questions: $5y$. Total: $2x + 5y = 90$.\nWhy the other choices are wrong: C swaps the point values; B treats every question as worth 7.",
    "origin": "rewritten"
  },
  {
    "id": "ch05-02",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Nia bikes at a speed of 12 miles per hour and walks at a speed of 4 miles per hour. She bikes for $b$ hours and walks for $w$ hours for a combined total of 30 miles. Which equation represents this situation?",
    "options": [
      "$12b + 4w = 30$",
      "$\\dfrac{b}{12} + \\dfrac{w}{4} = 30$",
      "$4b + 12w = 30$",
      "$16(b + w) = 30$"
    ],
    "correctAnswer": "$12b + 4w = 30$",
    "hint": "Distance equals rate times time. Add the biking distance and the walking distance.",
    "explanation": "Distance $=$ rate $\\times$ time: $12b + 4w = 30$.\nWhy the other choices are wrong: B divides time by rate; C swaps the rates.",
    "origin": "book"
  },
  {
    "id": "ch05-03",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Rosa paid a total of \\$236 for a guitar by making a down payment of \\$44 plus $p$ monthly payments of \\$24 each. Which of the following equations represents this situation?",
    "options": [
      "$24p - 44 = 236$",
      "$44p - 24 = 236$",
      "$24p + 44 = 236$",
      "$44p + 24 = 236$"
    ],
    "correctAnswer": "$24p + 44 = 236$",
    "hint": "The down payment is paid once; the \\$24 is paid $p$ times.",
    "explanation": "Down payment plus $p$ payments of \\$24: $24p + 44 = 236$.\nWhy the other choices are wrong: D swaps the payment and the down payment.",
    "origin": "book"
  },
  {
    "id": "ch05-04",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle 3c + 6d = 120$\nThe given equation describes the relationship between the number of cats, $c$, and the number of dogs, $d$, that a pet hotel can board on a given day. If the hotel boards 15 dogs on a given day, how many cats can it board on this day?",
    "options": [
      "$0$",
      "$10$",
      "$15$",
      "$40$"
    ],
    "correctAnswer": "$10$",
    "hint": "Substitute $d = 15$ and solve for $c$.",
    "explanation": "$3c + 90 = 120$, so $c = 10$.\nWhy the other choices are wrong: D is $120 \\div 3$, ignoring the dogs.",
    "origin": "book"
  },
  {
    "id": "ch05-05",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle x + y = 525$\nThe equation represents the number of minutes a triathlete trained in a week, where $x$ is the number of minutes spent running and $y$ is the number of minutes spent cycling. If the triathlete spent 310 minutes running, how many minutes did the triathlete spend cycling?",
    "options": [
      "$215$",
      "$310$",
      "$525$",
      "$835$"
    ],
    "correctAnswer": "$215$",
    "hint": "Substitute $x = 310$ and solve for $y$.",
    "explanation": "$310 + y = 525$, so $y = 215$.",
    "origin": "book"
  },
  {
    "id": "ch05-06",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Maya bought a loaf of bread and some grapes. She paid \\$3 for the bread and \\$2.40 per pound for the grapes. If Maya paid a total of \\$10.20, which of the following equations can be used to find $p$, the number of pounds of grapes she bought? (Assume there is no sales tax.)",
    "options": [
      "$2.40p + 3 = 10.20$",
      "$2.40p - 3 = 10.20$",
      "$2.40 + 3p = 10.20$",
      "$2.40 - 3p = 10.20$"
    ],
    "correctAnswer": "$2.40p + 3 = 10.20$",
    "hint": "The grapes cost \\$2.40 for each of $p$ pounds; the bread is a single \\$3.",
    "explanation": "Cost of grapes $2.40p$ plus \\$3 for bread.\nWhy the other choices are wrong: C multiplies the bread's price by $p$.",
    "origin": "book"
  },
  {
    "id": "ch05-07",
    "chapter": 5,
    "skill": "Writing equations from context",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A radio show fills exactly 60 minutes with 1-minute ads and 4-minute music sets. If the show has $x$ ads and $y$ music sets, which equation shows how the time adds up?",
    "options": [
      "$5xy = 60$",
      "$5(x + y) = 60$",
      "$4x + y = 60$",
      "$x + 4y = 60$"
    ],
    "correctAnswer": "$x + 4y = 60$",
    "hint": "Multiply each count by its length in minutes, then add.",
    "explanation": "The ads take $1 \\cdot x$ minutes and the music sets take $4y$ minutes, so $x + 4y = 60$.\nWhy the other choices are wrong: C attaches the 4 to the ads; A and B treat every piece as 5 minutes long.",
    "origin": "rewritten"
  },
  {
    "id": "ch05-08",
    "chapter": 5,
    "skill": "Interpreting terms and coefficients",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A volunteer bird count covered a 4-square-kilometer park and a 27-square-kilometer neighborhood and found 5,380 birds in all. The total is modeled by the following equation.\n$4x + 27y = 5{,}380$\nWhat does $x$ stand for in the model?",
    "options": [
      "The average number of birds per square kilometer in the park",
      "The average number of birds per square kilometer in the residential area",
      "The total number of birds in the park",
      "The total number of birds in the residential area"
    ],
    "correctAnswer": "The average number of birds per square kilometer in the park",
    "hint": "$4x$ must be a number of birds, and 4 is an area. What must $x$ measure?",
    "explanation": "$x$ is multiplied by the park's area, 4, to give birds in the park, so $x$ is birds per square kilometer in the park.\nWhy the other choices are wrong: C describes $4x$, not $x$.",
    "origin": "rewritten"
  },
  {
    "id": "ch05-09",
    "chapter": 5,
    "skill": "Interpreting terms and coefficients",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "Last month a farm stand earned \\$1,245.30 selling small and large jars of honey, as modeled by $3.85x + 6.40y = 1{,}245.30$, where $x$ and $y$ are the numbers of small and large jars sold. Based on the model, how many dollars does one large jar cost?",
    "correctAnswer": "6.4",
    "hint": "The price of each large jar is the number multiplied by $y$.",
    "explanation": "The coefficient of $y$ is the price of a large jar: \\$6.40. Enter 6.4 or 6.40.",
    "origin": "rewritten"
  },
  {
    "id": "ch05-10",
    "chapter": 5,
    "skill": "Interpreting terms and coefficients",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A baker uses 3 cups of flour to make each loaf of bread. The relationship between the number of loaves the baker made, $x$, and the total amount of flour the baker purchased, $y$, in cups, is represented by the equation $y - 3x = 8$. What is the best interpretation of 8 in this context?",
    "options": [
      "The baker made 8 loaves.",
      "The baker purchased a total of 8 cups of flour.",
      "The baker used a total of 8 cups of flour to make the loaves.",
      "The baker purchased 8 cups more flour than was used to make the loaves."
    ],
    "correctAnswer": "The baker purchased 8 cups more flour than was used to make the loaves.",
    "hint": "$3x$ is the flour used. Rewrite as $y = 3x + 8$ and ask what is left over.",
    "explanation": "$y - 3x$ is flour purchased minus flour used, so 8 is the leftover amount.\nWhy the other choices are wrong: C describes $3x$.",
    "origin": "book"
  },
  {
    "id": "ch05-11",
    "chapter": 5,
    "skill": "Interpreting terms and coefficients",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "At a carnival, players can win bronze tokens and red tokens that are worth different numbers of points. One player won $B$ bronze tokens and $R$ red tokens worth a total of 900 points. The following equation represents this situation.\n$60B + 75R = 900$\nHow many more points is a red token worth than a bronze token?",
    "options": [
      "$825$",
      "$75$",
      "$60$",
      "$15$"
    ],
    "correctAnswer": "$15$",
    "hint": "The coefficients are the point values of each token.",
    "explanation": "A red token is worth 75 points and a bronze token 60: the difference is 15.",
    "origin": "book"
  },
  {
    "id": "ch05-12",
    "chapter": 5,
    "skill": "Interpreting terms and coefficients",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Rosa made 40 cups of lemonade. She then filled $x$ small pitchers and $y$ large pitchers with all the lemonade she made. The following equation represents this situation.\n$4x + 6y = 40$\nWhich is the best interpretation of $4x$ in this context?",
    "options": [
      "The number of small pitchers Rosa filled",
      "The number of large pitchers Rosa filled",
      "The total number of cups of lemonade in the large pitchers",
      "The total number of cups of lemonade in the small pitchers"
    ],
    "correctAnswer": "The total number of cups of lemonade in the small pitchers",
    "hint": "$x$ counts pitchers; 4 is the cups in each small pitcher. What does their product measure?",
    "explanation": "Each small pitcher holds 4 cups, so $4x$ is the lemonade in the small pitchers.\nWhy the other choices are wrong: A describes $x$ alone.",
    "origin": "book"
  },
  {
    "id": "ch05-13",
    "chapter": 5,
    "skill": "Graphs, tables, and intercepts",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The graph shows the relationship between the number of Brand A notebooks, $x$, and the number of Brand B notebooks, $y$, that Theo can buy with his budget. Which equation could represent this relationship?",
    "image": "/question-images/sat/ch05-13.svg",
    "options": [
      "$y = 6x + 10$",
      "$6x + 10y = 300$",
      "$y = 10x + 6$",
      "$10x + 6y = 300$"
    ],
    "correctAnswer": "$6x + 10y = 300$",
    "hint": "Read both intercepts from the graph and test them in each equation.",
    "explanation": "Intercepts $(50, 0)$ and $(0, 30)$. In $6x + 10y = 300$: $x = 0$ gives $y = 30$, and $y = 0$ gives $x = 50$.\nWhy the other choices are wrong: D gives intercepts $(30, 0)$ and $(0, 50)$, swapped; A and C have positive slopes.",
    "origin": "book"
  },
  {
    "id": "ch05-14",
    "chapter": 5,
    "skill": "Graphs, tables, and intercepts",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "The graph of the following equation is translated down 2 units in the $xy$-plane.\n$7x - 4y = 15$\nWhat is the $x$-coordinate of the $x$-intercept of the resulting graph?",
    "correctAnswer": "23/7",
    "hint": "Shifting down 2 subtracts 2 from every $y$-value. Write the new equation, then set $y = 0$.",
    "explanation": "Down 2 replaces $y$ with $y + 2$: $7x - 4(y + 2) = 15$. Set $y = 0$: $7x = 23$, so $x = \\tfrac{23}{7}$. Accept 23/7, 3.285, or 3.286.",
    "origin": "book"
  },
  {
    "id": "ch05-15",
    "chapter": 5,
    "skill": "Graphs, tables, and intercepts",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{array}{c|c} \\text{Number of buses} & \\text{Maximum number of riders} \\\\ \\hline 2 & 98 \\\\ 4 & 190 \\\\ 7 & 328 \\end{array}$\nThe table shows the linear relationship between the number of buses, $b$, in a school's fleet and the maximum number of riders, $p$, that the fleet can carry. Which equation represents the linear relationship between $b$ and $p$?",
    "options": [
      "$46b - p = -6$",
      "$46b - p = 6$",
      "$46p - b = -6$",
      "$46p - b = 6$"
    ],
    "correctAnswer": "$46b - p = -6$",
    "hint": "Find the slope from two rows, then the intercept, then rearrange.",
    "explanation": "Slope $\\tfrac{190 - 98}{2} = 46$; $p = 46b + 6$, so $46b - p = -6$.\nWhy the other choices are wrong: B has the sign of the constant reversed.",
    "origin": "book"
  },
  {
    "id": "ch05-16",
    "chapter": 5,
    "skill": "Graphs, tables, and intercepts",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\begin{array}{c|c} x & y \\\\ \\hline -3s & 20 \\\\ -s & 12 \\\\ 2s & 0 \\end{array}$\nEach row in the table is a point on the same line, where $s$ is a nonzero constant. Which equation describes the line?",
    "options": [
      "$sx + 4y = 8s$",
      "$4x + sy = 8s$",
      "$4x + sy = 8$",
      "$sx + 4y = 8$"
    ],
    "correctAnswer": "$4x + sy = 8s$",
    "hint": "The easiest test point is $(2s, 0)$. Which equations does it satisfy? Then check a second row.",
    "explanation": "Slope: $\\dfrac{12 - 20}{-s - (-3s)} = \\dfrac{-8}{2s} = -\\dfrac{4}{s}$. Using $(2s, 0)$: $0 = -\\dfrac{4}{s}(2s) + c$, so $c = 8$ and $y = -\\dfrac{4}{s}x + 8$. Multiply by $s$: $sy = -4x + 8s$, or $4x + sy = 8s$.\nWhy the other choices are wrong: At $(2s, 0)$, choice A gives $2s^2 = 8s$ and choice C gives $8s = 8$, which are not true for every $s$; choice D fails the same way.",
    "origin": "rewritten"
  },
  {
    "id": "ch05-17",
    "chapter": 5,
    "skill": "Parallel and perpendicular lines",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\begin{aligned} 3x + 8y &= 1 \\\\ ax + by &= 1 \\end{aligned}$\nFor constants $a$ and $b$, the two equations shown graph as perpendicular lines in the $xy$-plane. Which other pair of equations must also graph as perpendicular lines?",
    "options": [
      "$\\begin{aligned}6x + 8y &= 1\\\\ ax - 2by &= 1\\end{aligned}$",
      "$\\begin{aligned}6x + 8y &= 1\\\\ ax + 2by &= 1\\end{aligned}$",
      "$\\begin{aligned}6x + 8y &= 1\\\\ 2ax + by &= 1\\end{aligned}$",
      "$\\begin{aligned}3x - 8y &= 1\\\\ ax + by &= 1\\end{aligned}$"
    ],
    "correctAnswer": "$\\begin{aligned}6x + 8y &= 1\\\\ ax + 2by &= 1\\end{aligned}$",
    "hint": "Write the perpendicular condition as an equation in $a$ and $b$. Then compute the product of the slopes in each choice.",
    "explanation": "Perpendicular means the slopes multiply to $-1$: $\\left(-\\tfrac{3}{8}\\right)\\left(-\\tfrac{a}{b}\\right) = -1$, so $3a = -8b$. In B the slopes are $-\\tfrac{6}{8}$ and $-\\tfrac{a}{2b}$; their product is $\\tfrac{6a}{16b} = \\tfrac{3a}{8b} = -1$. Shortcut: doubling one coefficient in each line keeps the product the same.",
    "origin": "rewritten"
  },
  {
    "id": "ch05-18",
    "chapter": 5,
    "skill": "Parallel and perpendicular lines",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Line $p$ is defined by the following equation.\n$3y + 21x = 4$\nLine $r$ is perpendicular to line $p$ in the $xy$-plane. What is the slope of line $r$?",
    "options": [
      "$-7$",
      "$-\\dfrac{1}{7}$",
      "$\\dfrac{1}{7}$",
      "$7$"
    ],
    "correctAnswer": "$\\dfrac{1}{7}$",
    "hint": "Solve for $y$ to get the slope of $p$, then take the negative reciprocal.",
    "explanation": "Line $p$: $y = -7x + \\tfrac43$, slope $-7$. Negative reciprocal: $\\tfrac17$.\nWhy the other choices are wrong: A is the slope of $p$; B forgets to change the sign.",
    "origin": "book"
  },
  {
    "id": "ch05-19",
    "chapter": 5,
    "skill": "Parallel and perpendicular lines",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Line $k$ is defined by the following equation.\n$y = 5x + \\dfrac{2}{9}$\nLine $j$ is perpendicular to line $k$ in the $xy$-plane. What is the slope of line $j$?",
    "options": [
      "$-9$",
      "$-\\dfrac{1}{5}$",
      "$\\dfrac{2}{9}$",
      "$5$"
    ],
    "correctAnswer": "$-\\dfrac{1}{5}$",
    "hint": "Perpendicular slopes are negative reciprocals.",
    "explanation": "Negative reciprocal of 5 is $-\\tfrac15$.\nWhy the other choices are wrong: A uses the intercept's denominator; D is the slope of $k$.",
    "origin": "book"
  },
  {
    "id": "ch05-20",
    "chapter": 5,
    "skill": "Parallel and perpendicular lines",
    "satSkill": "linear-two-var",
    "category": "Algebra",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "Line $\\ell$ is defined by the following equation.\n$4y + 20x = 7$\nLine $n$ is perpendicular to line $\\ell$ in the $xy$-plane. What is the slope of line $n$?",
    "correctAnswer": "0.2",
    "hint": "Rewrite in slope-intercept form to find the slope of $\\ell$, then take the negative reciprocal.",
    "explanation": "Line $\\ell$ has slope $-\\tfrac{20}{4} = -5$, so line $n$ has slope $\\tfrac15$. Enter 1/5 or .2.",
    "origin": "book"
  }
];
