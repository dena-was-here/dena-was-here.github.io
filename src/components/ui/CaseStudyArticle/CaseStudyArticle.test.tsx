import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { CaseStudyArticle } from '.';

describe('CaseStudyArticle', () => {
  describe('variants', () => {
    it('sets the accent custom property on the article', () => {
      render(<CaseStudyArticle accent="oklch(50% 0.1 200deg)">Body</CaseStudyArticle>);
      expect(screen.getByRole('article').style.getPropertyValue('--color-accent')).toBe(
        'oklch(50% 0.1 200deg)',
      );
    });
  });

  describe('roles and names', () => {
    it('is an article containing its children', () => {
      render(<CaseStudyArticle accent="red">Body</CaseStudyArticle>);
      expect(screen.getByRole('article')).toHaveTextContent('Body');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(
        <CaseStudyArticle accent="oklch(50% 0.1 200deg)">
          <h1>Title</h1>
        </CaseStudyArticle>,
      );
      await expectNoAxeViolations(container);
    });
  });
});
