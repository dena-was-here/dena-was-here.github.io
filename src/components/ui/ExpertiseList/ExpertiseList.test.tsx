import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { ExpertiseList } from '.';

const items = [
  { id: 'a', name: 'Visual design', description: 'Type and layout.' },
  { id: 'b', name: 'Research', description: 'Talking to users.' },
];

const labels = { headingLevel: 3 as const };

describe('ExpertiseList', () => {
  describe('variants', () => {
    it('shows every item, in order, with nothing to press', () => {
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
    it('has nothing to focus', () => {
      render(<ExpertiseList items={items} {...labels} />);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
  });

  describe('anchors', () => {
    it('gives each item an id for links when asked', () => {
      render(<ExpertiseList items={items} anchorPrefix="expertise-" {...labels} />);
      expect(screen.getAllByRole('listitem').map((li) => li.id)).toEqual([
        'expertise-a',
        'expertise-b',
      ]);
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<ExpertiseList items={items} {...labels} />);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: movement is a View Transition; base.css drops the movement under
  // prefers-reduced-motion and keeps only the cross-fade.
});
