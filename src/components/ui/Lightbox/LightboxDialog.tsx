/**
 * The opened Lightbox: the large image, "Actual size" and the caption, in the shared Dialog
 * shell. Lightbox.tsx loads this file only when someone heads for an image (hover, focus or
 * press), so pages don't carry the modal's code until it's wanted.
 */
import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import { Button } from '../Button';
import { DialogShell } from '../Dialog';
import { Image, type ImageProps } from '../Image';
import styles from './Lightbox.module.css';

export interface LightboxDialogProps {
  image: ImageProps;
  caption?: ReactNode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  actualSize: boolean;
  onActualSizeChange: (on: boolean) => void;
}

export default function LightboxDialog({
  image,
  caption,
  isOpen,
  onOpenChange,
  actualSize,
  onActualSizeChange,
}: LightboxDialogProps) {
  const naturalWidth = typeof image.src === 'string' ? image.width : image.src.img.w;
  return (
    <DialogShell
      title={image.alt}
      hideTitle
      size="full"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      actions={
        <Button variant="ghost" onPress={() => onActualSizeChange(!actualSize)}>
          {actualSize ? 'Fit to screen' : 'Actual size'}
        </Button>
      }
    >
      <div
        className={cx(styles.stage, actualSize && styles.actual)}
        // At actual size the area scrolls, so it has to be reachable by keyboard.
        {...(actualSize
          ? { tabIndex: 0, role: 'region', 'aria-label': `${image.alt}, at actual size` }
          : {})}
      >
        {/* At actual size, `sizes` asks for the image at its real width, which is then the
            width it's shown at (Lightbox.module.css), from the sharpest source available. */}
        <Image {...image} sizes={actualSize ? `${naturalWidth}px` : '100vw'} priority />
      </div>
      {caption ? <p className={styles.caption}>{caption}</p> : null}
    </DialogShell>
  );
}
