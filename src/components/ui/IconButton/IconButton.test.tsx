import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { IconButton } from '.';

describe('IconButton', () => {
  describe('variants', () => {
    it.each(['primary', 'secondary', 'ghost'] as const)('variant %s', (variant) => {
      render(<IconButton label="Close" icon="close" variant={variant} />);
      expect(screen.getByRole('button', { name: 'Close' })).toHaveClass(variant, 'iconOnly');
    });
  });

  describe('roles and names', () => {
    it('is named by its label, not its icon', () => {
      render(<IconButton label="Next case study" icon="arrowRight" />);
      const button = screen.getByRole('button', { name: 'Next case study' });
      expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('keyboard', () => {
    it('presses with Enter', async () => {
      const user = userEvent.setup();
      const onPress = vi.fn();
      render(<IconButton label="Close" icon="close" onPress={onPress} />);
      await user.tab();
      await user.keyboard('{Enter}');
      expect(onPress).toHaveBeenCalledOnce();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<IconButton label="Close" icon="close" />);
      await expectNoAxeViolations(container);
    });
  });
});
