import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { SkillGroup } from '.';

const skills = ['CSS', 'HTML', 'React'];

describe('SkillGroup', () => {
  describe('variants', () => {
    it.each(['tags', 'pixels'] as const)('%s display lists every skill', (display) => {
      render(<SkillGroup title="Expertise" skills={skills} display={display} />);
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });
  });

  describe('roles and names', () => {
    it('has a level 3 heading and a list', () => {
      render(<SkillGroup title="Expertise" skills={skills} />);
      expect(screen.getByRole('heading', { level: 3, name: 'Expertise' })).toBeInTheDocument();
      expect(screen.getByRole('list')).toBeInTheDocument();
    });
  });

  describe('without a title', () => {
    it('renders just the list when the parent names it', () => {
      render(<SkillGroup skills={skills} />);
      expect(screen.queryByRole('heading')).toBeNull();
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<SkillGroup title="Expertise" skills={skills} />);
      await expectNoAxeViolations(container);
    });
  });
});
