import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const researchArticleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum([
    '核心支柱',
    '分类榜单研究',
    '品牌深度档案',
    '品牌横向比较',
    '套餐经济性分析',
    '客户端与工具',
    '网络技术解读',
    '风险与故障分析',
    '榜单研究方法',
  ]),
  targetKeyword: z.string(),
  researchScope: z.string(),
  keyConclusion: z.string(),
  publishedAt: z.string(),
  updatedAt: z.string(),
  sources: z.array(z.string()),
  limitations: z.string(),
  revisions: z.array(
    z.object({
      date: z.string(),
      note: z.string(),
    })
  ),
  faqs: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  status: z.enum(['published', 'draft']).default('published'),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: researchArticleSchema,
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: researchArticleSchema,
});

export const collections = { research, guides };
