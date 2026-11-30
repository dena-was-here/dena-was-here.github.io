import { Tabs } from './Tabs';

export const meta = {
  name: 'Tabs',
  description:
    'Panels in one spot. Arrow keys move between tabs; Tab moves into the panel. Not for page navigation.',
};

export default function TabsKit() {
  return (
    <Tabs
      label="Example views"
      items={[
        { id: 'before', label: 'Before', content: <p>What it was like.</p> },
        { id: 'after', label: 'After', content: <p>What it is like now.</p> },
        { id: 'notes', label: 'Notes', content: <p>What I would change next time.</p> },
      ]}
    />
  );
}
