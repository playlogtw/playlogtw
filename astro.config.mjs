import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { platforms } from './src/data/platforms.ts';

const lastmodByPath = new Map(
  platforms
    .filter((p) => !p.isExample)
    .map((p) => [`/review/zh-TW/${p.slug}/`, p.updatedAt]),
);

export default defineConfig({
  site: 'https://playlogtw.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('example-'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = lastmodByPath.get(path);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  build: { format: 'directory' },
});
