import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { WorkWall, type WallItem } from '.';

const pic = { sources: {}, img: { src: '/x.png', w: 1600, h: 900 } };
const items: WallItem[] = [
  { key: 'a0', href: '/work/a', title: 'Study A', image: pic, accent: 'blue', primary: true },
  { key: 'a1', href: '/work/a', title: 'Study A', image: pic, accent: 'blue', primary: false },
  { key: 'b0', href: '/work/b', title: 'Study B', image: pic, accent: 'green', primary: true },
];

const renderWall = () =>
  render(
    <MemoryRouter>
      <WorkWall items={items} />
    </MemoryRouter>,
  );

describe('WorkWall', () => {
  describe('variants', () => {
    it('renders a tile per image, each carrying its study accent', () => {
      const { container } = renderWall();
      const tiles = container.querySelectorAll('li');
      expect(tiles).toHaveLength(3);
      expect((tiles[2] as HTMLElement).style.getPropertyValue('--color-accent')).toBe('green');
    });
  });

  describe('roles and names', () => {
    it('announces each study once, as a link named by its title', () => {
      renderWall();
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      expect(screen.getAllByRole('link').map((a) => a.textContent)).toEqual(['Study A', 'Study B']);
      expect(screen.getByRole('link', { name: 'Study A' })).toHaveAttribute('href', '/work/a');
    });
  });

  describe('keyboard', () => {
    it('tabs once per study, skipping the extra tiles', async () => {
      const user = userEvent.setup();
      renderWall();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Study A' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Study B' })).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderWall();
      await expectNoAxeViolations(container);
    });
  });

  it('loads only the first image eagerly when priorityFirst is set', () => {
    const { container } = render(
      <MemoryRouter>
        <WorkWall items={items} priorityFirst />
      </MemoryRouter>,
    );
    const loading = [...container.querySelectorAll('img')].map((img) =>
      img.getAttribute('loading'),
    );
    expect(loading).toEqual(['eager', 'lazy', 'lazy']);
  });
});
