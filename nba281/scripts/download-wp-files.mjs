#!/usr/bin/env node
/**
 * Tải toàn bộ file/ảnh đang nằm trên WordPress (nguoibian281.wordpress.com/wp-content/uploads/...)
 * về thư mục public/files/wp/ rồi đổi link trong các bài viết sang link nội bộ (/files/wp/...).
 * Chạy xong là có thể xóa WordPress mà link tải vẫn sống.
 *
 *   node scripts/download-wp-files.mjs --dry-run   # chỉ liệt kê, không tải
 *   node scripts/download-wp-files.mjs             # tải và sửa link
 *
 * Cần Node 18 trở lên. Có thể chạy lại nhiều lần: file đã tải sẽ được bỏ qua.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(ROOT, 'src', 'content', 'posts');
const OUT_DIR = path.join(ROOT, 'public', 'files', 'wp');
const URL_PREFIX = '/files/wp';
// Cloudflare Workers chỉ nhận file tĩnh tối đa khoảng 25 MiB mỗi file.
const MAX_BYTES = 25 * 1024 * 1024;

// Ví dụ khớp: https://nguoibian281.wordpress.com/wp-content/uploads/2020/06/abc.pdf?w=624
const WP_URL = /https?:\/\/nguoibian281\.(?:files\.)?wordpress\.com\/(?:wp-content\/uploads\/)?[^\s)"'<>\]]+/g;

export function collectUrls(text) {
  const found = new Set();
  for (const m of text.matchAll(WP_URL)) {
    const u = m[0].replace(/[.,;]+$/, '');
    if (/\/wp-content\/uploads\//.test(u) || /\.files\.wordpress\.com\//.test(u)) found.add(u);
  }
  return [...found];
}

/** URL gốc -> đường dẫn tương đối trong thư mục lưu, vd 2020/06/abc.pdf */
export function relativePath(url) {
  const u = new URL(url);
  let p = decodeURIComponent(u.pathname);
  p = p.replace(/^\/wp-content\/uploads\//, '').replace(/^\//, '');
  return p;
}

export function localUrl(rel) {
  return `${URL_PREFIX}/${rel.split('/').map(encodeURIComponent).join('/')}`;
}

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(md|mdx)$/i.test(e.name)) out.push(p);
  }
  return out;
}

async function exists(p) { try { await fs.access(p); return true; } catch { return false; } }

export async function run({ dryRun = false, fetchImpl = fetch, postsDir = POSTS_DIR, outDir = OUT_DIR, log = console.log } = {}) {
  const files = await walk(postsDir);
  const texts = new Map();
  const all = new Set();
  for (const f of files) {
    const t = await fs.readFile(f, 'utf8');
    texts.set(f, t);
    collectUrls(t).forEach((u) => all.add(u));
  }
  const urls = [...all];
  log(`Tìm thấy ${urls.length} link WordPress trong ${files.length} bài viết.`);
  if (dryRun) { urls.forEach((u) => log('  ' + u)); return { ok: [], failed: [], skipped: [] }; }

  const ok = new Map(), failed = [], skipped = [];
  let i = 0;
  const worker = async () => {
    while (i < urls.length) {
      const url = urls[i++];
      const rel = relativePath(url);
      const dest = path.join(outDir, ...rel.split('/'));
      try {
        if (await exists(dest)) { ok.set(url, rel); continue; }
        const res = await fetchImpl(url.split('?')[0]);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length > MAX_BYTES) { skipped.push({ url, size: buf.length }); continue; }
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.writeFile(dest, buf);
        ok.set(url, rel);
        log(`  ✓ ${rel} (${(buf.length / 1048576).toFixed(1)} MB)`);
      } catch (err) {
        failed.push({ url, error: String(err.message || err) });
        log(`  ✗ ${url} → ${err.message || err}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));

  // Sửa link trong bài viết (chỉ những file đã tải được)
  let changed = 0;
  for (const [f, t] of texts) {
    let next = t;
    for (const [url, rel] of ok) next = next.split(url).join(localUrl(rel));
    if (next !== t) { await fs.writeFile(f, next, 'utf8'); changed++; }
  }
  log(`\nXong: tải ${ok.size}/${urls.length} file, sửa link trong ${changed} bài.`);
  if (skipped.length) {
    log(`\nBỏ qua ${skipped.length} file quá lớn (>25 MB), link vẫn trỏ về WordPress. Hãy để lên nơi lưu trữ khác (R2, Google Drive...):`);
    skipped.forEach((s) => log(`  ${s.url} (${(s.size / 1048576).toFixed(1)} MB)`));
  }
  if (failed.length) log(`\n${failed.length} file tải lỗi, chạy lại lệnh để thử tiếp.`);
  return { ok: [...ok.keys()], failed, skipped };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run({ dryRun: process.argv.includes('--dry-run') }).catch((e) => { console.error(e); process.exit(1); });
}
