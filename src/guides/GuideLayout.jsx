import MathText from '../components/MathText';
import { useT } from '../i18n';
import { Button } from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { GUTTER } from '../shell/AppShell';
import GuideBody from './GuideBody';
import { EXAMPLE_ID, sectionId } from './anchors';

// The page of a guide (SAT) or a strategy lesson (Olimpiada), set like a textbook
// chapter. On a computer the text runs in the main column and a margin column holds
// what to keep at hand: the contents, the key formulas and the link to practise; it
// stays in view while reading. On a phone the key formulas come first, after the title.

function KeyFormulas({ guide, lang }) {
  const t = useT();
  if (!guide.key?.length) return null;
  return (
    <section aria-labelledby="guia-clave" className="flex flex-col gap-3">
      <h2 id="guia-clave" className="type-caption m-0 text-muted">{t('guides.key')}</h2>
      <ul className="cuaderno-grid m-0 flex list-none flex-col divide-y divide-line rounded-sheet border border-line p-0">
        {guide.key.map((k) => (
          <li key={k.label.en} className="flex flex-col gap-1 px-4 py-3">
            <span className="font-ui text-sm text-muted">{k.label[lang]}</span>
            <MathText text={`$${typeof k.tex === 'string' ? k.tex : k.tex[lang]}$`} className="block text-center text-lg" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * caption: the line above the title; practice: { to, label }; back: { to, label }.
 */
export default function GuideLayout({ guide, lang, caption, practice, back }) {
  const t = useT();
  const contents = [
    ...guide.sections.map((s) => ({ id: sectionId(s), label: s.heading[lang] })),
    ...(guide.example ? [{ id: EXAMPLE_ID, label: t('guides.example') }] : []),
  ];
  const practiceButton = <Button to={practice.to}>{practice.label}</Button>;
  return (
    <div className={GUTTER}>
      <div className="grid gap-10 py-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-x-16">
        <header className="flex flex-col gap-4 lg:col-start-1">
          <p className="type-caption m-0 text-muted">{caption}</p>
          <h1 className="type-display m-0">{guide.title[lang]}</h1>
          <p className="type-body m-0 max-w-[56ch] text-muted"><MathText text={guide.summary[lang]} /></p>
        </header>

        <aside className="flex flex-col gap-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="flex flex-col gap-8 lg:sticky lg:top-24">
            <nav aria-labelledby="guia-contenido" className="hidden lg:block">
              <h2 id="guia-contenido" className="type-caption m-0 mb-2 text-muted">{t('guides.contents')}</h2>
              <ol className="m-0 flex list-none flex-col border-t border-ink p-0">
                {contents.map((c) => (
                  <li key={c.id} className="border-b border-line">
                    <a href={`#${c.id}`} className={cx('block rounded-control py-2.5 font-ui text-[15px] text-ink no-underline hover:text-accent', FOCUS)}>{c.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <KeyFormulas guide={guide} lang={lang} />
            <div className="hidden lg:block">{practiceButton}</div>
          </div>
        </aside>

        <article className="flex min-w-0 flex-col gap-10 lg:col-start-1">
          <GuideBody guide={guide} lang={lang} />
          <div className="flex flex-wrap gap-3 border-t border-ink pt-6">
            {practiceButton}
            <Button variant="quiet" to={back.to}>{back.label}</Button>
          </div>
        </article>
      </div>
    </div>
  );
}
