import { useState } from 'react';
import { SegmentedControl } from '../SegmentedControl';
import { Stack } from '../../layout/Stack';
import { ExpertiseList, type ExpertiseListItem } from './ExpertiseList';

export const meta = {
  name: 'ExpertiseList',
  description:
    'Areas of expertise in a grid. Reordering slides items into place; changed wording cross-fades.',
};

const all: ExpertiseListItem[] = [
  { id: 'a', name: 'Visual design', description: 'Type, colour, spacing and layout.' },
  { id: 'b', name: 'Research', description: 'Talking to users and testing ideas.' },
  { id: 'c', name: 'Front-end', description: 'HTML and CSS, written by hand.' },
  { id: 'd', name: 'Leadership', description: 'Keeping teams on track.' },
];

const focused: ExpertiseListItem[] = [
  { id: 'c', name: 'HTML & CSS', description: 'Semantic markup and the cascade.' },
  { id: 'a', name: 'Visual design', description: 'Type, colour, spacing and layout.' },
];

const options = [
  { value: 'all', label: 'Everything' },
  { value: 'focused', label: 'Focused' },
] as const;

type Option = (typeof options)[number]['value'];

export default function ExpertiseListKit() {
  const [view, setView] = useState<Option>('all');
  const items = view === 'all' ? all : focused;
  return (
    <Stack space="m">
      <SegmentedControl label="Example view" options={options} value={view} onChange={setView} />
      <ExpertiseList items={items} headingLevel={3} />
    </Stack>
  );
}
