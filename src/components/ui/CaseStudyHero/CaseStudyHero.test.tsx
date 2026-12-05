import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { CaseStudyHero, type CaseStudyHeroProps } from '.';

const props: CaseStudyHeroProps = {
  title: 'Checkout',
  outcome: 'Outcome line',
  image: { src: { sources: {}, img: { src: '/x.png', w: 1600, h: 900 } }, alt: 'New checkout' },
  meta: { position: 'Lead designer', timeframe: '2024' },
};

function renderWithRouter(ui: React.ReactNode) {
  const router = createMemoryRouter([{ path: '/', element: ui }]);
  return render(<RouterProvider router={router} />);
}

describe('CaseStudyHero', () => {
  describe('variants', () => {
    it('uses a default eyebrow, or a given one', () => {
      const { rerender } = render(<CaseStudyHero {...props} />);
      expect(screen.getByText('Case study')).toBeInTheDocument();
      rerender(<CaseStudyHero {...props} eyebrow="Side project" />);
      expect(screen.getByText('Side project')).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('the title is the h1 by default, and the hero image is priority with alt text', () => {
      render(<CaseStudyHero {...props} />);
      expect(screen.getByRole('heading', { level: 1, name: 'Checkout' })).toBeInTheDocument();
      const img = screen.getByRole('img', { name: 'New checkout' });
      expect(img).toHaveAttribute('loading', 'eager');
    });

    it('lists its expertise as chip links under a heading one level below the title', () => {
      renderWithRouter(
        <CaseStudyHero
          {...props}
          expertise={{
            label: 'What I did',
            items: [
              {
                id: 'design-systems',
                name: 'Design systems',
                href: '/work?expertise=design-systems',
              },
            ],
          }}
        />,
      );
      expect(screen.getByRole('heading', { level: 2, name: 'What I did' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Design systems' })).toHaveAttribute(
        'href',
        '/work?expertise=design-systems',
      );
    });

    it('puts breadcrumbs above the title', () => {
      render(<CaseStudyHero {...props} breadcrumbs={<nav aria-label="Breadcrumb">Trail</nav>} />);
      const h1 = screen.getByRole('heading', { level: 1 });
      const trail = screen.getByRole('navigation', { name: 'Breadcrumb' });
      expect(trail.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<CaseStudyHero {...props} />);
      await expectNoAxeViolations(container);
    });
  });
});
