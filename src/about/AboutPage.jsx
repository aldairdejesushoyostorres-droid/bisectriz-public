import { useLanguage } from '../i18n';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { Button } from '../ui';
import { ABOUT, DONATE, PHOTO } from './content';

// About (/acerca): who makes Bisectriz and why, in the owner's words, set like the
// legal pages: a display title, then the text at a reading measure. The portrait
// sits beside the text on a computer and above it on a phone.
export default function AboutPage() {
  const { lang } = useLanguage();
  const page = ABOUT[lang] ?? ABOUT.es;
  usePageTitle(page.title);
  return (
    <div className={GUTTER}>
      <article className="flex flex-col gap-10 py-12 sm:py-20">
        <h1 className="type-display m-0">{page.title}</h1>
        <div className="flex flex-col gap-8 border-t border-ink pt-6 lg:flex-row-reverse lg:items-start lg:justify-end lg:gap-16">
          <figure className="m-0 flex w-44 flex-none flex-col gap-2 sm:w-56 lg:w-64">
            <img
              src={PHOTO}
              alt={page.photoAlt}
              width="640"
              height="800"
              className="block aspect-[4/5] h-auto w-full rounded-sheet object-cover"
            />
            <figcaption className="font-serif text-base italic text-muted">Aldair Hoyos Torres</figcaption>
          </figure>
          <div className="flex max-w-[60ch] flex-col gap-6">
            {page.paragraphs.map((p) => <p key={p} className="type-body m-0">{p}</p>)}
            {/* Text and button side by side from sm, centered on each other; stacked on a phone. */}
            <section className="mt-4 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <p className="type-body m-0 text-muted">
                {page.support.map((line) => <span key={line} className="block">{line}</span>)}
              </p>
              <Button variant="secondary" className="flex-none" href={DONATE} target="_blank" rel="noopener noreferrer">{page.supportButton}</Button>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
