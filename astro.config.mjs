// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.townoracle.ai',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
