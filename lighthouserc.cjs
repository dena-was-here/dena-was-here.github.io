// Lighthouse CI budgets (BRIEF.md section 12.2). Mobile preset (Lighthouse default).
// The whole site is noindex and robots.txt turns all crawlers away (Dena, 2026-11-23), so the
// crawlability audit is off and the SEO score is only a warning; everything else still counts.
// Keep the URL list in step with tests/e2e/routes.ts.
const { chromium } = require('@playwright/test');

module.exports = {
  ci: {
    collect: {
      staticDistDir: './build/client',
      // Home (with the case study covers), the work list, the CV (the page with the most
      // script) and the case study with the most images, so each kind of page is held to the
      // budgets.
      url: [
        'http://localhost/',
        'http://localhost/work/',
        'http://localhost/cv/',
        'http://localhost/work/numerik/',
      ],
      numberOfRuns: 3,
      chromePath: process.env.CHROME_PATH || chromium.executablePath(),
      settings: { chromeFlags: '--headless=new --no-sandbox' },
    },
    assert: {
      // Temporary exception (Dena, 2026-11-30; VALIDATION-NOTES.md): on the Numerik case
      // study, LCP and the performance score warn instead of failing. Lantern's simulated LCP
      // there swings between about 1.7 and 2.8 s run to run (observed LCP is ~0.2 s). Same
      // limits; every other page and check still fails the build. Remove once it passes.
      assertMatrix: [
        {
          matchingUrlPattern: '^(?!.*/work/numerik/).*$',
          assertions: {
            'categories:accessibility': ['error', { minScore: 1 }],
            'categories:performance': ['error', { minScore: 0.95 }],
            'categories:best-practices': ['error', { minScore: 0.95 }],
            'categories:seo': ['warn', { minScore: 0.9 }],
            'is-crawlable': 'off',
            'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
            'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
          },
        },
        {
          matchingUrlPattern: '/work/numerik/',
          assertions: {
            'categories:accessibility': ['error', { minScore: 1 }],
            'categories:performance': ['warn', { minScore: 0.95 }],
            'categories:best-practices': ['error', { minScore: 0.95 }],
            'categories:seo': ['warn', { minScore: 0.9 }],
            'is-crawlable': 'off',
            'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
            'largest-contentful-paint': ['warn', { maxNumericValue: 2500 }],
          },
        },
      ],
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci' },
  },
};
