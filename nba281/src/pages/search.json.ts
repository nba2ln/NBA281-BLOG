import { getCollection } from 'astro:content';
import { categoryLabel } from '../data/site';

// Bỏ định dạng Markdown để chỉ còn chữ thường, dùng cho tìm theo nội dung.
const toPlain = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*`_|~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export async function GET() {
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const index = posts.map((p) => ({
    slug: p.slug,
    title: p.data.title,
    label: categoryLabel(p.data.category),
    excerpt: (p.data.excerpt || '').slice(0, 200),
    // Đoạn đầu nội dung để tìm được cả những bài chưa có excerpt (vd: "FortiGate").
    text: toPlain(p.body || '').slice(0, 800),
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
