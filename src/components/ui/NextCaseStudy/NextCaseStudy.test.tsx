import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { NextCaseStudy } from '.';

const renderNext = (accent?: string) =>
  render(
    <MemoryRouter>
      <NextCaseStudy title="Checkout" href="/work/checkout" accent={accent} />
    </MemoryRouter>,
  );

describe('NextCaseStudy', () => {
  describe('variants', () => {
    it('marks itself so accent-derived colours (the tint) follow the next accent', () => {
      renderNext('oklch(50% 0.1 120deg)');
      expect(screen.getByRole('navigation')).toHaveAttribute('data-accent');
    });

    it('applies the next accent', () => {
      renderNext('oklch(50% 0.1 120deg)');
      expect(screen.getByRole('navigation').style.getPropertyValue('--color-accent')).toBe(
        'oklch(50% 0.1 120deg)',
      );
    });
  });

  describe('roles and names', () => {
    it('is a labelled navigation with one link named by the next title', () => {
      renderNext();
      expect(screen.getByRole('navigation', { name: 'Next case study' })).toBeInTheDocument();
      expect(screen.getAllByRole('link')).toHaveLength(1);
      expect(screen.getByRole('link', { name: 'Checkout' })).toHaveAttribute(
        'href',
        '/work/checkout',
      );
    });
  });

  describe('keyboard', () => {
    it('is one tab stop', async () => {
      const user = userEvent.setup();
      renderNext();
      await user.tab();
      expect(screen.getByRole('link')).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderNext();
      await expectNoAxeViolations(container);
    });
  });
});
