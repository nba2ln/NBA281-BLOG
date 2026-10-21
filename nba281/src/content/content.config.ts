import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    excerpt: z.string().optional(), // Hỗ trợ cả trường excerpt nếu file MD dùng tên này
    date: z.coerce.date().optional(),
    pubDate: z.coerce.date().optional(), // Hỗ trợ cả pubDate
    category: z.string().optional(),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };