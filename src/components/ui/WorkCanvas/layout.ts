/**
 * Where tiles sit on the canvas. A hand-tuned scatter of 16 slots in a square "cell"; the
 * cell repeats endlessly as you pan. Slot positions (u, v) are fractions of the cell and
 * widths (w) fractions of the base cell size, so the pattern scales with the viewport.
 *
 * With more than 16 tiles the cell grows to k x k copies of the pattern (16k² slots), so
 * density stays the same and nothing needs arranging by hand. Slots beyond the number of
 * tiles repeat earlier tiles, which keeps the canvas full with only a few case studies.
 */
export interface Slot {
  u: number;
  v: number;
  w: number;
}

// [u, v, w]: four loose rows of four, staggered so nothing lines up.
const PATTERN: readonly (readonly [number, number, number])[] = [
  [0.02, 0.05, 0.17],
  [0.27, 0.12, 0.13],
  [0.5, 0.02, 0.18],
  [0.77, 0.09, 0.14],
  [0.11, 0.31, 0.14],
  [0.36, 0.37, 0.18],
  [0.62, 0.28, 0.13],
  [0.85, 0.35, 0.15],
  [0.0, 0.57, 0.18],
  [0.25, 0.63, 0.14],
  [0.49, 0.55, 0.16],
  [0.74, 0.6, 0.17],
  [0.13, 0.81, 0.13],
  [0.38, 0.86, 0.17],
  [0.63, 0.8, 0.14],
  [0.88, 0.84, 0.12],
];

export const PATTERN_SIZE = PATTERN.length;

export function slotsFor(count: number): { k: number; slots: Slot[] } {
  const k = Math.max(1, Math.ceil(Math.sqrt(count / PATTERN_SIZE)));
  const slots: Slot[] = [];
  for (let row = 0; row < k; row++) {
    for (let col = 0; col < k; col++) {
      for (const [u, v, w] of PATTERN) {
        slots.push({ u: (col + u) / k, v: (row + v) / k, w });
      }
    }
  }
  // Interleave the copies so tiles 0..n-1 spread across the whole cell, not one corner.
  if (k > 1) {
    const perCopy = PATTERN_SIZE;
    const copies = k * k;
    const interleaved: Slot[] = [];
    for (let i = 0; i < perCopy; i++) {
      for (let c = 0; c < copies; c++) {
        const slot = slots[c * perCopy + i];
        if (slot) interleaved.push(slot);
      }
    }
    return { k, slots: interleaved };
  }
  return { k, slots };
}

// ---- Sizes (keep in step with WorkCanvas.module.css; a test checks) ----------------
/** The viewport's larger side is this share of the base cell. */
export const VIEW_SHARE = 0.65;
/** How far past the edge a tile slides before wrapping, as a share of the base cell. */
export const MARGIN_SHARE = 0.35;
/** Tile width = w x base x this. */
export const TILE_SCALE = 1.2;

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PlacedTile {
  u: number;
  v: number;
  w: number;
  /** height / width of the tile's image. */
  aspect: number;
  /** A decorative repeat: may sit out the start (hidden) if it would cover the title. */
  hideable?: boolean;
}

export interface Start {
  x: number;
  y: number;
  /** Indexes of repeat tiles to keep hidden until the visitor first pans. */
  hidden: number[];
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

function overlap(a: Rect, b: Rect): number {
  const x = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
  const y = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
  return x > 0 && y > 0 ? x * y : 0;
}

/** Where every tile is for a given pan, mirroring the CSS mod() wrap. */
export function tileRects(
  stage: { width: number; height: number },
  k: number,
  tiles: PlacedTile[],
  pan: { x: number; y: number },
): Rect[] {
  const base = Math.max(stage.width, stage.height) / VIEW_SHARE;
  const cell = base * k;
  const margin = base * MARGIN_SHARE;
  return tiles.map((tile) => {
    const width = tile.w * base * TILE_SCALE;
    return {
      x: mod(tile.u * cell - pan.x + margin, cell) - margin,
      y: mod(tile.v * cell - pan.y + margin, cell) - margin,
      width,
      height: width * tile.aspect,
    };
  });
}

/**
 * The starting pan: tries a grid of offsets across the cell and keeps the one that shows
 * the most imagery while no study's own tile covers `keepClear` (the title, intro, hint and
 * the List view switch). Repeat tiles that would cover it sit out the start instead, so the
 * title is clear on any screen. Pure arithmetic, so it's cheap.
 */
export function bestStart(
  stage: { width: number; height: number },
  k: number,
  tiles: PlacedTile[],
  keepClear: Rect[],
  steps = 80,
): Start {
  const cell = (Math.max(stage.width, stage.height) / VIEW_SHARE) * k;
  const view: Rect = { x: 0, y: 0, ...stage };
  let best: Start = { x: 0, y: 0, hidden: [] };
  let bestScore = -Infinity;
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < steps; j++) {
      const pan = { x: (i / steps) * cell, y: (j / steps) * cell };
      let score = 0;
      const hidden: number[] = [];
      tileRects(stage, k, tiles, pan).forEach((rect, index) => {
        const covers = keepClear.reduce((sum, clear) => sum + overlap(rect, clear), 0);
        if (covers && tiles[index]?.hideable) {
          hidden.push(index);
          return;
        }
        score += overlap(rect, view) - 50 * covers;
      });
      if (score > bestScore) {
        bestScore = score;
        best = { ...pan, hidden };
      }
    }
  }
  return best;
}
