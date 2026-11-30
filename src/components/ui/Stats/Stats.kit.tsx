import { Stat } from '../Stat';
import { Stats } from './Stats';

export const meta = {
  name: 'Stats',
  description:
    'Key number cards side by side, wrapping as space runs out. One pixel of the accent per card. Placeholder numbers.',
};

export default function StatsKit() {
  return (
    <Stats>
      <Stat value="00" label="placeholder metric" />
      <Stat value="000" label="another placeholder metric" />
      <Stat value="0.0x" label="a third placeholder metric" />
    </Stats>
  );
}
