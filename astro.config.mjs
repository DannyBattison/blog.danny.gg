import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blog.danny.gg',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'tokyo-night' },
  },
});
