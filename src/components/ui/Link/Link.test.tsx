import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Link, type LinkAppearance } from '.';

function renderWithRouter(ui: React.ReactNode) {
  const router = createMemoryRouter([
    { path: '/', element: ui },
    { path: '/work', element: <h1>Work page</h1> },
  ]);
  return render(<RouterProvider router={router} />);
}

const appearances: LinkAppearance[] = [
  'standalone',
  'quiet',
  'inline',
  'block',
  'button',
  'button-secondary',
  'chip',
];

describe('Link', () => {
  describe('variants', () => {
    it.each(appearances)('renders the %s appearance as a link', (appearance) => {
      renderWithRouter(
        <Link href="/work" appearance={appearance}>
          Work
        </Link>,
      );
      expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
    });

    it('marks inline links as exempt from the 44px target check', () => {
      renderWithRouter(
        <Link href="/work" appearance="inline">
          Work
        </Link>,
      );
      expect(screen.getByRole('link')).toHaveAttribute('data-target-exempt', 'inline');
    });
  });

  describe('roles and names', () => {
    it('tells people an external link opens a new tab', () => {
      renderWithRouter(<Link href="https://example.com">Example</Link>);
      const link = screen.getByRole('link', { name: 'Example (opens in a new tab)' });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('marks the current page when asked', () => {
      renderWithRouter(
        <Link href="/" current>
          Home
        </Link>,
      );
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    });

    it('keeps mailto links in the same tab', () => {
      renderWithRouter(<Link href="mailto:someone@example.com">Email</Link>);
      expect(screen.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target');
    });
  });

  describe('duplicates', () => {
    it('hiddenFromAT links are clickable but skipped by Tab and hidden from AT', async () => {
      const user = userEvent.setup();
      renderWithRouter(
        <>
          <Link href="/work" hiddenFromAT>
            Duplicate
          </Link>
          <Link href="/work">Work</Link>
        </>,
      );
      expect(screen.queryByRole('link', { name: 'Duplicate' })).toBeNull();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();
    });
  });

  describe('keyboard', () => {
    it('navigates internally with Enter', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Link href="/work">Work</Link>);
      await user.tab();
      expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(await screen.findByRole('heading', { name: 'Work page' })).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderWithRouter(
        <>
          <Link href="/work">Work</Link>
          <Link href="https://example.com">Example</Link>
        </>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
