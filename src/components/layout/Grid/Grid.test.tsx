import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Grid } from '.';

describe('Grid', () => {
  describe('variants', () => {
    it('lays cells out with the medium gap', () => {
      render(
        <Grid>
          <p>Cell</p>
        </Grid>,
      );
      expect(screen.getByText('Cell').parentElement).toHaveClass('grid', 'gap-m');
    });
  });

  describe('roles and names', () => {
    it('adds no semantics of its own', () => {
      render(
        <Grid>
          <p>Cell</p>
        </Grid>,
      );
      expect(screen.getByText('Cell').parentElement?.getAttribute('role')).toBeNull();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Grid>
          <p>One</p>
        </Grid>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
