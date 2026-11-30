import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { NotFound } from '.';

const props = {
  heading: 'Page not found',
  body: 'Gone.',
  homeLabel: 'Home',
  cvLabel: 'CV',
  workHeading: 'Try these',
  studies: [
    { href: '/work/one', title: 'Study one', summary: 'The first.' },
    { href: '/work/two', title: 'Study two', summary: 'The second.' },
  ],
};

const renderIt = () =>
  render(
    <MemoryRouter>
      <NotFound {...props} />
    </MemoryRouter>,
  );

describe('NotFound', () => {
  describe('variants', () => {
    it('explains what happened', () => {
      renderIt();
      expect(screen.getByText('Gone.')).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('has an h1 and links home and to the CV', () => {
      renderIt();
      expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
      expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('href', '/cv');
    });

    it('links every case study by name, under its own heading', () => {
      renderIt();
      expect(screen.getByRole('heading', { level: 2, name: 'Try these' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Study one' })).toHaveAttribute('href', '/work/one');
      expect(screen.getByRole('link', { name: 'Study two' })).toHaveAttribute('href', '/work/two');
    });

    it('keeps the pixel 404 out of the accessibility tree', () => {
      const { container } = renderIt();
      const pixels = container.querySelector('[data-pixels]');
      expect(pixels).toHaveAttribute('aria-hidden', 'true');
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    });
  });

  // keyboard: plain links.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderIt();
      await expectNoAxeViolations(container);
    });
  });
});
