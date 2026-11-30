/**
 * Draws the corner's Game of Life on a canvas laid over the corner (see lib/pixelLife).
 * It reads the real pixels from the page (where they are, how big, what colour), so it
 * works for every cluster, case study accents included, and ends on exactly the pixels it
 * started from: the page's own cluster takes over again without a jump.
 *
 * Returns a function that stops it early (when the page changes).
 */
import {
  easeInOut,
  emptyGrid,
  LIFE_ROOM,
  LIFE_TIMING,
  lifeStep,
  sameGrid,
  seedLife,
  tickInterval,
  type LifeGrid,
} from '../../../lib/pixelLife';

interface Setup {
  /** The element the canvas goes in: positioned, with the cluster in its top-right. */
  corner: HTMLElement;
  /** The PixelCluster ([data-pixels]) whose cells are the starting pixels. */
  cluster: HTMLElement;
  canvasClassName: string;
  /** The canvas has drawn the starting pixels: hide the page's own cluster now. */
  onStart: () => void;
  /** All done and the canvas is gone: show the page's own cluster again. */
  onEnd: () => void;
}

export function playLife({ corner, cluster, canvasClassName, onStart, onEnd }: Setup): () => void {
  const cells = [...cluster.children] as HTMLElement[];
  const clusterCols = Number(getComputedStyle(cluster).getPropertyValue('--cols')) || 1;
  const clusterRows = Math.ceil(cells.length / clusterCols);
  const size = cluster.getBoundingClientRect().width / clusterCols;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || size <= 0) {
    onEnd();
    return () => undefined;
  }

  // The board runs from the corner to the page's left edge, and LIFE_ROOM times as deep.
  const cols = Math.max(clusterCols, Math.ceil(corner.getBoundingClientRect().right / size));
  const rows = Math.ceil(clusterRows * LIFE_ROOM);
  const left = cols - clusterCols;

  const at = (g: LifeGrid, x: number, y: number) => g[y]?.[x] ?? 0;
  const index = (x: number, y: number) => y * cols + x;
  const count = cols * rows;

  const base = emptyGrid(cols, rows);
  const colour: (string | null)[] = new Array<string | null>(count).fill(null);
  const palette: string[] = [];
  cells.forEach((cell, i) => {
    const x = left + (i % clusterCols);
    const y = Math.floor(i / clusterCols);
    const row = base[y];
    if (!cell.dataset.tone || !row) return;
    const fill = getComputedStyle(cell).backgroundColor;
    row[x] = 1;
    colour[index(x, y)] = fill;
    palette.push(fill);
  });

  const dpr = window.devicePixelRatio || 1;
  canvas.className = canvasClassName;
  canvas.width = Math.round(cols * size * dpr);
  canvas.height = Math.round(rows * size * dpr);
  canvas.style.inlineSize = `${String(cols * size)}px`;
  canvas.style.blockSize = `${String(rows * size)}px`;
  canvas.setAttribute('aria-hidden', 'true');
  corner.append(canvas);

  let grid: LifeGrid = seedLife(base, left, clusterRows, Math.random);
  const alpha = Float32Array.from(base.flat());
  const from = new Float32Array(count);
  const delay = new Float32Array(count);
  const duration = new Float32Array(count).fill(1);
  let phase: 'play' | 'settle' = 'play';
  let started = performance.now();
  let lastTick = started;
  let repeats = 0;
  let frame = 0;

  // A new pixel takes a neighbour's colour, so colour patches spread as shapes grow.
  const colourFor = (x: number, y: number): string => {
    const near: string[] = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!(dx || dy) || !at(grid, x + dx, y + dy)) continue;
        const c = colour[index(x + dx, y + dy)];
        if (c) near.push(c);
      }
    }
    const pool = near.length > 0 ? near : palette;
    return pool[Math.floor(Math.random() * pool.length)] ?? 'currentColor';
  };

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (at(grid, x, y) && !colour[index(x, y)]) colour[index(x, y)] = colourFor(x, y);
    }
  }

  const settle = (now: number) => {
    phase = 'settle';
    started = now;
    const { fadeOut, scatter, fadeIn, fadeInStart, spread } = LIFE_TIMING;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = index(x, y);
        from[i] = alpha[i] ?? 0;
        const cell = at(base, x, y) ? cells[y * clusterCols + x - left] : undefined;
        if (cell) {
          const fromCorner = (cols - 1 - x + y) / (clusterCols + clusterRows);
          delay[i] = fadeInStart + fromCorner * spread + Math.random() * 120;
          duration[i] = fadeIn;
          // Back to exactly the page's own colour, so the hand-over is seamless.
          colour[i] = getComputedStyle(cell).backgroundColor;
        } else {
          delay[i] = Math.random() * scatter;
          duration[i] = fadeOut;
        }
      }
    }
  };

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cols * size, rows * size);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const a = alpha[index(x, y)] ?? 0;
        const c = colour[index(x, y)];
        if (a < 0.02 || !c) continue;
        ctx.globalAlpha = Math.min(1, a);
        ctx.fillStyle = c;
        ctx.fillRect(x * size, y * size, size, size);
      }
    }
    ctx.globalAlpha = 1;
  };

  const tick = (now: number) => {
    if (phase === 'play') {
      const elapsed = now - started;
      if (now - lastTick > tickInterval(elapsed)) {
        lastTick = now;
        const { next, born } = lifeStep(grid);
        for (const [x, y] of born) colour[index(x, y)] = colourFor(x, y);
        repeats = sameGrid(next, grid) ? repeats + 1 : 0;
        grid = next;
      }
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = index(x, y);
          const a = alpha[i] ?? 0;
          alpha[i] = a + (at(grid, x, y) - a) * 0.25;
        }
      }
      if (elapsed >= LIFE_TIMING.play || repeats >= 2) settle(now);
    } else {
      let done = true;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = index(x, y);
          const p = (now - started - (delay[i] ?? 0)) / (duration[i] ?? 1);
          if (p < 1) done = false;
          const a = from[i] ?? 0;
          alpha[i] = a + (at(base, x, y) - a) * easeInOut(p);
        }
      }
      if (done) {
        canvas.remove();
        onEnd();
        return;
      }
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  draw();
  onStart();
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };
}
