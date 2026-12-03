/**
 * Runs after `react-router build`.
 * - Copies the prerendered /404 page to 404.html, which Netlify, Vercel, GitHub Pages and
 *   `serve` all return (with a 404 status) for addresses that don't exist.
 * - Deletes stylesheets nothing links to. The prerender step leaves a second copy of the
 *   site's CSS (same rules, another order) that no page or script uses (2026-11-24).
 * - Makes the link preview pictures (see the end).
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { PREVIEW_HEIGHT, PREVIEW_WIDTH } from '../src/lib/meta';
import { caseStudySources } from './case-study-sources';

const client = join(process.cwd(), 'build/client');
const source = join(client, '404/index.html');

if (!existsSync(source)) {
  console.error('postbuild: build/client/404/index.html is missing (is /404 prerendered?)');
  process.exit(1);
}
copyFileSync(source, join(client, '404.html'));
console.log('postbuild: wrote build/client/404.html');

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

const all = files(client);
const text = all
  .filter((file) => /\.(html|js)$/.test(file))
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n');
for (const css of all.filter((file) => file.endsWith('.css'))) {
  const name = css.split(/[\\/]/).at(-1) ?? '';
  if (!text.includes(name)) {
    rmSync(css);
    console.log(`postbuild: removed unused ${name}`);
  }
}

/*
 * Link preview pictures (og:image, see src/lib/meta.ts): 1200 x 630 JPEGs in build/client/og/.
 * Each case study uses its cover; the home page and CV use up to four covers together.
 */
const og = join(client, 'og');
mkdirSync(og, { recursive: true });
const covers = caseStudySources().flatMap((study) =>
  study.cover ? [{ slug: study.slug, cover: study.cover }] : [],
);
const W = PREVIEW_WIDTH;
const H = PREVIEW_HEIGHT;

for (const study of covers) {
  await sharp(study.cover)
    .resize(W, H, { fit: 'cover' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(og, `${study.slug}.jpg`));
}

// Up to four covers: 4 as a 2 x 2 grid, 3 as one tall on the left and two stacked on the
// right, 2 side by side, 1 on its own. The case studies change, so the layout follows.
const GAP = 8;
const half = (size: number) => (size - GAP * 3) / 2;
const full = (size: number) => size - GAP * 2;
type Box = [left: number, top: number, width: number, height: number];
const layouts: Record<number, Box[]> = {
  1: [[GAP, GAP, full(W), full(H)]],
  2: [
    [GAP, GAP, half(W), full(H)],
    [GAP * 2 + half(W), GAP, half(W), full(H)],
  ],
  3: [
    [GAP, GAP, half(W), full(H)],
    [GAP * 2 + half(W), GAP, half(W), half(H)],
    [GAP * 2 + half(W), GAP * 2 + half(H), half(W), half(H)],
  ],
  4: [
    [GAP, GAP, half(W), half(H)],
    [GAP * 2 + half(W), GAP, half(W), half(H)],
    [GAP, GAP * 2 + half(H), half(W), half(H)],
    [GAP * 2 + half(W), GAP * 2 + half(H), half(W), half(H)],
  ],
};
const shown = covers.slice(0, 4);
const boxes = layouts[shown.length] ?? [];
const tiles = await Promise.all(
  shown.map(async (study, index) => {
    const [left, top, width, height] = boxes[index] ?? [0, 0, W, H];
    return {
      input: await sharp(study.cover)
        .resize(Math.round(width), Math.round(height), { fit: 'cover' })
        .toBuffer(),
      left: Math.round(left),
      top: Math.round(top),
    };
  }),
);
await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
  .composite(tiles)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(og, 'home.jpg'));
console.log(`postbuild: wrote ${String(covers.length + 1)} link preview pictures`);
