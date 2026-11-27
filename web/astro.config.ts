import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField, fontProviders } from 'astro/config';
import process from 'node:process';
import { contentGuard } from './integrations/content-guard.mjs';

const latin: [string, ...string[]] = [
  'U+0000-00FF',
  'U+0131',
  'U+0152-0153',
  'U+02BB-02BC',
  'U+02C6',
  'U+02DA',
  'U+02DC',
  'U+0304',
  'U+0308',
  'U+0329',
  'U+2000-206F',
  'U+20AC',
  'U+2122',
  'U+2191',
  'U+2193',
  'U+2212',
  'U+2215',
  'U+FEFF',
  'U+FFFD',
];

// Static output with no adapter. See docs/decisions/0003.
export default defineConfig({
  output: 'static',
  // Needed for canonical, sharing and sitemap addresses.
  ...(process.env['PUBLIC_SITE_URL']
    ? { site: process.env['PUBLIC_SITE_URL'] }
    : {}),
  integrations: [contentGuard()],
  env: {
    schema: {
      PUBLIC_SANITY_PROJECT_ID: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
      PUBLIC_SANITY_DATASET: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
      SANITY_API_READ_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      PUBLIC_ALLOW_INDEXING: envField.boolean({
        context: 'server',
        access: 'public',
        default: false,
      }),
      SANITY_PREVIEW: envField.boolean({
        context: 'server',
        access: 'public',
        default: false,
      }),
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-plus-jakarta',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
            ],
            weight: '200 800',
            style: 'normal',
            display: 'swap',
            unicodeRange: latin,
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      fallbacks: ['serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2',
            ],
            weight: '400 900',
            style: 'italic',
            display: 'swap',
            unicodeRange: latin,
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
