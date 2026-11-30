import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, Outlet, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { MobileNav } from '.';

const items = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
];

function renderMenu(extra?: React.ReactNode) {
  const shell = (
    <>
      <MobileNav menuLabel="Menu" navLabel="Main" items={items}>
        {extra}
      </MobileNav>
      <Outlet />
    </>
  );
  const router = createMemoryRouter([
    {
      path: '/',
      element: shell,
      children: [
        { index: true, element: <h1>Home page</h1> },
        { path: 'work', element: <h1>Work page</h1> },
      ],
    },
  ]);
  return render(<RouterProvider router={router} />);
}

describe('MobileNav', () => {
  describe('variants', () => {
    it('shows extra controls under the links', async () => {
      const user = userEvent.setup();
      renderMenu(<button type="button">Extra</button>);
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      expect(screen.getByRole('button', { name: 'Extra' })).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('opens a dialog named Menu containing the Main navigation', async () => {
      const user = userEvent.setup();
      renderMenu();
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      const dialog = screen.getByRole('dialog', { name: 'Menu' });
      expect(dialog).toContainElement(screen.getByRole('navigation', { name: 'Main' }));
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    });
  });

  describe('keyboard', () => {
    it('opens from the keyboard, closes on Escape and returns focus', async () => {
      const user = userEvent.setup();
      renderMenu();
      const trigger = screen.getByRole('button', { name: 'Menu' });
      await user.tab();
      await user.keyboard('{Enter}');
      const dialog = await screen.findByRole('dialog');
      await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('closes when a link is chosen', async () => {
      const user = userEvent.setup();
      renderMenu();
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      await user.click(screen.getByRole('link', { name: 'Work' }));
      expect(await screen.findByRole('heading', { name: 'Work page' })).toBeInTheDocument();
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    });
  });

  describe('accessibility', () => {
    it('has no axe violations open or closed', async () => {
      const user = userEvent.setup();
      const { container } = renderMenu();
      await expectNoAxeViolations(container);
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      await expectNoAxeViolations(document.body);
    });
  });
});
