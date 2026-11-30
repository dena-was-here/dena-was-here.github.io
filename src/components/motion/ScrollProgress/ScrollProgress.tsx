/**
 * ScrollProgress: a thin reading-progress bar for long case studies.
 *
 * A11y notes:
 * - Purely decorative (aria-hidden): screen readers have their own sense of position, and
 *   the page's headings give structure.
 * - Driven by motion's useScroll, which uses the browser's native ScrollTimeline where
 *   available. It only follows the user's own scrolling; nothing moves on its own, so it
 *   stays on under reduced motion.
 * - Transform only (scaleX), so it never triggers layout.
 */
import { motion, useScroll } from 'motion/react';
import styles from './ScrollProgress.module.css';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className={styles.bar}
      style={{ scaleX: scrollYProgress }}
      data-scroll-progress
    />
  );
}
