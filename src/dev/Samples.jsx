import { ALL_SAT_BANKS } from '../data/SATQuestions';
import { OLIMPIADA_PROBLEMS } from '../data/olimpiada';
import { fromOlimpiada, fromSAT } from '../practice/question';
import QuestionStep from '../practice/QuestionStep';
import { GUTTER } from '../shell/AppShell';
import useWide from '../practice/useWide';

// Dev-only review page (route /muestras, never in production builds): one real exercise
// of each shape the banks use, rendered by the practice screen itself, so every kind of
// statement and answer can be reviewed at once.
const SAT = new Map();
for (const category of Object.values(ALL_SAT_BANKS)) {
  for (const level of Object.values(category)) for (const q of level) SAT.set(q.id, q);
}
const satFind = (text) => [...SAT.values()].find((q) => q.question.includes(text))?.id;
const OL = new Map(OLIMPIADA_PROBLEMS.map((p) => [p.id, p]));

export const SAMPLES = [
  ['sat-function-first', 'SAT · Función primero, centrada', 'ch04-41'],
  ['sat-equation-first', 'SAT · Ecuación primero (círculo)', satFind('8y + 62')],
  ['sat-system', 'SAT · Sistema de ecuaciones', 'ch06-01'],
  ['sat-table', 'SAT · Tabla', 'ch05-15'],
  ['sat-following-inequality', 'SAT · "la siguiente desigualdad" (antes en la misma línea)', 'ch07-n12'],
  ['sat-if-equation', 'SAT · "Si la siguiente ecuación es verdadera…"', 'ch03-n28'],
  ['sat-defined-by', 'SAT · Función definida en medio del enunciado', 'ch04-10'],
  ['sat-context-function', 'SAT · Contexto, función y pregunta', 'ch04-n05'],
  ['sat-rational', 'SAT · Expresión racional', 'ch08-n74'],
  ['sat-system-rewritten', 'SAT · Sistema (antes en la misma línea)', 'ch10-n06'],
  ['sat-inline-fraction', 'SAT · Fracción corta dentro del texto', 'ch04-37'],
  ['sat-roman', 'SAT · Opciones I y II', 'ch13-30'],
  ['sat-fraction-options', 'SAT · Opciones con fracciones y raíces', 'ch08-n51'],
  ['sat-point-options', 'SAT · Opciones con puntos', 'ch04-14'],
  ['sat-word-options', 'SAT · Opciones con palabras', 'ch04-42'],
  ['sat-long-context', 'SAT · Problema de contexto largo', 'ch05-n13'],
  ['sat-figure', 'SAT · Con figura', 'ch04-16'],
  ['sat-graph-options', 'SAT · Opciones con gráficas', 'ch11-32'],
  ['sat-typed', 'SAT · Respuesta escrita', 'ch03-02'],
  ['ol-fractions', 'Secundaria · Fracciones', 'ol-s2-001'],
  ['ol-words', 'Secundaria · Lógica con opciones en palabras', 'ol-s1-009'],
  ['ol-primary', 'Primaria · Texto grande', 'ol-p5-002'],
].map(([key, title, id]) => ({ key, title, id }));

// /muestras?ids=ch09-19,ch06-26 shows those exercises instead (any SAT or Olimpiada id).
function chosen() {
  const ids = new URLSearchParams(window.location.search).get('ids');
  return ids ? ids.split(',').map((id) => ({ key: id, title: id, id })) : SAMPLES;
}

export default function Samples() {
  const wide = useWide();
  return (
    <div className={GUTTER}>
      {chosen().map(({ key, title, id }, i) => {
        const question = SAT.has(id) ? fromSAT(SAT.get(id)) : fromOlimpiada(OL.get(id), 'es');
        return (
          <section key={key} id={key} className="border-t border-line pt-6">
            <h2 className="font-ui m-0 text-sm text-muted">{title} — {id}</h2>
            <QuestionStep
              question={question}
              number={i + 1}
              total={SAMPLES.length}
              wide={wide}
              hintOpen={false}
              onHintClose={() => {}}
              onChecked={() => {}}
              onNext={() => {}}
            />
          </section>
        );
      })}
    </div>
  );
}
