import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { Reveal } from '.';

describe('Reveal', () => {
  describe('variants', () => {
    it.each(['div', 'li'] as const)('renders as %s', (as) => {
      const { container } = render(
        as === 'li' ? (
          <ul>
            <Reveal as="li">Hi</Reveal>
          </ul>
        ) : (
          <Reveal>Hi</Reveal>
        ),
      );
      expect(container.querySelector(as)).toHaveClass('reveal');
    });
  });

  describe('roles and names', () => {
    it('content is in the DOM and visible from the start', () => {
      render(<Reveal>Readable</Reveal>);
      expect(screen.getByText('Readable')).toBeVisible();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Reveal>Readable</Reveal>);
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('only animates inside prefers-reduced-motion: no-preference', () => {
      expect(unsafeMotion('src/components/motion/Reveal/Reveal.module.css')).toEqual([]);
    });
  });
});
