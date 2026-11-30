import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import type { WallItem } from '../WorkWall';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  bestStart,
  MARGIN_SHARE,
  slotsFor,
  type Start,
  TILE_SCALE,
  tileRects,
  VIEW_SHARE,
} from './layout';
import { WorkCanvas } from '.';

const pic = { sources: {}, img: { src: '/x.png', w: 1600, h: 900 } };
const a = { href: '/work/a', title: 'Study A', summary: 'About A', accent: 'blue', image: pic };
const b = { href: '/work/b', title: 'Study B', summary: 'About B', accent: 'green', image: pic };
const items: WallItem[] = [
  { ...a, key: 'a0', primary: true },
  { ...a, key: 'a1', primary: false },
  { ...b, key: 'b0', primary: true },
];

const renderCanvas = () =>
  render(
    <MemoryRouter>
      <WorkCanvas title="Work" hint="Scroll or drag" listLabel="List view" items={items} />
    </MemoryRouter>,
  );

/** The canvas list (the first list; the WorkWall fallback comes after it). */
const canvas = (container: HTMLElement) => container.querySelector('ul') as HTMLElement;

describe('WorkCanvas', () => {
  describe('layout', () => {
    it('fills a 16-slot pattern, repeating tiles when there are few studies', () => {
      const { container } = renderCanvas();
      expect(canvas(container).querySelectorAll(':scope > li')).toHaveLength(16);
    });

    it('grows the cell instead of crowding it when there are many tiles', () => {
      expect(slotsFor(16).k).toBe(1);
      const { k, slots } = slotsFor(17);
      expect(k).toBe(2);
      expect(slots).toHaveLength(64);
      for (const slot of slots) {
        expect(slot.u).toBeGreaterThanOrEqual(0);
        expect(slot.u).toBeLessThan(1);
        expect(slot.v).toBeGreaterThanOrEqual(0);
        expect(slot.v).toBeLessThan(1);
      }
    });
  });

  describe('accessibility', () => {
    it('has one h1 and names each study once, with its summary as the description', () => {
      const { container } = renderCanvas();
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      const links = [...canvas(container).querySelectorAll('a:not([aria-hidden])')];
      expect(links).toHaveLength(2);
      expect(links[0]).toHaveAttribute('href', '/work/a');
      expect(links[0]).toHaveAccessibleDescription('About A');
      expect(links[1]).toHaveAttribute('href', '/work/b');
    });

    it('keeps repeat tiles out of the tab order and hidden from assistive tech', () => {
      const { container } = renderCanvas();
      const hidden = canvas(container).querySelectorAll('li[aria-hidden="true"] a');
      expect(hidden).toHaveLength(14);
      for (const link of hidden) expect(link).toHaveAttribute('tabindex', '-1');
    });

    it('switches to the list view and back from the keyboard', async () => {
      const user = userEvent.setup();
      const { container } = renderCanvas();
      const root = container.querySelector('[data-view]');
      expect(root).toHaveAttribute('data-view', 'canvas');
      screen.getByRole('switch', { name: 'List view' }).focus();
      await user.keyboard(' ');
      expect(root).toHaveAttribute('data-view', 'list');
      await user.keyboard(' ');
      expect(root).toHaveAttribute('data-view', 'canvas');
    });

    it('has no axe violations', async () => {
      const { container } = renderCanvas();
      await expectNoAxeViolations(container);
    });
  });
});

describe('WorkCanvas starting position', () => {
  const stage = { width: 1440, height: 800 };
  // Four studies: the first four slots are their own tiles, the rest repeats.
  const tiles = slotsFor(4).slots.map((slot, index) => ({
    ...slot,
    aspect: index % 2 ? 1.25 : 0.56,
    hideable: index >= 4,
  }));
  /** Tiles showing at the start: the studies' own, and repeats not sitting out. */
  const showing = (stage: { width: number; height: number }, start: Start) =>
    tileRects(stage, 1, tiles, start).filter((_, index) => !start.hidden.includes(index));
  // About what the real wordmark, intro and hint measure at this size, plus padding.
  const title = { x: 16, y: 16, width: 560, height: 320 };

  it('starts with no tile over the title, while still showing work', () => {
    const start = bestStart(stage, 1, tiles, [title]);
    const rects = showing(stage, start);
    expect(start.hidden.every((index) => index >= 4)).toBe(true);
    const covering = rects.filter(
      (r) =>
        r.x < title.x + title.width &&
        r.x + r.width > title.x &&
        r.y < title.y + title.height &&
        r.y + r.height > title.y,
    );
    expect(covering).toEqual([]);
    const onScreen = rects.filter(
      (r) => r.x + r.width > 0 && r.x < 1440 && r.y + r.height > 0 && r.y < 800,
    );
    expect(onScreen.length).toBeGreaterThanOrEqual(3);
  });

  it('works on a small screen too', () => {
    const small = { width: 680, height: 600 };
    const smallTitle = { x: 0, y: 0, width: 420, height: 260 };
    const rects = showing(small, bestStart(small, 1, tiles, [smallTitle]));
    expect(
      rects.some((r) => r.x < 420 && r.x + r.width > 0 && r.y < 260 && r.y + r.height > 0),
    ).toBe(false);
  });

  it('uses the same sizes as the stylesheet', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/components/ui/WorkCanvas/WorkCanvas.module.css'),
      'utf8',
    );
    expect(css).toContain(`/ ${VIEW_SHARE});`);
    expect(css).toContain(`* ${MARGIN_SHARE});`);
    expect(css).toContain(`* ${TILE_SCALE});`);
  });
});
