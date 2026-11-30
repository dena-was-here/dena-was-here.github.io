import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { setReducedMotion } from '../../../../tests/utils/reducedMotion';
import { PageTransition } from '.';

const curtain = (container: HTMLElement) => container.querySelector('[data-page-transition]');

describe('PageTransition', () => {
  describe('variants', () => {
    it('pixels (default): a new key brings a curtain of 96 tiles, some in the palette', () => {
      const { container, rerender } = render(
        <PageTransition transitionKey="a">
          <p>A</p>
        </PageTransition>,
      );
      rerender(
        <PageTransition transitionKey="b">
          <p>B</p>
        </PageTransition>,
      );
      const tiles = curtain(container)?.children ?? [];
      expect(tiles).toHaveLength(96);
      expect([...tiles].some((tile) => tile.hasAttribute('data-tone'))).toBe(true);
    });

    it('plays going back to the page it loaded on, too', () => {
      const { container, rerender } = render(
        <PageTransition transitionKey="a">
          <p>A</p>
        </PageTransition>,
      );
      rerender(
        <PageTransition transitionKey="b">
          <p>B</p>
        </PageTransition>,
      );
      rerender(
        <PageTransition transitionKey="a">
          <p>A again</p>
        </PageTransition>,
      );
      expect(curtain(container)).toBeInTheDocument();
    });

    it('puts nothing hidden-until-animated in the prerendered HTML', () => {
      const html = renderToString(
        <PageTransition transitionKey="a">
          <p>Prerendered</p>
        </PageTransition>,
      );
      expect(html).toContain('Prerendered');
      expect(html).not.toContain('arriving');
      expect(html).not.toContain('data-page-transition');
    });
  });

  describe('roles and names', () => {
    it('the curtain is hidden from assistive tech and the new page is there at once', () => {
      const { container, rerender } = render(
        <PageTransition transitionKey="a">
          <h1>A</h1>
        </PageTransition>,
      );
      rerender(
        <PageTransition transitionKey="b">
          <h1>B</h1>
        </PageTransition>,
      );
      expect(curtain(container)).toHaveAttribute('aria-hidden', 'true');
      expect(screen.getByRole('heading', { name: 'B' })).toBeInTheDocument();
    });
  });

  // keyboard: not interactive. Non-blocking clicks are tested end to end.

  describe('accessibility', () => {
    it('has no axe violations mid-transition', async () => {
      const { container, rerender } = render(
        <PageTransition transitionKey="a">
          <p>A</p>
        </PageTransition>,
      );
      rerender(
        <PageTransition transitionKey="b">
          <p>B</p>
        </PageTransition>,
      );
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('only moves inside a prefers-reduced-motion block', () => {
      expect(
        unsafeMotion('src/components/motion/PageTransition/PageTransition.module.css'),
      ).toEqual([]);
    });

    it('drops the curtain entirely', () => {
      setReducedMotion(true);
      const { container, rerender } = render(
        <PageTransition transitionKey="a">
          <p>A</p>
        </PageTransition>,
      );
      rerender(
        <PageTransition transitionKey="b">
          <p>B</p>
        </PageTransition>,
      );
      expect(curtain(container)).toBeNull();
      expect(screen.getByText('B')).toBeInTheDocument();
    });
  });
});
