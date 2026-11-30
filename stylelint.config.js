// Stylelint config. Enforces BRIEF.md section 3 "Modern CSS standards", section 5 (liquid
// layout) and "tokens only". Every rule here is covered by a meta-test in
// tests/guardrails.test.ts: loosen one and that test fails.

/** Files allowed to contain raw design values. */
const TOKEN_FILES = ['src/styles/tokens.css'];

/** Files allowed to use !important (deliberate a11y overrides only). */
const IMPORTANT_ALLOWLIST = ['src/styles/overrides.css'];

/** Properties that animate layout and must never be transitioned. */
const LAYOUT_PROPS = '(width|height|top|left|right|bottom|margin|padding|inset|all)';

export default {
  extends: ['stylelint-config-standard'],
  plugins: [
    'stylelint-declaration-strict-value',
    'stylelint-plugin-logical-css',
    'stylelint-no-unsupported-browser-features',
    '@double-great/stylelint-a11y',
    'stylelint-value-no-unknown-custom-properties',
  ],
  rules: {
    // ---- Naming -----------------------------------------------------------
    // Every class is lowercase kebab-case (Dena, 2026-11-24). Code still reads it as
    // styles.fooBar: CSS Modules turns .foo-bar into fooBar (localsConvention: 'camelCase').
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*$',
      { message: 'Class names are lowercase kebab-case, like .inline-nav.' },
    ],
    // Allows Utopia-style negative steps such as --step--1.
    // Token files group related properties with blank lines.
    'custom-property-empty-line-before': null,
    'custom-property-pattern': '^[a-z][a-z0-9]*(-{1,2}[a-z0-9]+)*$',

    // ---- Flat, low specificity -------------------------------------------
    'selector-max-id': 0,
    'selector-max-specificity': '0,3,0',
    'selector-max-compound-selectors': 3,
    'max-nesting-depth': 3,
    'declaration-no-important': true,

    // ---- Tokens only ------------------------------------------------------
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': [
      [
        'rgb',
        'rgba',
        'hsl',
        'hsla',
        'hwb',
        'lab',
        'lch',
        'oklab',
        'oklch',
        'color',
        'cubic-bezier',
        'steps',
      ],
      { message: 'Raw colour or easing function. Use a token from src/styles/tokens.css.' },
    ],
    // rem, s, ms and vw/vh only live in tokens. px only for hairline borders and outlines.
    'unit-allowed-list': [
      ['%', 'fr', 'deg', 'turn', 'em', 'ch', 'cqi', 'cqb', 'svh', 'dvh', 'lvh', 'svi', 'dvi', 'x'],
      {
        ignoreProperties: {
          px: [
            '/^border(-.*)?-width$/',
            '/^border(-(block|inline)(-(start|end))?)?$/',
            '/^outline(-width|-offset)?$/',
          ],
        },
      },
    ],
    'scale-unlimited/declaration-strict-value': [
      [
        '/color$/',
        'fill',
        'stroke',
        'font-size',
        'font-family',
        'font-weight',
        'line-height',
        'border-radius',
        'box-shadow',
        'z-index',
        '/^transition-(duration|delay|timing-function)$/',
        '/^animation-(duration|delay|timing-function)$/',
      ],
      {
        ignoreValues: [
          'currentcolor',
          'transparent',
          'inherit',
          'initial',
          'unset',
          'revert',
          'revert-layer',
          'none',
          'normal',
          '0',
          '1',
          '/^Canvas|CanvasText|Highlight|HighlightText|LinkText|ButtonText|ButtonFace|GrayText|AccentColor|AccentColorText|VisitedText|Field|FieldText|Mark|MarkText$/',
        ],
        disableFix: true,
        message: 'Expected a token (var(--…)) for "${property}" (BRIEF.md: tokens only).',
      },
    ],
    'csstools/value-no-unknown-custom-properties': [true, { importFrom: TOKEN_FILES }],
    // Tokens can't be used inside @container conditions, so those use em (allowed above).

    // ---- Mobile first and liquid -----------------------------------------
    // No width or height breakpoints. If one is ever unavoidable, add a token, justify it
    // in a comment, and allow that single value with media-feature-name-value-allowed-list.
    'media-feature-name-disallowed-list': [
      ['/^max-/', '/^min-(width|height)$/', 'width', 'height', '/device/'],
      {
        message:
          'Width/height media queries are banned. Use intrinsic layout or container queries.',
      },
    ],
    'unit-disallowed-list': [['vh', 'vw'], { message: 'Use svh/dvh (or vi in tokens).' }],

    // ---- Motion, and no hard corners --------------------------------------
    'declaration-property-value-disallowed-list': [
      {
        '/^transition(-property)?$/': [`/(^|[\\s,])${LAYOUT_PROPS}(?=[\\s,]|$)/`],
        'will-change': [`/(^|[\\s,])${LAYOUT_PROPS}(?=[\\s,]|$)/`],
        '/^border(-[a-z]+)*-radius$/': ['/^0[a-z%]*$/'],
      },
      {
        message:
          'Animate transform and opacity, not layout properties (BRIEF.md section 7). No hard corners: never a zero radius (section 8).',
      },
    ],

    // ---- Logical properties ----------------------------------------------
    'logical-css/require-logical-properties': true,
    'logical-css/require-logical-keywords': true,

    // ---- Browser support --------------------------------------------------
    'plugin/no-unsupported-browser-features': [
      true,
      {
        ignorePartialSupport: true,
        // Newly available features we only use behind @supports or as harmless enhancement.
        ignore: ['css-nesting', 'css-cascade-layers', 'css-container-queries', 'css-has'],
      },
    ],

    // ---- CSS accessibility ------------------------------------------------
    'a11y/media-prefers-reduced-motion': true,
    'a11y/no-outline-none': true,
    'a11y/selector-pseudo-class-focus': true,
    'a11y/no-obsolete-element': true,
    'a11y/no-text-align-justify': true,
    'a11y/content-property-no-static-value': true,
  },
  overrides: [
    {
      files: TOKEN_FILES,
      rules: {
        'function-disallowed-list': null,
        'unit-allowed-list': null,
        'unit-disallowed-list': [['vh', 'vw'], { message: 'Use vi/svh/dvh.' }],
        'scale-unlimited/declaration-strict-value': null,
      },
    },
    {
      files: IMPORTANT_ALLOWLIST,
      rules: { 'declaration-no-important': null },
    },
  ],
};
