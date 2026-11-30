/**
 * COMPONENT TEST TEMPLATE (BRIEF.md section 12.4)
 *
 * Copy this file to src/components/ui/<Name>/<Name>.test.tsx, swap the example component
 * for the real one, and keep the five describe blocks in this order. Delete a block only
 * if it can't apply (e.g. "keyboard" for a non-interactive component), and say why in a
 * one-line comment where it was.
 *
 * It runs as-is against a tiny inline example, so the helpers stay proven to work.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useReducedMotion } from 'motion/react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../utils/axe';
import { setReducedMotion } from '../utils/reducedMotion';

// ---- Replace with: import { Thing } from '.'; ---------------------------------------
type Variant = 'primary' | 'secondary';
function TemplateExample({ variant, onPress }: { variant: Variant; onPress: () => void }) {
  const reduced = useReducedMotion();
  return (
    <button
      type="button"
      data-variant={variant}
      data-motion={reduced ? 'reduced' : 'full'}
      onClick={onPress}
    >
      Save
    </button>
  );
}
// -------------------------------------------------------------------------------------

const variants: Variant[] = ['primary', 'secondary'];

describe('TemplateExample', () => {
  // 1. Every variant and prop combination renders.
  describe('variants', () => {
    it.each(variants)('renders the %s variant', (variant) => {
      render(<TemplateExample variant={variant} onPress={() => undefined} />);
      expect(screen.getByRole('button')).toHaveAttribute('data-variant', variant);
    });
  });

  // 2. Query by role and accessible name: this is what proves the semantics.
  describe('roles and names', () => {
    it('is a button named by its label', () => {
      render(<TemplateExample variant="primary" onPress={() => undefined} />);
      expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    });
  });

  // 3. Keyboard behaviour (interactive components only).
  describe('keyboard', () => {
    it('is reachable with Tab and activates with Enter and Space', async () => {
      const user = userEvent.setup();
      const onPress = vi.fn();
      render(<TemplateExample variant="primary" onPress={onPress} />);
      await user.tab();
      expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
      await user.keyboard('{Enter}');
      await user.keyboard(' ');
      expect(onPress).toHaveBeenCalledTimes(2);
    });
  });

  // 4. axe scan of each variant.
  describe('accessibility', () => {
    it.each(variants)('%s has no axe violations', async (variant) => {
      const { container } = render(<TemplateExample variant={variant} onPress={() => undefined} />);
      await expectNoAxeViolations(container);
    });
  });

  // 5. Reduced motion (animated components only).
  describe('reduced motion', () => {
    it('switches to the reduced-motion design when the user asks for it', () => {
      setReducedMotion(true);
      render(<TemplateExample variant="primary" onPress={() => undefined} />);
      expect(screen.getByRole('button')).toHaveAttribute('data-motion', 'reduced');
    });
  });

  // 6. The /kit example (src/components/ui/<Name>/<Name>.kit.tsx) is scanned by the
  //    Playwright suite automatically; check:kit fails if it's missing.
});
