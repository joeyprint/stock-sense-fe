import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

// In Tailwind 4 outline-none also switches off a later outline-2, so the focus ring never shows.
// Browsers already draw outlines only for :focus-visible: leave outline-none out.
const DEAD_FOCUS_RING = '/\\boutline-none\\b.*focus-visible:-?outline-/';
const deadFocusRingMessage =
  'Remove outline-none: it hides the focus-visible outline in Tailwind 4.';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: `Literal[value=${DEAD_FOCUS_RING}]`, message: deadFocusRingMessage },
        {
          selector: `TemplateElement[value.raw=${DEAD_FOCUS_RING}]`,
          message: deadFocusRingMessage,
        },
      ],
    },
  },
  // Formatting belongs to Prettier: turn off ESLint rules that would fight it.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
