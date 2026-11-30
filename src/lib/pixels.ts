/**
 * Pixel art for the decorative pixel clusters and work-list tiles (the pixels from Dena's
 * CV). Everything comes from a seed, so the prerendered HTML and the browser draw the
 * same pixels and hydration never reshuffles them.
 *
 * Colours are not chosen here: a cell carries a tone number, and CSS maps it to a token.
 */

/** A small seeded random number generator (0 <= n < 1). Same seed, same sequence. */
export function seeded(seed: number): () => number {
  let s = (seed * 9301 + 49297) % 233280;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** A stable seed from a string (a case study's slug), so each study keeps its own pixels. */
export function seedFromKey(key: string): number {
  let hash = 0;
  for (const char of key) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) % 233280;
  return hash;
}

/** Palette tones 1-6 are the teals, 7-8 the occasional pink. */
const TEALS = 6;
const POPS = 2;
const POP_CHANCE = 0.08;
/** Share of filled cells that twinkle. */
const TWINKLE_CHANCE = 0.18;

export interface ClusterCell {
  /** 0 = empty (transparent but still paintable), otherwise a palette tone 1-8. */
  tone: number;
  /** Tone a twinkling cell flickers to, or 0 if it doesn't twinkle. */
  twinkle: number;
  /** Steps from the dense corner: drives the build-in stagger. */
  order: number;
}

function paletteTone(rand: () => number): number {
  return rand() < POP_CHANCE
    ? TEALS + 1 + Math.floor(rand() * POPS)
    : 1 + Math.floor(rand() * TEALS);
}

/**
 * A cluster that's dense at the inline-end edge and thins out towards the other side.
 * `anchor` says whether it's anchored to the top or the bottom corner. Row-major order.
 */
export function clusterCells(
  seed: number,
  cols: number,
  rows: number,
  anchor: 'top-end' | 'bottom-end',
): ClusterCell[] {
  const rand = seeded(seed);
  const cells: ClusterCell[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const fromEnd = cols - 1 - x;
      const fromEdge = anchor === 'top-end' ? y : rows - 1 - y;
      const empty = rand() < ((fromEnd / cols) * 0.8 + (fromEdge / rows) * 0.9) * 0.95;
      const tone = paletteTone(rand);
      const twinkles = !empty && rand() < TWINKLE_CHANCE;
      cells.push({
        tone: empty ? 0 : tone,
        twinkle: twinkles ? paletteTone(rand) : 0,
        order: fromEnd + fromEdge,
      });
    }
  }
  return cells;
}

export interface TileCell {
  /** 0 = empty, otherwise a shade of the accent: 1 (full) to 4 (lightest). */
  shade: number;
  /** Column, counted from the start. Columns from `restingCols` on appear on hover. */
  col: number;
  row: number;
  /** Flickers while the tile is grown (only cells in the extra columns). */
  twinkle: boolean;
}

const SHADES = 4;

/**
 * A work-list tile: `cols` x `rows` cells in the study's accent, column by column. Only the
 * first `restingCols` columns show at rest; the rest fade in, thinning out, when the row is
 * hovered or focused.
 */
export function tileCells(
  seed: number,
  cols: number,
  rows: number,
  restingCols: number,
): TileCell[] {
  const rand = seeded(seed);
  const cells: TileCell[] = [];
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const fade = col >= restingCols ? (col - restingCols + 1) / (cols - restingCols + 2) : 0;
      const empty = rand() < 0.14 + fade * 0.5;
      const shade = 1 + Math.floor(rand() * SHADES);
      const twinkle = !empty && col >= restingCols && rand() < 0.25;
      cells.push({ shade: empty ? 0 : shade, col, row, twinkle });
    }
  }
  return cells;
}

/** Digits drawn 3 pixels wide by 5 tall ("1" = filled), for PixelCluster's `text`. */
const GLYPHS: Readonly<Record<string, readonly string[]>> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
};
export const GLYPH_ROWS = 5;
const GLYPH_COLS = 3;

/** For digits: only the darker teals (1-4) and the strong pink, so the shapes read on white. */
function glyphTone(rand: () => number): number {
  return rand() < POP_CHANCE ? TEALS + 1 : 1 + Math.floor(rand() * 4);
}

/**
 * Digits as pixels: each 3 x 5 with one empty column between, in the darker palette tones
 * (the lightest teals broke the digits up). They pop in left to right. Row-major order.
 */
export function glyphCells(seed: number, text: string): { cols: number; cells: ClusterCell[] } {
  const chars = [...text];
  const glyphs = chars.map((char) => {
    const glyph = GLYPHS[char];
    if (!glyph) throw new Error(`PixelCluster text: no pixel glyph for "${char}" (digits only).`);
    return glyph;
  });
  const cols = chars.length * (GLYPH_COLS + 1) - 1;
  const rand = seeded(seed);
  const cells: ClusterCell[] = [];
  for (let y = 0; y < GLYPH_ROWS; y++) {
    for (let x = 0; x < cols; x++) {
      const column = x % (GLYPH_COLS + 1);
      const filled =
        column < GLYPH_COLS && glyphs[Math.floor(x / (GLYPH_COLS + 1))]?.[y]?.[column] === '1';
      const tone = glyphTone(rand);
      const twinkles = filled && rand() < TWINKLE_CHANCE;
      cells.push({
        tone: filled ? tone : 0,
        twinkle: twinkles ? glyphTone(rand) : 0,
        order: x + y,
      });
    }
  }
  return { cols, cells };
}
