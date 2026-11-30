import { Heading, type HeadingSize } from './Heading';

export const meta = {
  name: 'Heading',
  description:
    'The heading text styles. The look is set separately from the heading level, so each page keeps its own outline.',
};

const sizes: HeadingSize[] = ['wordmark', 'display', 'l', 'm', 's', 'xs'];

export default function HeadingKit() {
  return (
    <>
      {sizes.map((size) => (
        <Heading key={size} level={3} size={size}>
          Text style: {size}
        </Heading>
      ))}
    </>
  );
}
