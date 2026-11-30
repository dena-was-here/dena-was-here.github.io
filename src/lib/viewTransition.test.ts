import { afterEach, describe, expect, it, vi } from 'vitest';
import { transitionName, withViewTransition } from './viewTransition';

describe('withViewTransition', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(document, 'startViewTransition');
  });

  it('just makes the change where View Transitions are not supported', () => {
    const update = vi.fn();
    withViewTransition(update);
    expect(update).toHaveBeenCalledOnce();
  });

  it('makes the change inside a View Transition where they are', () => {
    const start = vi.fn((callback: () => void) => {
      callback();
    });
    Object.defineProperty(document, 'startViewTransition', { value: start, configurable: true });
    const update = vi.fn();
    withViewTransition(update);
    expect(start).toHaveBeenCalledOnce();
    expect(update).toHaveBeenCalledOnce();
  });
});

describe('transitionName', () => {
  it('turns React ids and item ids into one valid CSS identifier', () => {
    expect(transitionName('pill', '«r3»')).toBe('pill-r3');
    expect(transitionName('expertise', ':r1:', 'ui & visual')).toBe('expertise-r1-uivisual');
  });
});
