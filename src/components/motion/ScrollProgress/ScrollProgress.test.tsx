import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { ScrollProgress } from '.';

describe('ScrollProgress', () => {
  describe('variants', () => {
    it('renders a bar that starts empty', () => {
      const { container } = render(<ScrollProgress />);
      const bar = container.querySelector('[data-scroll-progress]') as HTMLElement;
      expect(bar).toHaveClass('bar');
      expect(bar.style.transform).toMatch(/scaleX\(0\)|none/);
    });
  });

  describe('roles and names', () => {
    it('is hidden from assistive tech', () => {
      const { container } = render(<ScrollProgress />);
      expect(container.querySelector('[data-scroll-progress]')).toHaveAttribute(
        'aria-hidden',
        'true',
      );
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<ScrollProgress />);
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('has no autonomous animation; it only follows scrolling', () => {
      expect(
        unsafeMotion('src/components/motion/ScrollProgress/ScrollProgress.module.css'),
      ).toEqual([]);
    });
  });
});
