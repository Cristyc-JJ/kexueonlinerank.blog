import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const research = (await getCollection('research')).filter((p) => p.data.status === 'published');
  const guides = (await getCollection('guides')).filter((p) => p.data.status === 'published');

  const items = [
    ...research.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/research/${post.id}/`,
    })),
    ...guides.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/guides/${post.id}/`,
    })),
  ];

  return rss({
    title: '科学上网榜｜深度研究与榜单更新',
    description: '独立中文科学上网排行榜、产品比较及机场选购决策平台。',
    site: context.site ?? 'https://kexueonlinerank.blog',
    items,
  });
}
