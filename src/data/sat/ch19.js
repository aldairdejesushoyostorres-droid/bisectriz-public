// Chapter 19: Sampling, Margin of Error, and Study Design (Problem-Solving & Data Analysis)
// Original questions from Aldair Hoyos Torres's own material (2026),
// adapted for this app. See scripts/sat-bank/README.md.

export default [
  {
    "id": "ch19-01",
    "chapter": 19,
    "skill": "From a sample to a population",
    "satSkill": "inference",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A chess club has 80 members. A random sample of members was asked whether they plan to enter a weekend tournament, and 15\\% of those asked said yes. Using the survey, about how many club members plan to enter the tournament?",
    "options": [
      "$12$",
      "$15$",
      "$68$",
      "$80$"
    ],
    "correctAnswer": "$12$",
    "hint": "Apply the sample's 15\\% to all 80 members.",
    "explanation": "Apply the sample proportion to the whole club: $0.15 \\times 80 = 12$.\nWhy the other choices are wrong: B copies the percent; C is the number who do not intend to join.",
    "origin": "rewritten"
  },
  {
    "id": "ch19-02",
    "chapter": 19,
    "skill": "From a sample to a population",
    "satSkill": "inference",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "$\\begin{array}{lc} \\hline \\text{Poll Results} & \\\\ \\hline \\text{Dana Lee} & 540 \\\\ \\text{Omar Park} & 360 \\\\ \\hline \\end{array}$\nA poll asked 900 randomly chosen voters which of two candidates they plan to vote for; the table shows the results. If 7,200 people vote in the election and the poll is accurate, by about how many votes should Dana Lee win?",
    "options": [
      "$180$",
      "$1{,}440$",
      "$4{,}320$",
      "$5{,}760$"
    ],
    "correctAnswer": "$1{,}440$",
    "hint": "Find Lee's lead as a fraction of the 900 people polled, then apply it to 7,200 voters.",
    "explanation": "Lee's lead is $\\tfrac{540 - 360}{900} = 20\\%$ of voters, and $0.20 \\times 7{,}200 = 1{,}440$.\nWhy the other choices are wrong: A is the lead in the sample only; C is Lee's expected vote total.",
    "origin": "rewritten"
  },
  {
    "id": "ch19-03",
    "chapter": 19,
    "skill": "From a sample to a population",
    "satSkill": "inference",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A company has 500 employees. Mia picked 25 of them at random and found that 18 carpool to work. Using her sample, about how many of the company's employees carpool?",
    "options": [
      "$7$",
      "$360$",
      "$475$",
      "$482$"
    ],
    "correctAnswer": "$360$",
    "hint": "Find the fraction of the sample that carpools, then apply it to all 500 employees.",
    "explanation": "$\\tfrac{18}{25} = 72\\%$, and $0.72 \\times 500 = 360$.\nWhy the other choices are wrong: D adds the sample count to $500 - 25$.",
    "origin": "rewritten"
  },
  {
    "id": "ch19-04",
    "chapter": 19,
    "skill": "Margin of error",
    "satSkill": "inference",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A city wanted to know what fraction of its households recycle. From a random sample of households, it estimated the fraction to be 0.62, with a margin of error of 0.05. Which conclusion about the fraction of all households in the city that recycle is most appropriate?",
    "options": [
      "The true fraction is likely between 0.57 and 0.67.",
      "The true fraction is likely below 0.57.",
      "The true fraction is exactly 0.62.",
      "The true fraction is likely above 0.67."
    ],
    "correctAnswer": "The true fraction is likely between 0.57 and 0.67.",
    "hint": "Plausible values are the estimate plus or minus the margin of error.",
    "explanation": "The plausible range is $0.62 \\pm 0.05$, from 0.57 to 0.67.\nWhy the other choices are wrong: C treats a sample estimate as exact; B and D describe values outside the plausible range.",
    "origin": "rewritten"
  },
  {
    "id": "ch19-05",
    "chapter": 19,
    "skill": "Margin of error",
    "satSkill": "inference",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "An analyst recorded the price of a loaf of bread at 40 randomly chosen stores in a state and estimated the statewide mean price as \\$3.85, with a margin of error of \\$0.12. Which statement about the mean price at all stores in the state is plausible?",
    "options": [
      "It is between \\$3.73 and \\$3.97.",
      "It is either less than \\$3.73 or greater than \\$3.97.",
      "It is less than \\$3.73.",
      "It is greater than \\$3.97."
    ],
    "correctAnswer": "It is between \\$3.73 and \\$3.97.",
    "hint": "Add and subtract the margin of error from \\$3.85.",
    "explanation": "$3.85 \\pm 0.12$ gives the interval from 3.73 to 3.97.",
    "origin": "rewritten"
  },
  {
    "id": "ch19-06",
    "chapter": 19,
    "skill": "Margin of error",
    "satSkill": "inference",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "Two researchers each select a random sample from the same population of adults to estimate the mean number of hours of sleep per night. Researcher A uses a sample of 400 adults, and researcher B uses a sample of 100 adults. Which of the following is most likely true?",
    "options": [
      "Researcher A's estimate will have a smaller margin of error.",
      "Researcher B's estimate will have a smaller margin of error.",
      "Both estimates will have the same margin of error.",
      "Researcher B's estimate will be exactly correct."
    ],
    "correctAnswer": "Researcher A's estimate will have a smaller margin of error.",
    "hint": "Bigger random samples give more precise estimates.",
    "explanation": "Larger random samples produce smaller margins of error.\nWhy the other choices are wrong: B reverses the relationship.",
    "origin": "book"
  },
  {
    "id": "ch19-07",
    "chapter": 19,
    "skill": "Study design and conclusions",
    "satSkill": "study-design",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Hard",
    "type": "multiple-choice",
    "question": "A researcher randomly assigned 200 volunteers to use either a new study app or a standard textbook for four weeks. At the end, the group that used the app had a significantly higher average test score. Which of the following is the most appropriate conclusion?",
    "options": [
      "The app causes higher test scores for all students in the country.",
      "The app is likely to cause higher test scores for people similar to the volunteers.",
      "No conclusion about cause can be made, because the study was not random.",
      "Using a textbook causes lower test scores for all students."
    ],
    "correctAnswer": "The app is likely to cause higher test scores for people similar to the volunteers.",
    "hint": "Random assignment allows a cause-and-effect conclusion, but volunteers are not a random sample of everyone.",
    "explanation": "Random assignment supports a cause-and-effect conclusion. But the participants were volunteers, not a random sample, so the conclusion applies only to people like them.\nWhy the other choices are wrong: A over-generalizes to a population that was not sampled.",
    "origin": "book"
  },
  {
    "id": "ch19-08",
    "chapter": 19,
    "skill": "Study design and conclusions",
    "satSkill": "study-design",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A survey of a random sample of 1,000 students in a state found that students who eat breakfast every day have higher average grades than students who do not. Which of the following is the most appropriate conclusion?",
    "options": [
      "Eating breakfast every day causes students in the state to earn higher grades.",
      "Earning higher grades causes students to eat breakfast.",
      "Among students in the state, eating breakfast every day is associated with higher grades.",
      "No conclusion can be made about students in the state."
    ],
    "correctAnswer": "Among students in the state, eating breakfast every day is associated with higher grades.",
    "hint": "Random sampling lets you generalize, but with no assigned treatment you can only claim an association.",
    "explanation": "Random sampling allows generalizing to the state's students, but no treatment was assigned, so the study shows association, not cause.\nWhy the other choices are wrong: A claims causation from an observational study.",
    "origin": "book"
  },
  {
    "id": "ch19-09",
    "chapter": 19,
    "skill": "Study design and conclusions",
    "satSkill": "study-design",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Easy",
    "type": "multiple-choice",
    "question": "A city council surveyed a random sample of 300 residents of Maple City about building a new park. To which of the following groups can the results most appropriately be generalized?",
    "options": [
      "All residents of Maple City",
      "All residents of the state that includes Maple City",
      "All residents of cities that are building parks",
      "Only the 300 residents surveyed"
    ],
    "correctAnswer": "All residents of Maple City",
    "hint": "Results generalize to the population the sample was randomly drawn from.",
    "explanation": "Results generalize to the population that was randomly sampled: Maple City residents.\nWhy the other choices are wrong: D is too narrow: random sampling is what allows generalization.",
    "origin": "book"
  },
  {
    "id": "ch19-10",
    "chapter": 19,
    "skill": "Study design and conclusions",
    "satSkill": "study-design",
    "category": "Problem-Solving & Data Analysis",
    "difficulty": "Normal",
    "type": "multiple-choice",
    "question": "A gardener wants to determine whether a new fertilizer causes tomato plants to grow taller. Which of the following study designs is most appropriate?",
    "options": [
      "Survey gardeners about whether they use the fertilizer and how tall their plants grow.",
      "Measure the tallest tomato plants in a town and check which fertilizer each used.",
      "Randomly assign 60 similar plants so that half receive the fertilizer and half do not, then compare their heights.",
      "Give the fertilizer to all plants and measure their heights at the end of the season."
    ],
    "correctAnswer": "Randomly assign 60 similar plants so that half receive the fertilizer and half do not, then compare their heights.",
    "hint": "To show cause and effect, you need random assignment and a comparison group.",
    "explanation": "A cause-and-effect claim requires random assignment to a treatment group and a comparison group.\nWhy the other choices are wrong: D has no comparison group; A and B are observational.",
    "origin": "book"
  }
];
