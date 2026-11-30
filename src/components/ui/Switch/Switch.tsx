/**
 * Switch: an on/off setting that applies immediately (e.g. a display preference).
 *
 * A11y notes:
 * - React Aria Switch: a native checkbox input with role="switch", so it's announced as
 *   "on"/"off" and toggles with Space.
 * - The whole row (track and label) is the target, at least 44px tall.
 * - On/off is shown by the knob position and the track fill, not colour alone.
 */
import type { ReactNode } from 'react';
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<AriaSwitchProps, 'className' | 'style' | 'children'> {
  children: ReactNode;
}

export function Switch({ children, ...props }: SwitchProps) {
  return (
    <AriaSwitch {...props} className={styles.switch}>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.knob} />
      </span>
      <span>{children}</span>
    </AriaSwitch>
  );
}
