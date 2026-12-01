// Join class names, skipping falsy values.
export const cx = (...parts) => parts.filter(Boolean).join(' ');

// Cuaderno keyboard focus: a 2px ring in the focus token, offset 2px onto the paper.
export const FOCUS = 'focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2';
// The same ring for a control whose real input is visually hidden inside it (radios).
export const FOCUS_WITHIN = 'has-focus-visible:outline-2 has-focus-visible:outline-focus has-focus-visible:outline-offset-2';
