import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAccount } from '../account/accountContext';
import { discardDraft, loadDraft } from './examDraft';
import { useNavigate } from 'react-router-dom';
import { useLanguage, useT } from '../i18n';
import { Button, IndexRow, LanguageSwitch, MarginNote, Notice, SessionBar } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { ExamModule, Review } from './MockPage';
import ExtraTimeOption from './ExtraTimeOption';
import { withExtraTime } from './extraTime';
import {
  EXAM_MINUTES, EXAM_SIZE, PER_LEVEL, examGrades, formatPoints, pickExam, saveExam, scoreExam,
} from './olimpiadaExam';
import { recordAttempt } from './progress';
import { fromOlimpiada } from './question';
import { dayKey, formatDay } from './review';
import { loadProgress, saveProgress } from './storage';

// The timed Olimpiada exam (/olimpiada/examen): choose a school year, 30 original
// problems (ten per level, easy to hard) in 75 minutes, then the olympiad-style
// score (olimpiadaExam.js) and the review problem by problem. As in a real olympiad
// there is no calculator, no hint and no feedback while it runs. Answers are recorded
// as practice when the exam is handed in, so a miss comes back for review.
const loadOlimpiada = () => import('../data/olimpiada').then((m) => m.OLIMPIADA_PROBLEMS);

// Record what was answered as practice; returns whether the device saved it.
function record(problems, given) {
  let progress = loadProgress('olympiad');
  for (const p of problems) {
    if (given[p.id]) progress = recordAttempt(progress, { questionId: p.id, correct: given[p.id] === p.correctAnswer, usedHint: false });
  }
  return saveProgress('olympiad', progress);
}

const caption = (t, i, q) => [t('practice.problemCaption', { n: i + 1 }), t('practice.points', { count: q.points })].join(', ');

function Intro({ grades, onStart, extra, onExtra, minutes }) {
  const t = useT();
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-8 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{t('olimpiadaExam.title')}</h1>
          <p className="type-body m-0 max-w-[48ch] text-muted">{t('olimpiadaExam.intro', { size: EXAM_SIZE, minutes })}</p>
        </header>
        <section aria-labelledby="exam-rules" className="flex flex-col gap-4 border-t border-ink pt-6">
          <h2 id="exam-rules" className="type-heading m-0">{t('mock.rulesTitle')}</h2>
          <ul className="type-body m-0 flex max-w-[56ch] list-disc flex-col gap-2 pl-5 text-ink">
            {['rule1', 'rule2', 'rule3', 'rule4'].map((k) => (
              <li key={k}>{t(`olimpiadaExam.${k}`, { size: EXAM_SIZE, minutes, per: PER_LEVEL })}</li>
            ))}
          </ul>
          <ExtraTimeOption id="exam-extra" checked={extra} onChange={onExtra} base={EXAM_MINUTES} />
        </section>
        <section aria-labelledby="exam-grade" className="flex flex-col gap-2 border-t border-line pt-6">
          <h2 id="exam-grade" className="type-heading m-0">{t('olimpiadaExam.chooseGrade')}</h2>
          {grades.length ? (
            <ul className="m-0 list-none divide-y divide-line p-0">
              {grades.map((g) => (
                <li key={g} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span className="font-serif text-xl text-ink sm:text-2xl">{t(`olimpiadaExam.grades.${g}`)}</span>
                  <Button onClick={() => onStart(g)} aria-label={t('olimpiadaExam.beginGrade', { grade: t(`olimpiadaExam.grades.${g}`) })}>
                    {t('olimpiadaExam.begin')}
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-body m-0 text-muted">{t('olimpiadaExam.noGrades')}</p>
          )}
        </section>
      </div>
    </div>
  );
}

function Results({ run, score, saveFailed, onReview, onAgain, back }) {
  const { t, lang } = useLanguage();
  const points = formatPoints(run.score, lang);
  return (
    <div className={GUTTER}>
      <div className="grid gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
        <section className="flex flex-col gap-6">
          <h1 className="type-caption m-0 text-muted">
            {t('olimpiadaExam.resultsCaption', { grade: t(`olimpiadaExam.grades.${run.grade}`), date: formatDay(run.date, lang) })}
          </h1>
          <p role="img" aria-label={t('olimpiadaExam.scoreLabel', { score: points, max: run.max })} className="type-score m-0 text-ink">
            {points}<span className="text-[0.53em] text-muted">/{run.max}</span>
          </p>
          <p className="type-body m-0 max-w-[44ch] text-muted">
            {t('olimpiadaExam.scoreNote', { start: score.start, gained: score.gained, lost: formatPoints(score.lost, lang) })}
          </p>
          {run.extra ? <p className="m-0 max-w-[44ch] font-ui text-sm text-muted">{t('extraTime.resultNote')}</p> : null}
          {saveFailed ? <Notice tone="error" title={t('practice.saveFailedTitle')} className="max-w-xl">{t('olimpiadaExam.saveFailed')}</Notice> : null}
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => onReview(0)}>{t('olimpiadaExam.reviewAll')}</Button>
            <Button variant="quiet" onClick={onAgain}>{t('olimpiadaExam.again')}</Button>
            <Button variant="quiet" to={back}>{t('pathPage.backToPath')}</Button>
          </div>
        </section>
        <section className="flex flex-col gap-10 lg:pt-3">
          <div>
            <h2 className="type-caption m-0 mb-2 text-muted">{t('olimpiadaExam.answers')}</h2>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              <li><IndexRow size="md" title={t('olimpiadaExam.right')} page={run.right} /></li>
              <li><IndexRow size="md" title={t('olimpiadaExam.wrong')} page={run.wrong} pageTone={run.wrong ? 'wrong' : undefined} /></li>
              <li><IndexRow size="md" title={t('olimpiadaExam.blank')} page={run.blank} /></li>
            </ul>
          </div>
          <div>
            <h2 className="type-caption m-0 mb-2 text-muted">{t('olimpiadaExam.byLevel')}</h2>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              {score.byLevel.filter((r) => r.total).map((r) => (
                <li key={r.level}>
                  <IndexRow
                    size="md"
                    title={t(`olimpiadaExam.level.${r.level}`, { points: r.points })}
                    page={`${r.right}/${r.total}`}
                    pageTone={r.right < r.total ? 'wrong' : undefined}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function OlimpiadaExamPage({ stage = 'secondary', ...props }) {
  const { status, user } = useAccount();
  const t = useT();
  if (status === 'loading') return <p role="status">{t('practice.loading')}</p>;
  return <OlympiadAttempt key={stage + (user?.id ?? 'guest')} stage={stage} owner={user?.id ?? null} {...props} />;
}

function OlympiadAttempt({ stage, owner, loadBank = loadOlimpiada, minutes = EXAM_MINUTES }) {
  const back = stage === 'primary' ? '/primaria' : '/olimpiada';
  const { t, lang } = useLanguage();
  usePageTitle(t('olimpiadaExam.title'));
  const navigate = useNavigate();
  const [bank, setBank] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // intro → exam → results ⇄ review
  const [phase, setPhase] = useState('intro');
  const [grade, setGrade] = useState(null);
  const [problems, setProblems] = useState([]);
  const [given, setGiven] = useState({});
  const [timeUp, setTimeUp] = useState(false);
  const [run, setRun] = useState(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const [reviewFrom, setReviewFrom] = useState(0);
  const [extra, setExtra] = useState(false);
  const [restored, setRestored] = useState(null);
  const examMinutes = withExtraTime(minutes, extra);

  useEffect(() => {
    let live = true;
    loadBank()
      .then((raw) => {
        if (!live) return;
        const saved = loadDraft(stage, owner, raw, EXAM_SIZE, minutes);
        if (saved) {
          setProblems(saved.first);
          setGrade(saved.grade);
          setExtra(saved.extra);
          setRestored(saved.active);
          setPhase('exam');
        }
        setBank(raw);
      })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [loadBank, attempt, owner, stage, minutes]);

  const start = (g) => {
    setRestored(null);
    setGrade(g);
    setProblems(pickExam(bank, g, { answers: loadProgress('olympiad').answers }));
    setGiven({});
    setTimeUp(false);
    setRun(null);
    setPhase('exam');
  };
  const handIn = useCallback((answers, { timeUp: late }) => {
    setGiven(answers);
    setTimeUp(late);
    const saved = record(problems, answers);
    const s = scoreExam(problems, answers);
    const entry = { grade, score: s.score, max: s.max, right: s.right, wrong: s.wrong, blank: s.blank, ...(extra ? { extra: true } : {}) };
    const savedRun = saveExam(entry);
    discardDraft(stage);
    setSaveFailed(!saved || !savedRun);
    setRun({ ...entry, date: dayKey(new Date()) });
    setPhase('results');
  }, [problems, grade, extra, stage]);

  // Adapt in the current language, so switching ES/EN re-renders the problems in place.
  const questions = useMemo(() => problems.map((p) => fromOlimpiada(p, lang)), [problems, lang]);
  const score = useMemo(() => scoreExam(problems, given), [problems, given]);
  const results = useMemo(() => Object.fromEntries(problems.map((p) => [p.id, given[p.id] === p.correctAnswer])), [problems, given]);
  const grades = useMemo(() => (bank ? examGrades(bank, stage) : []), [bank, stage]);

  if (failed) {
    return (
      <div className={GUTTER}>
        <Notice
          tone="error"
          title={t('practice.loadErrorTitle')}
          action={<Button variant="quiet" onClick={() => { setFailed(false); setAttempt((a) => a + 1); }}>{t('common.tryAgainNow')}</Button>}
          className="my-16 max-w-xl"
        >
          {t('practice.loadErrorBody')}
        </Notice>
      </div>
    );
  }
  if (!bank) return <p role="status" className={`${GUTTER} type-body py-16 text-muted`}>{t('practice.loading')}</p>;

  if (phase === 'exam') {
    return (
      <ExamModule
        key={`exam-${attempt}-${grade}-${problems.map((p) => p.id).join()}`}
        questions={questions}
        number={1}
        minutes={examMinutes}
        resume={restored}
        draft={{ scope: stage, owner, phase, grade, extra, first: problems }}
        ns="olimpiadaExam"
        calculator={false}
        caption={caption}
        onHandIn={handIn}
        onLeave={() => navigate(back)}
      />
    );
  }
  if (phase === 'review') {
    return (
      <Review
        questions={questions}
        given={given}
        results={results}
        start={reviewFrom}
        ns="olimpiadaExam"
        caption={caption}
        note={(tr, q) => <MarginNote label={tr('olimpiadaExam.topicLabel')}>{tr(`olimpiadaExam.topics.${q.topic}`)}</MarginNote>}
        onClose={() => setPhase('results')}
      />
    );
  }
  return (
    <div className="flex flex-1 flex-col">
      <SessionBar title={t('olimpiadaExam.title')} subtitle={phase === 'intro' ? t('olimpiadaExam.short') : t('results.title')} backTo={back} backLabel={t('pathPage.backToPath')}>
        <LanguageSwitch />
      </SessionBar>
      {phase === 'intro' ? <Intro grades={grades} onStart={start} extra={extra} onExtra={setExtra} minutes={examMinutes} /> : (
        <>
          {timeUp ? <p role="status" className={`${GUTTER} type-body m-0 pt-8 text-ink`}>{t('olimpiadaExam.timeUp')}</p> : null}
          <Results
            run={run}
            score={score}
            saveFailed={saveFailed}
            onReview={(i) => { setReviewFrom(i); setPhase('review'); }}
            onAgain={() => setPhase('intro')}
            back={back}
          />
        </>
      )}
    </div>
  );
}
