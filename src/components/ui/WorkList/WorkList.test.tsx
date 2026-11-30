import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { WorkList, type WorkListItem } from '.';

const items: WorkListItem[] = [
  {
    key: 'one',
    href: '/work/one',
    title: 'Study one',
    summary: 'What it was.',
    accent: 'oklch(50% 0.1 208deg)',
    tags: ['Figma', 'CSS'],
    meta: ['2022 to now', 'Sole designer'],
  },
  {
    key: 'two',
    href: '/work/two',
    title: 'Study two',
    summary: 'What that was.',
    accent: 'oklch(50% 0.2 356deg)',
  },
];

function renderList(props: Partial<Parameters<typeof WorkList>[0]> = {}) {
  const router = createMemoryRouter([
    { path: '/', element: <WorkList items={items} {...props} /> },
  ]);
  return render(<RouterProvider router={router} />);
}

describe('WorkList', () => {
  describe('variants', () => {
    it('renders a row per item, with optional tags and facts', () => {
      renderList();
      const rows = screen.getAllByRole('article');
      expect(rows).toHaveLength(2);
      expect(within(rows[0] as HTMLElement).getByText('Figma')).toBeInTheDocument();
      expect(within(rows[0] as HTMLElement).getByText('Sole designer')).toBeInTheDocument();
      expect(within(rows[1] as HTMLElement).queryAllByRole('list')).toHaveLength(0);
    });

    it('carries each study’s accent on its row', () => {
      renderList();
      const item = screen.getAllByRole('listitem')[0] as HTMLElement;
      expect(item.style.getPropertyValue('--color-accent')).toBe('oklch(50% 0.1 208deg)');
      expect(item).toHaveAttribute('data-accent');
    });

    it('draws a 12 x 4 tile, with only the first four columns showing at rest', () => {
      const { container } = renderList();
      const tile = container.querySelector('[data-pixels]') as HTMLElement;
      expect(tile.children).toHaveLength(48);
      expect(tile.querySelectorAll('[data-extra]')).toHaveLength(32);
    });
  });

  describe('roles and names', () => {
    it('is a list with one link per row, named by the title', () => {
      renderList();
      const links = screen.getAllByRole('link');
      expect(links).toHaveLength(2);
      expect(screen.getByRole('link', { name: 'Study one' })).toHaveAttribute('href', '/work/one');
    });

    it('titles rows at the given heading level', () => {
      renderList({ headingLevel: 3 });
      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    });

    it('hides the pixels and arrows from assistive tech', () => {
      const { container } = renderList();
      for (const decoration of container.querySelectorAll('[data-pixels], svg')) {
        expect(decoration.closest('[aria-hidden="true"]')).not.toBeNull();
      }
    });
  });

  describe('keyboard', () => {
    it('has one tab stop per row', async () => {
      renderList();
      const user = userEvent.setup();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Study one' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Study two' })).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderList();
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('keeps every animation and transition behind prefers-reduced-motion', () => {
      expect(unsafeMotion('src/components/ui/WorkList/WorkList.module.css')).toEqual([]);
    });
  });
});
