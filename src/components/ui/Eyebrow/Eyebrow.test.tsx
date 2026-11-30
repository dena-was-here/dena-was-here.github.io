import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Eyebrow } from '.';

describe('Eyebrow', () => {
  describe('variants', () => {
    it('renders its text as written (uppercase is CSS only)', () => {
      render(<Eyebrow>Selected work</Eyebrow>);
      expect(screen.getByText('Selected work')).toHaveClass('eyebrow');
    });
  });

  describe('roles and names', () => {
    it('is not a heading', () => {
      render(<Eyebrow>Selected work</Eyebrow>);
      expect(screen.queryByRole('heading')).toBeNull();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Eyebrow>Selected work</Eyebrow>);
      await expectNoAxeViolations(container);
    });
  });
});
