/**
 * jsdom has no matchMedia. This stub answers prefers-reduced-motion queries and fires
 * "change" events when the preference flips, so animated components (and motion's own
 * cached preference) can be tested in both modes:
 *
 *   setReducedMotion(true);
 *   render(<Reveal>…</Reveal>);
 */
type Listener = (event: MediaQueryListEvent) => void;

let reduce = false;
const lists = new Map<string, { mql: MediaQueryList; listeners: Set<Listener> }>();

function evaluate(query: string): boolean {
  if (!query.includes('prefers-reduced-motion')) return false;
  if (query.includes('no-preference')) return !reduce;
  // "(prefers-reduced-motion)" and "(prefers-reduced-motion: reduce)" both mean reduce.
  return reduce;
}

function matchMedia(query: string): MediaQueryList {
  const existing = lists.get(query);
  if (existing) return existing.mql;

  const listeners = new Set<Listener>();
  const mql = {
    media: query,
    get matches() {
      return evaluate(query);
    },
    onchange: null,
    addListener: (fn: Listener) => listeners.add(fn),
    removeListener: (fn: Listener) => listeners.delete(fn),
    addEventListener: (_type: string, fn: Listener) => listeners.add(fn),
    removeEventListener: (_type: string, fn: Listener) => listeners.delete(fn),
    dispatchEvent: () => false,
  } as unknown as MediaQueryList;

  lists.set(query, { mql, listeners });
  return mql;
}

export function setReducedMotion(value: boolean) {
  if (reduce === value) return;
  reduce = value;
  for (const [query, { listeners }] of lists) {
    const event = { matches: evaluate(query), media: query } as MediaQueryListEvent;
    listeners.forEach((fn) => fn(event));
  }
}

window.matchMedia = matchMedia;
