import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { formatYearMonth, Timeline, type TimelineEntry } from '.';

const items: TimelineEntry[] = [
  { title: 'Lead designer', organisation: 'Org A', start: '2023-02' },
  { title: 'Designer', start: '2019-06', end: '2023-01', summary: <p>Did things.</p> },
];

describe('Timeline', () => {
  describe('variants', () => {
    it('says Present for a current role and shows both dates otherwise', () => {
      render(<Timeline items={items} />);
      const [current, past] = screen.getAllByRole('listitem');
      expect(current).toHaveTextContent('to Present');
      expect(past).toHaveTextContent(
        `${formatYearMonth('2019-06')} to ${formatYearMonth('2023-01')}`,
      );
    });

    it('formats year-months in NZ English', () => {
      expect(formatYearMonth('2023-02')).toMatch(/Feb.*2023/);
    });
  });

  describe('roles and names', () => {
    it('is an ordered list with a heading per role and machine-readable dates', () => {
      const { container } = render(<Timeline items={items} headingLevel={3} />);
      expect(screen.getByRole('list').tagName).toBe('OL');
      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
      expect(container.querySelector('time[datetime="2019-06"]')).toBeInTheDocument();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Timeline items={items} />);
      await expectNoAxeViolations(container);
    });
  });

  it('shows a plain year as just the year', () => {
    expect(formatYearMonth('2018')).toBe('2018');
  });
});
