import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Button, type ButtonVariant } from '.';

const variants: ButtonVariant[] = ['primary', 'secondary', 'ghost'];

describe('Button', () => {
  describe('variants', () => {
    it.each(variants)('renders the %s variant', (variant) => {
      render(<Button variant={variant}>Save</Button>);
      expect(screen.getByRole('button', { name: 'Save' })).toHaveClass('button', variant);
    });

    it('can be disabled', () => {
      render(<Button isDisabled>Save</Button>);
      const button = screen.getByRole('button', { name: 'Save' });
      expect(button).toBeDisabled();
      // The hook the disabled styles hang on (greyed out, no hover fill).
      expect(button).toHaveAttribute('data-disabled');
    });
  });

  describe('roles and names', () => {
    it('is a real button named by its label', () => {
      render(<Button>Save</Button>);
      expect(screen.getByRole('button', { name: 'Save' }).tagName).toBe('BUTTON');
    });
  });

  describe('keyboard', () => {
    it('is reachable with Tab and presses with Enter and Space', async () => {
      const user = userEvent.setup();
      const onPress = vi.fn();
      render(<Button onPress={onPress}>Save</Button>);
      await user.tab();
      expect(screen.getByRole('button')).toHaveFocus();
      await user.keyboard('{Enter}');
      await user.keyboard(' ');
      expect(onPress).toHaveBeenCalledTimes(2);
    });

    it('does nothing when disabled', async () => {
      const user = userEvent.setup();
      const onPress = vi.fn();
      render(
        <Button isDisabled onPress={onPress}>
          Save
        </Button>,
      );
      await user.click(screen.getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });
  });

  describe('accessibility', () => {
    it.each(variants)('%s has no axe violations', async (variant) => {
      const { container } = render(<Button variant={variant}>Save</Button>);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: the press scale lives in a prefers-reduced-motion: no-preference block
  // (enforced by Stylelint a11y/media-prefers-reduced-motion and the e2e motion suite).
});
