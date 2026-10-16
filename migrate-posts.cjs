// Script chuyển bài viết từ output/posts/ (wordpress-export-to-markdown)
// sang nba281/src/content/posts/ đúng định dạng site mới.
//
// Cách chạy (đứng ở thư mục nba281-blog, cùng cấp với thư mục "output"):
//   node migrate-posts.js
//
// Yêu cầu: thư mục "output" (do wordpress-export-to-markdown tạo ra)
// nằm cùng cấp với file script này.

const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'output', 'posts');
const DEST_POSTS_DIR = path.join(__dirname, 'nba281', 'src', 'content', 'posts');
const DEST_IMAGES_DIR = path.join(__dirname, 'nba281', 'public', 'images');

// Bảng ánh xạ category cũ (WordPress) -> category hợp lệ của site mới.
// Site mới CHỈ chấp nhận đúng 5 giá trị: CEH, LEGAL-HACKING, nghien-cuu, SDN, Ebooks
// Thêm từ khóa vào đây nếu blog cũ có tên chuyên mục khác chưa được map.
const CATEGORY_MAP = {
  'ceh': 'CEH',
  'legal-hacking': 'LEGAL-HACKING',
  'hacking': 'LEGAL-HACKING',
  'security': 'LEGAL-HACKING',
  'bao-mat': 'LEGAL-HACKING',
  'sdn': 'SDN',
  'network': 'SDN',
  'mang': 'SDN',
  'ebook': 'Ebooks',
  'ebooks': 'Ebooks',
  'tai-lieu': 'Ebooks',
  // mặc định nếu không khớp từ khóa nào ở trên
  '__default__': 'nghien-cuu',
};

function slugify(str) {
  return str
    .toString()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // bỏ dấu tiếng Việt
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapCategory(rawCategories) {
  if (!rawCategories || rawCategories.length === 0) return CATEGORY_MAP.__default__;
  const first = String(rawCategories[0]).toLowerCase();
  return CATEGORY_MAP[first] || CATEGORY_MAP.__default__;
}

function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const [, fmBlock, body] = match;
  const data = {};
  const lines = fmBlock.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) {
      const key = kv[1];
      let val = kv[2].trim();
      if (val === '' || val === '|') {
        // có thể là danh sách (categories:) ở các dòng kế tiếp bắt đầu bằng "- "
        const list = [];
        let j = i + 1;
        while (j < lines.length && /^\s*-\s*/.test(lines[j])) {
          list.push(lines[j].replace(/^\s*-\s*/, '').replace(/^"|"$/g, '').trim());
          j++;
        }
        if (list.length) {
          data[key] = list;
          i = j;
          continue;
        }
      }
      val = val.replace(/^"|"$/g, '');
      data[key] = val;
    }
    i++;
  }
  return { data, body };
}

function toISODate(raw) {
  const d = new Date(raw);
  if (isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  return d.toISOString().slice(0, 10);
}

function makeExcerpt(body) {
  const plain = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')      // ảnh
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')    // link -> giữ chữ
    .replace(/[#*_`>]/g, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.length > 20);
  if (!plain) return '';
  return plain.length > 160 ? plain.slice(0, 157).trim() + '...' : plain;
}

function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    console.error('Không tìm thấy thư mục:', OUTPUT_DIR);
    console.error('Hãy đảm bảo thư mục "output" (do wordpress-export-to-markdown tạo) nằm cùng cấp với file script này.');
    process.exit(1);
  }
  fs.mkdirSync(DEST_POSTS_DIR, { recursive: true });
  fs.mkdirSync(DEST_IMAGES_DIR, { recursive: true });

  const postDirs = fs.readdirSync(OUTPUT_DIR).filter((f) =>
    fs.statSync(path.join(OUTPUT_DIR, f)).isDirectory()
  );

  let ok = 0;
  const warnings = [];

  for (const folder of postDirs) {
    const mdPath = path.join(OUTPUT_DIR, folder, 'index.md');
    if (!fs.existsSync(mdPath)) continue;

    const raw = fs.readFileSync(mdPath, 'utf8');
    const { data, body } = parseFrontMatter(raw);

    const slug = slugify(data.title || folder) || slugify(folder);
    const date = toISODate(data.date);
    const category = mapCategory(data.categories);
    if (!data.categories) {
      warnings.push(`"${data.title || folder}" không có categories, gán mặc định "${category}".`);
    } else if (!CATEGORY_MAP[String(data.categories[0]).toLowerCase()]) {
      warnings.push(`"${data.title || folder}" có category lạ "${data.categories[0]}", gán mặc định "${category}".`);
    }

    // Chuyển ảnh: thư mục output/posts/<folder>/images/* -> public/images/<slug>-*
    const imgSrcDir = path.join(OUTPUT_DIR, folder, 'images');
    let newBody = body;
    let coverPath = '';
    if (fs.existsSync(imgSrcDir)) {
      const imgs = fs.readdirSync(imgSrcDir);
      for (const img of imgs) {
        const newName = `${slug}-${img}`;
        fs.copyFileSync(path.join(imgSrcDir, img), path.join(DEST_IMAGES_DIR, newName));
        // sửa mọi tham chiếu images/ten-anh.png trong nội dung bài
        const escaped = img.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`images/${escaped}`, 'g');
        newBody = newBody.replace(re, `/images/${newName}`);
      }
    }
    if (data.coverImage) {
      coverPath = `/images/${slug}-${data.coverImage}`;
      // nếu ảnh cover không thực sự tồn tại trong thư mục images đã copy, bỏ qua field cover
      if (!fs.existsSync(path.join(DEST_IMAGES_DIR, `${slug}-${data.coverImage}`))) {
        coverPath = '';
      }
    }

    const excerpt = makeExcerpt(body);

    const frontMatter = [
      '---',
      `title: ${JSON.stringify(data.title || folder)}`,
      `date: ${date}`,
      `category: ${JSON.stringify(category)}`,
      excerpt ? `excerpt: ${JSON.stringify(excerpt)}` : null,
      coverPath ? `cover: ${JSON.stringify(coverPath)}` : null,
      'draft: false',
      '---',
      '',
    ].filter(Boolean).join('\n');

    const destPath = path.join(DEST_POSTS_DIR, `${slug}.md`);
    fs.writeFileSync(destPath, frontMatter + newBody.trim() + '\n', 'utf8');
    ok++;
  }

  console.log(`\nXong! Đã chuyển ${ok} bài viết vào ${DEST_POSTS_DIR}`);
  if (warnings.length) {
    console.log(`\n${warnings.length} cảnh báo (category tự gán mặc định, bạn nên vào sửa lại đúng chuyên mục trong các file .md hoặc qua /admin):`);
    warnings.forEach((w) => console.log(' - ' + w));
  }
}

main();
