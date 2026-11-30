import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Switch } from '.';

describe('Switch', () => {
  describe('variants', () => {
    it('renders off, on and disabled', () => {
      render(
        <>
          <Switch>Off</Switch>
          <Switch defaultSelected>On</Switch>
          <Switch isDisabled>Disabled</Switch>
        </>,
      );
      expect(screen.getByRole('switch', { name: 'Off' })).not.toBeChecked();
      expect(screen.getByRole('switch', { name: 'On' })).toBeChecked();
      expect(screen.getByRole('switch', { name: 'Disabled' })).toBeDisabled();
    });
  });

  describe('roles and names', () => {
    it('is a switch named by its label', () => {
      render(<Switch>Reduce motion</Switch>);
      expect(screen.getByRole('switch', { name: 'Reduce motion' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('toggles with Space and reports the change', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Switch onChange={onChange}>Reduce motion</Switch>);
      await user.tab();
      await user.keyboard(' ');
      expect(screen.getByRole('switch')).toBeChecked();
      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Switch defaultSelected>Reduce motion</Switch>);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: the knob's slide is a transition inside a no-preference media query.
});
