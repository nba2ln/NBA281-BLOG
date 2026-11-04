import { getCollection } from 'astro:content';
import { categoryLabel } from '../data/site';

export async function GET() {
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const index = posts.map((p) => ({
    slug: p.slug,
    title: p.data.title,
    label: categoryLabel(p.data.category),
    excerpt: (p.data.excerpt || '').slice(0, 200),
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
