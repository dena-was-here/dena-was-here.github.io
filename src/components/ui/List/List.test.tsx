import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { List } from '.';

describe('List', () => {
  describe('variants', () => {
    it.each(['bullet', 'pixel'] as const)('variant %s', (variant) => {
      render(
        <List variant={variant}>
          <li>One</li>
        </List>,
      );
      expect(screen.getByRole('list')).toHaveClass(variant);
    });
  });

  describe('roles and names', () => {
    it('pixel bullets keep list semantics', () => {
      render(
        <List variant="pixel">
          <li>One</li>
          <li>Two</li>
        </List>,
      );
      expect(screen.getByRole('list')).not.toHaveAttribute('role');
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <List>
          <li>One</li>
        </List>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
