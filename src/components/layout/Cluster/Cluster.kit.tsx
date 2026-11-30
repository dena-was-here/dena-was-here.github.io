import { Cluster } from './Cluster';

export const meta = {
  name: 'Cluster',
  description:
    'A wrapping row. Narrow the window: items wrap, nothing overflows. Tight as a list of tags; at its default gap for a row of links.',
};

const items = ['Design systems', 'Accessibility', 'CSS', 'React', 'Vue', 'eCommerce', 'Gardening'];

export default function ClusterKit() {
  return (
    <>
      <Cluster as="ul" space="2xs">
        {items.map((item) => (
          <li key={item} data-kit-box>
            {item}
          </li>
        ))}
      </Cluster>
      <Cluster>
        <p data-kit-box>Default gap</p>
        <p data-kit-box>for links</p>
      </Cluster>
    </>
  );
}
