import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { DetailList } from '.';

const items = [
  { label: 'Email', value: 'a@b.nz' },
  { label: 'Location', value: 'New Zealand' },
];

describe('DetailList', () => {
  describe('variants', () => {
    it('renders one pair per item, in order', () => {
      const { container } = render(<DetailList items={items} />);
      expect([...container.querySelectorAll('dt')].map((dt) => dt.textContent)).toEqual([
        'Email',
        'Location',
      ]);
    });
  });

  describe('roles and names', () => {
    it('pairs each dt with its dd', () => {
      const { container } = render(<DetailList items={items} />);
      const dt = container.querySelector('dt');
      expect(dt?.nextElementSibling?.tagName).toBe('DD');
      expect(dt?.nextElementSibling).toHaveTextContent('a@b.nz');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<DetailList items={items} />);
      await expectNoAxeViolations(container);
    });
  });
});
