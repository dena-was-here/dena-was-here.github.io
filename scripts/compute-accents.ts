/**
 * content:accents (BRIEF.md sections 6 and 8): adjusts every case study's accent until it
 * passes text contrast on the page surface, and stores the result in
 * src/content/case-studies/accents.json. Done at build time so the colour maths never
 * ships to the browser. tests/content.test.ts fails if the file is out of date.
 *
 * A case study folder may leave `accent` out: its cover image's main vivid colour is used.
 *
 *   npm run content:accents
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import Color from 'colorjs.io';
import sharp from 'sharp';
import { parse } from 'yaml';
import { CONTRAST, ensureContrast } from '../src/lib/color/accent';
import { CASE_STUDY_DIR, caseStudySources } from './case-study-sources';

export const ACCENT_SURFACE = 'oklch(100% 0 0deg)';
export const ACCENTS_FILE = join(CASE_STUDY_DIR, 'accents.json');

/**
 * Accents colour small text, so they need a real 4.5:1 once on screen. Browsers round vivid
 * colours into sRGB, which can land a hair under an exact 4.5, so aim slightly above it.
 */
const ACCENT_MARGIN = 0.15;

/**
 * The image's main vivid colour, so a colourful cover gives a colourful accent rather than
 * its most common (often black, white or grey) colour. Pixels are grouped into 12 hue
 * bands, ignoring greys and near-black/near-white; the busiest band's average wins.
 * Falls back to the plain most common colour for a cover with no vivid colour at all.
 */
export async function dominantColour(image: string): Promise<string> {
  const { data, info } = await sharp(image)
    .resize(64, 64, { fit: 'inside' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const bands = Array.from({ length: 12 }, () => ({ n: 0, l: 0, c: 0, x: 0, y: 0 }));
  for (let i = 0; i < data.length; i += info.channels) {
    const rgb = [data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0].map((v) => v / 255);
    const [l, c, h] = new Color('srgb', rgb as [number, number, number])
      .to('oklch')
      .coords.map((v) => v ?? 0) as [number, number, number];
    if (c < 0.08 || l < 0.3 || l > 0.9) continue;
    const band = bands[Math.floor(h / 30) % 12];
    if (!band) continue;
    band.n += 1;
    band.l += l;
    band.c += c;
    band.x += Math.cos((h * Math.PI) / 180);
    band.y += Math.sin((h * Math.PI) / 180);
  }
  const best = bands.reduce((a, b) => (b.n > a.n ? b : a));
  if (!best.n) {
    const { dominant } = await sharp(image).stats();
    return `rgb(${dominant.r} ${dominant.g} ${dominant.b})`;
  }
  const hue = ((Math.atan2(best.y, best.x) * 180) / Math.PI + 360) % 360;
  const pct = (v: number) => (v * 100).toFixed(1);
  return `oklch(${pct(best.l / best.n)}% ${(best.c / best.n).toFixed(3)} ${hue.toFixed(1)}deg)`;
}

export async function computeAccents(): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const source of caseStudySources()) {
    const text = readFileSync(source.mdx, 'utf8');
    const yaml = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '';
    const fm = parse(yaml) as { accent?: string } | null;
    let accent = fm?.accent;
    if (!accent && source.cover) {
      accent = await dominantColour(source.cover);
    }
    if (!accent) {
      throw new Error(`${source.folder}: add cover.jpg (or an accent in index.mdx)`);
    }
    out[source.slug] = ensureContrast(accent, ACCENT_SURFACE, CONTRAST.text + ACCENT_MARGIN);
  }
  return out;
}

export function serialise(accents: Record<string, string>): string {
  const sorted = Object.fromEntries(Object.entries(accents).sort(([a], [b]) => a.localeCompare(b)));
  return `${JSON.stringify(sorted, null, 2)}\n`;
}

if (process.argv[1]?.endsWith('compute-accents.ts')) {
  const accents = await computeAccents();
  writeFileSync(ACCENTS_FILE, serialise(accents));
  console.log(`content:accents: wrote ${Object.keys(accents).length} accents`);
}
