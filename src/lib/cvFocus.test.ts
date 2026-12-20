import { describe, expect, it } from 'vitest';
import { profile } from '../content/profile';
import { cvViewOptions, expertiseFor, parseCvView } from './cvFocus';

describe('cvFocus', () => {
  it('reads ?focus=, falling back to the whole CV', () => {
    expect(parseCvView('product')).toBe('product');
    expect(parseCvView('ui')).toBe('ui');
    expect(parseCvView('leadership')).toBe('leadership');
    expect(parseCvView(null)).toBe('all');
    expect(parseCvView('nonsense')).toBe('all');
  });

  it('shows everything in the general wording when not focused', () => {
    const { items, more } = expertiseFor('all');
    expect(items.map((item) => item.id)).toEqual(profile.expertise.map((item) => item.id));
    expect(more).toEqual([]);
  });

  it.each(['product', 'ui', 'leadership'] as const)(
    'a %s focus uses its CV order, with the rest behind more',
    (focus) => {
      const { items, more } = expertiseFor(focus);
      expect(items.map((item) => item.id)).toEqual(profile.cvFocus[focus].order);
      expect([...items, ...more].map((item) => item.id).sort()).toEqual(
        profile.expertise.map((item) => item.id).sort(),
      );
    },
  );

  it("uses a role's own wording where it has one", () => {
    const ui = expertiseFor('ui').items;
    expect(ui.find((item) => item.id === 'front-end')?.name).toBe('HTML & CSS');
    expect(expertiseFor('all').items.find((item) => item.id === 'front-end')?.name).toBe(
      'Front-end',
    );
  });

  it('every focus order names real items', () => {
    const ids = new Set(profile.expertise.map((item) => item.id));
    for (const view of Object.values(profile.cvFocus)) {
      for (const id of view.order) expect(ids.has(id)).toBe(true);
    }
  });

  it('offers "All" first, then each focus', () => {
    expect(cvViewOptions('All').map((option) => option.value)).toEqual([
      'all',
      'product',
      'ui',
      'leadership',
    ]);
  });
});
