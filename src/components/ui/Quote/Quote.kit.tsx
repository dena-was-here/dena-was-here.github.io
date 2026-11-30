import { Quote } from './Quote';

export const meta = {
  name: 'Quote',
  description: 'A quote with attribution. Real quotes only: this one is a placeholder and says so.',
};

export default function QuoteKit() {
  return (
    <Quote attribution="Placeholder name" byline="Placeholder role">
      <p>Placeholder quote. Real words from real people go here, or nothing does.</p>
    </Quote>
  );
}
