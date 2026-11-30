import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { unsafeMotion } from '../../../../tests/utils/css';
import { Stagger } from '.';

const renderList = (layout?: 'stack' | 'grid', as?: 'ul' | 'ol') =>
  render(
    <Stagger layout={layout} as={as}>
      <li>One</li>
      <li>Two</li>
      <li>Three</li>
    </Stagger>,
  );

describe('Stagger', () => {
  describe('variants', () => {
    it.each(['stack', 'grid'] as const)('layout %s', (layout) => {
      renderList(layout);
      expect(screen.getByRole('list')).toHaveClass(layout);
    });
  });

  describe('roles and names', () => {
    it('is a real list with every item present and visible', () => {
      renderList(undefined, 'ol');
      expect(screen.getByRole('list').tagName).toBe('OL');
      screen.getAllByRole('listitem').forEach((li) => expect(li).toBeVisible());
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderList();
      await expectNoAxeViolations(container);
    });
  });

  describe('reduced motion', () => {
    it('only animates inside prefers-reduced-motion: no-preference', () => {
      expect(unsafeMotion('src/components/motion/Stagger/Stagger.module.css')).toEqual([]);
    });
  });
});
