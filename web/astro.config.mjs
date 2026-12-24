import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://krwg.karawangdev.com',
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
