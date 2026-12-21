import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORY_LIST = [
  'Cloud & Infrastructure',
  'Web Architecture',
  'Systems & Tooling',
  'Engineering Notes',
] as const;

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(CATEGORY_LIST),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Yash Pathak'),
    readingTime: z.string().default('5 min read'),
    lang: z.string().default('en'),
    translationKey: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
