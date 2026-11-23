import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['CEH', 'LEGAL-HACKING', 'nghien-cuu', 'SDN', 'Ebooks', 'he-thong']),
    excerpt: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    updated: z.date().optional(),
    archived: z.boolean().default(false),
    attachment: z.string().optional(),
    attachmentLabel: z.string().optional(),
    // Nhiều tệp đính kèm (vd: một file PPTX và một file PDF cho cùng một bài).
    attachments: z.array(z.object({
      file: z.string(),
      label: z.string().optional(),
    })).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
