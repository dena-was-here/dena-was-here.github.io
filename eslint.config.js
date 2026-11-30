// ESLint flat config. Enforces BRIEF.md sections 2, 4, 7 and 12.
// Every rule here is covered by a meta-test in tests/guardrails.test.ts:
// loosen one and that test fails.
import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Motion values must come from src/components/motion/tokens.ts (BRIEF.md section 7). */
const motionLiteralRules = [
  {
    selector:
      'Property[key.name=/^(duration|delay|stiffness|damping|mass|bounce|visualDuration|staggerChildren|delayChildren|repeatDelay)$/][value.type="Literal"]',
    message:
      'Motion timing literal. Use a token from src/components/motion/tokens.ts (BRIEF.md section 7).',
  },
  {
    selector: 'Property[key.name="ease"][value.type=/^(Literal|ArrayExpression)$/]',
    message: 'Easing literal. Use an ease token from src/components/motion/tokens.ts.',
  },
  {
    selector: 'JSXAttribute[name.name="style"] Property[value.type=/^(Literal|TemplateLiteral)$/]',
    message:
      'Raw value in an inline style. Inline styles may only pass tokens or data through custom properties.',
  },
];

/** Routes are composition only (BRIEF.md section 4, rule 4). */
const forbiddenRouteElements = [
  ['button', 'Button or IconButton'],
  ['a', 'Link or TextLink'],
  ['h1', 'Heading'],
  ['h2', 'Heading'],
  ['h3', 'Heading'],
  ['h4', 'Heading'],
  ['h5', 'Heading'],
  ['h6', 'Heading'],
  ['img', 'Image or Figure'],
  ['video', 'Video'],
  ['dialog', 'Dialog'],
  ['div', 'a layout primitive (Stack, Cluster, Grid, Container)'],
].map(([element, kit]) => ({
  element,
  message: `Use the kit's ${kit} instead of a raw <${element}> on a page (BRIEF.md section 4).`,
}));

export default tseslint.config(
  {
    ignores: [
      'build/',
      '.react-router/',
      'coverage/',
      'test-results/',
      'playwright-report/',
      '.lighthouseci/',
      'tests/fixtures/',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strict,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.strict,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'no-restricted-syntax': ['error', ...motionLiteralRules],
      // Prop types are covered by TypeScript.
      'react/prop-types': 'off',
    },
  },
  {
    // CommonJS config files (Lighthouse CI only reads CJS) legitimately use require().
    files: ['**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // The one place motion literals are allowed.
    files: ['src/components/motion/tokens.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    // Pages: composition only, and they import only from components, content, hooks and lib.
    files: ['src/routes/**/*.{ts,tsx}', 'tests/fixtures/routes/**/*.{ts,tsx}'],
    rules: {
      'react/forbid-elements': ['error', { forbid: forbiddenRouteElements }],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              // Any relative import except ./+types/* or ../(..)components|content|hooks|lib/*
              regex: '^(\\./(?!\\+types/)|(\\.\\./)+(?!components/|content/|hooks/|lib/|\\.\\./))',
              message:
                'Routes import only from components, content, hooks and lib (BRIEF.md section 12.2).',
            },
            {
              group: ['**/styles/**', '*.css'],
              message: 'Routes do not import styles. Missing a component or a token?',
            },
          ],
        },
      ],
    },
  },
);
