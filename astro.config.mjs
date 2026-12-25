import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://whimsykriz.online',
  integrations: [sitemap({ filter: (page) => !/\/(unsubscribe|confirm)\/$/.test(page) })],
});
