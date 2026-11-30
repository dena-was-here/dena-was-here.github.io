import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { CaseStudyNav, type CaseStudyNavProps } from '.';

const base: CaseStudyNavProps = {
  label: 'More case studies',
  previousLabel: 'Previous case study',
  nextLabel: 'Next case study',
  previous: { title: 'Onboarding', href: '/work/onboarding', accent: 'oklch(50% 0.1 260deg)' },
  next: { title: 'Checkout', href: '/work/checkout', accent: 'oklch(50% 0.1 120deg)' },
};

const renderNav = (props: Partial<CaseStudyNavProps> = {}) =>
  render(
    <MemoryRouter>
      <CaseStudyNav {...base} {...props} />
    </MemoryRouter>,
  );

describe('CaseStudyNav', () => {
  describe('variants', () => {
    it('shows previous and next, previous first', () => {
      renderNav();
      const links = screen.getAllByRole('link');
      expect(links.map((link) => link.getAttribute('href'))).toEqual([
        '/work/onboarding',
        '/work/checkout',
      ]);
    });

    it('passes each study its own accent', () => {
      renderNav();
      const [previous, next] = screen
        .getAllByRole('link')
        .map((link) => link.closest('[data-accent]'));
      expect((previous as HTMLElement).style.getPropertyValue('--color-accent')).toBe(
        'oklch(50% 0.1 260deg)',
      );
      expect((next as HTMLElement).style.getPropertyValue('--color-accent')).toBe(
        'oklch(50% 0.1 120deg)',
      );
    });

    it('works with only one side, and renders nothing with neither', () => {
      const { unmount } = renderNav({ previous: undefined });
      expect(screen.getAllByRole('link')).toHaveLength(1);
      unmount();
      const { container } = renderNav({ previous: undefined, next: undefined });
      expect(container).toBeEmptyDOMElement();
    });
  });

  describe('roles and names', () => {
    it('is a labelled navigation; links are named by title and described by direction', () => {
      renderNav();
      expect(screen.getByRole('navigation', { name: 'More case studies' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Onboarding' })).toHaveAccessibleDescription(
        'Previous case study',
      );
      expect(screen.getByRole('link', { name: 'Checkout' })).toHaveAccessibleDescription(
        'Next case study',
      );
    });
  });

  describe('keyboard', () => {
    it('is one tab stop per study, previous then next', async () => {
      const user = userEvent.setup();
      renderNav();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Onboarding' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Checkout' })).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderNav();
      await expectNoAxeViolations(container);
    });
  });
});
