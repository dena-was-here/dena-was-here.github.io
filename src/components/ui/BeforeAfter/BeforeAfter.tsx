/**
 * BeforeAfter: compare two images with a draggable divider.
 *
 * A11y notes:
 * - The divider is a React Aria Slider: a real range input, so it works with arrow keys,
 *   Page Up/Down, Home/End, screen readers, and touch. Dragging is never the only way
 *   (WCAG 2.5.7): keys work, and tapping the image jumps the divider there.
 * - Named "<label>: how much of the after image is shown"; the value is announced as a %.
 * - Both images carry real alt text, and the caption says what's being compared.
 * - Thumb target is 44px. No motion beyond following the user's own input.
 *
 * `fit="height"` is for tall images such as phone screens: the whole image fits in the
 * window, centred, so you can see all of it while you drag. Both images should share a size.
 */
import { useState, type CSSProperties, type ReactNode } from 'react';
import { Label, Slider, SliderThumb, SliderTrack } from 'react-aria-components';
import { cx } from '../../../lib/cx';
import type { Picture } from '../../../lib/images';
import { Icon } from '../Icon';
import { Image } from '../Image';
import styles from './BeforeAfter.module.css';

export interface BeforeAfterImage {
  src: Picture;
  alt: string;
}

export interface BeforeAfterProps {
  before: BeforeAfterImage;
  after: BeforeAfterImage;
  label: string;
  caption?: ReactNode;
  defaultValue?: number;
  /** "width" (default) fills the column; "height" fits tall images in the window. */
  fit?: 'width' | 'height';
}

export function BeforeAfter({
  before,
  after,
  label,
  caption,
  defaultValue = 50,
  fit = 'width',
}: BeforeAfterProps) {
  const [value, setValue] = useState(defaultValue);
  const ratio = before.src.img.w / before.src.img.h;
  const style = { '--position': value } as CSSProperties;
  const figureStyle = { '--ratio': ratio } as CSSProperties;
  const sizes =
    fit === 'height' ? '(min-width: 30rem) 24rem, 100vw' : '(min-width: 60rem) 60rem, 100vw';

  return (
    <figure
      className={cx(styles.figure, fit === 'height' && styles['fit-height'])}
      style={figureStyle}
    >
      <Slider
        className={styles.slider}
        value={value}
        onChange={setValue}
        minValue={0}
        maxValue={100}
        formatOptions={{ style: 'unit', unit: 'percent' }}
        style={style}
      >
        <Label className="visually-hidden">{label}: how much of the after image is shown</Label>
        {/* The divider line runs past the image and is cropped to it on purpose. */}
        <div className={styles.stage} data-allow-clip>
          <div>
            <Image src={before.src} alt={before.alt} sizes={sizes} />
          </div>
          <div className={styles.after}>
            <Image src={after.src} alt={after.alt} sizes={sizes} />
          </div>
          <SliderTrack className={styles.track}>
            <SliderThumb className={styles.thumb}>
              <Icon name="grip" />
            </SliderThumb>
          </SliderTrack>
        </div>
      </Slider>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
