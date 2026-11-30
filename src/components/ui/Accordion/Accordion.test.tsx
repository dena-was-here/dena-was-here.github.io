import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Accordion, type AccordionItem } from '.';

const items: AccordionItem[] = [
  { id: 'a', title: 'Alpha', content: 'Alpha body' },
  { id: 'b', title: 'Beta', content: 'Beta body' },
];

describe('Accordion', () => {
  describe('variants', () => {
    it('opens one at a time by default', async () => {
      const user = userEvent.setup();
      render(<Accordion items={items} headingLevel={3} defaultExpandedKeys={['a']} />);
      await user.click(screen.getByRole('button', { name: 'Beta' }));
      expect(screen.getByRole('button', { name: 'Alpha' })).toHaveAttribute(
        'aria-expanded',
        'false',
      );
      expect(screen.getByRole('button', { name: 'Beta' })).toHaveAttribute('aria-expanded', 'true');
    });

    it('can allow several open', async () => {
      const user = userEvent.setup();
      render(
        <Accordion
          items={items}
          headingLevel={3}
          allowsMultipleExpanded
          defaultExpandedKeys={['a']}
        />,
      );
      await user.click(screen.getByRole('button', { name: 'Beta' }));
      expect(screen.getByRole('button', { name: 'Alpha' })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    });
  });

  describe('roles and names', () => {
    it('gives every trigger a heading at the given level', () => {
      render(<Accordion items={items} headingLevel={4} />);
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(2);
    });
  });

  describe('keyboard', () => {
    it('moves between triggers with Tab and opens with Enter', async () => {
      const user = userEvent.setup();
      render(<Accordion items={items} headingLevel={3} />);
      await user.tab();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Beta' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(screen.getByText('Beta body')).toBeVisible();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Accordion items={items} headingLevel={3} defaultExpandedKeys={['a']} />,
      );
      await expectNoAxeViolations(container);
    });
  });
});
