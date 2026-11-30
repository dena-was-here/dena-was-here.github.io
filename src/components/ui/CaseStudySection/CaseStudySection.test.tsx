import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { CaseStudySection } from '.';

describe('CaseStudySection', () => {
  describe('variants', () => {
    it('sets its story in a prose column', () => {
      render(
        <CaseStudySection title="Decisions">
          <p>Prose</p>
        </CaseStudySection>,
      );
      expect(screen.getByText('Prose').parentElement).toHaveClass('prose');
    });
  });

  describe('roles and names', () => {
    it('is a region named by an h2 by default', () => {
      render(
        <CaseStudySection title="Context">
          <p>Prose</p>
        </CaseStudySection>,
      );
      expect(screen.getByRole('region', { name: 'Context' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: 'Context' })).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <CaseStudySection title="Context" eyebrow="01">
          <p>Prose</p>
        </CaseStudySection>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
