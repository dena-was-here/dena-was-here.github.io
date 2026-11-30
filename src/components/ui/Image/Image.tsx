/**
 * Image: every image on the site. Responsive sources, intrinsic size, lazy below the fold.
 *
 * A11y notes:
 * - `alt` is required. Decorative images must say so explicitly with alt="".
 *   Informative images describe what matters, not "image of".
 * - Width and height are always set (from the build-time picture or props), so the browser
 *   reserves space and nothing shifts (CLS).
 * - Lazy-loaded unless `priority` (use priority for the one above-the-fold hero). A priority
 *   image is also preloaded from the <head> (best format first), so its request isn't queued
 *   behind scripts: it's usually the page's largest paint.
 *
 * Pass `src` either as a build-time picture (`import pic from './x.png?responsive'`), which
 * gives AVIF/WebP/PNG at several widths, or as a plain URL with explicit width and height.
 */
import { preload } from 'react-dom';
import type { Picture } from '../../../lib/images';
import { cx } from '../../../lib/cx';
import styles from './Image.module.css';

interface BaseProps {
  alt: string;
  /** Rendered width hint for the browser's source choice. Defaults to full width. */
  sizes?: string;
  priority?: boolean;
  /** Crop to a ratio. `intrinsic` keeps the image's own ratio. */
  ratio?: 'intrinsic' | '16/9' | '4/3';
}

export type ImageProps = BaseProps &
  (
    { src: Picture; width?: never; height?: never } | { src: string; width: number; height: number }
  );

const ratioClass: Record<NonNullable<BaseProps['ratio']>, string | undefined> = {
  intrinsic: undefined,
  // Bracket lookups: the build turns .ratio-16x9 into styles.ratio16X9 (capital X), which
  // is easy to get wrong. The CSS name itself works everywhere.
  '16/9': styles['ratio-16x9'],
  '4/3': styles['ratio-4x3'],
};

export function Image({
  src,
  alt,
  width,
  height,
  sizes = '100vw',
  priority = false,
  ratio = 'intrinsic',
}: ImageProps) {
  const picture = typeof src === 'string' ? null : src;
  if (priority) {
    // The first listed format is the best one (AVIF): browsers skip a preload whose type they
    // can't use, and then find the image in the markup as usual.
    const best = picture ? Object.entries(picture.sources)[0] : undefined;
    if (best) {
      preload(picture?.img.src ?? '', {
        as: 'image',
        fetchPriority: 'high',
        imageSrcSet: best[1],
        imageSizes: sizes,
        type: `image/${best[0]}`,
      });
    } else if (typeof src === 'string') {
      preload(src, { as: 'image', fetchPriority: 'high' });
    }
  }
  const img = (
    <img
      className={cx(styles.image, ratioClass[ratio])}
      src={picture ? picture.img.src : (src as string)}
      alt={alt}
      width={picture ? picture.img.w : width}
      height={picture ? picture.img.h : height}
      sizes={picture ? sizes : undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
    />
  );

  if (!picture) return img;

  return (
    <picture className={styles.picture}>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      {img}
    </picture>
  );
}
