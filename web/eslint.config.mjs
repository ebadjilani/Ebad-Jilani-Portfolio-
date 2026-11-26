import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist/', '.astro/', 'src/lib/sanity/types.generated.ts']),
  js.configs.recommended,
  tseslint.configs.strict,
  astro.configs.recommended,
  {
    // Production source must never depend on development-only pages.
    files: ['src/**/*.{astro,ts,js,mjs}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/dev', '**/dev/**'],
              message: 'dev/ is for development-only pages.',
            },
          ],
        },
      ],
    },
  },
);
