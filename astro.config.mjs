// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://svenrohr.github.io/svenrohr-fotografie/
// Sobald die eigene Domain (svenrohr-fotografie.ch) auf GitHub Pages zeigt:
//   site: 'https://www.svenrohr-fotografie.ch', base: '/'  und public/CNAME anlegen.
export default defineConfig({
  site: 'https://svenrohr.github.io',
  base: '/svenrohr-fotografie',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !/(impressum|datenschutz|404)/.test(p) })],
});
