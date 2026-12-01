import MathText from '../components/MathText';
import { useT } from '../i18n';
import { Sheet } from '../ui';
import { EXAMPLE_ID, sectionId } from './anchors';

// The text of a guide or strategy lesson, set like a textbook chapter: its sections
// and, when it has one, a worked example. A paragraph may hold a formula on its own
// line ("…the formula:\n$x = …$\n…"), which MathText centers with a line of space.
// The example: the statement on graph paper, then numbered steps (each a sentence and,
// when it has one, its equation centered below), then the answer under a rule.
// Geometry guides add figures: a section's `figures` (each after paragraph `after`,
// the last by default) and `exampleFigure`, drawn under the example's statement.

// A figure of a guide (geometry): one SVG, or one per language when it has words.
function Figure({ figure, lang }) {
  const src = typeof figure.src === 'string' ? figure.src : figure.src[lang];
  return (
    <figure className="m-0 self-center py-2">
      <img src={src} alt={figure.alt[lang]} loading="lazy" className="cuaderno-figure block h-auto max-h-80 w-auto max-w-full" />
    </figure>
  );
}

function Example({ example, figure, lang }) {
  const t = useT();
  return (
    <section id={EXAMPLE_ID} aria-labelledby={`${EXAMPLE_ID}-h`} className="flex scroll-mt-24 flex-col gap-5 border-t border-line pt-6">
      <h2 id={`${EXAMPLE_ID}-h`} className="type-heading m-0">{t('guides.example')}</h2>
      <Sheet caption={t('guides.exampleCaption')}>
        <MathText text={example.statement} className="block whitespace-normal" />
        {figure ? <Figure figure={figure} lang={lang} /> : null}
      </Sheet>
      <ol className="m-0 list-none p-0">
        {example.steps.map((s, i) => (
          <li key={s} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-line py-4 sm:grid-cols-[2.75rem_minmax(0,1fr)]">
            <span aria-hidden="true" className="font-serif text-xl italic leading-snug text-accent">{i + 1}</span>
            <MathText text={s} className="type-statement block whitespace-normal font-serif" />
          </li>
        ))}
      </ol>
      <p className="type-statement m-0 grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-3 font-serif sm:grid-cols-[2.75rem_minmax(0,1fr)]">
        <span aria-hidden="true" />
        <span>
          <span className="mr-2 italic text-muted">{t('guides.answer')}</span>
          <MathText text={example.answer} />
        </span>
      </p>
    </section>
  );
}

export default function GuideBody({ guide, lang }) {
  return (
    <>
      {guide.sections.map((s) => (
        <section key={s.heading.en} id={sectionId(s)} className="flex scroll-mt-24 flex-col gap-4 border-t border-line pt-6">
          <h2 className="type-heading m-0">{s.heading[lang]}</h2>
          {s.body[lang].map((p, i) => (
            <div key={p} className="contents">
              <MathText text={p} className="type-statement block whitespace-normal font-serif" />
              {(s.figures ?? []).filter((fig) => (fig.after ?? s.body[lang].length - 1) === i).map((fig) => <Figure key={fig.alt.en} figure={fig} lang={lang} />)}
            </div>
          ))}
        </section>
      ))}
      {guide.example ? <Example example={guide.example[lang]} figure={guide.exampleFigure} lang={lang} /> : null}
    </>
  );
}
