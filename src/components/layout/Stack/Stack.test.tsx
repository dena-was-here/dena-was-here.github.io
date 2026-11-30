import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Stack } from '.';

describe('Stack', () => {
  describe('variants', () => {
    it('applies the space token as a gap class', () => {
      render(
        <Stack space="l">
          <p>One</p>
        </Stack>,
      );
      expect(screen.getByText('One').parentElement).toHaveClass('gap-l');
    });
  });

  describe('roles and names', () => {
    it('keeps list semantics when it is a list', () => {
      render(
        <Stack as="ul">
          <li>One</li>
          <li>Two</li>
        </Stack>,
      );
      expect(screen.getByRole('list')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Stack as="ul">
          <li>One</li>
        </Stack>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
