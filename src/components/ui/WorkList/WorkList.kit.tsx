import { WorkList, type WorkListItem } from './WorkList';

export const meta = {
  name: 'WorkList',
  description:
    'The work index as a list: a pixel tile in each study’s accent, title, one-liner, tags and facts. Hover or Tab to a row: it tints, its tile grows and a few pixels flicker. Narrow it to see the stacked rows.',
};

const items: WorkListItem[] = [
  {
    key: 'one',
    href: '/',
    title: 'Example study one',
    summary: 'A one-line summary of what the project was and how it turned out.',
    accent: 'oklch(51.2% 0.086 208deg)',
    tags: ['Design systems', 'Figma'],
    meta: ['2022 to now', 'Sole designer'],
  },
  {
    key: 'two',
    href: '/',
    title: 'Example study two',
    summary: 'Another project, with a different accent, so you can see the theming working.',
    accent: 'oklch(59% 0.24 356deg)',
    tags: ['eCommerce'],
    meta: ['Side business'],
  },
  {
    key: 'three',
    href: '/',
    title: 'Example study three, with no tags or facts',
    summary: 'Everything but the title, summary and accent is optional.',
    accent: 'oklch(50% 0.12 150deg)',
  },
];

export default function WorkListKit() {
  return <WorkList items={items} headingLevel={3} />;
}
