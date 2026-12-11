// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in your hosting environment (e.g. https://www.focusforwardsolutions.in)
// so canonical URLs, Open Graph tags and the sitemap point at the live domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://focusforwardsolutions.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
