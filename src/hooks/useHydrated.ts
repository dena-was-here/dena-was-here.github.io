import { useSyncExternalStore } from 'react';

const noop = () => () => undefined;

/**
 * false in the prerendered HTML and during hydration, true afterwards. Use it to switch on
 * JS-only enhancements (e.g. the mobile menu) without breaking the no-JS page.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
