import { useState } from 'react';
import { useT } from '../i18n';
import { Button, IndexRow, LanguageSwitch, Score, SessionBar, ToolButton } from '../ui';
import { GUTTER } from '../shell/AppShell';
import Calculator from './Calculator';
import QuestionStep from './QuestionStep';
import useWide from './useWide';

// A practice session: a run of exercises under the session bar (back, where you are,
// hint and calculator), then the results. Each checked answer is reported through
// `onAttempt` ({ questionId, correct, usedHint }) so the page can record progress.
// The calculator is offered for the SAT only (the Olimpiada is solved without one).
// `canReveal` (study mode) lets the student read a solution without answering, which
// is not an attempt and counts as not solved.
// `renderResults(results)` replaces the practice results (the diagnostic shows its plan).

function groupResults(questions, results, t) {
  const groups = new Map();
  for (const q of questions) {
    const key = q.module === 'sat' ? (q.skill ? t(`satSkills.${q.skill}`) : t('practice.otherSkill')) : t('practice.points', { count: q.points ?? '?' });
    const g = groups.get(key) ?? { title: key, right: 0, total: 0 };
    g.total += 1;
    if (results[q.id]) g.right += 1;
    groups.set(key, g);
  }
  return [...groups.values()];
}

function Results({ questions, results, title, backTo, onReviewMistakes, onNewSession, review }) {
  const t = useT();
  const right = questions.filter((q) => results[q.id]).length;
  const missed = questions.filter((q) => !results[q.id]);
  const groups = groupResults(questions, results, t);
  const sat = questions[0]?.module === 'sat';
  const nextLabel = t(review ? 'reviewQueue.more' : 'results.newSession');
  const backLabel = t(review ? 'reviewQueue.home' : 'pathPage.backToPath');
  return (
    <div className="grid gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
      <section className="flex flex-col gap-6">
        <h1 className="type-caption m-0 text-muted">{t('results.caption', { path: title })}</h1>
        <Score correct={right} total={questions.length} label={t('progress.score', { correct: right, total: questions.length })} />
        <p className="type-body m-0 max-w-[40ch] text-muted">
          {missed.length
            ? t(missed.length === 1 ? 'results.missedBodyOne' : 'results.missedBody', { count: missed.length })
            : t('results.allRightBody')}
        </p>
        <div className="flex flex-wrap gap-3">
          {missed.length ? (
            <Button onClick={() => onReviewMistakes(missed.map((q) => q.id))}>{t('results.reviewMistakes')}</Button>
          ) : (
            <Button onClick={onNewSession}>{nextLabel}</Button>
          )}
          {missed.length ? <Button variant="quiet" onClick={onNewSession}>{nextLabel}</Button> : null}
          <Button variant="quiet" to={backTo}>{backLabel}</Button>
        </div>
      </section>
      <section aria-labelledby="results-groups" className="lg:pt-3">
        <h2 id="results-groups" className="type-caption m-0 mb-2 text-muted">{t(review ? 'reviewQueue.breakdown' : sat ? 'results.bySkill' : 'results.byPoints')}</h2>
        <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
          {groups.map((g) => (
            <li key={g.title}>
              <IndexRow size="md" title={g.title} page={`${g.right}/${g.total}`} pageTone={g.right < g.total ? 'wrong' : undefined} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

// `help` (default on) shows, in the margin, a lesson that may help; the diagnostic,
// which measures without help, turns it off.
export default function PracticeSession({ questions, title, backTo, canReveal = false, onAttempt, onReviewMistakes, onNewSession, renderResults, help = true, review = false }) {
  const t = useT();
  const wide = useWide();
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState({});
  const [hintOpen, setHintOpen] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const done = index >= questions.length;
  const question = questions[index];
  const sat = question?.module === 'sat';

  const openHint = () => { setHintOpen((o) => !o); setHintUsed(true); };
  const onChecked = ({ questionId, correct }) => {
    setResults((r) => ({ ...r, [questionId]: correct }));
    onAttempt?.({ questionId, correct, usedHint: hintUsed });
  };
  const next = () => {
    if (questions[index + 1]?.module !== 'sat') setCalcOpen(false);
    setIndex((i) => i + 1);
    setHintOpen(false);
    setHintUsed(false);
  };

  const unit = review || questions[0]?.module === 'sat' ? 'exercise' : 'problem';
  return (
    <div className="flex flex-1 flex-col">
      <SessionBar
        title={title}
        heading={!done}
        subtitle={done ? t('results.title') : t(`progress.${unit}`, { current: index + 1, total: questions.length })}
        backTo={backTo}
        backLabel={t(review ? 'reviewQueue.home' : 'pathPage.backToPath')}
      >
        {!done && question.hint ? (
          <ToolButton icon="hint" label={t('practice.hint')} iconOnly={!wide} pressed={hintOpen} onClick={openHint} />
        ) : null}
        {!done && sat ? (
          <ToolButton icon="calculator" label={t('practice.calculator')} iconOnly={!wide} pressed={calcOpen} onClick={() => setCalcOpen((o) => !o)} />
        ) : null}
        <LanguageSwitch />
      </SessionBar>
      <div className={GUTTER}>
        {done && renderResults ? renderResults(results) : done ? (
          <Results
            questions={questions}
            results={results}
            title={title}
            backTo={backTo}
            onReviewMistakes={onReviewMistakes}
            onNewSession={onNewSession}
            review={review}
          />
        ) : (
          <QuestionStep
            key={`${index}-${question.id}`}
            question={question}
            number={index + 1}
            total={questions.length}
            wide={wide}
            hintOpen={hintOpen}
            onHintClose={() => setHintOpen(false)}
            canReveal={canReveal}
            onChecked={onChecked}
            onNext={next}
            isLast={index === questions.length - 1}
            session={{ questions, results, index }}
            help={help}
          />
        )}
      </div>
      {calcOpen && sat ? <Calculator onClose={() => setCalcOpen(false)} /> : null}
    </div>
  );
}
