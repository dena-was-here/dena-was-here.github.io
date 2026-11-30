import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { setReducedMotion } from '../../../../tests/utils/reducedMotion';
import { PageCorner } from '.';

const art = <span data-pixels="" data-testid="art" />;

describe('PageCorner', () => {
  describe('variants', () => {
    it('holds whatever decoration it is given', () => {
      render(<PageCorner>{art}</PageCorner>);
      expect(screen.getByTestId('art').closest('[data-page-corner]')).toHaveClass('corner');
    });

    it('is plain art without a play label', () => {
      render(<PageCorner>{art}</PageCorner>);
      expect(screen.queryByRole('button')).toBeNull();
    });
  });

  describe('roles and names', () => {
    it('hides the pixels from assistive tech', () => {
      render(<PageCorner playLabel="Play with the pixels">{art}</PageCorner>);
      expect(screen.getByTestId('art').parentElement).toHaveAttribute('aria-hidden', 'true');
    });

    it('offers a named button for the easter egg', () => {
      render(<PageCorner playLabel="Play with the pixels">{art}</PageCorner>);
      expect(screen.getByRole('button', { name: 'Play with the pixels' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('reaches the button with Tab and plays with Enter', async () => {
      setReducedMotion(true);
      const user = userEvent.setup();
      render(<PageCorner playLabel="Play with the pixels">{art}</PageCorner>);
      await user.tab();
      expect(screen.getByRole('button', { name: 'Play with the pixels' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(screen.getByTestId('art').closest('[data-page-corner]')).toHaveAttribute(
        'data-state',
        'calm',
      );
    });
  });

  describe('reduced motion', () => {
    it('dims and comes back instead of playing', () => {
      vi.useFakeTimers();
      setReducedMotion(true);
      render(<PageCorner playLabel="Play with the pixels">{art}</PageCorner>);
      const corner = screen.getByTestId('art').closest('[data-page-corner]');
      fireEvent.click(screen.getByTestId('art'));
      expect(corner).toHaveAttribute('data-state', 'calm');
      expect(corner?.querySelector('canvas')).toBeNull();
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(corner).not.toHaveAttribute('data-state');
      vi.useRealTimers();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<PageCorner playLabel="Play with the pixels">{art}</PageCorner>);
      await expectNoAxeViolations(container);
    });
  });
});
