# Bisectriz

A free, bilingual (Spanish/English) math practice platform: Digital SAT Math
preparation and original math olympiad practice for upper-elementary and secondary
students.

[Practice on Bisectriz](https://bisectriz.com) · [Case study](docs/case-study/README.md) · [Caso de estudio](docs/case-study/README.es.md)

## Content and originality

Every SAT question is original. 473 come from the author's own material (Aldair
Hoyos Torres); the other 547 were written for this bank with Claude Code, Anthropic's
coding agent. Each passes an automatic check against the official practice tests
(no 12+ consecutive words in common). No College Board
material is used or scraped. CI enforces it through a fingerprint manifest;
see [`scripts/sat-bank/README.md`](scripts/sat-bank/README.md).

Olympiad problems are original too: written from scratch for this bank, the same
way, and solved twice. Copyrighted sources (PDFs, the book, the official tests) never enter this
repository.

## Tech stack

| Layer | Technology |
|---|---|
| App | React 19, Vite 7, React Router |
| Styling | Tailwind CSS 4, design tokens in `design/tokens.json`, self-hosted fonts |
| Math | KaTeX (bundled) |
| Auth and data | Supabase (Postgres with row-level security) |
| Hosting | Vercel |
| Offline | vite-plugin-pwa (Workbox precache) |
| Error reporting | Sentry (crash reports only, no personal data) |
| Tests | Vitest + Testing Library; ESLint; GitHub Actions CI |

## Getting started

```bash
npm ci
cp .env.example .env.local   # then fill in your Supabase URL and publishable key
npm run dev                  # http://localhost:5173
```

See [Supabase setup](supabase/README.md) for the database and sign-in configuration.
Set `VITE_FULL_APP=true` in `.env.local` to build the full app.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Build to `dist/` |
| `npm test` / `npm run test:run` | Tests (watch / once) |
| `npm run lint` | ESLint |
| `npm run check:originality` | SAT originality manifest (what CI runs) |
| `npm run tokens` / `tokens:check` | Regenerate / verify CSS from design tokens |
| `npm run check:public` | Nothing internal in the files that go public |

CI (`.github/workflows/ci.yml`) runs lint, tests, content gates (originality,
question banks, tokens, public files) and the build on every pull request.

## Project layout

```
src/
  shell/                  app shell, routes, home and path pages
  practice/               practice, exams, study mode, problem of the week
  guides/                 SAT guides and olympiad strategy lessons
  ui/                     design-system components (Cuaderno)
  data/                   SAT chapters (sat/chNN.js) and the olympiad bank (olimpiada/)
public/question-images/   SAT SVG figures
design/                   tokens and logo
scripts/                  SAT bank tooling, olympiad coverage, token build, release check
supabase/                 schema and RLS checks
docs/                     security model, case study
```

## License

Code: [MIT](LICENSE). Question content, figures, the brand name and logo are
excluded from the license (details in `LICENSE`). SAT® is a trademark of the
College Board, which is not affiliated with this project.
