import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Stat } from '../Stat';
import { Stats } from '.';

const renderIt = () =>
  render(
    <Stats>
      <Stat value="48" label="standalone components" />
      <Stat value="108" label="component sets" />
    </Stats>,
  );

describe('Stats', () => {
  describe('variants', () => {
    it('lays out each stat as its own card', () => {
      renderIt();
      expect(screen.getByText('48').parentElement).toHaveClass('stat');
      expect(screen.getByText('108').parentElement).toHaveClass('stat');
    });
  });

  describe('roles and names', () => {
    it('is a list with one item per stat', () => {
      renderIt();
      expect(screen.getByRole('list')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderIt();
      await expectNoAxeViolations(container);
    });
  });
});
