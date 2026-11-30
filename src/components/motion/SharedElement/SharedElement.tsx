/**
 * SharedElement: marks an element that should morph into its twin on the next page
 * (work card image -> case study hero). Two SharedElements with the same `id` animate
 * between each other via motion's layoutId.
 *
 * A11y notes:
 * - Wraps content without changing it: same DOM, same alt text, nothing hidden while it
 *   moves, and it never blocks interaction.
 * - Uses the one standard spring from motion tokens. Under reduced motion, its own
 *   MotionConfig (reducedMotion="user") turns the morph into an instant change. (It used to
 *   sit in the root layout; it moved here so pages that don't use motion don't load it.)
 * - Wiring it across routes happens in step 5 with the page transition.
 */
import { MotionConfig, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { spring } from '../tokens';
import styles from './SharedElement.module.css';

export interface SharedElementProps {
  id: string;
  children: ReactNode;
}

export function SharedElement({ id, children }: SharedElementProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div layoutId={id} transition={spring.standard} className={styles.shared}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
