import { describe, expect, it } from 'vitest';
import {
  emptyGrid,
  LIFE_TIMING,
  lifeStep,
  sameGrid,
  seedLife,
  tickInterval,
  type LifeGrid,
} from './pixelLife';

const draw = (rows: string[]): LifeGrid =>
  rows.map((row) => [...row].map((c) => (c === '#' ? 1 : 0)));

describe('lifeStep', () => {
  it('keeps a 2x2 block still', () => {
    const block = draw(['....', '.##.', '.##.', '....']);
    expect(sameGrid(lifeStep(block).next, block)).toBe(true);
  });

  it('flips a blinker between a row and a column', () => {
    const row = draw(['.....', '.....', '.###.', '.....', '.....']);
    const column = draw(['.....', '..#..', '..#..', '..#..', '.....']);
    expect(lifeStep(row).next).toEqual(column);
    expect(lifeStep(column).next).toEqual(row);
  });

  it('removes a lonely pixel and reports births', () => {
    const lonely = draw(['...', '.#.', '...']);
    expect(lifeStep(lonely).next).toEqual(emptyGrid(3, 3));
    const corner = draw(['##.', '#..', '...']);
    expect(lifeStep(corner).born).toEqual([[1, 1]]);
  });

  it('treats squares off the board as empty', () => {
    const edge = draw(['###', '...', '...']);
    expect(lifeStep(edge).next).toEqual(draw(['.#.', '.#.', '...']));
  });
});

describe('seedLife', () => {
  it('adds the five-pixel starter at the cluster edge', () => {
    const base = emptyGrid(20, 12);
    const grid = seedLife(base, 10, 6, () => 0);
    expect(grid.flat().reduce((a, b) => a + b, 0)).toBe(5);
  });

  it('keeps the play going for a while from a dense corner', () => {
    const base = emptyGrid(34, 18).map((row, y) =>
      row.map((_, x) => (y < 8 && x >= 19 && (x + y) % 3 ? 1 : 0)),
    );
    let grid = seedLife(base, 19, 8, () => 0.5);
    for (let i = 0; i < 40; i++) grid = lifeStep(grid).next;
    expect(grid.flat().some(Boolean)).toBe(true);
  });
});

describe('tickInterval', () => {
  it('runs at full speed, then slows over the wind-down', () => {
    expect(tickInterval(0)).toBe(LIFE_TIMING.tick);
    expect(tickInterval(LIFE_TIMING.play)).toBe(LIFE_TIMING.tickSlow);
    const mid = tickInterval(LIFE_TIMING.play - LIFE_TIMING.windDown / 2);
    expect(mid).toBeGreaterThan(LIFE_TIMING.tick);
    expect(mid).toBeLessThan(LIFE_TIMING.tickSlow);
  });
});
