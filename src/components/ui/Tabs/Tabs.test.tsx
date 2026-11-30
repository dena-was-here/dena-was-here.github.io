import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Tabs, type TabItem } from '.';

const items: TabItem[] = [
  { id: 'a', label: 'Alpha', content: 'Alpha panel' },
  { id: 'b', label: 'Beta', content: 'Beta panel' },
  { id: 'c', label: 'Gamma', content: 'Gamma panel' },
];

describe('Tabs', () => {
  describe('variants', () => {
    it('selects the first tab by default, or the given one', () => {
      const { unmount } = render(<Tabs label="Views" items={items} />);
      expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveAttribute('aria-selected', 'true');
      unmount();
      render(<Tabs label="Views" items={items} defaultSelectedKey="c" />);
      expect(screen.getByRole('tab', { name: 'Gamma' })).toHaveAttribute('aria-selected', 'true');
    });
  });

  describe('roles and names', () => {
    it('has a named tablist, tabs and a labelled panel', () => {
      render(<Tabs label="Views" items={items} />);
      expect(screen.getByRole('tablist', { name: 'Views' })).toBeInTheDocument();
      expect(screen.getAllByRole('tab')).toHaveLength(3);
      expect(screen.getByRole('tabpanel', { name: 'Alpha' })).toHaveTextContent('Alpha panel');
    });
  });

  describe('keyboard', () => {
    it('moves with arrow keys, Home and End, and Tab enters the panel', async () => {
      const user = userEvent.setup();
      render(<Tabs label="Views" items={items} />);
      await user.tab();
      expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: 'Beta' })).toHaveAttribute('aria-selected', 'true');
      await user.keyboard('{End}');
      expect(screen.getByRole('tab', { name: 'Gamma' })).toHaveFocus();
      await user.keyboard('{Home}');
      expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('tabpanel')).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Tabs label="Views" items={items} />);
      await expectNoAxeViolations(container);
    });
  });
});
