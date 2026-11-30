import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { PixelCluster } from '.';

const cells = (container: HTMLElement) => container.querySelectorAll('[data-pixels] > span');

describe('PixelCluster', () => {
  describe('variants', () => {
    it.each(['m', 'l'] as const)('size %s draws cols x rows cells', (size) => {
      const { container } = render(<PixelCluster cols={8} rows={4} size={size} />);
      expect(cells(container)).toHaveLength(32);
      expect(container.firstElementChild).toHaveClass(`size-${size}`);
    });

    it('can take the surrounding accent colour instead of the palette', () => {
      const { container } = render(<PixelCluster cols={4} rows={2} tone="accent" />);
      expect(container.firstElementChild).toHaveClass('accent');
    });

    it('is the same every time for a seed, and different for another seed', () => {
      const tones = (seed: number) =>
        [...cells(render(<PixelCluster cols={10} rows={5} seed={seed} />).container)]
          .map((cell) => cell.getAttribute('data-tone') ?? '0')
          .join('');
      expect(tones(3)).toBe(tones(3));
      expect(tones(3)).not.toBe(tones(4));
    });

    it('is densest at its anchored corner', () => {
      const filledIn = (anchor: 'top-end' | 'bottom-end', row: number) => {
        const { container } = render(<PixelCluster cols={12} rows={6} seed={5} anchor={anchor} />);
        return [...cells(container)]
          .slice(row * 12, row * 12 + 12)
          .filter((cell) => cell.hasAttribute('data-tone')).length;
      };
      expect(filledIn('top-end', 0)).toBeGreaterThan(filledIn('top-end', 5));
      expect(filledIn('bottom-end', 5)).toBeGreaterThan(filledIn('bottom-end', 0));
    });

    it('draws digits as a 3 x 5 pixel font, one empty column apart', () => {
      const { container } = render(<PixelCluster text="404" seed={1} />);
      const filled = [...cells(container)].map((cell) =>
        cell.hasAttribute('data-tone') ? '#' : '.',
      );
      // 3 digits x 3 columns + 2 gaps = 11 columns, 5 rows.
      expect(filled).toHaveLength(55);
      const rows = Array.from({ length: 5 }, (_, row) =>
        filled.slice(row * 11, row * 11 + 11).join(''),
      );
      expect(rows).toEqual([
        '#.#.###.#.#',
        '#.#.#.#.#.#',
        '###.#.#.###',
        '..#.#.#...#',
        '..#.###...#',
      ]);
    });

    it('refuses characters it has no pixels for', () => {
      expect(() => render(<PixelCluster text="4O4" />)).toThrow(/digits only/);
    });
  });

  describe('roles and names', () => {
    it('is hidden from assistive tech and holds nothing focusable', () => {
      const { container } = render(<PixelCluster cols={6} rows={3} />);
      expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
      expect(container.querySelector('a, button, [tabindex]')).toBeNull();
    });
  });

  // keyboard: not interactive (decoration only).

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<PixelCluster cols={6} rows={3} />);
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('keeps every animation and transition behind prefers-reduced-motion', () => {
      expect(unsafeMotion('src/components/ui/PixelCluster/PixelCluster.module.css')).toEqual([]);
    });
  });
});
