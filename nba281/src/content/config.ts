import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['CEH', 'LEGAL-HACKING', 'nghien-cuu', 'SDN', 'Ebooks', 'he-thong']),
    excerpt: z.string().optional(),
    cover: z.string().optional(),
    attachment: z.string().optional(),
    attachmentLabel: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
