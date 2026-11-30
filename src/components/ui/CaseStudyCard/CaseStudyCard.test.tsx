import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { CaseStudyCard, type CaseStudyCardProps } from '.';

const props: CaseStudyCardProps = {
  title: 'Checkout redesign',
  summary: 'Summary',
  href: '/work/checkout',
  image: { sources: {}, img: { src: '/x.png', w: 800, h: 600 } },
  tags: ['UX', 'React'],
};

const renderCard = (extra: Partial<CaseStudyCardProps> = {}) =>
  render(
    <MemoryRouter>
      <ul>
        <CaseStudyCard {...props} as="li" {...extra} />
      </ul>
    </MemoryRouter>,
  );

describe('CaseStudyCard', () => {
  describe('variants', () => {
    it.each(['stacked', 'adaptive'] as const)('layout %s', (layout) => {
      renderCard({ layout });
      expect(screen.getByRole('article')).toHaveClass(layout);
    });

    it('applies the accent as a custom property', () => {
      renderCard({ accent: 'oklch(50% 0.1 200deg)' });
      expect(screen.getByRole('article').style.getPropertyValue('--color-accent')).toBe(
        'oklch(50% 0.1 200deg)',
      );
    });
  });

  describe('roles and names', () => {
    it('is an article with one link named by its title, at the given heading level', () => {
      renderCard({ headingLevel: 2 });
      expect(screen.getAllByRole('link')).toHaveLength(1);
      expect(screen.getByRole('link', { name: 'Checkout redesign' })).toHaveAttribute(
        'href',
        '/work/checkout',
      );
      expect(
        screen.getByRole('heading', { level: 2, name: 'Checkout redesign' }),
      ).toBeInTheDocument();
    });

    it('lists its tags', () => {
      renderCard();
      expect(screen.getAllByRole('listitem')).toHaveLength(3); // the card + two tags
    });
  });

  describe('keyboard', () => {
    it('is a single tab stop', async () => {
      const user = userEvent.setup();
      renderCard();
      await user.tab();
      expect(screen.getByRole('link')).toHaveFocus();
      await user.tab();
      expect(document.body).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderCard();
      await expectNoAxeViolations(container);
    });
  });
});
