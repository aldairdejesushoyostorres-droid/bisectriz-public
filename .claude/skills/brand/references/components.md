# Cuaderno components (`src/ui`)

All primitives are accessible by construction; keep their APIs when restyling.

| Component | Use | Key props |
|---|---|---|
| `Logo`, `LogoMark`, `BRAND_NAME` | Top of every page; mark alone for icons | `size` md/lg, `mark`; mark: `size`, `title` (omit = decorative) |
| `Button` | Actions. `primary` (accent, one per screen) · `secondary` (ink outline: "Next exercise") · `quiet` (hairline: Calculator, Back to index) · `ink` (exam navigation) · `link` | `variant`, `size` md (44px) / lg (52px), `to` (router link), `href` |
| `ToolButton` | Quiet tools in the session bar | `icon`, `label`, `iconOnly`, `pressed` |
| `LanguageSwitch` | "ES EN" — two quiet words, current one in ink. Every screen. Can be controlled for a single problem | `value`, `onChange`, `label`, `options` |
| `ThemeSwitch` | Light / dark next to `LanguageSwitch` in the header: one quiet icon button cycling automatic → light → dark; the accessible name says what the next press does | (none) |
| `SessionBar` | Ruled bar over a practice screen: back, where you are (serif title + muted subtitle), timer, tools | `title`, `subtitle`, `backTo`/`onBack`, `backLabel`, `timer`, `timerLabel`, `timerUrgent` |
| `Sheet` | The problem statement on graph paper, with an italic caption and an optional superscript note mark | `caption`, `note` |
| `AnswerGroup` | Radio group of native radios; becomes a plain list when `locked` | `name`, `labelledBy`/`label`, `locked`, `layout`: `list` (ruled rows; phones and long answers) · `row` (boxed, 4 across from sm; short SAT answers) · `tiles` (5 across; olympiad) |
| `AnswerChoice` | "(b) 3" in serif. States `idle · selected · correct · incorrect · dimmed`; checked answers get a 2px underline, a tag ("Correct"/"Your answer") and the wrong one is struck through | `letter` (shown as given, e.g. `a` for SAT, `A` for olympiad), `state`, `tag`, `onSelect` |
| `AnswerTile` | "(D) 10" tile for Olimpiada; `size="lg"` for primaria | `letter`, `value`, `state`, `size` |
| `Verdict` | One status line after checking: icon + words + color | `tone` correct/incorrect |
| `Explanation` | The worked solution: serif heading ("Solution") + steps; ≤ 56ch | `title`, `others`, `othersTitle` |
| `Hint` | The hint as a margin note, only on request | `title`, `onHide`, `hideLabel` |
| `MarginNote` | "*Skill.* Solve linear systems." Notes in the 280px margin column; `tone="wrong"` = the note after a mistake on a soft tint | `label`, `mark`, `tone` |
| `IndexRow` | Table-of-contents entry with dotted leader: home index (lg, links) and results by skill (md, plain) | `title`, `page`, `pageTone` accent/wrong, `description`, `to`, `size` |
| `Stat` | Serif numeral + label ("5 days in a row"); `tone="accent"` for the actionable one | `value`, `label`, `tone` |
| `Score` | The huge session result "7/10", read as one phrase | `correct`, `total`, `label` |
| `Notice` | Empty and error states: ruled top, serif title, one action at most | `tone` info/error, `title`, `action` |
| `Icon` | Lucide line icons at 1.5px stroke (`back hint calculator flag offline check cross`) | `name`, `size` |

## Screen recipes (from the approved mockups)
- **Home**: `Logo` + nav + `LanguageSwitch` · `type-display` greeting · "Continue where you
  left off" block (rule on top, hairline under, serif title, accent "Continue") · `Stat`s
  at the bottom · right column: italic "Index" caption + three `IndexRow`s (SAT count,
  secundaria count, primaria "new" in accent italic).
- **Question**: `SessionBar` · `Sheet` (caption "Exercise 4¹", math, statement in English
  for SAT) · `AnswerGroup layout="row"` on computer / `list` on phone · primary "Check" +
  quiet "Calculator" · margin column: Hint¹, Skill, Level.
- **Wrong answer**: correct and chosen answers with underlines + tags · "Solution"
  `Explanation` · secondary "Next exercise" · margin: wrong `MarginNote` ("You chose 8,
  the value of x…") + spaced-review note (1/3/7/14 days).
- **Results**: italic caption · `Score` · primary "Review mistakes" + quiet "Back to the
  index" · right: ruled list of `IndexRow size="md"` per skill (weakest in `wrong`).
- **Olimpiada exam**: serif exam title, tabular timer, quiet "Hand in" · caption "Problem 14
  of 30, worth 4 points" · `tiles` · quiet "Previous" + ink "Next" · margin: answer sheet
  grid (answered = surface box, current = accent, blank = dashed) + scoring rule.
- **Primaria**: figure on a `Sheet`, `type-statement-kids`, tiles `size="lg"`, "Show a
  hint" as a link button.
