// Chapter 14: Ratios, Rates, and Unit Conversion (Problem-Solving & Data Analysis)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch14-01",
    "chapter": 14,
    "skill": "Ratios and proportions",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "Marta is paid $d$ dollars for each $h$ hours she works. At the same rate, how many dollars is she paid for working $25h$ hours?",
    "options": [
      "$25d$",
      "$\\dfrac{d}{25}$",
      "$d + 25$",
      "$d - 25$"
    ],
    "correctAnswer": "$25d$",
    "hint": "$25h$ hours is 25 times as long as $h$ hours.",
    "explanation": "25 times as many hours earns 25 times as much: $25d$.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-02",
    "chapter": 14,
    "skill": "Ratios and proportions",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "For a certain rectangular garden, the ratio of its length to its width is 28 to 8. If the width of the garden increases by 6 units, how must the length change to maintain this ratio?",
    "options": [
      "It must decrease by 21 units.",
      "It must increase by 21 units.",
      "It must decrease by 6 units.",
      "It must increase by 6 units."
    ],
    "correctAnswer": "It must increase by 21 units.",
    "hint": "The length is always $\\dfrac{28}{8}$ times the width. Apply that factor to the change.",
    "explanation": "Length is $\\tfrac{28}{8} = 3.5$ times the width, so a width increase of 6 needs a length increase of $3.5 \\cdot 6 = 21$.\nWhy the other choices are wrong: D keeps the difference, not the ratio.",
    "origin": "book"
  },
  {
    "id": "ch14-03",
    "chapter": 14,
    "skill": "Ratios and proportions",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "At a science fair, the ratio of judges to students is 1 to 18. If there are $x$ judges at the fair, which of the following expressions represents the number of students at the fair?",
    "options": [
      "$\\dfrac{x}{18}$",
      "$18x$",
      "$x + 18$",
      "$\\dfrac{18}{x}$"
    ],
    "correctAnswer": "$18x$",
    "hint": "Each judge goes with 18 students.",
    "explanation": "Each judge corresponds to 18 students.",
    "origin": "book"
  },
  {
    "id": "ch14-04",
    "chapter": 14,
    "skill": "Ratios and proportions",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The ratio of the length of line segment $AB$ to the length of line segment $CD$ is 7 to 1. If the length of line segment $AB$ is 133 inches, what is the length, in inches, of line segment $CD$?",
    "options": [
      "$19$",
      "$126$",
      "$133$",
      "$931$"
    ],
    "correctAnswer": "$19$",
    "hint": "$AB$ is 7 times $CD$.",
    "explanation": "$133 \\div 7 = 19$.\nWhy the other choices are wrong: D multiplies instead of dividing.",
    "origin": "book"
  },
  {
    "id": "ch14-05",
    "chapter": 14,
    "skill": "Ratios and proportions",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A pump puts $60x$ liters of water into a tank in $4y$ minutes. Which expression represents the number of liters of water the pump puts into the tank in $7y$ minutes at this rate?",
    "options": [
      "$\\dfrac{7x}{240}$",
      "$\\dfrac{240x}{7}$",
      "$\\dfrac{4x}{420}$",
      "$105x$"
    ],
    "correctAnswer": "$105x$",
    "hint": "Find the rate in liters per minute first: $\\dfrac{60x}{4y}$.",
    "explanation": "Rate: $\\tfrac{60x}{4y} = \\tfrac{15x}{y}$ liters per minute. In $7y$ minutes: $\\tfrac{15x}{y}\\cdot 7y = 105x$.",
    "origin": "book"
  },
  {
    "id": "ch14-06",
    "chapter": 14,
    "skill": "Rates",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "A machine prints labels at a constant rate of 35 labels per minute. At what rate, in labels per hour, does the machine print the labels?",
    "correctAnswer": "2100",
    "hint": "There are 60 minutes in an hour.",
    "explanation": "$35 \\times 60 = 2{,}100$. Enter 2100.",
    "origin": "book"
  },
  {
    "id": "ch14-07",
    "chapter": 14,
    "skill": "Rates",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A toy train moves along its track at a steady 15 centimeters per second. How many seconds does it take to cover 165 centimeters?",
    "options": [
      "$11$",
      "$150$",
      "$180$",
      "$2{,}475$"
    ],
    "correctAnswer": "$11$",
    "hint": "Time equals distance divided by speed.",
    "explanation": "$165 \\div 15 = 11$.\nWhy the other choices are wrong: D multiplies distance and speed.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-08",
    "chapter": 14,
    "skill": "Rates",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A tank contained 520,000 liters of water before it began draining. Exactly 16 seconds after draining began, 431,200 liters remained. On average, approximately how much water, in liters, drained each second?",
    "options": [
      "$5{,}550$",
      "$26{,}950$",
      "$32{,}500$",
      "$88{,}800$"
    ],
    "correctAnswer": "$5{,}550$",
    "hint": "Find how much drained, then divide by the 16 seconds.",
    "explanation": "Amount drained: $88{,}800$ liters in 16 seconds, or $5{,}550$ per second.\nWhy the other choices are wrong: B divides what remained; D forgets to divide by time.",
    "origin": "book"
  },
  {
    "id": "ch14-09",
    "chapter": 14,
    "skill": "Rates",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "One liter of sealant will cover 12 square meters of a surface. A deck has a total area of $d$ square meters. Which equation represents the total amount of sealant $L$, in liters, needed to apply three coats to the deck?",
    "options": [
      "$L = \\dfrac{d}{4}$",
      "$L = 36d$",
      "$L = \\dfrac{d}{12}$",
      "$L = 12d$"
    ],
    "correctAnswer": "$L = \\dfrac{d}{4}$",
    "hint": "One coat needs $\\dfrac{d}{12}$ liters. Three coats need three times as much.",
    "explanation": "One coat: $\\tfrac{d}{12}$ liters. Three coats: $\\tfrac{3d}{12} = \\tfrac{d}{4}$.\nWhy the other choices are wrong: C is one coat only.",
    "origin": "book"
  },
  {
    "id": "ch14-10",
    "chapter": 14,
    "skill": "Rates",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "A customer spent \\$42 to buy apples at \\$3.50 per pound. How many pounds of apples did the customer buy?",
    "correctAnswer": "12",
    "hint": "Divide the total cost by the price per pound.",
    "explanation": "$42 \\div 3.50 = 12$.",
    "origin": "book"
  },
  {
    "id": "ch14-11",
    "chapter": 14,
    "skill": "Rates",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "free-response",
    "question": "Nadia earns \\$240 a week at her job and saves $\\dfrac{3}{8}$ of it. Saving the same way every week, how many dollars will she have saved after 7 weeks?",
    "correctAnswer": "630",
    "hint": "Find one week's savings first, then multiply by 7.",
    "explanation": "$\\tfrac38 \\cdot 240 = 90$ per week; $90 \\cdot 7 = 630$.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-12",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A certain lake has an area of 2.75 square miles. What is the area, in square yards, of this lake? (1 mile $=$ 1,760 yards)",
    "options": [
      "$640$",
      "$4{,}840$",
      "$3{,}097{,}600$",
      "$8{,}518{,}400$"
    ],
    "correctAnswer": "$8{,}518{,}400$",
    "hint": "A square mile is $1{,}760 \\times 1{,}760$ square yards.",
    "explanation": "1 square mile $= 1{,}760^2 = 3{,}097{,}600$ square yards. $2.75 \\times 3{,}097{,}600 = 8{,}518{,}400$.\nWhy the other choices are wrong: B converts only once; C is one square mile.",
    "origin": "book"
  },
  {
    "id": "ch14-13",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A nature reserve covers 7,744,000 square yards. How many square miles is that? (1 mile $=$ 1,760 yards)",
    "options": [
      "$2.5$",
      "$25$",
      "$4{,}400$",
      "$13{,}629{,}440$"
    ],
    "correctAnswer": "$2.5$",
    "hint": "Divide by $1{,}760^2$, not just by 1,760: there are $1{,}760^2$ square yards in a square mile.",
    "explanation": "$7{,}744{,}000 \\div 1{,}760^2 = 2.5$.\nWhy the other choices are wrong: C divides by 1,760 only once.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-14",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "What length, in centimeters, is equivalent to a length of 37 meters? (1 meter $=$ 100 centimeters)",
    "options": [
      "$0.037$",
      "$0.37$",
      "$3{,}700$",
      "$37{,}000$"
    ],
    "correctAnswer": "$3{,}700$",
    "hint": "Each meter is 100 centimeters.",
    "explanation": "$37 \\times 100 = 3{,}700$.",
    "origin": "book"
  },
  {
    "id": "ch14-15",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A runner ran a distance of 6,160 yards. How far did the runner run, in miles? (1 mile $=$ 1,760 yards)",
    "options": [
      "$0.3$",
      "$3.5$",
      "$4{,}400$",
      "$7{,}920$"
    ],
    "correctAnswer": "$3.5$",
    "hint": "Divide the yards by 1,760.",
    "explanation": "$6{,}160 \\div 1{,}760 = 3.5$.",
    "origin": "book"
  },
  {
    "id": "ch14-16",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "free-response",
    "question": "How many yards are equivalent to 1,332 inches? (1 yard $=$ 36 inches)",
    "correctAnswer": "37",
    "hint": "Divide the inches by 36.",
    "explanation": "$1{,}332 \\div 36 = 37$.",
    "origin": "book"
  },
  {
    "id": "ch14-17",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A sled speeds up at a rate of 4.2 meters per second squared. Expressed in miles per minute squared, what is this acceleration, rounded to the nearest tenth? (Use 1 mile $=$ 1,609 meters.)",
    "options": [
      "$0.2$",
      "$9.4$",
      "$156.6$",
      "$15{,}120$"
    ],
    "correctAnswer": "$9.4$",
    "hint": "“Per second squared” to “per minute squared” multiplies by $60^2$. Then convert meters to miles.",
    "explanation": "Seconds squared to minutes squared multiplies by $60^2 = 3{,}600$: $4.2 \\times 3{,}600 = 15{,}120$ meters per minute squared. Divide by 1,609: $\\approx 9.4$.\nWhy the other choices are wrong: A multiplies by 60 only once; D forgets to convert meters to miles.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-18",
    "chapter": 14,
    "skill": "Unit conversion",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A race car covers 48 yards every second. How many feet per second is that? (1 yard $=$ 3 feet)",
    "options": [
      "$16$",
      "$45$",
      "$51$",
      "$144$"
    ],
    "correctAnswer": "$144$",
    "hint": "Each yard is 3 feet, so the number of feet is larger.",
    "explanation": "$48 \\times 3 = 144$.\nWhy the other choices are wrong: A divides instead of multiplying.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-19",
    "chapter": 14,
    "skill": "Density",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A solid block of oak is a cube that measures 0.80 meters on each edge. This oak has a density of 720 kilograms per cubic meter. To the nearest kilogram, what is the block's mass?",
    "options": [
      "$369$",
      "$461$",
      "$576$",
      "$900$"
    ],
    "correctAnswer": "$369$",
    "hint": "Mass equals density times volume, and the volume of a cube is the edge length cubed.",
    "explanation": "Volume $0.8^3 = 0.512$ m$^3$; mass $= 720 \\times 0.512 \\approx 369$ kg.\nWhy the other choices are wrong: B uses $0.8^2$; C uses $0.8$.",
    "origin": "rewritten"
  },
  {
    "id": "ch14-20",
    "chapter": 14,
    "skill": "Density",
    "satSkill": "ratios-rates",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "The number of deer in a 171-square-mile area is estimated to be 3,591. What is the estimated population density, in deer per square mile, of this area?",
    "options": [
      "$21$",
      "$171$",
      "$3{,}420$",
      "$3{,}762$"
    ],
    "correctAnswer": "$21$",
    "hint": "Density here is deer divided by square miles.",
    "explanation": "$3{,}591 \\div 171 = 21$.",
    "origin": "book"
  }
];
