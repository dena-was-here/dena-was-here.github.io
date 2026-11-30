import { Spacer } from './Spacer';

export const meta = {
  name: 'Spacer',
  description: 'A token-sized gap, for when a parent gap cannot do it. Here: xl.',
};

export default function SpacerKit() {
  return (
    <>
      <p data-kit-box>Above</p>
      <Spacer size="xl" />
      <p data-kit-box>Below</p>
    </>
  );
}
