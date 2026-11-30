import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { MonoLabel } from '.';

describe('MonoLabel', () => {
  describe('variants', () => {
    it('is a muted, monospaced label', () => {
      render(<MonoLabel>Meta</MonoLabel>);
      expect(screen.getByText('Meta')).toHaveClass('label');
    });
  });

  describe('roles and names', () => {
    it('is inline text with no role', () => {
      render(<MonoLabel>Meta</MonoLabel>);
      expect(screen.getByText('Meta').tagName).toBe('SPAN');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<MonoLabel>Meta</MonoLabel>);
      await expectNoAxeViolations(container);
    });
  });
});
