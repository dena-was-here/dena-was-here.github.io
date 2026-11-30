import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Cluster } from '.';

describe('Cluster', () => {
  describe('variants', () => {
    it('applies the space token as a gap class', () => {
      render(
        <Cluster space="2xs">
          <span>Item</span>
        </Cluster>,
      );
      expect(screen.getByText('Item').parentElement).toHaveClass('gap-2xs');
    });
  });

  describe('roles and names', () => {
    it('is a list when rendered as ul', () => {
      render(
        <Cluster as="ul">
          <li>One</li>
        </Cluster>,
      );
      expect(screen.getByRole('list')).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Cluster as="ul">
          <li>One</li>
        </Cluster>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
