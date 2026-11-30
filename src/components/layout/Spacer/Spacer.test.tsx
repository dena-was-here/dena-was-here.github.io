import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Spacer } from '.';

describe('Spacer', () => {
  describe('variants', () => {
    it.each(['xs', 'xl', 's-l'] as const)('size %s', (size) => {
      const { container } = render(<Spacer size={size} />);
      expect(container.firstChild).toHaveClass(`size-${size}`);
    });
  });

  describe('roles and names', () => {
    it('is hidden from assistive tech', () => {
      const { container } = render(<Spacer size="m" />);
      expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Spacer size="m" />);
      await expectNoAxeViolations(container);
    });
  });
});
