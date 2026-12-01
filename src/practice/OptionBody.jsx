import MathText from '../components/MathText';

// What one answer shows: its text or, for questions whose choices are graphs, the
// graph. The image carries the words, so a screen reader hears the same choice.
export default function OptionBody({ option }) {
  if (!option.image) return <MathText text={option.text} />;
  return (
    <img
      src={option.image}
      alt={option.alt ?? option.text}
      loading="lazy"
      className="cuaderno-figure block h-auto max-h-56 max-w-full"
    />
  );
}
