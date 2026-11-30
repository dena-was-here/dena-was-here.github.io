import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Stat } from '.';

describe('Stat', () => {
  describe('variants', () => {
    it('renders value and label', () => {
      render(<Stat value="38%" label="fewer tickets" />);
      expect(screen.getByText('38%')).toHaveClass('value');
      expect(screen.getByText('fewer tickets')).toHaveClass('label');
    });
  });

  describe('roles and names', () => {
    it('reads as one sentence', () => {
      render(<Stat value="38%" label="fewer tickets" />);
      expect(screen.getByText('38%').parentElement).toHaveTextContent('38% fewer tickets');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Stat value="38%" label="fewer tickets" />);
      await expectNoAxeViolations(container);
    });
  });
});
