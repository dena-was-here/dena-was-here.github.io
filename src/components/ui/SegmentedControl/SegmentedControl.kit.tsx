import { useState } from 'react';
import { SegmentedControl } from './SegmentedControl';

export const meta = {
  name: 'SegmentedControl',
  description:
    'Pick one of a few views. The pill slides to the chosen option; arrow keys move between options.',
};

const options = [
  { value: 'all', label: 'All' },
  { value: 'product', label: 'Product design' },
  { value: 'ui', label: 'UI design' },
] as const;

type Option = (typeof options)[number]['value'];

export default function SegmentedControlKit() {
  const [value, setValue] = useState<Option>('all');
  return (
    <SegmentedControl
      label="Show expertise for"
      options={options}
      value={value}
      onChange={setValue}
    />
  );
}
