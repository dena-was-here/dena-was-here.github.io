import { DetailList } from './DetailList';

export const meta = {
  name: 'DetailList',
  description:
    'Label/value pairs as a description list, in an auto-fit grid. Used by ProjectMeta and Contact.',
};

export default function DetailListKit() {
  return (
    <DetailList
      items={[
        { label: 'Email', value: 'Example value' },
        { label: 'Location', value: 'New Zealand' },
      ]}
    />
  );
}
