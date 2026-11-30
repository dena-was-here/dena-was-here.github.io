import { List } from './List';

export const meta = {
  name: 'List',
  description:
    'Bulleted (case study text) and pixel-bullet (How I work on the CV) lists. Both keep list semantics.',
};

const items = ['CSS and SASS', 'HTML', 'React and Vue', 'Web accessibility'];

export default function ListKit() {
  return (
    <>
      <List>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
      <List variant="pixel">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
    </>
  );
}
