import { Cluster } from '../../layout/Cluster';
import { Link } from './Link';

export const meta = {
  name: 'Link',
  description:
    'Navigation. Internal links route client-side; external ones open a new tab and say so. Can look like a button (filled for the main action, outlined for the rest) or a chip (a tinted tile with an arrow, for a set of destinations), but still navigates.',
};

export default function LinkKit() {
  return (
    <Cluster>
      <Link href="/" withArrow>
        Next case study
      </Link>
      <Link href="/" appearance="quiet">
        Quiet (site name)
      </Link>
      <Link href="/" appearance="button">
        Back to my work
      </Link>
      <Link href="https://www.example.com/" appearance="button-secondary">
        LinkedIn
      </Link>
      <Link href="/cv" appearance="chip">
        Chip (expertise)
      </Link>
    </Cluster>
  );
}
