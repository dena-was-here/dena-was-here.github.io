/**
 * Content integrity (BRIEF.md 12.2): case study frontmatter validates, images are what the
 * frontmatter says (or, for folders, the cover exists), every image in MDX has alt text,
 * and TODO(Dena) only appears in placeholder case studies.
 */
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { CONTRAST, contrastRatio, ensureContrast } from '../src/lib/color/accent';
import { orderFromFolder, slugFromFolder } from '../src/content/case-studies/folders';
import { folderCaseStudySchema } from '../src/content/case-studies/schema';
import { ACCENTS_FILE, computeAccents, serialise } from '../scripts/compute-accents';
import { caseStudySources } from '../scripts/case-study-sources';

const sources = caseStudySources();

function read(mdx: string) {
  const text = readFileSync(mdx, 'utf8');
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(text);
  if (!match) throw new Error(`${mdx}: no frontmatter`);
  return { raw: parse(match[1] ?? '') as unknown, body: match[2] ?? '' };
}

describe('case study folders', () => {
  it('turn a folder name into an order and an address', () => {
    expect(orderFromFolder('01 Teeny rockers')).toBe(1);
    expect(slugFromFolder('01 Teeny rockers')).toBe('teeny-rockers');
    expect(slugFromFolder('12_Café & Co.')).toBe('cafe-co');
    expect(orderFromFolder('No number')).toBeGreaterThan(1000);
  });

  it('give every case study a different address', () => {
    const slugs = sources.map((source) => source.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe('case study content', () => {
  it('there is at least one case study', () => {
    expect(sources.length).toBeGreaterThan(0);
  });

  it('accents.json is up to date (run `npm run content:accents` if not)', async () => {
    expect(readFileSync(ACCENTS_FILE, 'utf8')).toBe(serialise(await computeAccents()));
  });

  describe.each(sources.map((source) => [source.slug, source] as const))('%s', (_, source) => {
    const { raw, body } = read(source.mdx);
    const parsed = folderCaseStudySchema.safeParse(raw);
    const data = parsed.data as Record<string, unknown> | undefined;

    it('frontmatter matches the schema', () => {
      expect(parsed.success, parsed.success ? '' : parsed.error.message).toBe(true);
    });

    it('has a cover image', async () => {
      expect(source.cover, `${source.folder}: add cover.jpg (or .png, .webp)`).not.toBeNull();
      const meta = await sharp(source.cover ?? '').metadata();
      expect(meta.width).toBeGreaterThan(0);
    });

    it('every extra image can be read', async () => {
      for (const image of source.images) {
        const meta = await sharp(image).metadata();
        expect(meta.width, basename(image)).toBeGreaterThan(0);
      }
    });

    it('accent (when set) can be made to pass text contrast on white', () => {
      const source = data?.['accent'];
      if (typeof source !== 'string') return; // Folder study: taken from the cover.
      const accent = ensureContrast(source, 'white');
      expect(contrastRatio(accent, 'white')).toBeGreaterThanOrEqual(CONTRAST.text);
    });

    it('every image component in the body has alt text', () => {
      const tags = body.match(/<(Figure|Lightbox|Image)\b[\s\S]*?\/>/g) ?? [];
      for (const tag of tags) {
        // A Figure with a pair of images gives each one an alt in its `images` list.
        const pair = /\bimages=\{/.test(tag);
        if (pair) {
          expect((tag.match(/\balt:\s*['"`][^'"`]/g) ?? []).length, tag.slice(0, 60)).toBe(
            (tag.match(/\bsrc:/g) ?? []).length,
          );
        } else {
          expect(tag, tag.slice(0, 60)).toMatch(/\balt=/);
        }
      }
      const comparisons = body.match(/<BeforeAfter\b[\s\S]*?\/>/g) ?? [];
      for (const tag of comparisons) expect((tag.match(/\balt:/g) ?? []).length).toBe(2);
    });

    it('every hero gallery image has alt text', () => {
      const gallery = /export const heroGallery = \[([\s\S]*?)\n\];/.exec(body)?.[1] ?? '';
      const count = (pattern: RegExp) => (gallery.match(pattern) ?? []).length;
      expect(count(/\balt:\s*['"`][^'"`]/g)).toBe(count(/\bsrc:/g));
    });

    it('uses no markdown images or # headings (the mapping refuses them)', () => {
      expect(body).not.toMatch(/!\[[^\]]*\]\(/);
      expect(body).not.toMatch(/^# /m);
    });

    it('contains no TODO(Dena)', () => {
      expect(JSON.stringify(raw) + body).not.toMatch(/TODO\(Dena\)/);
    });
  });
});
