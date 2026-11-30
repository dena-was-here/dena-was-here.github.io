import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Link } from '../../ui/Link';
import { SignOff, type SignOffProps } from '.';

const renderIt = (props: Partial<SignOffProps> = {}) =>
  render(
    <MemoryRouter>
      <SignOff title="Get in touch" body="Say hello." {...props}>
        <Link href="/cv" appearance="button">
          My CV
        </Link>
      </SignOff>
    </MemoryRouter>,
  );

describe('SignOff', () => {
  describe('variants', () => {
    it('shows the line and the actions', () => {
      renderIt();
      expect(screen.getByText('Say hello.')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'My CV' })).toHaveAttribute('href', '/cv');
    });
  });

  describe('roles and names', () => {
    it('is a region named by its heading, at the given level', () => {
      renderIt({ headingLevel: 3 });
      expect(screen.getByRole('region', { name: 'Get in touch' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 3, name: 'Get in touch' })).toBeInTheDocument();
    });
  });

  // keyboard: only the links passed in, which are plain links.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderIt();
      await expectNoAxeViolations(container);
    });
  });
});
