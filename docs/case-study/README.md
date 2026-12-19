# Bisectriz: a case study

[Leer en español](README.es.md) · [Watch the 30-second tour](tour.mp4)

> **Pre-launch review · November 27, 2026.** The platform is available at
> [bisectriz.com](https://bisectriz.com/). The measurements on this page come from
> project tests.

![Home screen on a computer](home-desktop.png)

## The problem

Students in Latin America and Spain who prepare for the SAT or for math olympiads
mostly practise from PDFs and scattered websites. Good material tends to be in
English, sit behind a subscription, or ask for an account before the first exercise.

Bisectriz is free and bilingual. You can open it and practise without signing up.
It covers SAT Math and olympiad problems from 5th grade to the last year of secondary
school.

## Who did what

Aldair Hoyos Torres is a math teacher. He contributed the first 473 SAT exercises,
defined the audience and scope, chose the Cuaderno design and led the review of the
content and platform.

Claude Code developed the first version and expanded the exercise banks under Aldair's
direction. Codex continued the launch preparation, including translating the SAT
bank, fixing practice features and improving performance. Recent changes were reviewed
in previews before being merged on GitHub.

## What it includes

| | |
|---|---|
| SAT Math | 1,020 original exercises in Spanish and English, 19 skills, 84 figures, a guide per skill, a diagnostic and a study plan |
| SAT mock test | Two adaptive modules of 22 exercises and 35 minutes each, with results by module and domain, a question-by-question review and targeted practice |
| Olympiad | 100 elementary and 300 secondary original problems, in Spanish and English |
| Olympiad exam | 75-minute timed exam, 3/4/5 points with a penalty for wrong answers; study mode; practice by year, topic and level |
| Extras | 7 strategy lessons; 12 weeks of problem of the week, at two levels |
| For everyone | Spaced review, offline use, light and dark themes, and optional accounts |
| Accounts | Sign in with Google or an email link and sync progress across devices after confirming your age |

| | |
|---|---|
| ![A wrong answer, with its solution and when it will return](wrong-answer-desktop.png) | ![The SAT mock test, with its answer sheet and timer](mock-exam-desktop.png) |
| ![Mock test results from a simulated session](mock-results-desktop.png) | ![A guide with worked math](guide-desktop.png) |

## Design

The chosen direction, "Cuaderno", treats the app as a well-set math textbook: a serif
typeface, an index with dotted leaders, each problem on graph paper, notes in the
margin. One accent color marks the next step and nothing else. The owner picked it
from four directions, each mocked up with real screens on phone and computer, in light
and dark.

Colors, type and spacing live in one tokens file. A test checks the contrast of every
color pair in both themes.

| | | |
|---|---|---|
| ![Home on a phone](home-phone.png) | ![An elementary problem on a phone](primary-phone.png) | ![A SAT exercise on a phone, dark theme](sat-phone-dark.png) |

## How changes were reviewed

Every pull request has to pass lint, tests, the build and the content gates:

- **Originality.** No SAT exercise may share 12 or more consecutive words with the
  official practice tests. A flagged exercise is reworded, never excused.
- **Answers solved twice.** Each new answer was worked by hand and checked again
  independently, usually by a program, before it could enter a bank.
- **Bank tests.** Math must render, answers must match their options, figures must exist.
- **Public files.** A check scans everything that will go public for internal notes and
  private data.

Alongside the automated checks, Aldair used phones, tablets and computers to review
practice, guides and the mock test. He also checked that saved progress returned
after signing in from a different browser.

## Things that went wrong

- **Permission refused.** The first plan used an existing competition's problems. The
  organizers said no, so original problems were written and nothing from
  that competition stayed in the product.
- **Exercises that could not be answered.** During the accessibility pass, three SAT
  exercises turned out to have graphs as answer choices that the new app never drew.
  No test had caught it.
- **Wrong advice.** The exam rules said leaving a question blank beats guessing. With
  five choices and a penalty of a quarter of the points, a blind guess averages zero.
  The copy review caught the contradiction with a lesson.
- **Pages that jumped.** Guides shifted while loading because the text font arrived
  late and paragraphs rewrapped. Loading that font first brought the shift close to zero.
- **A privacy bug before it shipped.** The code that clears the device when an account is
  deleted looked for an old key prefix, so it would have left the progress behind.

## Measurements

- **Accessibility:** automated WCAG 2.1 A and AA checks on 23 routes and the running
  exams, contrast of every color pair, reflow at 320 px. Three problems overflowed at that
  width and were fixed. Not yet tried with a real screen reader.
- **Performance:** SAT practice on `bisectriz.com` had a median performance score
  of 95 (94–96) and scored 100 for accessibility across three mobile Lighthouse runs.
  The earlier local measurement across 16 routes scored between 90 and 95.
- **Security:** the pre-launch review found no high or critical issues. Sign-in was
  updated so people can confirm which account they are connecting before syncing progress.

## Before launch

The final checks on the main domain and the transition from the previous addresses are
still ahead. An incomplete account is deleted after 30 days if the person has yet to
confirm their age and there is no progress saved to the cloud.

## Stack

React 19, Vite, Tailwind CSS 4, KaTeX, Supabase (Postgres with row-level security),
Vercel. To regenerate the images and the video, see
`scripts/release/capture-case-study.mjs`. The mock results come from a simulated session.
The 200–800 Bisectriz scale is a linear conversion of the number correct. It does
not predict an official SAT score.
