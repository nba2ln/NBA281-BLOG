import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // Import glob loader từ Astro

const posts = defineCollection({
  // Sử dụng loader thay cho kiểu cũ
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    // ... các trường schema khác của bạn (nếu có)
  }),
});

export const collections = { posts };