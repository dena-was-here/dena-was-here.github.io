/**
 * SiteFooter: the "get in touch" sign-off on every page (email, phone and LinkedIn, with
 * pixels beside it), then the small print. It replaced the Contact page (2026-11-19).
 * No second copy of the site navigation, and no CV button: the header is sticky, so the
 * Main nav (with CV) is always at hand (Dena, 2026-11-22).
 *
 * A11y notes:
 * - A top-level <footer> (contentinfo landmark) holding a named region ("Get in touch", h2).
 * - Contact links only render when there's a real value: no dead or placeholder links.
 * - Email and phone are shown as text links (mailto:, tel:; same tab), each with a copy
 *   button (CopyValue), so they can be read, clicked or copied (Dena, 2026-11-22).
 * - LinkedIn is external (new tab, and says so), a link styled as a button. Every control
 *   is a 44px target.
 * - The pixels are decoration (PixelCluster is aria-hidden). With `guideHref` they're also
 *   an easter egg: a link to the design system guide, named by its hint text ("Peek behind
 *   the pixels"), which shows on hover and keyboard focus. A 44px+ target.
 * - They sit hard in the page's
 *   bottom-right corner, beside the words when there's room and under them when not, so
 *   pixels are always anchored to a corner, never floating (Dena, 2026-11-20).
 */
import { CopyValue } from '../../ui/CopyValue';
import { Link } from '../../ui/Link';
import { PixelCluster } from '../../ui/PixelCluster';
import { Text } from '../../ui/Text';
import { Cluster } from '../Cluster';
import { Container } from '../Container';
import { SignOff } from '../SignOff';
import { Stack } from '../Stack';
import styles from './SiteFooter.module.css';

export interface SiteFooterProps {
  siteName: string;
  location: string;
  title: string;
  body: string;
  email?: string | null;
  /** Name of the copy button beside the email address. */
  copyEmailLabel: string;
  phone?: string | null;
  copyPhoneLabel: string;
  copiedLabel: string;
  copyFailedLabel: string;
  /** tel: link in international format. */
  phoneHref?: string | null;
  linkedin?: string | null;
  linkedinLabel: string;
  /** id on "Get in touch", so the header's Contact link can jump to it. */
  contactId?: string;
  /** The easter egg: the corner pixels link here (the design system guide), with a hint
   *  that shows on hover and focus. Left out, the pixels are just decoration. */
  guideHref?: string;
  guideLabel?: string;
}

export function SiteFooter({
  siteName,
  location,
  title,
  body,
  email,
  copyEmailLabel,
  phone,
  copyPhoneLabel,
  copiedLabel,
  copyFailedLabel,
  phoneHref,
  linkedin,
  linkedinLabel,
  contactId,
  guideHref,
  guideLabel,
}: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <Container width="wide">
        <div className={styles.layout}>
          <Stack space="xl">
            <SignOff
              id={contactId}
              title={title}
              body={body}
              details={
                email || (phone && phoneHref) ? (
                  <Cluster>
                    {email ? (
                      <CopyValue
                        value={email}
                        href={`mailto:${email}`}
                        copyLabel={copyEmailLabel}
                        copiedLabel={copiedLabel}
                        failedLabel={copyFailedLabel}
                      />
                    ) : null}
                    {phone && phoneHref ? (
                      <CopyValue
                        value={phone}
                        href={phoneHref}
                        copyLabel={copyPhoneLabel}
                        copiedLabel={copiedLabel}
                        failedLabel={copyFailedLabel}
                      />
                    ) : null}
                  </Cluster>
                ) : null
              }
            >
              {linkedin ? (
                <Link href={linkedin} appearance="button-secondary">
                  {linkedinLabel}
                </Link>
              ) : null}
            </SignOff>
            <Text size="small" tone="muted">
              {siteName}, {location}
            </Text>
          </Stack>
        </div>
      </Container>
      <div className={styles.art}>
        {guideHref && guideLabel ? (
          <Link href={guideHref} appearance="block">
            {/* The link's name; shown as a hint while the pixels are hovered or focused. */}
            <span className={styles.guideHint}>{guideLabel}</span>
            <PixelCluster cols={8} rows={4} seed={9} size="m" anchor="bottom-end" />
          </Link>
        ) : (
          <PixelCluster cols={8} rows={4} seed={9} size="m" anchor="bottom-end" />
        )}
      </div>
    </footer>
  );
}
