import { Stat } from './Stat';

export const meta = {
  name: 'Stat',
  description:
    'A key number card: the number and what it means, read as one sentence. Group several with Stats. Real metrics only; this is a placeholder.',
};

export default function StatKit() {
  return <Stat value="00%" label="placeholder metric" />;
}
