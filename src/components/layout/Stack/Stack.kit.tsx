import type { Space } from '../../../lib/space';
import { Stack } from './Stack';

export const meta = {
  name: 'Stack',
  description: 'Vertical rhythm from the space scale. Shown at m (CV education) and xl (footer).',
};

const spaces: Space[] = ['m', 'xl'];

export default function StackKit() {
  return (
    <>
      {spaces.map((space) => (
        <Stack key={space} space={space}>
          <p data-kit-box>space=&quot;{space}&quot;</p>
          <p data-kit-box>second</p>
          <p data-kit-box>third</p>
        </Stack>
      ))}
    </>
  );
}
