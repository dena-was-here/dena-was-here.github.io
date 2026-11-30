import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useEffect } from 'react';
import { createMemoryRouter, Link, Outlet, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { RouteAnnouncer } from '.';

function Page({ title, heading = true }: { title: string; heading?: boolean }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return heading ? <h1>{title}</h1> : <p>{title}</p>;
}

function renderApp() {
  const shell = (
    <>
      <nav aria-label="Test">
        <Link to="/">Home</Link> <Link to="/work">Work</Link> <Link to="/bare">Bare</Link>{' '}
        <Link to="/work#section">Section</Link>
      </nav>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <RouteAnnouncer />
    </>
  );
  const router = createMemoryRouter([
    {
      path: '/',
      element: shell,
      children: [
        { index: true, element: <Page title="Home page" /> },
        { path: 'work', element: <Page title="Work page" /> },
        { path: 'bare', element: <Page title="Bare page" heading={false} /> },
      ],
    },
  ]);
  const view = render(<RouterProvider router={router} />);
  return { ...view, router };
}

const liveRegion = (container: HTMLElement) =>
  container.querySelector('[data-route-announcer]') as HTMLElement;

describe('RouteAnnouncer', () => {
  describe('variants', () => {
    it('does nothing on first load', async () => {
      const { container } = renderApp();
      await new Promise((r) => requestAnimationFrame(r));
      expect(liveRegion(container)).toHaveTextContent('');
      expect(screen.getByRole('heading', { name: 'Home page' })).not.toHaveFocus();
    });

    it('falls back to <main> when the page has no h1', async () => {
      const user = userEvent.setup();
      renderApp();
      await user.click(screen.getByRole('link', { name: 'Bare' }));
      await waitFor(() => expect(screen.getByRole('main')).toHaveFocus());
    });
  });

  describe('roles and names', () => {
    it('is a polite, atomic live region', () => {
      const { container } = renderApp();
      expect(liveRegion(container)).toHaveAttribute('aria-live', 'polite');
      expect(liveRegion(container)).toHaveAttribute('aria-atomic', 'true');
    });
  });

  describe('keyboard', () => {
    it('moves focus to the new h1 and announces the new title', async () => {
      const user = userEvent.setup();
      const { container } = renderApp();
      await user.click(screen.getByRole('link', { name: 'Work' }));
      const heading = await screen.findByRole('heading', { name: 'Work page' });
      await waitFor(() => expect(heading).toHaveFocus());
      await waitFor(() => expect(liveRegion(container)).toHaveTextContent('Work page'));
    });

    it('back and forward also move focus and announce', async () => {
      const user = userEvent.setup();
      const { container, router } = renderApp();
      await user.click(screen.getByRole('link', { name: 'Work' }));
      await screen.findByRole('heading', { name: 'Work page' });
      await router.navigate(-1);
      const home = await screen.findByRole('heading', { name: 'Home page' });
      await waitFor(() => expect(home).toHaveFocus());
      await waitFor(() => expect(liveRegion(container)).toHaveTextContent('Home page'));
    });

    it('leaves focus alone for a #hash jump on the same page', async () => {
      const user = userEvent.setup();
      renderApp();
      await user.click(screen.getByRole('link', { name: 'Work' }));
      const heading = await screen.findByRole('heading', { name: 'Work page' });
      await waitFor(() => expect(heading).toHaveFocus());
      const section = screen.getByRole('link', { name: 'Section' });
      section.focus();
      await user.click(section);
      await new Promise((r) => requestAnimationFrame(r));
      expect(heading).not.toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderApp();
      await expectNoAxeViolations(container);
    });
  });
});
