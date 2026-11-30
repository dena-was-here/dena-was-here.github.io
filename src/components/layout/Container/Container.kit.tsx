import { Container, type ContainerWidth } from './Container';

export const meta = {
  name: 'Container',
  description:
    'Centres content with fluid gutters. Content (the pages) and wide (header and footer).',
};

const widths: ContainerWidth[] = ['content', 'wide'];

export default function ContainerKit() {
  return (
    <>
      {widths.map((width) => (
        <Container key={width} width={width}>
          <p data-kit-box>width=&quot;{width}&quot;</p>
        </Container>
      ))}
    </>
  );
}
