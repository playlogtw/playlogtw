import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://playlogtw.com',
  // Exclude template/example pages (also noindex) from the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('example-') })],
  build: { format: 'directory' },
});
