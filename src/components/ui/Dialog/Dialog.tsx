/**
 * Dialog: a modal dialog opened by a button.
 *
 * A11y notes:
 * - React Aria Modal + Dialog: focus moves into the dialog and is trapped there, Escape
 *   closes it, focus returns to the trigger, and the rest of the page is inert.
 * - Named by its title (slot="title"), with a labelled Close button.
 * - Clicking the backdrop also closes it (`isDismissable`).
 * - Opens with a fade and a small rise; under reduced motion, a fade only.
 */
import type { ReactNode } from 'react';
import {
  Dialog as AriaDialog,
  DialogTrigger,
  Heading as AriaHeading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';
import { cx } from '../../../lib/cx';
import { Button, type ButtonVariant } from '../Button';
import { IconButton } from '../IconButton';
import styles from './Dialog.module.css';

export interface DialogShellProps {
  title: ReactNode;
  /** Visually hide the title (it still names the dialog). */
  hideTitle?: boolean;
  /** `full` uses nearly the whole screen (Lightbox). */
  size?: 'medium' | 'large' | 'full';
  /** Extra buttons in the header, before Close (Lightbox's "Actual size"). */
  actions?: ReactNode;
  /** Open state, for a shell used without a DialogTrigger (Lightbox). */
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

/** The overlay, modal and header. Shared with Lightbox; not used on its own. */
export function DialogShell({
  title,
  hideTitle = false,
  size = 'medium',
  actions,
  isOpen,
  onOpenChange,
  children,
}: DialogShellProps) {
  const control = isOpen === undefined ? {} : { isOpen, onOpenChange };
  return (
    <ModalOverlay isDismissable className={styles.overlay} {...control}>
      <Modal className={cx(styles.modal, styles[size])}>
        <AriaDialog className={styles.dialog}>
          <div className={styles.header} data-title-hidden={hideTitle ? '' : undefined}>
            <AriaHeading
              slot="title"
              level={2}
              className={cx(styles.title, hideTitle && 'visually-hidden')}
            >
              {title}
            </AriaHeading>
            <div className={styles.actions}>
              {actions}
              <IconButton slot="close" label="Close" icon="close" variant="ghost" />
            </div>
          </div>
          <div className={styles.body}>{children}</div>
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}

export interface DialogProps extends DialogShellProps {
  triggerLabel: ReactNode;
  triggerVariant?: ButtonVariant;
}

export function Dialog({ triggerLabel, triggerVariant = 'secondary', ...shell }: DialogProps) {
  return (
    <DialogTrigger>
      <Button variant={triggerVariant}>{triggerLabel}</Button>
      <DialogShell {...shell} />
    </DialogTrigger>
  );
}
