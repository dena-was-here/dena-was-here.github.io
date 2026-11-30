/**
 * The CV's role focus (?focus=product or ?focus=ui on /cv): which expertise comes first,
 * and in which wording. Pure, so it's easy to test.
 */
import { profile, type CvFocus, type ExpertiseItem } from '../content/profile';

export type CvView = CvFocus | 'all';

const focuses = Object.keys(profile.cvFocus) as CvFocus[];

/** Reads ?focus=. Anything unknown (or nothing) means the whole CV. */
export function parseCvView(value: string | null): CvView {
  return focuses.find((focus) => focus === value) ?? 'all';
}

export interface ResolvedExpertise {
  id: string;
  name: string;
  description: string;
}

function resolve(item: ExpertiseItem, view: CvView): ResolvedExpertise {
  const own = view === 'all' ? undefined : item.focus?.[view];
  return {
    id: item.id,
    name: own?.name ?? item.name,
    description: own?.description ?? item.description,
  };
}

/** The expertise to show first, and the rest (behind "Show more"), for a view. */
export function expertiseFor(view: CvView): {
  items: ResolvedExpertise[];
  more: ResolvedExpertise[];
} {
  const all: readonly ExpertiseItem[] = profile.expertise;
  if (view === 'all') return { items: all.map((item) => resolve(item, view)), more: [] };
  const order: readonly string[] = profile.cvFocus[view].order;
  const byId = new Map(all.map((item) => [item.id, item]));
  const items = order.flatMap((id) => {
    const item = byId.get(id);
    return item ? [resolve(item, view)] : [];
  });
  const more = all.filter((item) => !order.includes(item.id)).map((item) => resolve(item, view));
  return { items, more };
}

/** Focus options for the control, "All" first. */
export function cvViewOptions(allLabel: string): { value: CvView; label: string }[] {
  return [
    { value: 'all', label: allLabel },
    ...focuses.map((focus) => ({ value: focus, label: profile.cvFocus[focus].label })),
  ];
}
