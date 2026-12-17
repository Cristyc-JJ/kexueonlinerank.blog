import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kexueonlinerank.blog',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      xslURL: '/sitemap.xsl',
      filter: (page) => {
        // 严格排除 404 与 noindex/robots屏蔽的 /search/ 页面，避免 GSC/Bing 报错
        if (page.includes('/404') || page.endsWith('/search/')) return false;
        return true;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
