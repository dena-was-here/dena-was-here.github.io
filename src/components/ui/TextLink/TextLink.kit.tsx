import { TextLink } from './TextLink';

export const meta = {
  name: 'TextLink',
  description:
    'A link inside a sentence. Always underlined; external ones still warn about new tabs.',
};

export default function TextLinkKit() {
  return (
    <p>
      An <TextLink href="https://www.example.com/">external link</TextLink> opens a new tab, and you
      can see the rest of my <TextLink href="/">work over here</TextLink>.
    </p>
  );
}
