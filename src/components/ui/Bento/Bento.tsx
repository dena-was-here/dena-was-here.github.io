/**
 * Bento: a full-width grid of images in mixed tile sizes (one wide, one tall, one big, the
 * rest small). Placement comes from each image's position in a repeating 7-tile pattern, so
 * reordering the list is all the layout work there is. Narrow screens get two columns.
 *
 * A11y notes:
 * - A real list inside a group named by `label`, in reading order; the mixed sizes never
 *   reorder it.
 * - Every image needs alt text: these are the content, not decoration. Tiles crop to fit,
 *   so describe the whole image.
 * - `priority` loads the wide and big tiles eagerly: use it when the gallery is the page's hero.
 */
import type { Picture } from '../../../lib/images';
import { Image } from '../Image';
import styles from './Bento.module.css';

export interface BentoImage {
  src: Picture;
  alt: string;
}

export interface BentoProps {
  images: BentoImage[];
  /** Names the gallery for screen readers. */
  label: string;
  priority?: boolean;
}

/** Tiles spanning two columns in the pattern (positions 1 and 5 of every 7). */
const isWide = (index: number) => index % 7 === 0 || index % 7 === 4;

export function Bento({ images, label, priority = false }: BentoProps) {
  return (
    <div className={styles.bleed}>
      <div className={styles.frame} role="group" aria-label={label}>
        <ul className={styles.bento}>
          {images.map((image, index) => (
            <li key={image.src.img.src} className={styles.tile}>
              <Image
                src={image.src}
                alt={image.alt}
                priority={priority && isWide(index)}
                sizes={
                  isWide(index) ? '(min-width: 40rem) 50vw, 100vw' : '(min-width: 40rem) 25vw, 50vw'
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
