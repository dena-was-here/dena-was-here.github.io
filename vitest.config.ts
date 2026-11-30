import { defineConfig } from 'vitest/config';

// Separate from vite.config.ts so the React Router plugin doesn't run under test.
export default defineConfig({
  // Same as the site: `.life-canvas` in CSS is `styles.lifeCanvas` in code.
  css: { modules: { localsConvention: 'camelCase' } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'],
    exclude: ['tests/e2e/**', 'tests/fixtures/**', 'node_modules/**'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    // The guardrail meta-tests boot ESLint and Stylelint, which is slow on a cold cache.
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
