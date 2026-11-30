/**
 * Icon: a small set of stroke icons drawn in currentColor, sized to the text around them.
 *
 * A11y notes:
 * - Always decorative: aria-hidden and not focusable. The control that holds an icon
 *   provides the accessible name (IconButton requires a `label`).
 * - Never the only way meaning is shown (BRIEF.md section 6).
 */
import styles from './Icon.module.css';

const paths = {
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  external: 'M7 17L17 7M8 7h9v9',
  close: 'M6 6l12 12M18 6L6 18',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  chevronDown: 'M6 9l6 6 6-6',
  play: 'M8 5v14l11-7z',
  pause: 'M9 5v14M15 5v14',
  menu: 'M4 7h16M4 12h16M4 17h16',
  grip: 'M9 7v10M15 7v10',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'M5 12.5l4.5 4.5L19 7.5',
} as const;

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export interface IconProps {
  name: IconName;
}

export function Icon({ name }: IconProps) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      data-icon={name}
    >
      <path d={paths[name]} />
    </svg>
  );
}
