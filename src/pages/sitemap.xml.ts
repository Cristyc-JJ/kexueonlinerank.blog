import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS } from '@/data/brands';
import { RANKING_TOPICS } from '@/data/rankings';
import { TOOLS_NAV } from '@/data/navigation';

export const GET: APIRoute = async () => {
  const site = 'https://kexueonlinerank.blog';
  const research = (await getCollection('research')).filter((p) => p.data.status === 'published');
  const guides = (await getCollection('guides')).filter((p) => p.data.status === 'published');

  const staticPaths = [
    '/',
    '/annual/',
    '/rankings/',
    '/brands/',
    '/plans/',
    '/research/',
    '/guides/',
    '/tools/',
    '/methodology/',
    '/faq/',
    '/changelog/',
    '/sitemap/',
    '/about/',
    '/privacy/',
    '/terms/',
    '/disclaimer/',
    '/corrections/',
  ];

  const allPaths = [
    ...staticPaths,
    ...RANKING_TOPICS.map((r) => `/rankings/${r.slug}/`),
    ...BRANDS.map((b) => `/brands/${b.slug}/`),
    ...TOOLS_NAV.map((t) => t.href),
    ...research.map((p) => `/research/${p.id}/`),
    ...guides.map((p) => `/guides/${p.id}/`),
  ];

  const uniquePaths = Array.from(new Set(allPaths));
  const urlsXml = uniquePaths
    .map((p) => `  <url>\n    <loc>${site}${p}</loc>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
