import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { NotFound } from '.';

const props = { heading: 'Page not found', body: 'Gone.', homeLabel: 'Home', cvLabel: 'CV' };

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
  });

  // keyboard: plain links.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderIt();
      await expectNoAxeViolations(container);
    });
  });
});
