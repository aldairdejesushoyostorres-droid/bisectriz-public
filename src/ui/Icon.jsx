import { Calculator, Check, ChevronLeft, Flag, Lightbulb, Monitor, Moon, Sun, WifiOff, X } from 'lucide-react';

// Cuaderno line icons: thin 1.5px stroke, like a pen line. Never emoji.
const ICONS = {
  back: ChevronLeft,
  hint: Lightbulb,
  calculator: Calculator,
  flag: Flag,
  offline: WifiOff,
  check: Check,
  cross: X,
  system: Monitor,
  light: Sun,
  dark: Moon,
};

export default function Icon({ name, size = 18, strokeWidth = 1.5, className }) {
  const Glyph = ICONS[name];
  if (!Glyph) return null;
  return <Glyph size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" className={className} />;
}
