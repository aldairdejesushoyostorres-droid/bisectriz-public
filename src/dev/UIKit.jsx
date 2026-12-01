import { useState } from 'react';
import { useTheme } from '../app/theme';
import { useT } from '../i18n';
import MathText from '../components/MathText';
import {
  AnswerChoice, AnswerGroup, AnswerTile, Button, Explanation, Hint, IndexRow, LanguageSwitch, Logo, LogoMark,
  MarginNote, Notice, Score, SessionBar, Sheet, Stat, ThemeSwitch, ToolButton, Verdict,
} from '../ui';

// Dev-only review page for the Cuaderno primitives (route /ui-kit, never in production builds).
// Real content: SAT ch06-03 and an original primaria problem (3 shirts × 2 trousers = 6).
const CHOICES = ['$-1$', '$3$', '$8$', '$13$'];
const LETTERS = ['a', 'b', 'c', 'd'];
const RIGHT = 'a';

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-5 border-t border-line pt-6">
      <h2 className="type-caption m-0 text-muted">{title}</h2>
      {children}
    </section>
  );
}

export default function UIKit() {
  const t = useT();
  const { preference, setPreference } = useTheme();
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [tile, setTile] = useState(null);
  const [hint, setHint] = useState(false);
  const [toolOn, setToolOn] = useState(false);

  const stateOf = (l) => {
    if (!checked) return picked === l ? 'selected' : 'idle';
    if (l === RIGHT) return 'correct';
    return l === picked ? 'incorrect' : 'dimmed';
  };

  return (
    <div className="min-h-screen bg-paper font-ui text-ink">
      <SessionBar title="SAT, capítulo 6" subtitle={t('progress.exercise', { current: 4, total: 10 })} backTo="/" backLabel={t('common.back')} timer="12:40" timerLabel={t('practice.timeLeft', { time: '12:40' })}>
        <ToolButton icon="hint" label={t('practice.hint')} pressed={toolOn} onClick={() => setToolOn((v) => !v)} />
        <ToolButton icon="calculator" label={t('practice.calculator')} />
        <ToolButton icon="flag" label={t('practice.markForReview')} iconOnly />
      </SessionBar>

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo size="lg" />
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitch />
            <LanguageSwitch label="Theme" value={preference} onChange={setPreference} options={[{ value: 'system', label: 'Auto' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
            <ThemeSwitch />
          </div>
        </div>

        <Section title="Inicio">
          <div className="grid gap-12 md:grid-cols-2 md:gap-24">
            <div className="flex flex-col gap-8">
              <h1 className="type-display m-0">{t('greeting.afternoon')}</h1>
              <div className="flex gap-14">
                <Stat value={5} label={t('streak.days', { count: '' }).trim()} />
                <Stat value={3} tone="accent" label={t('streak.toReview', { count: '' }).trim()} />
              </div>
            </div>
            <nav aria-label={t('common.index')} className="flex flex-col">
              <h2 className="type-caption m-0 mb-2 text-muted">{t('common.index')}</h2>
              <IndexRow to="/ui-kit" title="SAT Math" page="473" description="Álgebra, matemática avanzada, datos, geometría y trigonometría" />
              <IndexRow to="/ui-kit" title="Olimpiada secundaria" page="200" description="1.er a 5.º año" />
              <IndexRow to="/ui-kit" title="Olimpiada primaria" page="nuevo" pageTone="accent" description="5.º y 6.º grado" />
            </nav>
          </div>
        </Section>

        <Section title="Pregunta">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
            <div className="flex flex-col gap-6">
              <Sheet caption={t('progress.exercise', { current: 4, total: 10 })} note="1">
                <div className="flex flex-col gap-1 text-[1.3em]"><MathText text="$5x + 9y = 31$" /><MathText text="$2x + 3y = 13$" /></div>
                <p id="kit-q" lang="en" className="m-0"><MathText text="The solution to the given system of equations is $(x, y)$. What is the value of $y$?" /></p>
              </Sheet>
              <AnswerGroup name="kit-q" labelledBy="kit-q" locked={checked} layout={checked ? 'list' : 'row'}>
                {LETTERS.map((l, i) => (
                  <AnswerChoice key={l} letter={l} state={stateOf(l)} onSelect={setPicked}><MathText text={CHOICES[i]} /></AnswerChoice>
                ))}
              </AnswerGroup>
              {checked ? (
                <>
                  <Verdict tone={picked === RIGHT ? 'correct' : 'incorrect'}>{picked === RIGHT ? t('practice.correct') : t('practice.notThisOne', { letter: RIGHT })}</Verdict>
                  <Explanation title={t('practice.solution')}>
                    <ol lang="en" className="m-0 flex flex-col gap-2 pl-6">
                      <li><MathText text="Multiply the second equation by 3: $6x + 9y = 39$." /></li>
                      <li><MathText text="Subtract the first equation: $x = 8$." /></li>
                      <li><MathText text="Substitute: $16 + 3y = 13$, so $y = -1$." /></li>
                    </ol>
                  </Explanation>
                  <Button variant="secondary" className="self-start" onClick={() => { setChecked(false); setPicked(null); }}>{t('practice.nextQuestion')}</Button>
                </>
              ) : (
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" disabled={!picked} onClick={() => setChecked(true)}>{t('practice.checkAnswer')}</Button>
                  <Button size="lg" variant="quiet">{t('practice.calculator')}</Button>
                </div>
              )}
            </div>
            <aside className="flex flex-col gap-6 md:pt-7">
              {hint
                ? <Hint onHide={() => setHint(false)}>Multiplica la segunda ecuación para que los términos en <i>y</i> coincidan.</Hint>
                : <MarginNote mark="1" label={`${t('practice.hint')}.`}><Button variant="link" className="h-auto! px-0!" onClick={() => setHint(true)}>{t('practice.showHint')}</Button></MarginNote>}
              <MarginNote label="Habilidad.">Resolver sistemas de dos ecuaciones lineales.</MarginNote>
              {checked && picked !== RIGHT
                ? <MarginNote tone="wrong" label={t('practice.note')}>Elegiste el valor de <i>x</i>. Antes de marcar, vuelve a leer qué variable piden.</MarginNote>
                : null}
              {checked ? <MarginNote label="Repaso.">{t('practice.review')}</MarginNote> : null}
            </aside>
          </div>
        </Section>

        <Section title="Primaria y Olimpiada">
          <div className="flex flex-col gap-6">
            <p id="kit-kids" className="type-statement-kids m-0">Sofía tiene 3 camisas y 2 pantalones. ¿De cuántas maneras distintas puede combinar una camisa con un pantalón?</p>
            <AnswerGroup name="kit-tiles" layout="tiles" labelledBy="kit-kids">
              {[5, 6, 8, 9, 12].map((v, i) => {
                const l = 'ABCDE'[i];
                return <AnswerTile key={l} letter={l} value={v} size="lg" state={tile === l ? 'selected' : 'idle'} onSelect={setTile} />;
              })}
            </AnswerGroup>
            <AnswerGroup name="kit-tiles-done" layout="tiles" locked label={t('practice.answers')}>
              {['dimmed', 'correct', 'incorrect', 'dimmed', 'dimmed'].map((s, i) => <AnswerTile key={i} letter={'ABCDE'[i]} value={[5, 6, 8, 9, 12][i]} state={s} />)}
            </AnswerGroup>
            <div className="flex flex-wrap gap-3">
              <Button variant="quiet">{t('common.back')}</Button>
              <Button variant="ink">{t('practice.nextProblem')}</Button>
            </div>
          </div>
        </Section>

        <Section title="Resultados">
          <div className="grid gap-12 md:grid-cols-2 md:gap-24">
            <div className="flex flex-col gap-2">
              <span className="type-caption text-muted">Resumen de la sesión</span>
              <Score correct={7} total={10} label={t('progress.score', { correct: 7, total: 10 })} />
              <span className="text-muted">Sistemas de ecuaciones, 14 minutos</span>
            </div>
            <div className="flex flex-col border-t border-ink">
              <IndexRow size="md" title="Resolver sistemas" page="4/5" />
              <IndexRow size="md" title="Plantear el sistema" page="2/3" />
              <IndexRow size="md" title="Número de soluciones" page="1/2" pageTone="wrong" />
            </div>
          </div>
        </Section>

        <Section title="Mensajes">
          <div className="grid gap-6 md:grid-cols-2">
            <Notice title={t('states.emptyTitle')} action={<Button>{t('states.emptyAction')}</Button>}>{t('states.emptyBody')}</Notice>
            <Notice tone="error" title={t('states.offlineTitle')}>{t('states.offlineBody')}</Notice>
          </div>
        </Section>

        <Section title="Marca">
          <div className="flex flex-wrap items-end gap-10">
            <Logo />
            <LogoMark size={64} title="Bisectriz" />
            <LogoMark size={16} />
          </div>
        </Section>
      </main>
    </div>
  );
}
