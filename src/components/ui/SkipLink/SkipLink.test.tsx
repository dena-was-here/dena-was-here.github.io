import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { SkipLink } from '.';

function Page() {
  return (
    <>
      <SkipLink targetId="main">Skip to main content</SkipLink>
      <main id="main" tabIndex={-1}>
        Content
      </main>
    </>
  );
}

describe('SkipLink', () => {
  describe('variants', () => {
    it('renders its label', () => {
      render(<SkipLink targetId="main">Skip to main content</SkipLink>);
      expect(screen.getByText('Skip to main content')).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('is a link to the target id', () => {
      render(<Page />);
      expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
        'href',
        '#main',
      );
    });
  });

  describe('keyboard', () => {
    it('is the first thing Tab reaches', async () => {
      const user = userEvent.setup();
      render(<Page />);
      await user.tab();
      expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Page />);
      await expectNoAxeViolations(container);
    });
  });
});
