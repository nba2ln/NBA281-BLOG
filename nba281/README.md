# NBA281 — Blog miễn phí (Astro + Decap CMS)

Blog cá nhân có trang quản trị viết bài tại `/admin`, host miễn phí trên Netlify,
dữ liệu bài viết lưu dạng file Markdown trong GitHub.

## Chạy thử trên máy (tùy chọn)

```bash
npm install
npm run dev
```

Mở `http://localhost:4321`. Để thử trang quản trị ở local, mở thêm terminal:

```bash
npx decap-server
```

rồi vào `http://localhost:4321/admin`.

## Đưa lên GitHub

1. Tạo repo mới trên GitHub, ví dụ `nba281-blog` (để Private hoặc Public đều được).
2. Trong thư mục project:
   ```bash
   git init
   git add .
   git commit -m "Khởi tạo blog NBA281"
   git branch -M main
   git remote add origin https://github.com/TEN-TAI-KHOAN/nba281-blog.git
   git push -u origin main
   ```
3. Mở `public/admin/config.yml`, sửa dòng `repo:` thành đúng
   `TEN-TAI-KHOAN/nba281-blog` của bạn, rồi commit + push lại.

## Deploy lên Netlify (miễn phí)

1. Vào [app.netlify.com](https://app.netlify.com), đăng nhập bằng GitHub.
2. **Add new site → Import an existing project → GitHub**, chọn repo vừa tạo.
3. Build command: `npm run build`. Publish directory: `dist`. Bấm Deploy.
4. Sau khi deploy xong, vào **Site settings → General**, đổi tên site nếu muốn
   (quyết định domain dạng `ten-site.netlify.app`).

## Bật đăng nhập cho /admin (OAuth với GitHub)

Decap CMS cần một "OAuth provider" để bạn đăng nhập bằng tài khoản GitHub:

1. Trong Netlify, vào **Site settings → Identity** hoặc dùng cách đơn giản hơn —
   cài [Netlify's Decap/Git Gateway hoặc GitHub OAuth app]:
   - Vào GitHub → Settings → Developer settings → OAuth Apps → **New OAuth App**.
   - Homepage URL: link site Netlify của bạn.
   - Authorization callback URL: `https://api.netlify.com/auth/done`.
   - Lấy **Client ID** và **Client Secret**.
2. Trong Netlify: **Site settings → Build & deploy → Access control → OAuth**,
   chọn provider **GitHub**, dán Client ID/Secret vào.
3. Vào `https://ten-site.netlify.app/admin`, bấm **Login with GitHub**.

Sau bước này bạn viết bài trực tiếp ở `/admin`, không cần đụng tới code nữa.

## Gắn tên miền riêng (tùy chọn, sau này)

Netlify → **Domain settings → Add a domain**, trỏ DNS theo hướng dẫn hiện ra.
Netlify tự cấp HTTPS miễn phí.

## Cấu trúc bài viết

Mỗi bài là 1 file `.md` trong `src/content/posts/`, có phần đầu (front matter):

```yaml
---
title: "Tiêu đề bài viết"
date: 2026-10-16
category: "CEH"   # CEH | LEGAL-HACKING | nghien-cuu | SDN | Ebooks
excerpt: "Đoạn trích ngắn hiện ở trang danh sách"
cover: "/images/ten-anh.jpg"   # tùy chọn
draft: false
---
```

Viết tay hay viết qua `/admin` đều ra cùng định dạng này.

## Chuyển bài cũ từ WordPress

1. Trên WordPress.com: **Công cụ → Xuất → Xuất ra tệp (All content)**, tải file XML.
2. Dùng công cụ mã nguồn mở để đổi XML sang Markdown:
   ```bash
   npx wordpress-export-to-markdown
   ```
   Công cụ sẽ hỏi đường dẫn file XML xuất ra và tạo sẵn các file `.md` + ảnh.
3. Copy các file `.md` vào `src/content/posts/`, sửa lại phần front matter
   (`category`, `excerpt`...) cho khớp với schema ở trên, copy ảnh vào `public/images/`.

## Chi phí

GitHub (repo), Netlify (hosting + build), Decap CMS: đều có gói miễn phí
đủ dùng cho một blog cá nhân. Chỉ tốn tiền nếu bạn mua tên miền riêng (tùy chọn).
