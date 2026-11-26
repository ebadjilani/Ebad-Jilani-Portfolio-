import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Static output with no adapter. See docs/decisions/0003.
export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
