import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    // Hỗ trợ linh hoạt cả trường 'date' lẫn 'pubDate' để không bị mất bài viết
    date: z.coerce.date().optional(),
    pubDate: z.coerce.date().optional(),
    cover: z.string().optional(),
    category: z.string().optional(),
    draft: z.boolean().default(false), // Đặt mặc định là false nếu bài viết không ghi chữ draft
  }),
});

export const collections = { posts };