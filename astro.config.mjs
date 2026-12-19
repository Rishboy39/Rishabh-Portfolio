import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rishabhportfolio-lac.vercel.app',
  output: 'static',
  integrations: [sitemap({ filter: (page) => new URL(page).pathname !== '/project/' })],
});
