// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://guiademogi.com.br',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
