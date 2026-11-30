import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { EducationItem } from '.';

describe('EducationItem', () => {
  describe('variants', () => {
    it('renders qualification only', () => {
      const { container } = render(<EducationItem qualification="Diploma of Web Development" />);
      expect(container.querySelector('p')).toBeNull();
    });

    it('renders institution and year', () => {
      const { container } = render(
        <EducationItem qualification="Diploma" institution="Polytech" year="2010" />,
      );
      expect(container.querySelector('p')).toHaveTextContent('Polytech, 2010');
      expect(container.querySelector('time[datetime="2010"]')).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('the qualification is a heading', () => {
      render(<EducationItem qualification="Diploma" headingLevel={4} />);
      expect(screen.getByRole('heading', { level: 4, name: 'Diploma' })).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<EducationItem qualification="Diploma" year="2010" />);
      await expectNoAxeViolations(container);
    });
  });

  it('marks up both ends of a year range as times', () => {
    const { container } = render(
      <EducationItem qualification="Diploma" institution="College" year="2001-2002" />,
    );
    const times = [...container.querySelectorAll('time')].map((t) => t.getAttribute('datetime'));
    expect(times).toEqual(['2001', '2002']);
  });
});
