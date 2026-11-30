import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Breadcrumbs, type Crumb } from '.';

const items: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Checkout' },
];

const renderCrumbs = () =>
  render(
    <MemoryRouter>
      <Breadcrumbs items={items} />
    </MemoryRouter>,
  );

describe('Breadcrumbs', () => {
  describe('variants', () => {
    it('renders every crumb in order', () => {
      renderCrumbs();
      expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
        'Home',
        'Work',
        'Checkout',
      ]);
    });
  });

  describe('roles and names', () => {
    it('is a Breadcrumb navigation with an ordered list', () => {
      renderCrumbs();
      expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
      expect(screen.getByRole('list').tagName).toBe('OL');
    });

    it('marks the last crumb as the current page and does not link it', () => {
      renderCrumbs();
      expect(screen.getByText('Checkout')).toHaveAttribute('aria-current', 'page');
      expect(screen.queryByRole('link', { name: 'Checkout' })).toBeNull();
    });
  });

  describe('keyboard', () => {
    it('only the links are tab stops', async () => {
      const user = userEvent.setup();
      renderCrumbs();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();
      await user.tab();
      expect(document.body).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderCrumbs();
      await expectNoAxeViolations(container);
    });
  });
});
