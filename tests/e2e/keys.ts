import type { Page, PlaywrightWorkerOptions } from '@playwright/test';

type BrowserName = PlaywrightWorkerOptions['browserName'];

/**
 * WebKit, like Safari's default setting, only Tabs between form controls; on macOS and Linux
 * Option/Alt+Tab reaches links too. Use this for "the next focus stop" in keyboard tests.
 */
export function tabKey(browserName: BrowserName): string {
  return browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
}

export const NO_LINK_TABBING =
  'This WebKit build cannot keyboard-focus links at all (seen on Windows). Link tabbing is ' +
  'covered by Chromium and Firefox here, and by the manual Safari + VoiceOver pass (BRIEF.md 12.6).';

/**
 * Probes whether this engine can move keyboard focus to a link. Used to skip link-tabbing
 * tests ONLY where the browser itself can't do it, never to get a failing test green.
 */
export async function canTabToLinks(page: Page, browserName: BrowserName): Promise<boolean> {
  if (browserName !== 'webkit') return true;
  const probe = await page.context().newPage();
  try {
    await probe.setContent('<a href="#probe">probe</a>');
    await probe.keyboard.press(tabKey(browserName));
    return await probe.evaluate(() => document.activeElement?.tagName === 'A');
  } finally {
    await probe.close();
  }
}
