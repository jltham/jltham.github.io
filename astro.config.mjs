// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jltham.github.io',
  // Ship HTML and CSS only. Nothing on this site needs client-side JS.
  build: { inlineStylesheets: 'always' },
});
