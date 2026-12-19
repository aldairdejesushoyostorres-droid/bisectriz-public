# SAT question bank

The SAT module's questions are **original**. The first ones come from
Aldair Hoyos Torres's own material (2026), adapted for this app. No College Board content
is used. The 10 official Digital SAT practice tests are used only as a
reference, to check that our wording does not copy theirs; they never enter
this repo.

## Where things live

| Path | What it is |
|---|---|
| `src/data/sat/chNN.js` | One module per book chapter (3–23): the questions themselves. **Edit questions here.** |
| `src/data/sat/new/chNN.js` | Questions written later for the bank (PLAN F3-3), one module per chapter topic, ids `chNN-nNN`, `origin: 'new'`. Batches follow the coverage gap list. |
| `src/data/SATQuestions.js` | Assembles the chapters into `ALL_SAT_BANKS[category][Easy\|Normal\|Hard]`, the shape the app uses. |
| `src/data/__tests__/SATQuestions.test.js` | Integrity checks: ids, categories, keys, hints, figures exist, KaTeX renders. Runs in CI. |
| `scripts/sat-bank/figure-specs.json` | One JSON spec per figure (graphs, scatterplots, charts, geometry). |
| `scripts/sat-bank/figures.mjs` | Draws a spec as SVG, in one consistent style. |
| `scripts/sat-bank/render-figures.mjs` | Writes every spec to `public/question-images/sat/<id>.svg`. |
| `scripts/sat-bank/review-figures.mjs` | Contact sheets for the visual check every figure needs before it ships. |
| `scripts/sat-bank/check-originality.mjs` | The originality gate (below). |
| `scripts/sat-bank/originality-manifest.json` | Fingerprints of the text that last passed the gate; CI checks it. |
| `scripts/sat-bank/coverage.mjs` | Coverage plan (`npm run sat:coverage`): count per official skill × difficulty against the ~1,000 target, and the gap list new batches fill. |

## Question fields

```js
{
  id: 'ch04-17',               // chapter-question (new questions: 'ch04-n17')
  chapter: 4,
  skill: 'Slope and intercepts',  // the book's topic (finer than satSkill)
  satSkill: 'linear-functions',   // one of the 19 Digital SAT skills (src/data/satSkills.js)
  category: 'Algebra',         // the chapter's SAT domain (satSkill may sit in another;
                               // those are listed in SATQuestions.test.js)
  difficulty: 'Normal',        // Easy | Normal | Hard
  type: 'multiple-choice',     // or 'free-response'
  question: 'What is ... $y = 2x$?',   // MathText: $...$ is math
  image: '/question-images/sat/ch04-17.svg',      // optional
  options: ['...', '...', '...', '...'],          // multiple choice only
  optionImages: ['...A.svg', ...],                // when the choices are graphs
  correctAnswer: '$y = -2x + 6$',                 // must equal one option exactly
  acceptedAnswers: ['-5'],                        // free response: other correct entries
  hint: 'A nudge that does not give the answer away.',
  explanation: 'Worked solution.\nWhy the other choices are wrong: ...',
  origin: 'book',              // 'book', 'rewritten' (reworded for originality) or 'new'
}
```

Typed answers are graded by `src/utils/answerCheck.js` using the Digital SAT
rules (fractions equal decimals, rounding/truncation must fill the box), so
`correctAnswer` only needs one form.

## Displaying the choices

Keep the source options, Spanish translations, figure metadata and originality
fingerprints in author order. `src/data/sat/choiceOrder.js` holds the reviewed
display permutations by question ID. For example, `bdca` displays B, D, C, A.
Unlisted items keep their source order. `fromSAT` assigns the display letters
after matching the source index to its content and key. This keeps the same
answer in practice, review, diagnostic, mock and both languages.

When reviewing an edit, check the wording in both languages for references
to letters or positions such as "the third choice". Leave those positions
fixed. Keep graph choices in their authored order. To rebalance, move only
unreferenced options, preferably in questions whose distractors are described
by value. Check the result with
`npx vitest run src/data/__tests__/choiceOrder.test.js`. This checks the
displayed answer counts (maximum spread of one overall, by skill, difficulty,
domain, domain with difficulty, and original vs new batches). A particular
random practice session can still have several answers with the same letter.

## Adding or changing a question

1. Edit the chapter module (a new question goes in `src/data/sat/new/chNN.js`).
   Solve the problem yourself and confirm the key; new questions are solved a
   second time independently (a numeric check of the key and every option).
2. If it has a figure, add or update its spec in `figure-specs.json`, then
   `node scripts/sat-bank/render-figures.mjs <id>` and check it with
   `node scripts/sat-bank/review-figures.mjs <out dir> <id>`.
3. `npm test`: the bank tests must pass.
4. Run the originality gate (needs the official practice-test PDFs, kept
   outside the repo):

   ```bash
   node scripts/sat-bank/check-originality.mjs --official "<folder with the official PDFs>"
   ```

   It fails if any question shares 12 or more consecutive words with an
   official test. Generic phrasing ("What is the value of x?") is much shorter
   than that; a copied question is not. Fix flagged questions by rewording
   them (new context, wording and numbers), not by adding them to the
   allowlist. `originality-allowlist.json` is only for reviewed false alarms.

   On PASS it rewrites `originality-manifest.json` (a one-way fingerprint of
   each question's stem and options; no official text). Commit it with the
   question. CI cannot see the official tests, so it runs
   `npm run check:originality`, which fails if any question is new or changed
   since the last passing run.
