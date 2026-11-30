/**
 * Lightbox: an image that opens larger in a modal when you press it. Figure uses it for
 * every case study image, so screenshots and diagrams can be read properly on any screen.
 *
 * A11y notes:
 * - The image is a real button named "View larger: <alt>", with an expand badge.
 * - The modal is the shared Dialog shell: focus trap, Escape, return focus, inert page.
 *   Named by the alt text (visually hidden, as the image itself is the content), with a
 *   Close button. The caption, if any, sits under the large image.
 * - "Actual size" shows the image at full resolution in a scrollable area (keyboard
 *   scrollable too), for diagrams and screenshots with small text. Pinch-zoom still works.
 * - Works with keyboard, mouse and touch alike; nothing depends on hover or swipe.
 *
 * The opened view (LightboxDialog.tsx) loads on demand: it starts loading when the pointer
 * or focus reaches an image, so it's usually ready by the press, and pages that are only
 * read never download it.
 */
import { lazy, Suspense, useState, type ReactNode } from 'react';
import { Icon } from '../Icon';
import { Image, type ImageProps } from '../Image';
import styles from './Lightbox.module.css';

const LightboxDialog = lazy(() => import('./LightboxDialog'));
const preload = () => void import('./LightboxDialog');

export type LightboxProps = ImageProps & {
  caption?: ReactNode;
};

export function Lightbox({ caption, ...image }: LightboxProps) {
  const [isOpen, setOpen] = useState(false);
  // Mounted from the first open onwards, so closing can still animate out.
  const [hasOpened, setHasOpened] = useState(false);
  // Every time it opens, it starts fitted to the screen.
  const [actualSize, setActualSize] = useState(false);
  const onOpenChange = (open: boolean) => {
    setOpen(open);
    if (open) setHasOpened(true);
    else setActualSize(false);
  };
  return (
    <>
      {/* A plain button: the modal (loaded on demand) traps focus, closes on Escape and
          returns focus here, so nothing heavier is needed up front. */}
      <button
        type="button"
        className={styles.trigger}
        aria-label={`View larger: ${image.alt}`}
        aria-haspopup="dialog"
        onPointerEnter={preload}
        onFocus={preload}
        onClick={() => onOpenChange(true)}
      >
        <Image {...image} />
        <span className={styles.badge} aria-hidden="true">
          <Icon name="expand" />
        </span>
      </button>
      {hasOpened ? (
        <Suspense fallback={null}>
          <LightboxDialog
            image={image}
            caption={caption}
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            actualSize={actualSize}
            onActualSizeChange={setActualSize}
          />
        </Suspense>
      ) : null}
    </>
  );
}
