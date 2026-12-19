import RouteLoadFailure from '../shell/RouteLoadFailure';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useAccount } from '../account/accountContext';
import { discardDraft, loadDraft, saveDraft } from './examDraft';
import { useNavigate } from 'react-router-dom';
import MathText from '../components/MathText';
import { useLanguage, useT } from '../i18n';
import {
  Button, Explanation, Icon, IndexRow, LanguageSwitch, MarginNote, Notice, Score, SessionBar,
  ToolButton, Verdict,
} from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import Calculator from './Calculator';
import AnswerOptions from './AnswerOptions';
import TypedAnswer from './TypedAnswer';
import Statement from './Statement';
import ReportProblem from './ReportProblem';
import useWide from './useWide';
import ExtraTimeOption from './ExtraTimeOption';
import { withExtraTime } from './extraTime';
import {
  MODULE_MINUTES, MODULE_SIZE, clock, domainResults, estimateScore, pickModule, practiceTargets, routeAfter, saveMock,
} from './mock';
import { skillPracticeTo } from './diagnostic';
import { recordAttempt } from './progress';
import { fromSAT, isCorrect, plainMath } from './question';
import { dayKey, formatDay } from './review';
import { loadProgress, saveProgress } from './storage';
import { loadSelected } from './satCatalog';
import catalog from 'virtual:sat-practice-catalog';

// The SAT mock test (/sat/simulacro): rules, module 1, a pause, module 2 (easier or
// harder after module 1), then the results and the review exercise by
// exercise. Like the real test there is no feedback and no hint while it runs; the
// calculator is allowed. Answers are recorded as practice when a module is handed
// in, so a miss comes back for review like any other.
const URGENT_MS = 5 * 60 * 1000;
const loadSAT = async () => catalog;

// Keep the selected IDs stable while the individual groups load. A failed
// download must leave the saved deadline and any submitted module intact.
function useModuleRows(selection) {
  const [loaded, setLoaded] = useState(null);
  const lazy = selection.some((q) => q.loadQuestion);
  useEffect(() => {
    if (!lazy) return;
    let live = true;
    loadSelected(selection).then(
      (rows) => { if (live) setLoaded({ selection, rows }); },
      () => { if (live) setLoaded({ selection, failed: true }); },
    );
    return () => { live = false; };
  }, [selection, lazy]);
  if (!lazy) return { rows: selection };
  return loaded?.selection === selection ? loaded : {};
}

const exam = (raw, lang) => raw.map((q) => ({ ...fromSAT(q, lang), hint: null }));
const grade = (q, value) => isCorrect(q, typeof value === 'string' ? value.trim() : value);
const rightIn = (questions, answers) => questions.filter((q) => grade(q, answers[q.id])).length;

// Record what was answered as practice; returns whether the device saved it.
function record(questions, answers) {
  let progress = loadProgress('sat');
  for (const q of questions) {
    if (answers[q.id]) progress = recordAttempt(progress, { questionId: q.id, correct: grade(q, answers[q.id]), usedHint: false });
  }
  return saveProgress('sat', progress);
}

// The answer sheet in the margin: one box per exercise. While answering: answered =
// surface box, current = accent, blank = dashed, marked = a flag. In the review:
// right or wrong, with an icon (never color alone).
export function AnswerSheet({ questions, current, given, flagged, results, onJump }) {
  const t = useT();
  return (
    <section aria-label={t('mock.answerSheet')} className="flex flex-col gap-3">
      <h2 className="type-caption m-0 text-muted">{t('mock.answerSheet')}</h2>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-1.5 p-0">
        {questions.map((q, i) => {
          const answered = Boolean(given[q.id]);
          const mark = flagged?.has(q.id);
          const right = results ? results[q.id] : undefined;
          const status = [
            results ? t(right ? 'mock.cellRight' : answered ? 'mock.cellWrong' : 'mock.cellBlank') : t(answered ? 'mock.cellAnswered' : 'mock.cellBlank'),
            mark ? t('mock.cellMarked') : null,
          ].filter(Boolean).join(', ');
          return (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onJump(i)}
                aria-current={i === current ? 'step' : undefined}
                aria-label={`${t('practice.exerciseCaption', { n: i + 1 })}: ${status}`}
                className={cx(
                  'relative grid h-11 w-full place-items-center rounded-control border font-serif text-base tabular-nums cursor-pointer transition-colors duration-150',
                  i === current
                    ? 'border-accent bg-accent text-on-accent'
                    : results
                      ? (right ? 'border-correct text-correct' : 'border-wrong text-wrong')
                      : answered ? 'border-line bg-surface text-ink' : 'border-dashed border-control bg-transparent text-muted',
                  FOCUS,
                )}
              >
                {i + 1}
                {results && i !== current ? (
                  <span aria-hidden="true" className="absolute right-0.5 top-0.5"><Icon name={right ? 'check' : 'cross'} size={11} strokeWidth={2.5} /></span>
                ) : null}
                {mark ? (
                  <span aria-hidden="true" className={cx('absolute left-0.5 top-0.5', i === current ? 'text-on-accent' : 'text-accent')}><Icon name="flag" size={11} strokeWidth={2.5} /></span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// One module under the clock. The deadline is fixed when it starts; when it passes,
// the module is handed in as it stands. The Olimpiada exam reuses it: `ns` names its
// texts (title, where, leave*, handIn*, keepWorking, rulesNote), `caption` the line
// over each statement, and `calculator` whether it is allowed.
// A question that needs an answer before going on. Focus moves to it when it opens, so
// keyboard and screen-reader users land on it wherever they were.
function ConfirmPanel({ title, action, className, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <div ref={ref} tabIndex={-1} role="alertdialog" aria-label={title} className={cx('rounded-control', FOCUS)}>
      <Notice title={title} action={action} className={className}>{children}</Notice>
    </div>
  );
}

export function ExamModule({
  questions, number, minutes, draft, resume, onHandIn, onLeave, ns = 'mock', calculator = true,
  caption = (t, i) => [t('practice.exerciseCaption', { n: i + 1 }), t('mock.module', { n: number })].join(', '),
}) {
  const t = useT();
  const wide = useWide();
  const [index, setIndex] = useState(resume?.index ?? 0);
  const [given, setGiven] = useState(resume?.given ?? {});
  const [flagged, setFlagged] = useState(() => new Set(resume?.flagged));
  const [draftFailed, setDraftFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [deadline] = useState(() => resume?.deadline ?? Date.now() + minutes * 60 * 1000);
  const [now, setNow] = useState(() => Date.now());
  const givenRef = useRef(given);
  const handedIn = useRef(false);
  const statementRef = useRef(null);
  const question = questions[index];
  const left = deadline - now;

  const handIn = useCallback((timeUp) => {
    if (handedIn.current) return;
    handedIn.current = true;
    onHandIn(givenRef.current, { timeUp: timeUp || Date.now() >= deadline });
  }, [onHandIn, deadline]);

  useLayoutEffect(() => {
    if (handedIn.current || !draft) return;
    const saved = saveDraft(draft, { index, given, flagged: [...flagged], deadline });
    setDraftFailed(!saved);
  }, [draft, index, given, flagged, deadline]);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);
  useEffect(() => { if (left <= 0) handIn(true); }, [left, handIn]);
  useEffect(() => { statementRef.current?.focus(); }, [index]);

  const answer = (value) => {
    if (Date.now() >= deadline) return handIn(true);
    const next = { ...givenRef.current, [question.id]: value };
    givenRef.current = next;
    setGiven(next);
  };
  const toggleFlag = () => setFlagged((f) => {
    const next = new Set(f);
    if (next.has(question.id)) next.delete(question.id); else next.add(question.id);
    return next;
  });
  const go = (i) => { setIndex(i); setConfirming(false); };

  const blank = questions.filter((q) => !given[q.id]).length;
  const value = given[question.id] ?? '';

  return (
    <div className="flex flex-1 flex-col">
      <SessionBar
        title={t(`${ns}.title`)}
        heading
        subtitle={t(`${ns}.where`, { n: number, current: index + 1, total: questions.length })}
        onBack={() => setLeaving(true)}
        backLabel={t(`${ns}.leave`)}
        timer={clock(left)}
        timerLabel={t('practice.timeLeft', { time: clock(left) })}
        timerUrgent={left <= URGENT_MS}
      >
        <ToolButton icon="flag" label={t('practice.markForReview')} iconOnly={!wide} pressed={flagged.has(question.id)} onClick={toggleFlag} />
        {calculator ? <ToolButton icon="calculator" label={t('practice.calculator')} iconOnly={!wide} pressed={calcOpen} onClick={() => setCalcOpen((o) => !o)} /> : null}
        <Button variant="quiet" onClick={() => setConfirming(true)}>{t(`${ns}.handIn`)}</Button>
        <LanguageSwitch />
      </SessionBar>
      <div className={GUTTER}>
        {draftFailed || resume ? (
          <p role="status" className="m-0 mt-4 font-ui text-sm text-muted">
            {t(draftFailed ? 'timed.unsaved' : 'timed.restored')}
          </p>
        ) : null}
        {leaving ? (
          <ConfirmPanel
            title={t(`${ns}.leaveTitle`)}
            action={(
              <div className="flex flex-wrap gap-3">
                <Button variant="quiet" onClick={() => { setLeaving(false); statementRef.current?.focus(); }}>{t(`${ns}.keepWorking`)}</Button>
                <Button variant="link" onClick={() => {
                  if (Date.now() >= deadline) return handIn(true);
                  if (draft) discardDraft(draft.scope);
                  onLeave();
                }}>{t(`${ns}.leave`)}</Button>
              </div>
            )}
            className="mt-6 max-w-xl"
          >
            {t(`${ns}.leaveBody`)}
          </ConfirmPanel>
        ) : null}
        <div className="grid gap-10 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-8">
            <Statement
              key={question.id}
              ref={statementRef}
              question={question}
              caption={caption(t, index, question)}
              label={t('progress.exercise', { current: index + 1, total: questions.length })}
              number={index + 1}
            />
            <div className="flex flex-col gap-6" lang={question.lang}>
              {question.kind === 'choice' ? (
                <AnswerOptions key={question.id} question={question} wide={wide} selected={value} onSelect={answer} />
              ) : (
                <TypedAnswer key={question.id} question={question} value={value} onChange={(v) => answer(v.trim() ? v : '')} />
              )}
            </div>
            {confirming ? (
              <ConfirmPanel
                title={t(`${ns}.handInTitle`, { n: number })}
                action={(
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={() => handIn(false)}>{t(`${ns}.handIn`)}</Button>
                    <Button variant="quiet" onClick={() => { setConfirming(false); statementRef.current?.focus(); }}>{t(`${ns}.keepWorking`)}</Button>
                  </div>
                )}
                className="max-w-xl"
              >
                {t(`${ns}.handInBody`, { blank, flagged: flagged.size })}
              </ConfirmPanel>
            ) : (
              <div className="flex flex-wrap gap-3">
                <Button variant="quiet" disabled={index === 0} onClick={() => go(index - 1)}>{t('mock.previous')}</Button>
                {index < questions.length - 1
                  ? <Button variant="ink" onClick={() => go(index + 1)}>{t('mock.next')}</Button>
                  : <Button variant="ink" onClick={() => setConfirming(true)}>{t(`${ns}.handIn`)}</Button>}
              </div>
            )}
          </div>
          <aside aria-label={t('practice.notes')} className="flex flex-col gap-6 lg:border-t lg:border-line lg:pt-4">
            <AnswerSheet questions={questions} current={index} given={given} flagged={flagged} onJump={go} />
            <MarginNote label={t('mock.rulesLabel')}>{t(`${ns}.rulesNote`, { minutes })}</MarginNote>
          </aside>
        </div>
      </div>
      {calculator && calcOpen ? <Calculator onClose={() => setCalcOpen(false)} /> : null}
    </div>
  );
}

// The review, exercise by exercise: the answer given, the right one, the solution.
// The Olimpiada exam reuses it with its own `ns` (reviewTitle), `caption` and `note`.
export function Review({
  questions, given, results, start, onClose, ns = 'mock',
  caption = (t, i, q) => [t('practice.exerciseCaption', { n: i + 1 }), t('mock.module', { n: i < questions.length / 2 ? 1 : 2 }), q.level ? t(`level.${q.level.toLowerCase()}`) : null].filter(Boolean).join(', '),
  note = (t, q) => (q.skill ? <MarginNote label={t('practice.skill')}>{t(`satSkills.${q.skill}`)}</MarginNote> : null),
}) {
  const t = useT();
  const wide = useWide();
  const [index, setIndex] = useState(start);
  const statementRef = useRef(null);
  const question = questions[index];
  const mine = given[question.id] ?? '';
  const right = results[question.id];
  useEffect(() => { statementRef.current?.focus(); }, [index]);

  const answerWords = question.kind === 'choice' ? question.answer : plainMath(question.answer);
  const verdict = right
    ? t('practice.correct')
    : !mine
      ? t('mock.blankAnswer', { answer: answerWords })
      : question.kind === 'choice'
        ? t('practice.notThisOne', { letter: answerWords })
        : t('practice.notThisOneTyped', { answer: answerWords });

  return (
    <div className="flex flex-1 flex-col">
      <SessionBar
        title={t(`${ns}.reviewTitle`)}
        subtitle={t('progress.exercise', { current: index + 1, total: questions.length })}
        onBack={onClose}
        backLabel={t('mock.backToResults')}
      >
        <LanguageSwitch />
      </SessionBar>
      <div className={GUTTER}>
        <div className="grid gap-10 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-8">
            <Statement
              key={question.id}
              ref={statementRef}
              question={question}
              caption={caption(t, index, question)}
              label={t('progress.exercise', { current: index + 1, total: questions.length })}
              number={index + 1}
            />
            <div className="flex flex-col gap-4" lang={question.lang}>
              {question.kind === 'choice' ? (
                <AnswerOptions question={question} wide={wide} selected={mine} checked />
              ) : (
                <TypedAnswer question={question} value={mine} locked tone={right ? 'correct' : 'wrong'} />
              )}
              <Verdict tone={right ? 'correct' : 'incorrect'}>{verdict}</Verdict>
            </div>
            {question.explanation ? (
              <Explanation title={t('practice.solution')} others={question.others ? <MathText text={question.others} /> : null}>
                <p className="m-0" lang={question.lang}><MathText text={question.explanation} /></p>
              </Explanation>
            ) : null}
            <ReportProblem key={`report-${question.id}`} id={question.id} lang={question.lang} />
            <div className="flex flex-wrap gap-3">
              <Button variant="quiet" disabled={index === 0} onClick={() => setIndex(index - 1)}>{t('mock.previous')}</Button>
              {index < questions.length - 1
                ? <Button variant="ink" onClick={() => setIndex(index + 1)}>{t('mock.next')}</Button>
                : <Button variant="ink" onClick={onClose}>{t('mock.backToResults')}</Button>}
            </div>
          </div>
          <aside aria-label={t('practice.notes')} className="flex flex-col gap-6 lg:border-t lg:border-line lg:pt-4">
            {note(t, question)}
            <AnswerSheet questions={questions} current={index} given={given} results={results} onJump={setIndex} />
          </aside>
        </div>
      </div>
    </div>
  );
}

function Results({ run, questions, results, given, saveFailed, onReview, onAgain }) {
  const { t, lang } = useLanguage();
  const domains = domainResults(questions, results);
  const correct = run.right1 + run.right2;
  const targets = practiceTargets(questions, results, given);
  const firstMistake = questions.findIndex((q) => given[q.id] && !results[q.id]);
  const blank = questions.filter((q) => !given[q.id]).length;
  return (
    <div className={GUTTER}>
      <div className="grid gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
        <section className="flex flex-col gap-6">
          <h1 className="type-caption m-0 text-muted">{t('mock.resultsCaption', { date: formatDay(run.date, lang) })}</h1>
          <div>
            <p className="m-0 font-ui text-base font-medium text-ink">{t('mock.correct')}</p>
            <Score correct={correct} total={questions.length} label={t('progress.score', { correct, total: questions.length })} />
            <p className="m-0 mt-2 font-ui text-sm text-muted">
              {t('mock.breakdown', { wrong: questions.length - correct - blank, blank })}
            </p>
          </div>
          <div className="max-w-[46ch] border-t border-line pt-4 font-ui">
            <p className="m-0 flex flex-wrap items-baseline gap-x-2 text-base font-medium text-ink">
              {t('mock.practiceScore')} <span className="whitespace-nowrap text-xl tabular-nums">{run.score}/800</span>
            </p>
            <p className="m-0 mt-2 text-sm text-muted">{t('mock.estimateNote')}</p>
          </div>
          {run.extra ? <p className="m-0 max-w-[44ch] font-ui text-sm text-muted">{t('extraTime.resultNote')}</p> : null}
          {saveFailed ? <Notice tone="error" title={t('practice.saveFailedTitle')} className="max-w-xl">{t('mock.saveFailed')}</Notice> : null}
          <div className="flex flex-wrap gap-3">
            {firstMistake >= 0 ? <Button onClick={() => onReview(firstMistake)}>{t('mock.firstMistake')}</Button> : null}
            <Button variant={firstMistake >= 0 ? 'quiet' : 'ink'} onClick={() => onReview(0)}>{t('mock.reviewAll')}</Button>
            <Button variant="quiet" onClick={onAgain}>{t('mock.again')}</Button>
            <Button variant="quiet" to="/sat">{t('pathPage.backToPath')}</Button>
          </div>
        </section>
        <section className="flex flex-col gap-10 lg:pt-3">
          <div>
            <h2 className="type-caption m-0 mb-2 text-muted">{t('mock.byModule')}</h2>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              <li><IndexRow size="md" title={t('mock.module', { n: 1 })} page={`${run.right1}/${MODULE_SIZE}`} /></li>
              <li><IndexRow size="md" title={t(`mock.route.${run.route}`)} page={`${run.right2}/${MODULE_SIZE}`} /></li>
            </ul>
          </div>
          <div>
            <h2 className="type-caption m-0 mb-2 text-muted">{t('mock.byDomain')}</h2>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              {domains.map((d) => (
                <li key={d.domain}>
                  <IndexRow size="md" title={t(`satDomains.${d.domain}`)} page={`${d.right}/${d.total}`} pageTone={d.right < d.total ? 'wrong' : undefined} />
                </li>
              ))}
            </ul>
          </div>
          {targets.length ? (
            <div>
              <h2 className="type-caption m-0 mb-2 text-muted">{t('mock.targets')}</h2>
              <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
                {targets.map((skill) => (
                  <li key={skill}>
                    <IndexRow size="md" title={t(`satSkills.${skill}`)} page={t('diagnostic.practise')} pageTone="accent" to={skillPracticeTo(skill)} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function Intro({ onStart, extra, onExtra, minutes }) {
  const t = useT();
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-8 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{t('mock.title')}</h1>
          <p className="type-body m-0 max-w-[48ch] text-muted">{t('mock.intro', { minutes })}</p>
        </header>
        <section aria-labelledby="mock-rules" className="flex flex-col gap-4 border-t border-ink pt-6">
          <h2 id="mock-rules" className="type-heading m-0">{t('mock.rulesTitle')}</h2>
          <ul className="type-body m-0 flex max-w-[56ch] list-disc flex-col gap-2 pl-5 text-ink">
            {['rule1', 'rule2', 'rule3', 'rule4'].map((k) => <li key={k}>{t(`mock.${k}`, { minutes })}</li>)}
          </ul>
          <ExtraTimeOption id="mock-extra" checked={extra} onChange={onExtra} base={MODULE_MINUTES} />
          <div className="pt-2">
            <Button size="lg" onClick={onStart}>{t('mock.begin', { n: 1 })}</Button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Pause({ timeUp, onStart, minutes, pauseFailed }) {
  const [leaving, setLeaving] = useState(false);
  const navigate = useNavigate();
  const t = useT();
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-6 py-12 sm:py-20">
        <h1 className="type-display m-0">{t('mock.pauseTitle')}</h1>
        {pauseFailed ? <p role="status">{t('timed.unsaved')}</p> : null}
        {timeUp ? <p role="status" className="type-body m-0 text-ink">{t('mock.timeUp', { n: 1 })}</p> : null}
        <p className="type-body m-0 max-w-[48ch] text-muted">{t('mock.pauseBody', { minutes })}</p>
        {leaving ? (
          <ConfirmPanel
            title={t('mock.leaveTitle')}
            action={(
              <div className="flex flex-wrap gap-3">
                <Button variant="quiet" onClick={() => setLeaving(false)}>{t('mock.keepWorking')}</Button>
                <Button variant="link" onClick={() => { discardDraft('sat'); navigate('/sat'); }}>{t('mock.leave')}</Button>
              </div>
            )}
          >
            {t('mock.leaveBody')}
          </ConfirmPanel>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={onStart}>{t('mock.begin', { n: 2 })}</Button>
            <Button variant="quiet" onClick={() => setLeaving(true)}>{t('mock.leave')}</Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MockPage(props) {
  const { status, user } = useAccount();
  const t = useT();
  if (status === 'loading') return <p role="status">{t('practice.loading')}</p>;
  return <MockAttempt key={user?.id ?? 'guest'} owner={user?.id ?? null} {...props} />;
}

function MockAttempt({ owner, loadBank = loadSAT, minutes = MODULE_MINUTES }) {
  const { t, lang } = useLanguage();
  usePageTitle(t('mock.title'));
  const navigate = useNavigate();
  const [bank, setBank] = useState(null);
  const [failed, setFailed] = useState(false);
  // intro → module1 → pause → module2 → results ⇄ review
  const [phase, setPhase] = useState('intro');
  const [firstRaw, setFirstRaw] = useState([]);
  const [secondRaw, setSecondRaw] = useState([]);
  const firstModule = useModuleRows(firstRaw);
  const secondModule = useModuleRows(secondRaw);
  const first = useMemo(() => exam(firstModule.rows ?? [], lang), [firstModule.rows, lang]);
  const second = useMemo(() => exam(secondModule.rows ?? [], lang), [secondModule.rows, lang]);
  const [given, setGiven] = useState({});
  const [timeUp, setTimeUp] = useState(false);
  const [run, setRun] = useState(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const [reviewFrom, setReviewFrom] = useState(0);
  const [extra, setExtra] = useState(false);
  const [restored, setRestored] = useState(null);
  const [pauseFailed, setPauseFailed] = useState(false);
  const moduleMinutes = withExtraTime(minutes, extra);

  useEffect(() => {
    let live = true;
    loadBank()
      .then((raw) => {
        if (!live) return;
        const saved = loadDraft('sat', owner, raw, MODULE_SIZE, minutes);
        if (saved) {
          setFirstRaw(saved.first);
          setSecondRaw(saved.second);
          setExtra(saved.extra);
          setGiven(saved.completed);
          setTimeUp(saved.timeUp);
          setSaveFailed(saved.saveFailed);
          setRestored(saved.active);
          setPhase(saved.phase);
        } else {
          setFirstRaw(pickModule(raw, 'first', { answers: loadProgress('sat').answers }));
        }
        setBank(raw);
      })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [loadBank, owner, minutes]);

  const start = () => {
    setRestored(null);
    setPauseFailed(false);
    if (phase === 'results') setFirstRaw(pickModule(bank, 'first', { answers: loadProgress('sat').answers }));
    setSecondRaw([]);
    setGiven({});
    setTimeUp(false);
    setRun(null);
    setPhase('module1');
  };
  const handInFirst = useCallback((answers, { timeUp: late }) => {
    setGiven((g) => ({ ...g, ...answers }));
    setTimeUp(late);
    const failedSave = !record(first, answers);
    setSaveFailed(failedSave);
    const route = routeAfter(rightIn(first, answers));
    const raw = pickModule(bank, route, { answers: loadProgress('sat').answers, exclude: first.map((q) => q.id) });
    setSecondRaw(raw);
    setRestored(null);
    setPauseFailed(!saveDraft({
      scope: 'sat', owner, phase: 'pause', first: firstRaw, second: raw,
      completed: answers, extra, timeUp: late, saveFailed: failedSave,
    }));
    setPhase('pause');
  }, [bank, first, firstRaw, extra, owner]);
  const handInSecond = useCallback((answers) => {
    const all = { ...given, ...answers };
    setGiven(all);
    const saved = record(second, answers);
    const right1 = rightIn(first, all);
    const right2 = rightIn(second, all);
    const route = routeAfter(right1);
    const entry = { score: estimateScore(right1, right2), route, right1, right2, ...(extra ? { extra: true } : {}) };
    const savedRun = saveMock(entry);
    discardDraft('sat');
    setSaveFailed((f) => f || !saved || !savedRun);
    setRun({ ...entry, date: dayKey(new Date()) });
    setPhase('results');
  }, [first, second, given, extra]);

  const questions = useMemo(() => [...first, ...second], [first, second]);
  const results = useMemo(() => Object.fromEntries(questions.map((q) => [q.id, grade(q, given[q.id])])), [questions, given]);

  if (failed || firstModule.failed || secondModule.failed) return <RouteLoadFailure bank />;
  if (!bank || (phase !== 'intro' && !firstModule.rows) || !secondModule.rows) {
    return <p role="status" className={`${GUTTER} type-body py-16 text-muted`}>{t('practice.loading')}</p>;
  }

  const bar = (subtitle) => (
    <SessionBar title={t('mock.title')} subtitle={subtitle} backTo="/sat" backLabel={t('pathPage.backToPath')}>
      <LanguageSwitch />
    </SessionBar>
  );

  if (phase === 'module1' || phase === 'module2') {
    const isFirst = phase === 'module1';
    return (
      <ExamModule
        key={phase}
        questions={isFirst ? first : second}
        number={isFirst ? 1 : 2}
        minutes={moduleMinutes}
        resume={restored}
        draft={{ scope: 'sat', owner, phase, first: firstRaw, second: secondRaw, completed: given, extra, saveFailed }}
        onHandIn={isFirst ? handInFirst : handInSecond}
        onLeave={() => navigate('/sat')}
      />
    );
  }
  if (phase === 'review') {
    return <Review questions={questions} given={given} results={results} start={reviewFrom} onClose={() => setPhase('results')} />;
  }
  return (
    <div className="flex flex-1 flex-col">
      {phase === 'intro' ? (
        <>{bar(t('mock.short'))}<Intro onStart={start} extra={extra} onExtra={setExtra} minutes={moduleMinutes} /></>
      ) : phase === 'pause' ? (
        <>{bar(t('mock.module', { n: 2 }))}<Pause pauseFailed={pauseFailed} timeUp={timeUp} minutes={moduleMinutes} onStart={() => setPhase('module2')} /></>
      ) : (
        <>
          {bar(t('results.title'))}
          <Results
            run={run}
            questions={questions}
            results={results}
            given={given}
            saveFailed={saveFailed}
            onReview={(i) => { setReviewFrom(i); setPhase('review'); }}
            onAgain={start}
          />
        </>
      )}
    </div>
  );
}
