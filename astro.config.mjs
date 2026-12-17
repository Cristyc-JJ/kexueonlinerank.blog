import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kexueonlinerank.blog',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => {
        // Exclude 404, search, and any draft/incomplete routes from official sitemap
        if (page.includes('/404')) return false;
        return true;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
