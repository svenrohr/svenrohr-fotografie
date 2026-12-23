// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domain-Umzug: auf `true` stellen, sobald www.svenrohr-fotografie.ch auf GitHub Pages zeigt.
// Anleitung: README.md
const OWN_DOMAIN = false;

const base = OWN_DOMAIN ? '/' : '/svenrohr-fotografie';

export default defineConfig({
  site: OWN_DOMAIN ? 'https://www.svenrohr-fotografie.ch' : 'https://svenrohr.github.io',
  base,
  trailingSlash: 'always',
  // Alte Squarespace-Adresse (Kopie der Startseite)
  redirects: { '/sereno-sofia-parazi-photography': OWN_DOMAIN ? '/' : `${base}/` },
  integrations: [sitemap({ filter: (p) => !/(impressum|datenschutz|404|sereno)/.test(p) })],
});
