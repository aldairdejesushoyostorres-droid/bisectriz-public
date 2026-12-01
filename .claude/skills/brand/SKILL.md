---
name: brand
description: The product's design system, "Cuaderno" (owner's pick, 1 Nov 2026) — a fine textbook in serif on quiet paper. Use for ANY visual or UI work in this repo (screens, components, icons, images, copy tone) before writing markup or CSS. Replaces the rejected Relieve skill.
---

# Cuaderno — the brand

The app should feel like **a beautifully set math textbook**: serif type, a table of
contents with dotted leaders, problems on graph paper, notes in the margin. Academic and
premium-minimal, with Apple-like restraint: lots of space, one accent, thin lines, no
decoration that doesn't carry meaning. The math is the protagonist.

Provisional name: **Bisectriz** (owner wants more options; the name lives only in
`BRAND_NAME` in `src/ui/Logo.jsx`, so renaming is a one-line change plus copy).

## Sources of truth
| What | Where |
|---|---|
| Tokens (color, type, space, radius, shadow, motion, grid) | `design/tokens.json` → `npm run tokens` → `src/styles/brand-tokens.css` + `brand-theme.css` (generated; never edit by hand). `npm run tokens:check` fails if stale. |
| Hand-written CSS (graph paper, dotted leader, reduced motion) | `src/styles/brand-base.css` |
| Components | `src/ui/` (exported from `src/ui/index.js`); live gallery at `/ui-kit` in `npm run dev` |
| Logo | `design/logo/` (`mark.svg`, `favicon.svg`, `icon-180/512.png`; `render.mjs` re-renders with the installed Chrome) and `Logo`/`LogoMark` in `src/ui/Logo.jsx` |
| Original mockups | Canvas "Direcciones visuales", direction B: <https://claude.ai/artifact/MGvQeEKtVx3SdpKKWMeCgL> |
| Details | `references/components.md`, `references/voice.md` |

## Rules
1. **Colors only through tokens** — Tailwind utilities `bg-paper`, `bg-surface`, `text-ink`,
   `text-muted`, `border-line`, `border-control`, `bg-accent`, `text-on-accent`,
   `bg-accent-soft`, `text-correct`/`bg-correct-soft`, `text-wrong`/`bg-wrong-soft`,
   `outline-focus`. No hex values in components. Both themes come for free
   (`data-theme` on `<html>`, else the device setting).
2. **One accent** (slate green `accent`). It marks the next step and the current
   selection — never decoration. One primary button per screen.
3. **Type**: `font-serif` (Newsreader) for headings, problem statements, answers, numerals,
   captions (italic) and index entries; `font-ui` (Instrument Sans) for controls, labels,
   metadata. Use the `type-*` classes (`type-display`, `type-heading`, `type-entry`,
   `type-statement`, `type-statement-kids`, `type-caption`, `type-numeral`, `type-score`,
   `type-body`, `type-ui`, `type-small`, `type-label`). Math through `<MathText>` (KaTeX).
4. **Lines, not boxes.** Separate with hairlines (`border-line`) and rules (`border-ink`
   for a section top). Boxes only for the graph-paper `Sheet`, answer controls, and the
   wrong-answer `MarginNote`. No shadows except `shadow-lift` on floating layers
   (calculator, menus). No gradients, glass, emoji, or colored left borders.
5. **Textbook devices** carry meaning: dotted leaders = index/score rows (`IndexRow`);
   graph paper = "this is the problem" (`Sheet`); superscript ¹ links a statement to its
   margin note; answers lettered "(a)" in italic serif.
6. **Layout**: 64px page gutter on computer (`sm:px-16`), 16–26px on phone; a 280px margin
   column for notes on computer that drops below the content on phone; text measure ≤ 56ch
   for solutions. Phone (390px) and computer are equal citizens.
7. **Accessibility (WCAG 2.1 AA, binding)**: token pairs are contrast-tested in
   `src/styles/__tests__/tokens.test.js` — add a pair there when you introduce a new
   combination. Targets ≥ 44px. Visible focus = 2px `outline-focus` ring, offset 2px
   (`FOCUS`/`FOCUS_WITHIN` in `src/ui/cx.js`). Native controls (radios inside answers,
   real buttons/links). Color is never the only signal (icons + words + strike-through).
8. **Motion**: short and quiet (`duration-150`, `ease-cuaderno`), color/opacity only; no
   bounce, no confetti. `prefers-reduced-motion` turns it off globally.
9. **Never** apply Relieve (maps, altitude, contour lines, mountain metaphors, Schibsted).

## Before you ship visual work
- Build it from `src/ui` primitives; add a primitive (with a test and a `/ui-kit` example)
  rather than one-off styling when a pattern repeats.
- Check light **and** dark, phone **and** computer, keyboard only.
- Copy follows `references/voice.md`, in ES and EN.
