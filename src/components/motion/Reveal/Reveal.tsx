/**
 * Reveal: content fades and rises a little as it scrolls into view.
 *
 * A11y notes:
 * - Content is always in the DOM and readable: no JS, no hidden-until-animated state.
 *   Without scroll-driven animation support, or without JS, it's simply there.
 * - Built on CSS scroll-driven animations (`animation-timeline: view()`) as progressive
 *   enhancement inside @supports, and only under prefers-reduced-motion: no-preference.
 *   Under reduced motion nothing moves.
 * - Never scroll-jacks: it follows normal scrolling, it doesn't control it.
 */
import type { ReactNode } from 'react';
import styles from './Reveal.module.css';

export interface RevealProps {
  as?: 'div' | 'li';
  children: ReactNode;
}

export function Reveal({ as: Tag = 'div', children }: RevealProps) {
  return <Tag className={styles.reveal}>{children}</Tag>;
}
