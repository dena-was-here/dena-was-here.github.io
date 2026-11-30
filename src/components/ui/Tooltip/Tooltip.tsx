/**
 * Tooltip: a short hint on hover and keyboard focus. Use sparingly.
 *
 * A11y notes:
 * - Never for essential information: touch users and many screen reader users won't see it.
 *   An IconButton's label already names it; a tooltip only repeats that for sighted mouse
 *   and keyboard users.
 * - React Aria TooltipTrigger: shows on focus and hover, hides on Escape, and links the
 *   tooltip with aria-describedby. The trigger must be a kit Button or IconButton.
 * - `repeatsName`: when the tooltip only says the button's own name ("Copy email address"),
 *   its text is hidden from screen readers, so they don't hear the name twice.
 * - Stays open while hovered (WCAG 1.4.13: dismissible, hoverable, persistent).
 */
import type { ReactElement } from 'react';
import { OverlayArrow, Tooltip as AriaTooltip, TooltipTrigger } from 'react-aria-components';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  content: string;
  /** The tooltip says what the button's name already says: keep it from screen readers. */
  repeatsName?: boolean;
  /** A kit Button or IconButton. */
  children: ReactElement;
}

export function Tooltip({ content, repeatsName = false, children }: TooltipProps) {
  return (
    <TooltipTrigger delay={400} closeDelay={150}>
      {children}
      <AriaTooltip placement="top" offset={10} className={styles.tooltip}>
        <OverlayArrow className={styles.arrow}>
          <svg width={10} height={6} viewBox="0 0 10 6" aria-hidden="true">
            <path d="M0 0 L5 6 L10 0" />
          </svg>
        </OverlayArrow>
        {repeatsName ? <span aria-hidden="true">{content}</span> : content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
