import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ClosedNotice from '../ClosedNotice';

describe('ClosedNotice', () => {
  it('says the site is closed in Spanish and in English', () => {
    render(<ClosedNotice />);
    const es = screen.getByRole('heading', { level: 1 });
    const en = screen.getByRole('heading', { level: 2 });
    expect(es).toHaveTextContent('Estamos construyendo algo nuevo.');
    expect(es.closest('section')).toHaveAttribute('lang', 'es');
    expect(en).toHaveTextContent('We’re building something new.');
    expect(en.closest('section')).toHaveAttribute('lang', 'en');
  });

  it('names no brand, old or new', () => {
    const { container } = render(<ClosedNotice />);
    expect(container.textContent).not.toMatch(/CIC|Math Hub|Carabobo/i);
  });
});
