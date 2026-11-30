import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Figure } from '.';

const base = { src: '/x.png', width: 800, height: 600, alt: 'Diagram' } as const;

describe('Figure', () => {
  describe('variants', () => {
    it.each(['none', 'wide'] as const)('bleed %s', (bleed) => {
      render(<Figure {...base} bleed={bleed} caption="Caption" />);
      expect(screen.getByRole('figure')).toHaveClass(`bleed-${bleed}`);
    });

    it('framed draws a hairline round white screenshots', () => {
      render(<Figure {...base} framed caption="Caption" />);
      expect(screen.getByRole('figure')).toHaveClass('framed');
    });

    it('shows a pair of images side by side, each with its own alt, under one caption', () => {
      const pic = (w: number, h: number) => ({
        sources: {},
        img: { src: `/${String(w)}.png`, w, h },
      });
      render(
        <Figure
          images={[
            { src: pic(1600, 900), alt: 'Desktop' },
            { src: pic(400, 800), alt: 'Mobile' },
          ]}
          caption="Both"
        />,
      );
      expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
        'Desktop',
        'Mobile',
      ]);
      expect(screen.getByRole('figure').querySelectorAll('figcaption')).toHaveLength(1);
    });

    it('renders without a caption', () => {
      const { container } = render(<Figure {...base} />);
      expect(container.querySelector('figcaption')).toBeNull();
    });
  });

  describe('roles and names', () => {
    // Browsers name a figure from its figcaption; jsdom doesn't, so check the caption itself.
    it('is a figure with its caption in a figcaption', () => {
      render(<Figure {...base} caption="The flow" />);
      expect(screen.getByRole('figure').querySelector('figcaption')).toHaveTextContent('The flow');
      expect(screen.getByRole('img', { name: 'Diagram' })).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Figure {...base} caption="The flow" />);
      await expectNoAxeViolations(container);
    });
  });
});
