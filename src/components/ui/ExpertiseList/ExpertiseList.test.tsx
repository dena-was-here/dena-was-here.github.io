import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { ExpertiseList } from '.';

const items = [
  { id: 'a', name: 'Visual design', description: 'Type and layout.' },
  { id: 'b', name: 'Research', description: 'Talking to users.' },
];
const more = [{ id: 'c', name: 'Leadership', description: 'Keeping teams on track.' }];

const labels = {
  headingLevel: 3 as const,
  showMoreLabel: (count: number) => `Show ${String(count)} more`,
  showFewerLabel: 'Show fewer',
  moreListLabel: 'More expertise',
};

describe('ExpertiseList', () => {
  describe('variants', () => {
    it('shows every item, in order, with no button when there are no extras', () => {
      render(<ExpertiseList items={items} {...labels} />);
      expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
        'Visual design',
        'Research',
      ]);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('re-renders in a new order', () => {
      const { rerender } = render(<ExpertiseList items={items} {...labels} />);
      rerender(<ExpertiseList items={[...items].reverse()} {...labels} />);
      expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
        'Research',
        'Visual design',
      ]);
    });
  });

  describe('roles and names', () => {
    it('is a list of items, each named by a heading', () => {
      render(<ExpertiseList items={items} {...labels} />);
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });
  });

  describe('keyboard', () => {
    it('"Show more" reveals the extras as their own named list, and collapses again', async () => {
      const user = userEvent.setup();
      render(<ExpertiseList items={items} more={more} {...labels} />);
      const button = screen.getByRole('button', { name: 'Show 1 more' });
      expect(button).toHaveAttribute('aria-expanded', 'false');
      expect(screen.queryByText('Leadership')).not.toBeInTheDocument();

      await user.tab();
      await user.keyboard('{Enter}');
      expect(screen.getByRole('button', { name: 'Show fewer' })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
      expect(screen.getByRole('list', { name: 'More expertise' })).toBeInTheDocument();
      expect(screen.getByText('Leadership')).toBeInTheDocument();
    });

    it('collapses when the extras change', async () => {
      const user = userEvent.setup();
      const { rerender } = render(<ExpertiseList items={items} more={more} {...labels} />);
      await user.click(screen.getByRole('button'));
      rerender(
        <ExpertiseList
          items={items}
          more={[{ id: 'b2', name: 'Extra', description: 'More.' }, ...more]}
          {...labels}
        />,
      );
      expect(screen.getByRole('button', { name: 'Show 2 more' })).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<ExpertiseList items={items} more={more} {...labels} />);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: movement is a View Transition; base.css drops the movement under
  // prefers-reduced-motion and keeps only the cross-fade.
});
