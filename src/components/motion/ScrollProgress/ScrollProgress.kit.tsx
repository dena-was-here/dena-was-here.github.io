import { ScrollProgress } from './ScrollProgress';

export const meta = {
  name: 'ScrollProgress',
  description:
    'The thin bar at the very top of this page, tracking how far you have scrolled. Decorative, transform only.',
};

export default function ScrollProgressKit() {
  return <ScrollProgress />;
}
