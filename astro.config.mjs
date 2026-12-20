import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rishabh-personal.vercel.app',
  output: 'static',
  integrations: [sitemap({ filter: (page) => new URL(page).pathname !== '/project/' })],
});
