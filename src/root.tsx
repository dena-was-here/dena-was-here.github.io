import { useEffect, type ReactNode } from 'react';
import { Links, Meta, Scripts, ScrollRestoration, useLocation, useOutlet } from 'react-router';

// Global CSS first, so layers.css fixes the cascade order before any module CSS.
import './styles/index.css';
import '@fontsource-variable/inter-tight';
// The Latin file covers every page's text. Preloading it means the giant wordmark paints
// in Inter Tight straight away instead of reflowing on a font swap (CLS and LCP).
import interTightLatin from '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?url';

import { RouteAnnouncer } from './components/layout/RouteAnnouncer';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { PageTransition } from './components/motion/PageTransition';
import { SkipLink } from './components/ui/SkipLink';
import { site } from './content/site';
import { printConsoleNote } from './lib/consoleNote';

const navItems = site.nav.map((item) => ({ ...item }));

export function Layout({ children }: { children: ReactNode }) {
  return (
    // data-js is set before first paint (script below), so the work canvas doesn't flash the
    // list layout first; React doesn't own that attribute.
    <html lang="en-NZ" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* No page is indexed, for bots that ignore robots.txt too (Dena, 2026-11-23). */}
        <meta name="robots" content="noindex, nofollow" />
        <Meta />
        {/* Cascade layer order, declared before any stylesheet so it always wins
            (the bundled CSS file doesn't guarantee layers.css comes first). */}
        <style>{'@layer reset, tokens, base, layout, components, utilities, overrides;'}</style>
        <script>{'document.documentElement.dataset.js=1'}</script>
        <link
          rel="preload"
          href={interTightLatin}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Dena's pixel mark. favicon.ico is for anything that asks for it by name. */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <Links />
      </head>
      <body>
        <SkipLink targetId="main">{site.ui.skipLink}</SkipLink>
        <SiteHeader
          siteName={site.name}
          homeSuffix={site.ui.homeSuffix}
          navLabel={site.ui.mainNav}
          navItems={navItems}
          menuLabel={site.ui.menu}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter
          siteName={site.name}
          location={site.location}
          title={site.getInTouch.title}
          body={site.getInTouch.body}
          email={site.contact.email}
          copyEmailLabel={site.ui.copyEmail}
          phone={site.contact.phone}
          copyPhoneLabel={site.ui.copyPhone}
          copiedLabel={site.ui.copied}
          copyFailedLabel={site.ui.copyFailed}
          phoneHref={site.contact.phoneHref}
          linkedin={site.contact.linkedin}
          linkedinLabel={site.ui.linkedin}
          contactId="contact"
          guideHref="/kit"
          guideLabel={site.ui.peekBehindPixels}
        />
        <RouteAnnouncer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  useEffect(() => {
    printConsoleNote(
      site.consoleNote,
      new URL('/kit', window.location.href).href,
      site.contact.email,
    );
  }, []);
  return (
    <PageTransition transitionKey={pathname} name="site">
      {outlet}
    </PageTransition>
  );
}
