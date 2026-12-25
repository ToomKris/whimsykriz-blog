import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://whimsykriz.online',
  integrations: [sitemap({ filter: (page) => !page.includes('/unsubscribe/') })],
});
