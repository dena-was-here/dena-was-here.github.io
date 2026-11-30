/**
 * CopyValue: a contact detail shown as text (an email address, a phone number) that's a
 * link (mailto:, tel:), with a small copy button beside it. For people who'd rather paste
 * the address into their own email or a hiring system than click it.
 *
 * A11y notes:
 * - The value is a real link, named by its own text, so it works as before for clickers.
 * - The copy button is an IconButton named by `copyLabel` ("Copy email address"), with a
 *   tooltip saying the same on hover and focus, for sighted people only (screen readers
 *   already hear the name, and "Copied" comes through the status). 44px target.
 * - After copying, the icon turns to a tick and a polite status says "Copied" (or that it
 *   couldn't), so the result isn't shown by the icon alone. It resets after a moment.
 * - The button only appears once JS has loaded: without JS there's nothing to copy with,
 *   and the link still works.
 */
import { useEffect, useState } from 'react';
import { useHydrated } from '../../../hooks/useHydrated';
import { IconButton } from '../IconButton';
import { Link } from '../Link';
import { Tooltip } from '../Tooltip';
import styles from './CopyValue.module.css';

export interface CopyValueProps {
  /** What's shown and copied, e.g. "dena_is@hotmail.com". */
  value: string;
  /** Where the link goes, e.g. "mailto:dena_is@hotmail.com". */
  href: string;
  /** The copy button's name and tooltip, e.g. "Copy email address". */
  copyLabel: string;
  /** Said and shown after copying. */
  copiedLabel: string;
  /** Said if the browser won't copy (e.g. clipboard permission refused). */
  failedLabel: string;
}

const RESET_AFTER_MS = 2000;

type CopyState = 'idle' | 'copied' | 'failed';

export function CopyValue({ value, href, copyLabel, copiedLabel, failedLabel }: CopyValueProps) {
  const hydrated = useHydrated();
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return undefined;
    const timer = window.setTimeout(() => setState('idle'), RESET_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = () => {
    // Copy exactly what's shown, but with ordinary spaces (phone numbers use non-breaking).
    const text = value.replace(/\u00a0/g, ' ');
    navigator.clipboard.writeText(text).then(
      () => setState('copied'),
      () => setState('failed'),
    );
  };

  const message = state === 'copied' ? copiedLabel : state === 'failed' ? failedLabel : '';

  return (
    <span className={styles.row}>
      <Link href={href}>{value}</Link>
      {hydrated ? (
        <>
          <Tooltip content={state === 'idle' ? copyLabel : message} repeatsName>
            <IconButton
              label={copyLabel}
              icon={state === 'copied' ? 'check' : 'copy'}
              variant="ghost"
              onPress={copy}
            />
          </Tooltip>
          <span className="visually-hidden" role="status">
            {message}
          </span>
        </>
      ) : null}
    </span>
  );
}
