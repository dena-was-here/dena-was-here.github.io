/**
 * Figure: an image with a caption. Or a pair of images side by side (`images`), e.g. desktop and mobile, or design and build.
 *
 * A11y notes:
 * - Real <figure>/<figcaption>, so the caption is associated with the image(s).
 * - `alt` stays short; the caption adds context, it doesn't repeat the alt. In a pair each
 *   image has its own alt, in reading order (start to end, or top to bottom when stacked).
 * - A pair sits side by side at the same height, each in its own rounded frame, and stacks
 *   when there isn't room (reflow), keeping the same order. `keepRow` stops the stacking, for
 *   small sets that still read at a third of a phone's width (illustrations, icons, not
 *   screenshots); each one still opens larger.
 * - Every image is a Lightbox: press it to see it larger, or at actual size, with the
 *   caption underneath. Small text in screenshots and diagrams stays readable on a phone.
 */
import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import type { Picture } from '../../../lib/images';
import type { ImageProps } from '../Image';
import { Lightbox } from '../Lightbox';
import styles from './Figure.module.css';

export interface FigureImage {
  src: Picture;
  alt: string;
}

interface FigureCommon {
  caption?: ReactNode;
  /** Break out of the text column, to the end (right) edge. Needs a container to measure
   *  against: CaseStudySection provides one. */
  bleed?: 'none' | 'wide';
  /** A hairline round the image(s), for screenshots with a white background that would
   *  otherwise melt into the page. */
  framed?: boolean;
  /** Images only: keep the row on narrow screens instead of stacking. For illustrations and
   *  other images that still read small; screenshots should stack. */
  keepRow?: boolean;
}

export type FigureProps = FigureCommon & (ImageProps | { images: readonly FigureImage[] });

export function Figure(props: FigureProps) {
  const { caption, bleed = 'none', framed = false, keepRow = false, ...media } = props;
  const isPair = 'images' in media;
  return (
    <figure
      className={cx(
        styles.figure,
        styles[`bleed-${bleed}`],
        isPair && styles.pair,
        isPair && keepRow && styles['keep-row'],
        framed && styles.framed,
      )}
    >
      {isPair ? (
        <div className={styles.row}>
          {media.images.map((image) => (
            <div
              key={image.src.img.src}
              className={styles.item}
              // Each takes room in proportion to its shape, so both end up the same height.
              style={{ '--ratio': image.src.img.w / image.src.img.h } as CSSProperties}
            >
              <Lightbox
                src={image.src}
                alt={image.alt}
                sizes={keepRow ? '(min-width: 60rem) 33vw, 50vw' : '(min-width: 60rem) 50vw, 100vw'}
                caption={caption}
              />
            </div>
          ))}
        </div>
      ) : (
        <Lightbox {...media} caption={caption} />
      )}
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
