import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { SiteFooter, type SiteFooterProps } from '.';

const base: SiteFooterProps = {
  siteName: 'Dena Emanuel',
  location: 'New Zealand',
  title: 'Get in touch',
  body: 'Say hello.',
  copyEmailLabel: 'Copy email address',
  copyPhoneLabel: 'Copy phone number',
  copiedLabel: 'Copied',
  copyFailedLabel: "Couldn't copy",
  linkedinLabel: 'LinkedIn',
};

const renderFooter = (extra: Partial<SiteFooterProps> = {}) =>
  render(
    <MemoryRouter>
      <SiteFooter {...base} {...extra} />
    </MemoryRouter>,
  );

describe('SiteFooter', () => {
  describe('variants', () => {
    it('leaves contact links out when there are no values, and has no CV button', () => {
      renderFooter();
      expect(screen.queryAllByRole('link')).toHaveLength(0);
    });

    it('with guideHref, the corner pixels are a link to the guide, named by the hint', () => {
      renderFooter({ guideHref: '/kit', guideLabel: 'Peek behind the pixels' });
      expect(screen.getByRole('link', { name: 'Peek behind the pixels' })).toHaveAttribute(
        'href',
        '/kit',
      );
    });

    it('renders email, phone and LinkedIn when given', () => {
      renderFooter({
        email: 'a@b.nz',
        phone: '021 000 0000',
        phoneHref: 'tel:+64210000000',
        linkedin: 'https://www.linkedin.com/in/example',
      });
      expect(screen.getByRole('link', { name: 'a@b.nz' })).toHaveAttribute('href', 'mailto:a@b.nz');
      expect(screen.getByRole('link', { name: '021 000 0000' })).toHaveAttribute(
        'href',
        'tel:+64210000000',
      );
      expect(screen.getByRole('button', { name: 'Copy email address' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Copy phone number' })).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: 'LinkedIn (opens in a new tab)' }),
      ).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('is the contentinfo landmark, without repeating the site navigation', () => {
      renderFooter();
      expect(screen.getByRole('contentinfo')).toHaveTextContent('Dena Emanuel, New Zealand');
      expect(screen.queryByRole('navigation')).toBeNull();
    });

    it('puts its pixels in the corner, hidden from assistive tech', () => {
      const { container } = renderFooter();
      const pixels = container.querySelector('[data-pixels]');
      expect(pixels).toHaveAttribute('aria-hidden', 'true');
      expect(pixels?.parentElement).toHaveClass('art');
      expect(pixels?.parentElement?.parentElement?.tagName).toBe('FOOTER');
    });

    it('holds a "Get in touch" region with an h2 and the line', () => {
      renderFooter();
      const region = screen.getByRole('region', { name: 'Get in touch' });
      expect(within(region).getByRole('heading', { level: 2 })).toBeInTheDocument();
      expect(within(region).getByText('Say hello.')).toBeInTheDocument();
    });
  });

  // keyboard: only plain links, covered by Link/Nav tests and the e2e keyboard suite.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderFooter({ email: 'a@b.nz' });
      await expectNoAxeViolations(container);
    });
  });
});
