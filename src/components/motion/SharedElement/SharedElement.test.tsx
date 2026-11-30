import { render, screen } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { setReducedMotion } from '../../../../tests/utils/reducedMotion';
import { SharedElement } from '.';

describe('SharedElement', () => {
  describe('variants', () => {
    it('wraps its children', () => {
      render(
        <SharedElement id="hero">
          <span>Pic</span>
        </SharedElement>,
      );
      expect(screen.getByText('Pic').parentElement).toHaveClass('shared');
    });
  });

  describe('roles and names', () => {
    it('does not change or hide what it wraps', () => {
      render(
        <SharedElement id="hero">
          <img src="/x.png" alt="Hero" width={10} height={10} />
        </SharedElement>,
      );
      const img = screen.getByRole('img', { name: 'Hero' });
      expect(img.closest('[aria-hidden]')).toBeNull();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <SharedElement id="hero">
          <img src="/x.png" alt="Hero" width={10} height={10} />
        </SharedElement>,
      );
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('renders content immediately with no inline transform under reduced motion', () => {
      setReducedMotion(true);
      render(
        <MotionConfig reducedMotion="user">
          <SharedElement id="hero">
            <span>Pic</span>
          </SharedElement>
        </MotionConfig>,
      );
      const wrapper = screen.getByText('Pic').parentElement as HTMLElement;
      expect(wrapper.style.transform).toBe('');
      expect(screen.getByText('Pic')).toBeVisible();
    });
  });
});
