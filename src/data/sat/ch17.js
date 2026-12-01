// Chapter 17: Two-Variable Data (Problem-Solving & Data Analysis)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch17-01",
    "chapter": 17,
    "skill": "Lines of best fit",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Which equation best describes the trend in the scatterplot?",
    "image": "/question-images/sat/ch17-01.svg",
    "options": [
      "$y = -1.4x - 11.5$",
      "$y = -1.4x + 11.5$",
      "$y = 1.4x - 11.5$",
      "$y = 1.4x + 11.5$"
    ],
    "correctAnswer": "$y = -1.4x + 11.5$",
    "hint": "First decide the sign of the slope, then the sign of the $y$-intercept.",
    "explanation": "The data fall from left to right (negative slope) and would cross the $y$-axis near 11.5 (positive intercept).\nWhy the other choices are wrong: Decide the two signs first: that eliminates three choices.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-02",
    "chapter": 17,
    "skill": "Lines of best fit",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A line of best fit has been drawn through the data in the scatterplot. Which equation is closest to that line?",
    "image": "/question-images/sat/ch17-02.svg",
    "options": [
      "$y = 2.2 + 1.8x$",
      "$y = 2.2 - 1.8x$",
      "$y = -2.2 + 1.8x$",
      "$y = -2.2 - 1.8x$"
    ],
    "correctAnswer": "$y = -2.2 + 1.8x$",
    "hint": "Does the line rise or fall? Is its $y$-intercept above or below 0?",
    "explanation": "The line rises (positive slope) and crosses the $y$-axis below 0.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-03",
    "chapter": 17,
    "skill": "Lines of best fit",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The line drawn on the scatterplot is a line of best fit for the data. Which equation could describe it?",
    "image": "/question-images/sat/ch17-03.svg",
    "options": [
      "$y = 14.6 + 0.9x$",
      "$y = 14.6 - 0.9x$",
      "$y = -14.6 + 0.9x$",
      "$y = -14.6 - 0.9x$"
    ],
    "correctAnswer": "$y = 14.6 - 0.9x$",
    "hint": "Read the sign of the slope and the approximate $y$-intercept from the graph.",
    "explanation": "Falling line with a positive $y$-intercept near 14.6.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-04",
    "chapter": 17,
    "skill": "Lines of best fit",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "Based on the scatterplot, which linear equation models the data best?",
    "image": "/question-images/sat/ch17-04.svg",
    "options": [
      "$y = 0.8 + 1.2x$",
      "$y = 0.8 - 1.2x$",
      "$y = 1.2 + 0.8x$",
      "$y = 1.2 - 0.8x$"
    ],
    "correctAnswer": "$y = 1.2 + 0.8x$",
    "hint": "Estimate the slope from how much $y$ rises between $x = 1$ and $x = 10$. Then estimate where a line would cross the $y$-axis.",
    "explanation": "From $x = 1$ to $x = 10$ the data rise about 7, a slope near 0.8; extending left gives a $y$-intercept near 1.2.\nWhy the other choices are wrong: A swaps the slope and the intercept: a slope of 1.2 would rise about 11 over the same interval.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-05",
    "chapter": 17,
    "skill": "Lines of best fit",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A line of best fit is drawn on the scatterplot. Its slope is closest to which value?",
    "image": "/question-images/sat/ch17-05.svg",
    "options": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$",
      "$3$"
    ],
    "correctAnswer": "$\\dfrac{3}{2}$",
    "hint": "Pick two points on the line far apart and compute rise over run.",
    "explanation": "The line goes from about $(0, 1)$ to $(8, 13)$: slope $\\tfrac{12}{8} = 1.5$.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-06",
    "chapter": 17,
    "skill": "Lines of best fit",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Which equation best matches the line of best fit drawn on the scatterplot?",
    "image": "/question-images/sat/ch17-06.svg",
    "options": [
      "$y = x + 16.2$",
      "$y = x - 16.2$",
      "$y = -x + 16.2$",
      "$y = -x - 16.2$"
    ],
    "correctAnswer": "$y = -x + 16.2$",
    "hint": "The line falls, and it crosses the $y$-axis well above 0.",
    "explanation": "Falling line (slope $-1$) with $y$-intercept about 16.2.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-07",
    "chapter": 17,
    "skill": "Predictions and residuals",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A gas is kept at a constant pressure. The graph shows the estimated volume $y$, in liters, of the gas when its temperature is $x$ kelvins. What is the estimated volume of the gas, in liters, when the temperature is 500 kelvins?",
    "image": "/question-images/sat/ch17-07.svg",
    "options": [
      "$5$",
      "$25$",
      "$100$",
      "$500$"
    ],
    "correctAnswer": "$25$",
    "hint": "Find 500 on the horizontal axis, go up to the line, and read across.",
    "explanation": "At $x = 500$ the line is at $y = 25$.\nWhy the other choices are wrong: D copies the temperature.",
    "origin": "book"
  },
  {
    "id": "ch17-08",
    "chapter": 17,
    "skill": "Predictions and residuals",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The scatterplot shows 10 data points and a line of best fit. For how many of the points is the actual $y$-value greater than the value the line predicts?",
    "image": "/question-images/sat/ch17-08.svg",
    "options": [
      "$3$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "correctAnswer": "$4$",
    "hint": "Points with an actual value greater than predicted lie above the line. Count them.",
    "explanation": "Points above the line have positive residuals: those at $x = 1, 3, 5, 8$.\nWhy the other choices are wrong: C counts the points below the line.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-09",
    "chapter": 17,
    "skill": "Predictions and residuals",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Hikers recorded the temperature, in degrees Fahrenheit, at 6 different altitudes, in feet, on a mountain. The scatterplot shows their data and a line of best fit. What temperature, in $^\\circ$F, does the line predict at an altitude of 5,000 feet?",
    "image": "/question-images/sat/ch17-09.svg",
    "options": [
      "$72$",
      "$42$",
      "$30$",
      "$0$"
    ],
    "correctAnswer": "$42$",
    "hint": "Go up from 5,000 on the horizontal axis to the line, then across to the temperature scale.",
    "explanation": "Go up from 5,000 to the line, then across: about $42^\\circ$F. (The line is $y = 72 - 0.006x$.)\nWhy the other choices are wrong: C is the drop in temperature, not the temperature.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-10",
    "chapter": 17,
    "skill": "Choosing and transforming models",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "The scatterplot shows data for two variables, $x$ and $y$. Which graph shows the model that fits these data best?",
    "image": "/question-images/sat/ch17-10.svg",
    "options": [
      "Choice A",
      "Choice B",
      "Choice C",
      "Choice D"
    ],
    "optionImages": [
      "/question-images/sat/ch17-10-A.svg",
      "/question-images/sat/ch17-10-B.svg",
      "/question-images/sat/ch17-10-C.svg",
      "/question-images/sat/ch17-10-D.svg"
    ],
    "correctAnswer": "Choice C",
    "hint": "Are the jumps between neighboring points the same size, or does each jump get bigger?",
    "explanation": "The data grow faster and faster, about $\\times 1.5$ each step: an increasing exponential model.\nWhy the other choices are wrong: A is linear and misses both ends; B decreases.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-11",
    "chapter": 17,
    "skill": "Choosing and transforming models",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "The scatterplot shows data set E with a line of best fit. A new data set, F, is formed by multiplying the $y$-value of every point in E by 2.4, keeping the $x$-values the same. Which equation could be a line of best fit for F?",
    "image": "/question-images/sat/ch17-11.svg",
    "options": [
      "$y = 24 + 6x$",
      "$y = 24 + 2.5x$",
      "$y = 10 + 6x$",
      "$y = 10 + 2.5x$"
    ],
    "correctAnswer": "$y = 24 + 6x$",
    "hint": "Write an equation for the line shown. Multiplying every $y$-value by 2.4 multiplies both the intercept and the slope by 2.4.",
    "explanation": "The line for E is about $y = 10 + 2.5x$. Multiplying every $y$ by 2.4 multiplies the whole equation: $y = 24 + 6x$.\nWhy the other choices are wrong: B and C scale only one of the two coefficients.",
    "origin": "rewritten"
  },
  {
    "id": "ch17-12",
    "chapter": 17,
    "skill": "Choosing and transforming models",
    "satSkill": "two-var-data",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "In a science lab, students measured the temperature of a liquid, in degrees Celsius, rounding each reading to the nearest whole degree. The scatterplot shows the reading $y$ taken $x$ minutes after the lab began. What was the average rate of change of the readings, in $^\\circ$C per minute, from $x = 4$ to $x = 7$?",
    "image": "/question-images/sat/ch17-12.svg",
    "correctAnswer": "-3",
    "hint": "Read the temperatures at $x = 4$ and $x = 7$, then divide the change by 3 minutes.",
    "explanation": "$\\tfrac{12 - 21}{7 - 4} = -3$.",
    "origin": "rewritten"
  }
];
