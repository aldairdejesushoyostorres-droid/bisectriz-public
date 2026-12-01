// A formula never wraps, so a long list like "1, 2, 3, 4, …" would push a phone's page
// sideways (WCAG 1.4.10). Split it at its top-level commas, so each item is rendered
// on its own and the line can break between them. Commas inside (), [] or {} stay.
export function splitMathList(latex) {
  if (latex.length < 16) return [latex];
  const items = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < latex.length; i += 1) {
    const c = latex[i];
    if ('({['.includes(c)) depth += 1;
    else if (')}]'.includes(c)) depth -= 1;
    else if (c === ',' && depth === 0 && latex[i + 1] === ' ') {
      items.push(latex.slice(start, i));
      start = i + 2;
    }
  }
  items.push(latex.slice(start));
  return items.every((item) => item.trim()) ? items : [latex];
}
