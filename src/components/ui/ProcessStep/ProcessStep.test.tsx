import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { ProcessStep, ProcessSteps } from '.';

const renderSteps = () =>
  render(
    <ProcessSteps>
      <ProcessStep title="Listen">
        <p>One</p>
      </ProcessStep>
      <ProcessStep title="Ship">
        <p>Two</p>
      </ProcessStep>
    </ProcessSteps>,
  );

describe('ProcessStep', () => {
  describe('variants', () => {
    it('titles each step with an h3', () => {
      renderSteps();
      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    });
  });

  describe('roles and names', () => {
    it('is an ordered list of steps in order', () => {
      renderSteps();
      expect(screen.getByRole('list').tagName).toBe('OL');
      expect(
        screen.getAllByRole('listitem').map((li) => li.querySelector('h3')?.textContent),
      ).toEqual(['Listen', 'Ship']);
    });
  });

  it('can carry on the numbering from an earlier list', () => {
    render(
      <ProcessSteps start={2}>
        <ProcessStep title="Ship">
          <p>Two</p>
        </ProcessStep>
      </ProcessSteps>,
    );
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('start', '2');
    expect(list.style.getPropertyValue('--start')).toBe('1');
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderSteps();
      await expectNoAxeViolations(container);
    });
  });
});
