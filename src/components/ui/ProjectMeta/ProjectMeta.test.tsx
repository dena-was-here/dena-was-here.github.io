import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { ProjectMeta } from '.';

describe('ProjectMeta', () => {
  describe('variants', () => {
    it('shows only the fields it is given', () => {
      const { container } = render(<ProjectMeta position="Designer" timeframe="2024" />);
      expect([...container.querySelectorAll('dt')].map((dt) => dt.textContent)).toEqual([
        'Role',
        'Timeframe',
      ]);
    });

    it('shows every field when given', () => {
      const { container } = render(
        <ProjectMeta
          position="Designer"
          timeframe="2024"
          team="3"
          tools={['Figma']}
          outcome="Shipped"
        />,
      );
      expect(container.querySelectorAll('dt')).toHaveLength(5);
    });
  });

  describe('roles and names', () => {
    it('is a description list pairing each label with its value', () => {
      const { container } = render(<ProjectMeta position="Designer" timeframe="2024" />);
      const dt = container.querySelector('dt');
      expect(dt?.nextElementSibling?.tagName).toBe('DD');
      expect(dt?.nextElementSibling).toHaveTextContent('Designer');
    });

    it('lists tools', () => {
      render(<ProjectMeta position="Designer" timeframe="2024" tools={['Figma', 'React']} />);
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <ProjectMeta position="Designer" timeframe="2024" tools={['Figma']} outcome="Shipped" />,
      );
      await expectNoAxeViolations(container);
    });
  });
});
