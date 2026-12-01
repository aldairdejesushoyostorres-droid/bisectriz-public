import catalog from 'virtual:sat-practice-catalog';
import PracticePage from './PracticePage';

const loadCatalog = async () => catalog;

// The practice page and SAT index can download together on a direct visit.
export default function SatPracticePage() {
  return <PracticePage id="sat" loadBank={loadCatalog} />;
}
