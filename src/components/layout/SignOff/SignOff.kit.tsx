import { Link } from '../../ui/Link';
import { SignOff } from './SignOff';

export const meta = {
  name: 'SignOff',
  description:
    'The block that closes every page (inside SiteFooter): a heading, a line and the next steps.',
};

export default function SignOffKit() {
  return (
    <SignOff
      title="Sign-off example"
      body="A line inviting people to get in touch."
      headingLevel={3}
    >
      <Link href="https://www.example.com/" appearance="button-secondary">
        LinkedIn
      </Link>
    </SignOff>
  );
}
