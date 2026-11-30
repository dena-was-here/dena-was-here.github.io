import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { TextLink } from '.';

const renderInSentence = (href: string) =>
  render(
    <MemoryRouter>
      <p>
        See <TextLink href={href}>my work</TextLink> please.
      </p>
    </MemoryRouter>,
  );

describe('TextLink', () => {
  describe('variants', () => {
    it('is inline and exempt from the target size check', () => {
      renderInSentence('/work');
      const link = screen.getByRole('link', { name: 'my work' });
      expect(link).toHaveClass('inline');
      expect(link).toHaveAttribute('data-target-exempt', 'inline');
    });
  });

  describe('roles and names', () => {
    it('warns about new tabs for external links', () => {
      renderInSentence('https://example.com');
      expect(
        screen.getByRole('link', { name: 'my work (opens in a new tab)' }),
      ).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('is reachable with Tab', async () => {
      const user = userEvent.setup();
      renderInSentence('/work');
      await user.tab();
      expect(screen.getByRole('link', { name: 'my work' })).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderInSentence('/work');
      await expectNoAxeViolations(container);
    });
  });
});
