import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { PixelMark } from '.';

describe('PixelMark', () => {
  describe('variants', () => {
    it('draws four pixels', () => {
      const { container } = render(<PixelMark />);
      expect(container.querySelectorAll('[data-tone]')).toHaveLength(4);
    });
  });

  describe('roles and names', () => {
    it('is hidden from assistive tech, so it adds nothing to a link’s name', () => {
      const { container } = render(
        <a href="/">
          <PixelMark />
          Dena Emanuel
        </a>,
      );
      expect(container.querySelector('[data-pixel-mark]')).toHaveAttribute('aria-hidden', 'true');
      expect(container.querySelector('a')).toHaveAccessibleName('Dena Emanuel');
    });
  });

  // keyboard: not interactive; it twinkles when its parent link has keyboard focus (CSS).

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<PixelMark />);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: the twinkle sits in a prefers-reduced-motion: no-preference query.
});
