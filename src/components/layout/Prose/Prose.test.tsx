import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Prose } from '.';

describe('Prose', () => {
  describe('variants', () => {
    it('wraps text in the prose styles', () => {
      render(
        <Prose>
          <p>Text</p>
        </Prose>,
      );
      expect(screen.getByText('Text').parentElement).toHaveClass('prose');
    });
  });

  describe('roles and names', () => {
    it('adds no semantics of its own', () => {
      render(
        <Prose>
          <p>Text</p>
        </Prose>,
      );
      expect(screen.getByText('Text').parentElement?.getAttribute('role')).toBeNull();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Prose>
          <p>Text</p>
        </Prose>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
