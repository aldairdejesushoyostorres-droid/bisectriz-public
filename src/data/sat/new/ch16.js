// Chapter 16 topics: One-Variable Data (Problem-Solving & Data Analysis).
// NEW questions written for the bank (PLAN F3-3), beyond the book's practice
// sets. Ids are "ch16-nNN". See scripts/sat-bank/README.md.

const base = { chapter: 16, satSkill: 'one-var-data', category: 'Problem-Solving & Data Analysis', origin: 'new' };

export default [
  // Batch 14 (F3-3, lote 14/14)
  {
    ...base,
    id: 'ch16-n01',
    skill: 'How changes affect statistics',
    difficulty: 'Hard',
    type: 'free-response',
    question: 'The mean of a list of 8 numbers is 15. When one number is removed from the list, the mean of the remaining 7 numbers is 14. What number was removed?',
    correctAnswer: '22',
    hint: 'Use the means to find the sum of each list.',
    explanation: 'The 8 numbers add up to $8 \\cdot 15 = 120$, and the remaining 7 add up to $7 \\cdot 14 = 98$. The removed number is $120 - 98 = 22$.',
  },
  {
    ...base,
    id: 'ch16-n02',
    skill: 'How changes affect statistics',
    difficulty: 'Hard',
    type: 'multiple-choice',
    question: 'A class of 9 students has a median test score of 78. Two more students take the test and score 95 and 99. Which statement about the median score of all 11 students must be true?',
    options: ['It is equal to 78.', 'It is greater than 78.', 'It is at least 78.', 'It is at least 95.'],
    correctAnswer: 'It is at least 78.',
    hint: 'In order, the median of 9 scores is the 5th, and the median of 11 scores is the 6th. Where can the two new scores go?',
    explanation: 'Both new scores are above 78, so they land above the old 5th score. The new median, the 6th score, is either the old 6th score or 95, whichever is smaller, and both are at least 78.\nWhy the other choices are wrong: it equals 78 only if the old 6th score was also 78 (for example, scores 70, 72, 74, 76, 78, 78, 80, 85, 90); it is greater than 78 only when the old 6th score is above 78, which is not guaranteed; it is at least 95 only if the old 6th score was 95 or more.',
  },
  {
    ...base,
    id: 'ch16-n03',
    skill: 'Center and spread',
    difficulty: 'Hard',
    type: 'multiple-choice',
    question: 'Data set A is 4, 6, 8, 10, 12. Data set B is made by multiplying each value in data set A by 3 and then subtracting 5. Which statement is true?',
    options: [
      'The mean of B is 19, and the standard deviation of B is 3 times the standard deviation of A.',
      'The mean of B is 19, and the standard deviation of B is equal to the standard deviation of A.',
      'The mean of B is 24, and the standard deviation of B is 3 times the standard deviation of A.',
      'The mean of B is 19, and the standard deviation of B is 5 less than 3 times the standard deviation of A.',
    ],
    correctAnswer: 'The mean of B is 19, and the standard deviation of B is 3 times the standard deviation of A.',
    hint: 'Multiplying stretches the distances from the mean; subtracting only slides every value.',
    explanation: 'The mean of A is 8, so the mean of B is $3(8) - 5 = 19$ (B is 7, 13, 19, 25, 31). Multiplying by 3 triples every distance from the mean, so the standard deviation triples; subtracting 5 moves all values together and does not change the spread.\nWhy the other choices are wrong: the spread does change, because of the factor 3; 24 is $3 \\cdot 8$ without subtracting 5; subtracting 5 does not affect the standard deviation.',
  },
];
