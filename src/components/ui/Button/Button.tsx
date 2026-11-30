/**
 * Button: does an action. (Links navigate: use Link, even when it should look like a button.)
 *
 * A11y notes:
 * - Built on React Aria's Button: a real <button>, with press handling that works the same
 *   for mouse, touch, keyboard and screen readers.
 * - Always at least 44x44 CSS px, always a visible :focus-visible ring.
 * - The press "squish" is transform-only and switched off under reduced motion.
 * - Disabled buttons stay in the tab order story honestly: React Aria sets `disabled`.
 */
import type { ReactNode } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import { buttonClassName, type ButtonVariant } from './buttonClassName';

export interface ButtonProps extends Omit<AriaButtonProps, 'className' | 'style' | 'children'> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({ variant = 'primary', children, ...props }: ButtonProps) {
  return (
    <AriaButton {...props} className={buttonClassName(variant)}>
      {children}
    </AriaButton>
  );
}
