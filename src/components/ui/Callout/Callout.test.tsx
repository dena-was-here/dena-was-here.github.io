import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Callout } from '.';

describe('Callout', () => {
  describe('variants', () => {
    it('shows its title and body', () => {
      render(<Callout title="The UI fixit list">Body</Callout>);
      expect(screen.getByRole('note')).toHaveTextContent('The UI fixit list');
      expect(screen.getByRole('note')).toHaveTextContent('Body');
    });
  });

  describe('roles and names', () => {
    it('is a note with its title as text', () => {
      render(<Callout title="A point">Body</Callout>);
      expect(screen.getByRole('note')).toHaveTextContent('A point');
    });
  });

  it('its pixels are hidden from assistive tech', () => {
    const { container } = render(<Callout title="Point">Body</Callout>);
    expect(container.querySelector('[data-pixels]')).toHaveAttribute('aria-hidden', 'true');
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Callout title="A point">
          <p>Body</p>
        </Callout>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
