/**
 * SegmentedControl: pick one of a few views, shown as a row of joined options with a pill
 * behind the chosen one. For changing what's shown (e.g. which expertise the CV puts first).
 * Not for on/off settings (use Switch) or for swapping panels (use Tabs).
 *
 * A11y notes:
 * - React Aria RadioGroup: a real radio group named by its visible label. Tab enters and
 *   leaves it as one stop; arrow keys move between options and choose them.
 * - The chosen option is shown by the filled pill and the text colour, not colour alone.
 * - Every option is at least 44px tall. When the row won't fit (a phone, or big text) the
 *   options stack into a column instead (reflow).
 * - The pill slides to the new option with the standard spring, as a View Transition
 *   (lib/viewTransition.ts), so anything else that changes with it (the CV's expertise
 *   list) moves in the same beat. Under reduced motion it fades across instead of sliding.
 */
import { useId, type CSSProperties, type ReactNode } from 'react';
import { Label, Radio, RadioGroup } from 'react-aria-components';
import { transitionName, withViewTransition } from '../../../lib/viewTransition';
import styles from './SegmentedControl.module.css';

export interface SegmentedOption<K extends string> {
  value: K;
  label: ReactNode;
}

export interface SegmentedControlProps<K extends string> {
  /** Visible label for the group. */
  label: ReactNode;
  options: readonly SegmentedOption<K>[];
  value: K;
  onChange: (value: K) => void;
}

export function SegmentedControl<K extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<K>) {
  const pillName = transitionName('pill', useId());
  const byValue = new Map(options.map((option) => [option.value as string, option.value]));
  return (
    <RadioGroup
      value={value}
      onChange={(next) => {
        const chosen = byValue.get(next);
        if (chosen !== undefined) withViewTransition(() => onChange(chosen));
      }}
      orientation="horizontal"
      className={styles.control}
    >
      <Label className={styles.label}>{label}</Label>
      <div className={styles.options}>
        {options.map((option) => (
          <Radio key={option.value} value={option.value} className={styles.option}>
            {({ isSelected }) => (
              <>
                {isSelected ? (
                  <span
                    className={styles.pill}
                    style={{ '--pill-name': pillName } as CSSProperties}
                    aria-hidden="true"
                  />
                ) : null}
                <span
                  className={styles.text}
                  style={
                    { '--label-name': transitionName(pillName, option.value) } as CSSProperties
                  }
                >
                  {option.label}
                </span>
              </>
            )}
          </Radio>
        ))}
      </div>
    </RadioGroup>
  );
}
