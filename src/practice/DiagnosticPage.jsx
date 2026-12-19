import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../i18n';
import { Button, Notice } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import PracticeSession from './PracticeSession';
import StudyPlan from './StudyPlan';
import { pickDiagnostic, saveDiagnostic, skillResults } from './diagnostic';
import { recordAttempt } from './progress';
import { fromSAT } from './question';
import { dayKey } from './review';
import { loadProgress, saveProgress } from './storage';

// The SAT diagnostic (/sat/diagnostico): one Normal exercise per skill, without
// hints (it measures where to start), then the study plan. Every answer is also
// recorded as practice, so a miss comes back for review like any other.
const loadSAT = () => import('../data/SATQuestions').then((m) => m.ALL_SAT_QUESTIONS);

export default function DiagnosticPage({ loadBank = loadSAT }) {
  const { t, lang } = useLanguage();
  const title = t('diagnostic.title');
  usePageTitle(title);
  const [selected, setSelected] = useState(null);
  const questions = useMemo(
    () => selected?.map((q) => ({ ...fromSAT(q, lang), hint: null })) ?? null,
    [selected, lang],
  );
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saveFailed, setSaveFailed] = useState(false);
  const [planSaveFailed, setPlanSaveFailed] = useState(false);
  const answered = useRef({});

  useEffect(() => {
    let live = true;
    loadBank()
      .then((raw) => {
        if (!live) return;
        answered.current = {};
        setSelected(pickDiagnostic(raw, { answers: loadProgress('sat').answers }));
      })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [loadBank, attempt]);

  const onAttempt = useCallback(({ questionId, correct }) => {
    const next = recordAttempt(loadProgress('sat'), { questionId, correct, usedHint: false });
    setSaveFailed(!saveProgress('sat', next));
    answered.current = { ...answered.current, [questionId]: correct };
    if (questions && Object.keys(answered.current).length === questions.length) {
      setPlanSaveFailed(!saveDiagnostic(skillResults(questions, answered.current)));
    }
  }, [questions]);

  const today = useMemo(() => dayKey(new Date()), []);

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
  if (!questions) {
    return <p role="status" className={`${GUTTER} type-body py-16 text-muted`}>{t('practice.loading')}</p>;
  }
  return (
    <>
      {saveFailed ? (
        <div className={GUTTER}>
          <Notice tone="error" title={t('practice.saveFailedTitle')} className="mt-4 max-w-xl">{t('practice.saveFailedBody')}</Notice>
        </div>
      ) : null}
      <PracticeSession
        key={attempt}
        help={false}
        questions={questions}
        title={title}
        backTo="/sat"
        onAttempt={onAttempt}
        renderResults={(results) => (
          <StudyPlan
            skills={skillResults(questions, results)}
            date={today}
            saveFailed={planSaveFailed}
            onRedo={() => { setSelected(null); setPlanSaveFailed(false); setAttempt((a) => a + 1); }}
          />
        )}
      />
    </>
  );
}
