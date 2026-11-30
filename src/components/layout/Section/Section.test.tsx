import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Section } from '.';

describe('Section', () => {
  describe('variants', () => {
    it.each(['none', 'compact', 'roomy'] as const)('spacing %s', (spacing) => {
      render(
        <Section title="Work" spacing={spacing}>
          <p>Body</p>
        </Section>,
      );
      expect(screen.getByRole('region', { name: 'Work' })).toHaveClass(`spacing-${spacing}`);
    });

    it('renders an eyebrow', () => {
      render(
        <Section title="Work" eyebrow="Selected">
          <p>Body</p>
        </Section>,
      );
      expect(screen.getByText('Selected')).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('is a region named by its heading, at the given level', () => {
      render(
        <Section title="Work" headingLevel={3}>
          <p>Body</p>
        </Section>,
      );
      expect(screen.getByRole('region', { name: 'Work' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 3, name: 'Work' })).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <Section title="Work">
          <p>Body</p>
        </Section>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
