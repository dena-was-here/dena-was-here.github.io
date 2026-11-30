import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { Parallax } from '.';

describe('Parallax', () => {
  describe('variants', () => {
    it('wraps its child in a clipping frame', () => {
      render(
        <Parallax>
          <span>Pic</span>
        </Parallax>,
      );
      expect(screen.getByText('Pic').parentElement?.parentElement).toHaveClass('frame');
    });
  });

  describe('roles and names', () => {
    it('leaves the image and its alt text alone', () => {
      render(
        <Parallax>
          <img src="/x.png" alt="Hero" width={10} height={10} />
        </Parallax>,
      );
      expect(screen.getByRole('img', { name: 'Hero' })).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Parallax>
          <img src="/x.png" alt="Hero" width={10} height={10} />
        </Parallax>,
      );
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('only animates inside prefers-reduced-motion: no-preference', () => {
      expect(unsafeMotion('src/components/motion/Parallax/Parallax.module.css')).toEqual([]);
    });
  });
});
