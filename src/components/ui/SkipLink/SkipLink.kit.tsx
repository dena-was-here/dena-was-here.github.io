import { SkipLink } from './SkipLink';

export const meta = {
  name: 'SkipLink',
  description:
    'Hidden until focused. The real one is the first thing Tab reaches on every page; this copy is here for looks.',
};

export default function SkipLinkKit() {
  return <SkipLink targetId="main">Skip to main content</SkipLink>;
}
