// Chapter 18: Probability (Problem-Solving & Data Analysis)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch18-01",
    "chapter": 18,
    "skill": "Simple probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A fair 20-sided game die has the numbers 1 through 20, one number on each face. You roll it once. What is the probability that it lands on 7?",
    "options": [
      "$\\dfrac{1}{20}$",
      "$\\dfrac{7}{20}$",
      "$\\dfrac{13}{20}$",
      "$\\dfrac{19}{20}$"
    ],
    "correctAnswer": "$\\dfrac{1}{20}$",
    "hint": "Probability is favorable outcomes divided by possible outcomes.",
    "explanation": "One favorable face out of 20.\nWhy the other choices are wrong: B is the probability of rolling 7 or less.",
    "origin": "rewritten"
  },
  {
    "id": "ch18-02",
    "chapter": 18,
    "skill": "Simple probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A factory printer makes 17 flawed labels out of every 200 labels it prints. If one label from this printer is chosen at random, what is the probability that it is flawed?",
    "options": [
      "$\\dfrac{1}{3{,}400}$",
      "$\\dfrac{1}{17}$",
      "$\\dfrac{17}{200}$",
      "$\\dfrac{17}{20}$"
    ],
    "correctAnswer": "$\\dfrac{17}{200}$",
    "hint": "Divide the number of flawed labels by the total number of labels.",
    "explanation": "Flawed labels over all labels: $\\tfrac{17}{200}$.\nWhy the other choices are wrong: A multiplies instead of dividing; B inverts the count; D drops a zero from 200.",
    "origin": "rewritten"
  },
  {
    "id": "ch18-03",
    "chapter": 18,
    "skill": "Simple probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "At a museum, there are a total of 420 visitors. Each visitor is in exactly one of exhibit A, exhibit B, or exhibit C. If one of these visitors is selected at random, the probability of selecting a visitor in exhibit A is 0.35, and the probability of selecting a visitor in exhibit B is 0.45. How many visitors are in exhibit C?",
    "options": [
      "$42$",
      "$84$",
      "$147$",
      "$189$"
    ],
    "correctAnswer": "$84$",
    "hint": "The three probabilities must add to 1.",
    "explanation": "$P(C) = 1 - 0.35 - 0.45 = 0.20$, and $0.20 \\times 420 = 84$.\nWhy the other choices are wrong: C is the number in exhibit A; D is exhibit B.",
    "origin": "book"
  },
  {
    "id": "ch18-04",
    "chapter": 18,
    "skill": "Simple probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "In a parking lot with 9 cars, 4 cars are red. If a car from this lot is selected at random, what is the probability of selecting a car that is red?",
    "options": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{9}{9}$"
    ],
    "correctAnswer": "$\\dfrac{4}{9}$",
    "hint": "Red cars divided by all cars.",
    "explanation": "$\\tfrac{4}{9}$.\nWhy the other choices are wrong: C is the probability of not red.",
    "origin": "book"
  },
  {
    "id": "ch18-05",
    "chapter": 18,
    "skill": "Simple probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\displaystyle -8,\\ 3,\\ 15,\\ -2$\nOne of the four numbers shown is picked at random. What is the probability that the number picked is positive?",
    "options": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$"
    ],
    "correctAnswer": "$\\dfrac{1}{2}$",
    "hint": "Count the positive numbers in the list.",
    "explanation": "Two of the four numbers (3 and 15) are positive.",
    "origin": "rewritten"
  },
  {
    "id": "ch18-06",
    "chapter": 18,
    "skill": "Probability from two-way tables",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\begin{array}{lcccc} \\hline & \\text{Grade} & & & \\\\ \\text{Activity} & \\text{9th} & \\text{10th} & \\text{11th} & \\text{Total} \\\\ \\hline \\text{Hiking} & 8 & 7 & 9 & 24 \\\\ \\text{Robotics} & 6 & 10 & 5 & 21 \\\\ \\text{Chess} & 5 & 4 & 6 & 15 \\\\ \\text{Art} & 11 & 9 & 10 & 30 \\\\ \\hline \\text{Total} & 30 & 30 & 30 & 90 \\\\ \\hline \\end{array}$\nThe table shows how 90 students, by grade, voted for a new club activity. One of the 90 students is chosen at random. What is the probability that this student voted for hiking?",
    "options": [
      "$\\dfrac{7}{30}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{8}{15}$"
    ],
    "correctAnswer": "$\\dfrac{4}{15}$",
    "hint": "Use the total for the hiking row, out of all 90 students.",
    "explanation": "$\\tfrac{24}{90} = \\tfrac{4}{15}$.\nWhy the other choices are wrong: A uses only one grade's hiking count.",
    "origin": "rewritten"
  },
  {
    "id": "ch18-07",
    "chapter": 18,
    "skill": "Probability from two-way tables",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "$\\begin{array}{lcccc} \\hline & \\text{Red} & \\text{Blue} & \\text{Green} & \\text{Total} \\\\ \\hline \\text{Small} & 15 & 25 & 30 & 70 \\\\ \\text{Large} & 25 & 10 & 15 & 50 \\\\ \\hline \\text{Total} & 40 & 35 & 45 & 120 \\\\ \\hline \\end{array}$\nA bag holds the 120 marbles described in the table, sorted by color and size. If one marble is drawn at random, what is the probability that it is green? Give your answer as a fraction or a decimal.",
    "correctAnswer": "0.375",
    "hint": "Use the green column total over the grand total.",
    "explanation": "$\\tfrac{45}{120} = \\tfrac{3}{8} = 0.375$.",
    "origin": "rewritten"
  },
  {
    "id": "ch18-08",
    "chapter": 18,
    "skill": "Probability from two-way tables",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "$\\begin{array}{lccc} \\hline & \\text{North side} & \\text{South side} & \\text{Total} \\\\ \\hline \\text{Under 30 years old} & 22 & 14 & 36 \\\\ \\text{At least 30 years old} & 26 & 98 & 124 \\\\ \\hline \\text{Total} & 48 & 112 & 160 \\\\ \\hline \\end{array}$\nThe table sorts the members of a community orchestra by age group and by the side of town where they live. A member is picked at random. What is the probability that this member is 30 years old or older?",
    "options": [
      "$\\dfrac{36}{160}$",
      "$\\dfrac{48}{160}$",
      "$\\dfrac{112}{160}$",
      "$\\dfrac{124}{160}$"
    ],
    "correctAnswer": "$\\dfrac{124}{160}$",
    "hint": "Use the total of the “at least 30” row over all 160 members.",
    "explanation": "Use the row total 124 over the grand total 160.\nWhy the other choices are wrong: C is the south-side total.",
    "origin": "rewritten"
  },
  {
    "id": "ch18-09",
    "chapter": 18,
    "skill": "Conditional probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "$\\begin{array}{lcccc} \\hline & \\text{Walk} & \\text{Bus} & \\text{Car} & \\text{Total} \\\\ \\hline \\text{Juniors} & 24 & 40 & 16 & 80 \\\\ \\text{Seniors} & 18 & 42 & 60 & 120 \\\\ \\hline \\text{Total} & 42 & 82 & 76 & 200 \\\\ \\hline \\end{array}$\nThe table shows how 200 students at a school usually get to school, by class. If a senior is selected at random, what is the probability that the student usually takes the bus?",
    "options": [
      "$\\dfrac{21}{100}$",
      "$\\dfrac{21}{41}$",
      "$\\dfrac{7}{20}$",
      "$\\dfrac{41}{100}$"
    ],
    "correctAnswer": "$\\dfrac{7}{20}$",
    "hint": "“If a senior is selected” means you only look at the seniors' row.",
    "explanation": "“If a senior is selected” restricts the group to the 120 seniors: $\\tfrac{42}{120} = \\tfrac{7}{20}$.\nWhy the other choices are wrong: A divides by all 200 students; B divides by all bus riders.",
    "origin": "book"
  },
  {
    "id": "ch18-10",
    "chapter": 18,
    "skill": "Conditional probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "free-response",
    "question": "$\\begin{array}{lcccc} \\hline & \\text{Walk} & \\text{Bus} & \\text{Car} & \\text{Total} \\\\ \\hline \\text{Juniors} & 24 & 40 & 16 & 80 \\\\ \\text{Seniors} & 18 & 42 & 60 & 120 \\\\ \\hline \\text{Total} & 42 & 82 & 76 & 200 \\\\ \\hline \\end{array}$\nThe table shows how 200 students at a school usually get to school, by class. If a student who usually walks is selected at random, what is the probability that the student is a junior?",
    "correctAnswer": "4/7",
    "hint": "Restrict to the walkers' column: how many of them are juniors?",
    "explanation": "The group is the 42 walkers, of whom 24 are juniors: $\\tfrac{24}{42} = \\tfrac47$. Enter 4/7, .5714, or .5715.",
    "origin": "book"
  },
  {
    "id": "ch18-11",
    "chapter": 18,
    "skill": "Conditional probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "In a group of 500 adults, 60\\% own a pet. Of the adults who own a pet, 30\\% own a cat. If one of the 500 adults is selected at random, what is the probability that the adult owns a cat?",
    "options": [
      "$0.18$",
      "$0.30$",
      "$0.60$",
      "$0.90$"
    ],
    "correctAnswer": "$0.18$",
    "hint": "30\\% of the pet owners, who are 60\\% of all adults.",
    "explanation": "Cat owners: $0.30 \\times 0.60 \\times 500 = 90$ adults, so the probability is $\\tfrac{90}{500} = 0.18$.\nWhy the other choices are wrong: B is the probability only among pet owners.",
    "origin": "book"
  },
  {
    "id": "ch18-12",
    "chapter": 18,
    "skill": "Conditional probability",
    "satSkill": "probability",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A factory inspected 250 phones. Of these, 40 had a scratched screen, and 10 of the scratched phones also had a dent. Of the phones without a scratched screen, 20 had a dent. If a phone with a dent is selected at random, what is the probability that it has a scratched screen?",
    "options": [
      "$\\dfrac{1}{25}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{3}{25}$"
    ],
    "correctAnswer": "$\\dfrac{1}{3}$",
    "hint": "First count all the dented phones. Then ask how many of those are scratched.",
    "explanation": "Dented phones: $10 + 20 = 30$. Of these, 10 are scratched: $\\tfrac{10}{30} = \\tfrac13$.\nWhy the other choices are wrong: B is the probability of a dent given a scratch, $\\tfrac{10}{40}$.",
    "origin": "book"
  }
];
