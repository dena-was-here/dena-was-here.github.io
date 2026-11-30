/**
 * How a case study folder's name becomes its order and web address. Pure functions, shared
 * by the site (index.ts, bodies.ts), the build (react-router.config.ts, compute-accents)
 * and the tests, so they always agree.
 *
 *   "01 Teeny rockers"  ->  order 1, slug "teeny-rockers" (/work/teeny-rockers)
 */

/** The leading number, e.g. 1 for "01 Teeny rockers". Folders without one sort last. */
export function orderFromFolder(folder: string): number {
  const match = /^(\d+)/.exec(folder);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

/** Lowercase words joined by hyphens, without the leading number. */
export function slugFromFolder(folder: string): string {
  return folder
    .replace(/^\d+[\s._-]*/, '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** The folder name from a glob path like "./01 Teeny rockers/index.mdx". */
export function folderFromPath(path: string): string {
  return path.split('/').at(-2) ?? '';
}

/** "cover.jpg", "Cover.PNG", ... (any image named cover). */
export function isCover(fileName: string): boolean {
  return /^cover\.(png|jpe?g|webp)$/i.test(fileName);
}

export const IMAGE_FILE = /\.(png|jpe?g|webp)$/i;
