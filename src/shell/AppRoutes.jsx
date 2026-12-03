import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppShell from './AppShell';
import Home from './Home';
import NotFound from './NotFound';
import PathPage from './PathPage';
import LegalPage from '../legal/LegalPage';
import AboutPage from '../about/AboutPage';
import PracticeFrame from './PracticeFrame';
import lazyRoute from './lazyRoute';

// The component gallery, in development only (never in a build).
const UIKit = import.meta.env.DEV ? lazy(() => import('../dev/UIKit')) : null;
const Samples = import.meta.env.DEV ? lazy(() => import('../dev/Samples')) : null;
// Practice loads with its bank, on demand.
const PracticePage = lazyRoute(() => import('../practice/PracticePage'), 'practice');
const SatPracticePage = lazyRoute(() => import('../practice/SatPracticePage'), 'sat-practice');
const DiagnosticPage = lazyRoute(() => import('../practice/DiagnosticPage'), 'diagnostic');
const PlanPage = lazyRoute(() => import('../practice/PlanPage'), 'plan');
const MockPage = lazyRoute(() => import('../practice/MockPage'), 'mock');
const OlimpiadaExamPage = lazyRoute(() => import('../practice/OlimpiadaExamPage'), 'olympiad-exam');
const OlimpiadaPickPage = lazyRoute(() => import('../practice/OlimpiadaPickPage'), 'olympiad-picker');
const AccountPage = lazyRoute(() => import('../account/AccountPage'), 'account');
const WeeklyIndex = lazyRoute(() => import('../practice/WeeklyIndex'), 'weekly-index');
const WeeklyProblem = lazyRoute(() => import('../practice/WeeklyProblem'), 'weekly-problem');
const StrategiesIndex = lazyRoute(() => import('../guides/StrategiesIndex'), 'strategies-index');
const StrategyPage = lazyRoute(() => import('../guides/StrategyPage'), 'strategy');
const GuidesIndex = lazyRoute(() => import('../guides/GuidesIndex'), 'guides-index');
const GuidePage = lazyRoute(() => import('../guides/GuidePage'), 'guide');

export default function AppRoutes() {
  return (
    <Routes>
      {UIKit ? <Route path="/ui-kit" element={<Suspense fallback={null}><UIKit /></Suspense>} /> : null}
      {Samples ? <Route path="/muestras" element={<Suspense fallback={null}><Samples /></Suspense>} /> : null}
      <Route element={<PracticeFrame />}>
        <Route path="repaso" element={<PracticePage id="review" />} />
        <Route path="sat/practicar" element={<SatPracticePage />} />
        <Route path="sat/diagnostico" element={<DiagnosticPage />} />
        <Route path="sat/simulacro" element={<MockPage />} />
        <Route path="olimpiada/practicar" element={<PracticePage id="secondary" />} />
        <Route path="olimpiada/examen" element={<OlimpiadaExamPage />} />
        <Route path="primaria/practicar" element={<PracticePage id="primary" />} />
        <Route path="primaria/examen" element={<OlimpiadaExamPage stage="primary" />} />
        <Route path="semana/:week/:level" element={<WeeklyProblem />} />
      </Route>
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="sat" element={<PathPage id="sat" />} />
        <Route path="sat/plan" element={<Suspense fallback={null}><PlanPage /></Suspense>} />
        <Route path="sat/guias" element={<Suspense fallback={null}><GuidesIndex /></Suspense>} />
        <Route path="sat/guias/:id" element={<Suspense fallback={null}><GuidePage /></Suspense>} />
        <Route path="olimpiada" element={<PathPage id="secondary" />} />
        <Route path="olimpiada/elegir" element={<Suspense fallback={null}><OlimpiadaPickPage /></Suspense>} />
        <Route path="olimpiada/estrategias" element={<Suspense fallback={null}><StrategiesIndex /></Suspense>} />
        <Route path="olimpiada/estrategias/:id" element={<Suspense fallback={null}><StrategyPage /></Suspense>} />
        <Route path="primaria/estrategias" element={<Suspense fallback={null}><StrategiesIndex base="/primaria" /></Suspense>} />
        <Route path="primaria/estrategias/:id" element={<Suspense fallback={null}><StrategyPage base="/primaria" /></Suspense>} />
        <Route path="primaria" element={<PathPage id="primary" />} />
        <Route path="primaria/elegir" element={<Suspense fallback={null}><OlimpiadaPickPage stage="primary" /></Suspense>} />
        <Route path="semana" element={<Suspense fallback={null}><WeeklyIndex /></Suspense>} />
        <Route path="cuenta" element={<Suspense fallback={null}><AccountPage /></Suspense>} />
        <Route path="acerca" element={<AboutPage />} />
        <Route path="privacidad" element={<LegalPage doc="privacy" />} />
        <Route path="terminos" element={<LegalPage doc="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
