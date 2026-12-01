import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { Button, Notice } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import PracticeSession from './PracticeSession';
import { dueForReview, nextScheduledReview, recordAttempt } from './progress';
import { filtersQuery, hasFilters, matchProblems, readFilters, studyOrder } from './olimpiadaFilters';
import { fromOlimpiada, fromSAT, pickSession } from './question';
import ReviewSchedule from './ReviewSchedule';
import { loadProgress, saveProgress } from './storage';
import { SAT_SKILLS } from '../data/satSkills';

// The practice route of a path (/sat/practicar, /olimpiada/practicar, /primaria/practicar): it loads that
// path's bank on demand (the banks are large and stay out of the home page), picks a
// session of 10 (review first, then new) and records every answer on the device.
// The SAT takes one skill with ?habilidad=<skill id> (the study plan links there).
// The Olimpiada takes a year, topic and level, and study mode (olimpiadaFilters.js).
export const SESSION_SIZE = 10;

const loadSAT = () => import('virtual:sat-practice-catalog').then((m) => m.default);
const loadOlimpiada = () => import('../data/olimpiada').then((m) => m.OLIMPIADA_PROBLEMS);
const reviewModule = (q) => q.stage ? 'olympiad' : 'sat';

async function loadQuestions(bank, ids) {
  const byId = new Map(bank.map((question) => [question.id, question]));
  return Promise.all(ids.map((id) => {
    const question = byId.get(id);
    return question.loadQuestion ? question.loadQuestion() : question;
  }));
}

function pickReviewIds(bank) {
  const due = new Map();
  for (const module of ['sat', 'olympiad']) {
    const progress = loadProgress(module);
    for (const id of dueForReview(progress)) {
      due.set(id, { module, day: progress.answers[id].review.due });
    }
  }
  return bank.filter((q) => due.get(q.id)?.module === reviewModule(q))
    .sort((a, b) => due.get(a.id).day.localeCompare(due.get(b.id).day) || a.id.localeCompare(b.id))
    .slice(0, SESSION_SIZE)
    .map((q) => q.id);
}

const PATHS = {
  review: {
    titleKey: 'reviewQueue.title',
    backTo: '/',
    load: () => Promise.all([loadSAT(), loadOlimpiada()]).then(([sat, olympiad]) => [...sat, ...olympiad]),
    adapt: (q, lang) => q.stage ? fromOlimpiada(q, lang) : fromSAT(q, lang),
  },
  sat: {
    module: 'sat',
    titleKey: 'paths.sat.title',
    backTo: '/sat',
    load: loadSAT,
    adapt: fromSAT,
  },
  secondary: {
    module: 'olympiad',
    titleKey: 'paths.secondary.title',
    backTo: '/olimpiada',
    pick: '/olimpiada/elegir',
    load: loadOlimpiada,
    adapt: fromOlimpiada,
  },
  primary: {
    module: 'olympiad',
    titleKey: 'paths.primary.title',
    backTo: '/primaria',
    pick: '/primaria/elegir',
    load: loadOlimpiada,
    adapt: fromOlimpiada,
  },
};

export default function PracticePage({ id, loadBank }) {
  const { t, lang } = useLanguage();
  const path = PATHS[id];
  const review = id === 'review';
  const [params] = useSearchParams();
  const wanted = id === 'sat' ? params.get('habilidad') : null;
  const skill = SAT_SKILLS.some((s) => s.id === wanted) ? wanted : null;
  const stage = path.pick ? id : null;
  const query = stage ? filtersQuery(readFilters(params, stage)) : '';
  const filters = useMemo(() => readFilters(new URLSearchParams(query), stage ?? 'secondary'), [query, stage]);
  const narrowed = [
    filters.grade ? t(`olimpiadaExam.grades.${filters.grade}`) : null,
    filters.topic ? t(`olimpiadaExam.topics.${filters.topic}`) : null,
    filters.level ? t(`olimpiadaPick.levels.${filters.level}`) : null,
  ].filter(Boolean).join(' · ');
  const base = filters.study ? t('olimpiadaPick.studyTitle') : t(path.titleKey);
  const title = skill ? t(`satSkills.${skill}`) : narrowed ? `${base}: ${narrowed}` : base;
  usePageTitle(title);
  const [session, setSession] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [round, setRound] = useState(0);
  const [saveFailed, setSaveFailed] = useState(false);

  // Every session (new or a review of mistakes) is a fresh round, even with the same ids.
  const startRound = useCallback((questions) => {
    setSession(questions);
    setRound((r) => r + 1);
  }, []);
  const pickIds = useCallback((raw) => {
    if (review) return pickReviewIds(raw);
    const progress = loadProgress(path.module);
    if (filters.study) return studyOrder(matchProblems(raw, filters, stage), progress.answers).map((q) => q.id);
    const mine = stage ? matchProblems(raw, filters, stage) : raw.filter((q) => !skill || q.satSkill === skill);
    const pool = mine.map((q) => ({ id: q.id }));
    return pickSession(pool, { answers: progress.answers, dueIds: dueForReview(progress), size: SESSION_SIZE }).map((q) => q.id);
  }, [review, stage, path.module, skill, filters]);

  useEffect(() => {
    let live = true;
    (loadBank ?? path.load)()
      .then((bank) => live ? loadQuestions(bank, pickIds(bank)) : null)
      .then((questions) => { if (live && questions) startRound(questions); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [path, loadBank, attempt, pickIds, startRound]);

  const retry = () => {
    setFailed(false);
    setSession(null);
    setAttempt((a) => a + 1);
  };

  // Switching language re-renders the same exercises in place.
  const questions = useMemo(() => session?.map((q) => path.adapt(q, lang)), [session, path, lang]);

  const onAttempt = useCallback(({ questionId, correct, usedHint }) => {
    const module = path.module ?? questions?.find((q) => q.id === questionId)?.module;
    if (!module) return;
    const next = recordAttempt(loadProgress(module), { questionId, correct, usedHint });
    setSaveFailed(!saveProgress(module, next));
  }, [path.module, questions]);

  if (failed) {
    return (
      <div className={GUTTER}>
        <Notice
          tone="error"
          title={t('practice.loadErrorTitle')}
          action={<Button variant="quiet" onClick={retry}>{t('common.tryAgainNow')}</Button>}
          className="my-16 max-w-xl"
        >
          {t('practice.loadErrorBody')}
        </Notice>
      </div>
    );
  }
  if (!questions) {
    return <p role="status" className={`${GUTTER} type-body py-16 text-muted`}>{t('practice.loading')}</p>;
  }
  if (!questions.length) {
    if (review) {
      const now = new Date();
      const next = nextScheduledReview([loadProgress('sat'), loadProgress('olympiad')], now);
      return (
        <div className={`${GUTTER} my-16`}>
          <h1 className="type-display mb-4 mt-0 text-ink">{t('reviewQueue.heading')}</h1>
          <ReviewSchedule due={0} next={next} now={now} />
          <Button variant="quiet" to={path.backTo} className="mt-4">{t('reviewQueue.home')}</Button>
        </div>
      );
    }
    return (
      <div className={GUTTER}>
        <Notice
          title={t('olimpiadaPick.none')}
          action={<Button variant="quiet" to={path.pick}>{t('olimpiadaPick.change')}</Button>}
          className="my-16 max-w-xl"
        >
          {t('olimpiadaPick.noneBody')}
        </Notice>
      </div>
    );
  }
  return (
    <>
      {saveFailed ? (
        <div className={GUTTER}>
          <Notice tone="error" title={t('practice.saveFailedTitle')} className="mt-4 max-w-xl">{t('practice.saveFailedBody')}</Notice>
        </div>
      ) : null}
      <PracticeSession
        key={round}
        questions={questions}
        title={title}
        backTo={hasFilters(filters) ? path.pick : path.backTo}
        review={review}
        canReveal={filters.study}
        onAttempt={onAttempt}
        onReviewMistakes={(ids) => startRound(session.filter((q) => ids.includes(q.id)))}
        onNewSession={retry}
      />
    </>
  );
}
