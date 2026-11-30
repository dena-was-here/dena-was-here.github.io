/**
 * IconButton: an icon-only action (close, play/pause, carousel arrows).
 *
 * A11y notes:
 * - `label` is required and becomes the accessible name (aria-label). The icon is hidden.
 * - Square, at least 44x44 CSS px.
 * - Pass `slot="close"` inside a Dialog and React Aria wires it up to close the dialog.
 */
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import { buttonClassName, type ButtonVariant } from '../Button/buttonClassName';
import { Icon, type IconName } from '../Icon';
import styles from './IconButton.module.css';

export interface IconButtonProps extends Omit<
  AriaButtonProps,
  'className' | 'style' | 'children' | 'aria-label'
> {
  label: string;
  icon: IconName;
  variant?: ButtonVariant;
}

export function IconButton({ label, icon, variant = 'secondary', ...props }: IconButtonProps) {
  return (
    <AriaButton {...props} aria-label={label} className={buttonClassName(variant, styles.iconOnly)}>
      <Icon name={icon} />
    </AriaButton>
  );
}
