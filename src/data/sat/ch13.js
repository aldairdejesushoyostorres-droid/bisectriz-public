// Chapter 13: Exponential Functions (Advanced Math)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch13-01",
    "chapter": 13,
    "skill": "Linear or exponential?",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A rare coin gains 0.8\\% in value every year, compared with its value the year before. Which type of function best describes the coin's value over time?",
    "options": [
      "Decreasing exponential",
      "Decreasing linear",
      "Increasing exponential",
      "Increasing linear"
    ],
    "correctAnswer": "Increasing exponential",
    "hint": "A constant percent change is exponential. Is the value going up or down?",
    "explanation": "A constant percent change is exponential; the value goes up.\nWhy the other choices are wrong: D would require a constant amount of increase.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-02",
    "chapter": 13,
    "skill": "Linear or exponential?",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "For $x > 0$, the function $f$ is defined as follows:\n$f(x)$ equals 145\\% of $x$\nWhich of the following could describe this function?",
    "options": [
      "Decreasing exponential",
      "Decreasing linear",
      "Increasing exponential",
      "Increasing linear"
    ],
    "correctAnswer": "Increasing linear",
    "hint": "“145\\% of $x$” means $1.45x$. What kind of function is that?",
    "explanation": "$f(x) = 1.45x$ is a line through the origin with positive slope.\nWhy the other choices are wrong: C confuses “145\\% of $x$” with 145\\% of the previous value.",
    "origin": "book"
  },
  {
    "id": "ch13-03",
    "chapter": 13,
    "skill": "Linear or exponential?",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\begin{array}{c|c} x & f(x) \\\\ \\hline -1 & 23 \\\\ 0 & 20 \\\\ 1 & 17 \\\\ 2 & 14 \\end{array}$\nThe table shows selected values from function $f$. Which of the following is the best description of function $f$?",
    "options": [
      "Decreasing linear",
      "Increasing linear",
      "Decreasing exponential",
      "Increasing exponential"
    ],
    "correctAnswer": "Decreasing linear",
    "hint": "Look at the change from one row to the next. Is it the same amount each time?",
    "explanation": "Each step subtracts 3: constant differences mean linear.",
    "origin": "book"
  },
  {
    "id": "ch13-04",
    "chapter": 13,
    "skill": "Linear or exponential?",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The graph of function $f$ is shown, where $y = f(x)$. Which of the following describes function $f$?",
    "image": "/question-images/sat/ch13-04.svg",
    "options": [
      "Increasing linear",
      "Decreasing linear",
      "Increasing exponential",
      "Decreasing exponential"
    ],
    "correctAnswer": "Decreasing exponential",
    "hint": "Does the graph fall by equal amounts or by equal factors? Does it curve?",
    "explanation": "The graph falls and flattens out, halving each unit: $f(0) = 8$, $f(1) = 4$, $f(2) = 2$.",
    "origin": "book"
  },
  {
    "id": "ch13-05",
    "chapter": 13,
    "skill": "Linear or exponential?",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Water drains out of a tank at a steady 25 liters per minute, going from 900 liters down to 300 liters. Which kind of function best describes the amount of water in the tank as time passes?",
    "options": [
      "Decreasing exponential",
      "Decreasing linear",
      "Increasing exponential",
      "Increasing linear"
    ],
    "correctAnswer": "Decreasing linear",
    "hint": "A fixed number of liters per minute is a constant rate of change.",
    "explanation": "Constant rate (amount per minute) and falling: decreasing linear.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-06",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A model estimates the number of frogs in a pond at the end of each year from 2018 to 2023. In each of those years, the count was 200\\% more than at the end of the year before. The model gives 270 frogs at the end of 2019. If $n$ is the estimated number of frogs $t$ years after the end of 2018, where $t \\le 5$, which equation matches the model?",
    "options": [
      "$n = 90(2)^t$",
      "$n = 90(3)^t$",
      "$n = 270(2)^t$",
      "$n = 270(3)^t$"
    ],
    "correctAnswer": "$n = 90(3)^t$",
    "hint": "“200\\% more” means the new count is the old count plus twice the old count. And 2019 is $t = 1$, not $t = 0$.",
    "explanation": "200\\% more means a growth factor of $1 + 2 = 3$. At $t = 1$ (the end of 2019) there are 270 frogs, so at $t = 0$ there were $270 \\div 3 = 90$. The model is $n = 90(3)^t$.\nWhy the other choices are wrong: A uses 2 as the factor (that would be 100\\% more); C and D use 270 as the starting value.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-07",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "For the function $q$, the value of $q(x)$ decreases by 30\\% for every increase in the value of $x$ by 1. If $q(0) = 25$, which equation defines $q$?",
    "options": [
      "$q(x) = 0.7(25)^x$",
      "$q(x) = 1.3(25)^x$",
      "$q(x) = 25(0.7)^x$",
      "$q(x) = 25(1.3)^x$"
    ],
    "correctAnswer": "$q(x) = 25(0.7)^x$",
    "hint": "A 30\\% decrease leaves 70\\% each step.",
    "explanation": "Decrease 30\\%: factor $1 - 0.30 = 0.7$. Start 25.\nWhy the other choices are wrong: A and B swap the base and the coefficient; D increases.",
    "origin": "book"
  },
  {
    "id": "ch13-08",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Every time $x$ goes up by 1, $y$ is multiplied by 3. Also, $y = 150$ when $x = 0$. Which equation fits this description?",
    "options": [
      "$y = 3x^{150}$",
      "$y = 3(150)^x$",
      "$y = 150x^3$",
      "$y = 150(3)^x$"
    ],
    "correctAnswer": "$y = 150(3)^x$",
    "hint": "Exponential form: $y = (\\text{starting value})(\\text{factor})^x$.",
    "explanation": "Initial value 150, growth factor 3.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-09",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "When a video was first posted, it had 250 likes. An exponential model estimates that at the end of each week after posting, the number of likes had increased by 120\\% of the number of likes at the end of the previous week. Which equation best represents this model, where $L$ is the estimated number of likes $t$ weeks after the video was posted and $t \\le 4$?",
    "options": [
      "$L = 250(1.12)^t$",
      "$L = 250(1.2)^t$",
      "$L = 250(12)^t$",
      "$L = 250(2.2)^t$"
    ],
    "correctAnswer": "$L = 250(2.2)^t$",
    "hint": "“Increased by 120\\%” means add 120\\% of the old amount to the old amount.",
    "explanation": "Increased by 120\\%: factor $1 + 1.2 = 2.2$.\nWhy the other choices are wrong: B would be an increase of 20\\%.",
    "origin": "book"
  },
  {
    "id": "ch13-10",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A savings bond was purchased for \\$1,200. Its value tripled every 15 years. Which equation represents the value of the bond $M(t)$, in dollars, $t$ years after it was purchased?",
    "options": [
      "$M(t) = 1{,}200(15)^{t/3}$",
      "$M(t) = 1{,}200\\left(\\dfrac{3}{15}\\right)^{t}$",
      "$M(t) = 1{,}200(3)^{t/15}$",
      "$M(t) = 1{,}200(3)^{15t}$"
    ],
    "correctAnswer": "$M(t) = 1{,}200(3)^{t/15}$",
    "hint": "The exponent should equal 1 exactly when $t = 15$.",
    "explanation": "The exponent must equal 1 when $t = 15$: $\\tfrac{t}{15}$.\nWhy the other choices are wrong: D would triple 15 times each year.",
    "origin": "book"
  },
  {
    "id": "ch13-11",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A model says a town had 22,000 residents in 2010 and that in each of the next 6 years its population grew by 3\\% of the previous year's population. If $p$ is the population $x$ years after 2010, where $x \\le 6$, which equation describes the model?",
    "options": [
      "$p = 0.97(22{,}000)^x$",
      "$p = 1.03(22{,}000)^x$",
      "$p = 22{,}000(0.97)^x$",
      "$p = 22{,}000(1.03)^x$"
    ],
    "correctAnswer": "$p = 22{,}000(1.03)^x$",
    "hint": "Starting value times the growth factor $1 + 0.03$ raised to the power $x$.",
    "explanation": "Initial 22,000, factor 1.03.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-12",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A school fund starts with \\$48,000.00 and earns interest; nothing else is added or taken out. Its balance, in dollars, $t$ years after it opens is given by an exponential function $A$. After 12 years the balance is \\$76,849.55. Which equation could define $A$?",
    "options": [
      "$A(t) = 48{,}000.00(1.04)^t$",
      "$A(t) = 28{,}849.55(1.04)^t$",
      "$A(t) = 28{,}849.55(0.04)^t$",
      "$A(t) = 48{,}000.00(0.04)^t$"
    ],
    "correctAnswer": "$A(t) = 48{,}000.00(1.04)^t$",
    "hint": "$A(0)$ is the starting balance, and a growing balance needs a base greater than 1.",
    "explanation": "The initial balance is $A(0) = 48{,}000$, and a growing balance needs a base greater than 1. Check: $48{,}000(1.04)^{12} \\approx 76{,}849.55$.\nWhy the other choices are wrong: B uses the interest earned as the starting value; C and D shrink.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-13",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{array}{c|c} \\text{Time (years)} & \\text{Total amount (dollars)} \\\\ \\hline 0 & 850.00 \\\\ 1 & 856.80 \\\\ 2 & 863.65 \\end{array}$\nOmar opened a savings account. The table shows the exponential relationship between the time $t$, in years, since Omar opened the account and the total amount $n$, in dollars, in the account. If Omar made no additional deposits or withdrawals, which equation best represents the relationship between $t$ and $n$?",
    "options": [
      "$n = (1 + 850)^t$",
      "$n = (1 + 0.008)^t$",
      "$n = 850(1 + 0.008)^t$",
      "$n = 0.008(1 + 850)^t$"
    ],
    "correctAnswer": "$n = 850(1 + 0.008)^t$",
    "hint": "The starting amount is at $t = 0$. Divide consecutive amounts to find the factor.",
    "explanation": "Initial 850; ratio $\\tfrac{856.80}{850} = 1.008$.",
    "origin": "book"
  },
  {
    "id": "ch13-14",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A free game had 2,500 downloads when researchers began tracking it, and its download count triples each week. Which equation gives the number of downloads $y$ after $t$ weeks of tracking?",
    "options": [
      "$y = \\dfrac{1}{3}(2{,}500)^t$",
      "$y = 3(2{,}500)^t$",
      "$y = 2{,}500\\left(\\dfrac{1}{3}\\right)^t$",
      "$y = 2{,}500(3)^t$"
    ],
    "correctAnswer": "$y = 2{,}500(3)^t$",
    "hint": "Starting value 2,500; tripling means a factor of 3 each week.",
    "explanation": "Initial 2,500, factor 3.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-15",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\begin{array}{c|c} x & h(x) \\\\ \\hline 0 & 2.50 \\\\ 2 & 3.03 \\\\ 4 & 3.66 \\end{array}$\nThe table shows the exponential relationship between the number of years, $x$, since Lina started training in the long jump and the estimated length $h(x)$, in meters, of her best jump for that year. Which function best represents this relationship, where $x \\le 4$?",
    "options": [
      "$h(x) = 1.10(0.50)^x$",
      "$h(x) = 1.10(2.50)^x$",
      "$h(x) = 2.50(0.10)^x$",
      "$h(x) = 2.50(1.10)^x$"
    ],
    "correctAnswer": "$h(x) = 2.50(1.10)^x$",
    "hint": "Find the factor over 2 years from the table, then take its square root for 1 year.",
    "explanation": "$h(0) = 2.50$; $\\tfrac{3.03}{2.50} \\approx 1.21 = 1.1^2$ over 2 years, so the factor is 1.10 per year.\nWhy the other choices are wrong: C uses the percent (0.10) as the base.",
    "origin": "book"
  },
  {
    "id": "ch13-16",
    "chapter": 13,
    "skill": "Building exponential models",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "The exponential function $g$ is defined by the following equation, where $a$ is a positive constant.\n$g(x) = 12 \\cdot a^x$\nIf $g(3) = 768$, what is the value of $g(4)$?",
    "correctAnswer": "3072",
    "hint": "Going from $g(3)$ to $g(4)$ multiplies by $a$. Find $a$ from $12a^3 = 768$.",
    "explanation": "$a^3 = 64$, so $a = 4$ and $g(4) = 12 \\cdot 256 = 3{,}072$. Faster: $g(4) = 4 \\cdot g(3)$.",
    "origin": "book"
  },
  {
    "id": "ch13-17",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Yeast cells are growing in a culture. There were 250,000 cells per milliliter at an initial observation. The number of cells per milliliter doubles every 4 hours. How many cells per milliliter will there be 20 hours after the initial observation?",
    "options": [
      "$1{,}250{,}000$",
      "$2{,}000{,}000$",
      "$5{,}000{,}000$",
      "$8{,}000{,}000$"
    ],
    "correctAnswer": "$8{,}000{,}000$",
    "hint": "How many 4-hour doubling periods fit in 20 hours?",
    "explanation": "20 hours is 5 doubling periods: $250{,}000 \\cdot 2^5 = 8{,}000{,}000$.\nWhy the other choices are wrong: A multiplies by 5; C multiplies by 20.",
    "origin": "book"
  },
  {
    "id": "ch13-18",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The following equation gives the estimated number of stores in a chain, where $t$ is the number of years since the chain was founded.\n$S(t) = 12(1.6)^t$\nWhich of the following is the best interpretation of the number 12 in this context?",
    "options": [
      "The estimated number of stores when the chain was founded",
      "The increase in the estimated number of stores each year",
      "The number of years the chain has existed",
      "The percent increase in the estimated number of stores each year"
    ],
    "correctAnswer": "The estimated number of stores when the chain was founded",
    "hint": "What is $S(0)$?",
    "explanation": "$S(0) = 12$.\nWhy the other choices are wrong: D describes the 60\\% hidden in 1.6.",
    "origin": "book"
  },
  {
    "id": "ch13-19",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\displaystyle f(t) = 5{,}000(0.8)^t$\nThe given function $f$ models the number of flyers a company mailed at the end of each year, where $t$ is the number of years since the end of 2010 and $0 \\le t \\le 6$. If $y = f(t)$ is graphed in the $ty$-plane, which of the following is the best interpretation of the $y$-intercept of the graph in this context?",
    "options": [
      "The minimum estimated number of flyers mailed during the 6 years was 1,311.",
      "The minimum estimated number of flyers mailed during the 6 years was 5,000.",
      "The estimated number of flyers mailed at the end of 2010 was 1,311.",
      "The estimated number of flyers mailed at the end of 2010 was 5,000."
    ],
    "correctAnswer": "The estimated number of flyers mailed at the end of 2010 was 5,000.",
    "hint": "The $y$-intercept is the value at $t = 0$, the end of 2010.",
    "explanation": "The $y$-intercept is $(0, 5{,}000)$: the value at the end of 2010.\nWhy the other choices are wrong: A describes $f(6) \\approx 1{,}311$.",
    "origin": "book"
  },
  {
    "id": "ch13-20",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "A lab culture of yeast cells is modeled by the following function, where $t$ is the number of minutes since the first count.\n$f(t) = 75{,}000(2)^{t/320}$\nAccording to the model, how many minutes does it take for the number of cells to double?",
    "correctAnswer": "320",
    "hint": "The number doubles each time the exponent $\\dfrac{t}{320}$ increases by 1.",
    "explanation": "The base 2 means doubling, and the exponent $\\tfrac{t}{320}$ increases by 1 every 320 minutes. So the number of cells doubles every 320 minutes.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-21",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The following function models the value, in dollars, of a bank account at the end of each year from 1960 through 1975, where $x$ is the number of years after 1960.\n$f(x) = 320(1.05)^x$\nWhich of the following is the best interpretation of “$f(6)$ is approximately equal to 429” in this context?",
    "options": [
      "The value of the account is estimated to be approximately 6 dollars greater in 1966 than in 1960.",
      "The value of the account is estimated to be approximately 429 dollars in 1966.",
      "The value of the account is estimated to be approximately 6 times greater in 1966 than in 1960.",
      "The value of the account is estimated to increase by approximately 429 dollars every 6 years."
    ],
    "correctAnswer": "The value of the account is estimated to be approximately 429 dollars in 1966.",
    "hint": "The input 6 means 6 years after 1960; the output is a value in dollars.",
    "explanation": "Input 6 means 1966; output 429 is the value then.",
    "origin": "book"
  },
  {
    "id": "ch13-22",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The function $f$ is defined by the following equation.\n$f(x) = 350(0.2)^x$\nWhat is the value of $f(0)$?",
    "options": [
      "$0$",
      "$1$",
      "$70$",
      "$350$"
    ],
    "correctAnswer": "$350$",
    "hint": "Any nonzero number to the power 0 is 1.",
    "explanation": "$b^0 = 1$, so $f(0) = 350$.\nWhy the other choices are wrong: C is $f(1)$.",
    "origin": "book"
  },
  {
    "id": "ch13-23",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In a wetland study, the estimated number of birds $t$ years after the study began is given by the following function.\n$B(t) = 2{,}400(1.03)^t$\nWhat does $B(0) = 2{,}400$ mean here?",
    "options": [
      "The estimated number of birds was 103 when the study began.",
      "The estimated number of birds was 2,400 when the study began.",
      "The estimated number of birds increased by 103 each year.",
      "The estimated number of birds increased by 2,400 each year."
    ],
    "correctAnswer": "The estimated number of birds was 2,400 when the study began.",
    "hint": "$t = 0$ is the moment the study began.",
    "explanation": "$t = 0$ is the start of the study.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-24",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The number of algae cells in a water sample $t$ minutes after the first measurement is modeled by the following function.\n$f(t) = 25{,}000(2)^{t/540}$\nHow many minutes does it take for the number of cells to double?",
    "options": [
      "$2$",
      "$540$",
      "$1{,}080$",
      "$25{,}000$"
    ],
    "correctAnswer": "$540$",
    "hint": "Doubling happens each time the exponent grows by 1.",
    "explanation": "The base 2 means doubling, and the exponent $\\tfrac{t}{540}$ grows by 1 every 540 minutes, so the number of cells doubles every 540 minutes.\nWhy the other choices are wrong: C is the time to quadruple; A is the base; D is the starting number of cells.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-25",
    "chapter": 13,
    "skill": "Interpreting exponential functions",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The function $f$ is defined by the following equation.\n$f(x) = (-6)(3)^x + 20$\nWhat is the $y$-intercept of the graph of $y = f(x)$ in the $xy$-plane?",
    "options": [
      "$(0, 14)$",
      "$(0, 3)$",
      "$(0, 20)$",
      "$(0, -6)$"
    ],
    "correctAnswer": "$(0, 14)$",
    "hint": "Evaluate $f(0)$, remembering that $3^0 = 1$.",
    "explanation": "$f(0) = -6 + 20 = 14$.\nWhy the other choices are wrong: C forgets the $-6 \\cdot 3^0$ term.",
    "origin": "book"
  },
  {
    "id": "ch13-26",
    "chapter": 13,
    "skill": "Changing time units",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle p(t) = 64{,}000(1.05)^t$\nThe function $p$ gives a town's population $t$ years after a census. Which function gives the town's population $m$ months after the census?",
    "options": [
      "$r(m) = \\dfrac{64{,}000}{12}(1.05)^m$",
      "$r(m) = 64{,}000\\left(\\dfrac{1.05}{12}\\right)^m$",
      "$r(m) = 64{,}000\\left(\\dfrac{1.05}{12}\\right)^{m/12}$",
      "$r(m) = 64{,}000(1.05)^{m/12}$"
    ],
    "correctAnswer": "$r(m) = 64{,}000(1.05)^{m/12}$",
    "hint": "$m$ months is $\\dfrac{m}{12}$ years. Substitute that for $t$.",
    "explanation": "$m$ months is $\\tfrac{m}{12}$ years: substitute $t = \\tfrac{m}{12}$.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-27",
    "chapter": 13,
    "skill": "Changing time units",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A delivery van's value, in dollars, after $x$ months of use is given by the following function.\n$f(x) = 8{,}200(0.81)^{x/12}$\nEach year the van loses $p\\%$ of the value it had a year earlier. What is $p$?",
    "options": [
      "$1.6$",
      "$19$",
      "$81$",
      "$88$"
    ],
    "correctAnswer": "$19$",
    "hint": "In one year, $x$ grows by 12, so the value is multiplied by 0.81. What percent is lost?",
    "explanation": "Each year ($x$ increases by 12) the value is multiplied by 0.81, a 19\\% decrease.\nWhy the other choices are wrong: C is the percent that remains.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-28",
    "chapter": 13,
    "skill": "Changing time units",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle P(t) = 180(1.06)^{4t/3}$\nThe function $P$ models the population, in thousands, of a city $t$ years after 2010. According to the model, the population is predicted to increase by 6\\% every $n$ months. What is the value of $n$?",
    "options": [
      "$9$",
      "$12$",
      "$16$",
      "$48$"
    ],
    "correctAnswer": "$9$",
    "hint": "Find how much $t$ must increase for the exponent $\\tfrac{4t}{3}$ to increase by 1, then convert to months.",
    "explanation": "The exponent increases by 1 when $t$ increases by $\\tfrac34$ year, which is 9 months.\nWhy the other choices are wrong: C uses $\\tfrac43$ year.",
    "origin": "book"
  },
  {
    "id": "ch13-29",
    "chapter": 13,
    "skill": "Equivalent forms",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "The four equations below all define the same exponential function $f$. In which one does the value of $f(1)$ appear directly as the coefficient or the base?",
    "options": [
      "$f(x) = 40(1.5)^{x+1}$",
      "$f(x) = 60(1.5)^{x}$",
      "$f(x) = 90(1.5)^{x-1}$",
      "$f(x) = 135(1.5)^{x-2}$"
    ],
    "correctAnswer": "$f(x) = 90(1.5)^{x-1}$",
    "hint": "Look for the form whose exponent equals 0 when $x = 1$.",
    "explanation": "In C, $x = 1$ makes the exponent 0, so $f(1) = 90$ appears as the coefficient.\nWhy the other choices are wrong: B shows $f(0)$.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-30",
    "chapter": 13,
    "skill": "Equivalent forms",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Which of the following functions has (have) a minimum value of 7 for $x \\ge 0$?\n$\\begin{array}{l} \\text{I.}\\quad f(x) = 7(1.2)^x \\\\[0.8em] \\text{II.}\\quad g(x) = 4(0.5)^x + 7 \\end{array}$",
    "options": [
      "I only",
      "II only",
      "I and II",
      "Neither I nor II"
    ],
    "correctAnswer": "I only",
    "hint": "A minimum must actually be reached. Does $4(0.5)^x + 7$ ever equal 7?",
    "explanation": "I is increasing for $x \\ge 0$, so its minimum is $f(0) = 7$. II decreases toward 7 but never reaches it, so it has no minimum.\nWhy the other choices are wrong: B treats the horizontal asymptote as a minimum value.",
    "origin": "book"
  },
  {
    "id": "ch13-31",
    "chapter": 13,
    "skill": "Equivalent forms",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\displaystyle f(x) = (2.44)^{x/4}$\nThe function $f$ can also be written as $f(x) = \\left(1 + \\dfrac{p}{100}\\right)^x$ for a constant $p$. Which choice is closest to $p$?",
    "options": [
      "$25$",
      "$44$",
      "$61$",
      "$144$"
    ],
    "correctAnswer": "$25$",
    "hint": "$(2.44)^{x/4} = \\left((2.44)^{1/4}\\right)^x$. Take the square root of 2.44 twice.",
    "explanation": "$(2.44)^{1/4} \\approx 1.25$, so $p \\approx 25$.\nWhy the other choices are wrong: C divides $244$ by 4.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-32",
    "chapter": 13,
    "skill": "Equivalent forms",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The four equations below all define the same exponential function $f$. In which one does the value of $f(0)$ appear directly as the coefficient or the base?",
    "options": [
      "$f(x) = 24(1.25)^{x+1}$",
      "$f(x) = 30(1.25)^{x}$",
      "$f(x) = 37.5(1.25)^{x-1}$",
      "$f(x) = 46.875(1.25)^{x-2}$"
    ],
    "correctAnswer": "$f(x) = 30(1.25)^{x}$",
    "hint": "Look for the form whose exponent equals 0 when $x = 0$.",
    "explanation": "Only B has exponent 0 at $x = 0$: $f(0) = 30$.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-33",
    "chapter": 13,
    "skill": "Equivalent forms",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "For $x \\ge 0$, consider the two functions below. In which equation does the maximum value of the function (for $x \\ge 0$) appear as a constant or coefficient?\n$\\begin{array}{l} \\text{I.}\\quad f(x) = 12(1.4)^x + 30 \\\\[0.8em] \\text{II.}\\quad g(x) = 15(0.6)^x + 5 \\end{array}$",
    "options": [
      "I only",
      "II only",
      "I and II",
      "Neither I nor II"
    ],
    "correctAnswer": "Neither I nor II",
    "hint": "Does $f$ have a maximum at all? Where is $g$ largest, and what is its value there?",
    "explanation": "$f$ increases without bound, so it has no maximum. $g$ has its maximum at $x = 0$: $15 + 5 = 20$, which is not displayed.\nWhy the other choices are wrong: B mistakes the coefficient 15 for the maximum.",
    "origin": "rewritten"
  },
  {
    "id": "ch13-34",
    "chapter": 13,
    "skill": "Equivalent forms",
    "satSkill": "nonlinear-functions",
    "category": "Advanced Math",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "The function $f$ is defined by the following equation.\n$f(x) = 3(2^x + 5)$\nThe functions $g$ and $h$ are equivalent to $f$. Which of the following equations displays the $y$-coordinate of the $y$-intercept of the graph of $y = f(x)$ as a constant or coefficient?\n$\\begin{array}{l} \\text{I.}\\quad g(x) = 3 \\cdot 2^x + 15 \\\\[0.8em] \\text{II.}\\quad h(x) = 3(2^x - 1) + 18 \\end{array}$",
    "options": [
      "I only",
      "II only",
      "I and II",
      "Neither I nor II"
    ],
    "correctAnswer": "II only",
    "hint": "Compute $f(0)$ first. Then check whether that number appears in each form when $x = 0$.",
    "explanation": "$f(0) = 3(1 + 5) = 18$. In $h$, $x = 0$ makes $2^x - 1 = 0$, leaving 18 visible.\nWhy the other choices are wrong: A: $g(0) = 3 + 15$, so 18 does not appear.",
    "origin": "book"
  }
];
