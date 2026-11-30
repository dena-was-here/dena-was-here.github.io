import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { SegmentedControl } from '.';

const options = [
  { value: 'all', label: 'All' },
  { value: 'product', label: 'Product design' },
  { value: 'ui', label: 'UI design' },
] as const;

type Option = (typeof options)[number]['value'];

function Controlled({ onChange }: { onChange?: (value: Option) => void }) {
  const [value, setValue] = useState<Option>('all');
  return (
    <SegmentedControl
      label="Show expertise for"
      options={options}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

describe('SegmentedControl', () => {
  describe('variants', () => {
    it('shows the chosen option as checked', () => {
      render(<Controlled />);
      expect(screen.getByRole('radio', { name: 'All' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'UI design' })).not.toBeChecked();
    });
  });

  describe('roles and names', () => {
    it('is a radio group named by its label', () => {
      render(<Controlled />);
      expect(screen.getByRole('radiogroup', { name: 'Show expertise for' })).toBeInTheDocument();
      expect(screen.getAllByRole('radio')).toHaveLength(3);
    });
  });

  describe('keyboard', () => {
    it('arrow keys move and choose', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Controlled onChange={onChange} />);
      await user.tab();
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('radio', { name: 'Product design' })).toBeChecked();
      expect(onChange).toHaveBeenLastCalledWith('product');
    });

    it('clicking an option chooses it', async () => {
      const user = userEvent.setup();
      render(<Controlled />);
      await user.click(screen.getByText('UI design'));
      expect(screen.getByRole('radio', { name: 'UI design' })).toBeChecked();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Controlled />);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: the pill's slide is a View Transition; base.css drops the movement under
  // prefers-reduced-motion, and colour transitions sit in a no-preference query.
});
