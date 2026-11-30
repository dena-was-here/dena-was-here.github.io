import { Timeline } from './Timeline';

export const meta = {
  name: 'Timeline',
  description:
    'CV experience as an ordered list, with real <time> elements. Example data only; real roles come from the CV.',
};

export default function TimelineKit() {
  return (
    <Timeline
      items={[
        { title: 'Example current role', organisation: 'Example organisation', start: '2023-02' },
        {
          title: 'Example earlier role',
          organisation: 'Another example',
          start: '2019-06',
          end: '2023-01',
          summary: <p>A sentence or two about what the role involved.</p>,
        },
      ]}
    />
  );
}
