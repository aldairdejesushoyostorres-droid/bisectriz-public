import { useLanguage } from '../i18n';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { CONTACT_EMAIL, LEGAL, UPDATED } from './content';

// Privacy (/privacidad) and terms (/terminos), set like a short textbook chapter:
// a display title, a lead, then ruled sections at a reading measure.
function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'es' ? 'es' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function LegalPage({ doc }) {
  const { lang } = useLanguage();
  const texts = LEGAL[lang] ?? LEGAL.es;
  const page = texts[doc];
  usePageTitle(page.title);
  return (
    <div className={GUTTER}>
      <article className="flex max-w-[60ch] flex-col gap-10 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{page.title}</h1>
          <p className="type-body m-0 text-muted">{page.lead}</p>
        </header>
        {page.sections.map((s) => (
          <section key={s.title} className="flex flex-col gap-3 border-t border-line pt-5">
            <h2 className="type-heading m-0">{s.title}</h2>
            {s.body.map((p) => <p key={p} className="type-body m-0">{p}</p>)}
          </section>
        ))}
        <footer className="flex flex-col gap-1 border-t border-ink pt-5 font-ui text-sm text-muted">
          <p className="m-0">
            {CONTACT_EMAIL
              ? texts.contact.replace('{email}', CONTACT_EMAIL)
              : texts.contactPending}
          </p>
          <p className="m-0">{texts.updated.replace('{date}', formatDate(UPDATED[doc], lang))}</p>
        </footer>
      </article>
    </div>
  );
}
