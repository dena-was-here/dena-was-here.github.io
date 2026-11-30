/**
 * Case study index: every case study, sorted, with its contrast-checked accent and its
 * cover resolved to a build-time responsive picture. Each is a folder (see README.md here):
 * "01 Teeny rockers/" with index.mdx, cover.jpg and any other images. The number orders
 * it, the name becomes its address, and the cover is its tile on the Work page and the top
 * of its case study. Other images are for the story: index.mdx imports the ones it places.
 *
 * No validation or colour maths runs here, so neither ships to the browser:
 * - frontmatter is validated against schema.ts by tests/content.test.ts (part of verify);
 * - accents are adjusted at build time by `npm run content:accents` into accents.json,
 *   and the same test fails if that file is out of date.
 *
 * Only frontmatter is imported here (`?frontmatter`, a tiny module made by vite.config.ts),
 * so lists (the Work page) never load the case studies' text. Each study's text loads only
 * on its own page, via ./bodies.ts.
 */
import type { Picture } from '../../lib/images';
import accents from './accents.json';
import { folderFromPath, isCover, orderFromFolder, slugFromFolder } from './folders';
import type { FolderCaseStudyFrontmatter } from './schema';

type RawFolderFrontmatter = Omit<FolderCaseStudyFrontmatter, 'tags'> &
  Partial<Pick<FolderCaseStudyFrontmatter, 'tags'>> & {
    /** Added by the ?frontmatter loader: index.mdx exports a heroGallery. */
    hasHeroGallery: boolean;
  };

const folderFrontmatters = import.meta.glob<RawFolderFrontmatter>('./*/index.mdx', {
  eager: true,
  query: '?frontmatter',
  import: 'default',
});
// Only each folder's cover: other images in a folder are for its story, imported by its
// index.mdx where they're placed, so unused ones never reach the build.
const folderCovers = import.meta.glob<Picture>(
  './*/{cover,Cover,COVER}.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default', query: '?responsive' },
);
const adjustedAccents: Record<string, string> = accents;

export interface CaseStudyImage {
  src: Picture;
  alt: string;
}

export interface CaseStudy extends Omit<FolderCaseStudyFrontmatter, 'coverAlt' | 'accent'> {
  /** From the folder name: "01 Teeny rockers" is teeny-rockers, at position 1. */
  slug: string;
  order: number;
  /** Contrast-checked accent (from accents.json). */
  accent: string;
  hero: CaseStudyImage;
  /** Shows a gallery (heroGallery in its index.mdx) instead of the single cover at the top. */
  hasHeroGallery: boolean;
  href: string;
}

function accentFor(where: string, slug: string): string {
  const accent = adjustedAccents[slug];
  if (!accent) throw new Error(`${where}: no adjusted accent. Run: npm run content:accents`);
  return accent;
}

function fromFolder(path: string, fm: RawFolderFrontmatter): CaseStudy {
  const folder = folderFromPath(path);
  const slug = slugFromFolder(folder);
  const cover = Object.entries(folderCovers).find(
    ([file]) => folderFromPath(file) === folder && isCover(file.split('/').at(-1) ?? ''),
  );
  if (!cover) throw new Error(`${folder}: add a cover image named cover.jpg (or .png, .webp)`);
  const { coverAlt, ...rest } = fm;
  return {
    ...rest,
    slug,
    order: orderFromFolder(folder),
    tags: fm.tags ?? [],
    accent: accentFor(folder, slug),
    hero: { src: cover[1], alt: coverAlt },
    href: `/work/${slug}`,
  };
}

// By the number in the folder name.
export const caseStudies: CaseStudy[] = Object.entries(folderFrontmatters)
  .map(([path, fm]) => fromFolder(path, fm))
  .sort((a, b) => a.order - b.order);

export function getCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

/** The one before this, wrapping round to the last. */
export function previousCaseStudy(slug: string): CaseStudy | undefined {
  if (caseStudies.length < 2) return undefined;
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
}

/** The one after this, wrapping round to the first. */
export function nextCaseStudy(slug: string): CaseStudy | undefined {
  if (caseStudies.length < 2) return undefined;
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}
