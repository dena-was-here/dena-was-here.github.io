/**
 * Generates neutral placeholder images (soft gradients, no text, no stock photos) at real
 * aspect ratios, for /kit examples and placeholder case studies (BRIEF.md section 10).
 *
 *   npx tsx scripts/generate-placeholders.ts
 *
 * Output: src/assets/placeholders/*.png. The build turns them into AVIF/WebP variants.
 * Colours here are image content, not UI, so they live in this script, not tokens.css.
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const OUT = join(process.cwd(), 'src/assets/placeholders');

interface Spec {
  name: string;
  width: number;
  height: number;
  from: string;
  to: string;
}

const specs: Spec[] = [
  { name: 'landscape', width: 1600, height: 900, from: '#dfe4ee', to: '#9aa6bf' },
  { name: 'standard', width: 1600, height: 1200, from: '#e6e9f0', to: '#b4bdd0' },
  { name: 'portrait', width: 1200, height: 1500, from: '#e9ecf2', to: '#aab3c7' },
  { name: 'before', width: 1600, height: 1000, from: '#d9dde6', to: '#8d97ab' },
  { name: 'after', width: 1600, height: 1000, from: '#e3ebf5', to: '#5f7fb3' },
  // Accent-tinted heroes for the three placeholder case studies (step 4).
  { name: 'case-01', width: 1600, height: 900, from: '#e4ecfb', to: '#3d63b8' },
  { name: 'case-02', width: 1600, height: 900, from: '#e2f3ec', to: '#2f8a63' },
  { name: 'case-03', width: 1600, height: 900, from: '#f7e9e2', to: '#b8562f' },
];

mkdirSync(OUT, { recursive: true });

for (const { name, width, height, from, to } of specs) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;
  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, `${name}.png`));
  console.log(`${name}.png ${width}x${height}`);
}
