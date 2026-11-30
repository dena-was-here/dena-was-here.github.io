/**
 * Conway's Game of Life for the corner pixels (Dena, 2026-11-24): click the corner and the
 * pixels play for about six seconds, wind down, then dissolve while the corner fades back.
 *
 * The rules, on every tick, for each square and its eight neighbours:
 * - a pixel with two or three neighbours stays; any other pixel disappears;
 * - an empty square with exactly three neighbours gets a new pixel.
 * Squares off the edge of the board count as empty.
 *
 * Pure logic only: the drawing lives with PageCorner.
 */

export type LifeGrid = number[][];

/** Timings, in milliseconds. */
export const LIFE_TIMING = {
  /** How long the pixels play before settling back. */
  play: 6000,
  /** The last part of the play, when the ticks slow down instead of stopping dead. */
  windDown: 1200,
  /** Time between ticks at full speed, and at the very end of the wind-down. */
  tick: 140,
  tickSlow: 420,
  /** Settling: wandering pixels dissolve at random within `scatter`... */
  fadeOut: 1100,
  scatter: 350,
  /** ...while the corner fades back in from the very corner outwards. */
  fadeIn: 700,
  fadeInStart: 250,
  spread: 500,
} as const;

/** The board reaches this many times the cluster's height, so the pixels have room. */
export const LIFE_ROOM = 2.25;

/** Share of the corner's pixels kept when play starts, so every click plays differently. */
const KEEP = 0.85;

/** A famous five-pixel shape that keeps churning for a long time: without it, a dense
 *  clump usually burns out within seconds into a still 2x2 square. */
const R_PENTOMINO: readonly (readonly [number, number])[] = [
  [1, 0],
  [2, 0],
  [0, 1],
  [1, 1],
  [1, 2],
];

export function emptyGrid(cols: number, rows: number): LifeGrid {
  return Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
}

function neighbours(grid: LifeGrid, x: number, y: number): number {
  let count = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      count += grid[y + dy]?.[x + dx] ?? 0;
    }
  }
  return count;
}

/** One tick. Returns the next board and the squares that gained a pixel. */
export function lifeStep(grid: LifeGrid): { next: LifeGrid; born: [number, number][] } {
  const born: [number, number][] = [];
  const next = grid.map((row, y) =>
    row.map((alive, x) => {
      const n = neighbours(grid, x, y);
      if (alive) return n === 2 || n === 3 ? 1 : 0;
      if (n === 3) {
        born.push([x, y]);
        return 1;
      }
      return 0;
    }),
  );
  return { next, born };
}

export function sameGrid(a: LifeGrid, b: LifeGrid): boolean {
  return a.every((row, y) => row.every((v, x) => v === b[y]?.[x]));
}

/**
 * The starting board: most of the corner's pixels, plus an R-pentomino tucked against the
 * cluster's lower-left edge (left by `left` squares, down to `rows`).
 */
export function seedLife(base: LifeGrid, left: number, rows: number, rand: () => number): LifeGrid {
  const grid = base.map((row) => row.map((v) => (v && rand() < KEEP ? 1 : 0)));
  const ox = Math.max(0, left - 2 + Math.floor(rand() * 3));
  const oy = Math.max(0, rows - 2 + Math.floor(rand() * 2));
  for (const [dx, dy] of R_PENTOMINO) {
    const row = grid[oy + dy];
    if (row && ox + dx < row.length) row[ox + dx] = 1;
  }
  return grid;
}

/** Ease in and out, 0 to 1. */
export function easeInOut(p: number): number {
  const t = Math.min(1, Math.max(0, p));
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

/** Time between ticks, `elapsed` ms into the play: full speed, then slowing at the end. */
export function tickInterval(elapsed: number): number {
  const { play, windDown, tick, tickSlow } = LIFE_TIMING;
  const slowing = (elapsed - (play - windDown)) / windDown;
  return tick + (tickSlow - tick) * easeInOut(slowing);
}
