// Chapter 14 topics: Ratios, Rates, and Unit Conversion
// (Problem-Solving & Data Analysis).
// NEW questions written for the bank (PLAN F3-3), beyond the book's practice
// sets. Ids are "ch14-nNN". See scripts/sat-bank/README.md.

const base = { chapter: 14, satSkill: 'ratios-rates', category: 'Problem-Solving & Data Analysis', origin: 'new' };

export default [
  // Batch 11 (F3-3, lote 11/14)
  {
    ...base,
    id: 'ch14-n01',
    skill: 'Rates',
    difficulty: 'Normal',
    type: 'free-response',
    question: 'A printer prints 45 pages in 3 minutes. At this rate, how many pages does it print in 20 minutes?',
    correctAnswer: '300',
    hint: 'Find the number of pages per minute first.',
    explanation: 'The printer prints $45 \\div 3 = 15$ pages per minute, so in 20 minutes it prints $15 \\cdot 20 = 300$ pages.',
  },
  {
    ...base,
    id: 'ch14-n02',
    skill: 'Unit conversion',
    difficulty: 'Hard',
    type: 'multiple-choice',
    question: 'A faucet leaks 6 milliliters of water every 10 seconds. At this rate, how many liters of water does it leak in one day? (1 liter = 1,000 milliliters)',
    options: ['$51.84$', '$8.64$', '$518.4$', '$5.184$'],
    correctAnswer: '$51.84$',
    hint: 'Find the leak per second, multiply by the seconds in a day ($24 \\cdot 60 \\cdot 60$), then convert to liters.',
    explanation: 'The leak is $0.6$ mL per second, and a day has $86{,}400$ seconds, so it leaks $0.6 \\cdot 86{,}400 = 51{,}840$ mL, which is 51.84 liters.\nWhy the other choices are wrong: 8.64 uses 6 mL per second for only 1,440 seconds (it confuses minutes and seconds); 518.4 and 5.184 move the decimal point when converting milliliters to liters.',
  },
  // Batch 14 (F3-3, lote 14/14)
  {
    ...base,
    id: 'ch14-n03',
    skill: 'Rates',
    difficulty: 'Normal',
    type: 'free-response',
    question: 'A printer prints 18 pages in 45 seconds. At this rate, how many pages does it print in 4 minutes?',
    correctAnswer: '96',
    hint: 'Change 4 minutes to seconds, or find the pages printed per second.',
    explanation: 'The rate is $\\frac{18}{45} = 0.4$ pages per second. Four minutes is 240 seconds, so the printer prints $0.4 \\cdot 240 = 96$ pages.',
  },
  {
    ...base,
    id: 'ch14-n04',
    skill: 'Unit conversion',
    difficulty: 'Normal',
    type: 'multiple-choice',
    question: 'A car uses fuel at a rate of 8 liters per 100 kilometers. How many liters of fuel does the car use on a trip of 350 kilometers?',
    options: ['$2.8$', '$28$', '$43.75$', '$280$'],
    correctAnswer: '$28$',
    hint: 'How many groups of 100 kilometers are in 350 kilometers?',
    explanation: '350 kilometers is $3.5$ groups of 100 kilometers, so the car uses $8 \\cdot 3.5 = 28$ liters.\nWhy the other choices are wrong: 2.8 and 280 move the decimal point; 43.75 is $\\frac{350}{8}$, which divides instead of multiplying.',
  },
  {
    ...base,
    id: 'ch14-n05',
    skill: 'Ratios and proportions',
    difficulty: 'Hard',
    type: 'free-response',
    question: 'A drink is made of water and juice concentrate in the ratio $5 : 2$. After 6 more cups of concentrate are added, the ratio of water to concentrate becomes $5 : 4$. How many cups of water are in the drink?',
    correctAnswer: '15',
    hint: 'Write the amounts as $5k$ cups of water and $2k$ cups of concentrate.',
    explanation: 'The water does not change. $\\frac{5k}{2k + 6} = \\frac{5}{4}$ gives $20k = 10k + 30$, so $k = 3$ and there are $5(3) = 15$ cups of water. Check: 15 cups of water with $6 + 6 = 12$ cups of concentrate is $15 : 12 = 5 : 4$. ✓',
  },
];
