# NBA281 Blog

Blog kỹ thuật cá nhân về quản trị hệ thống, mạng và an ninh mạng, gồm hơn 70 bài viết và lab thực hành. Bài viết lưu dạng file Markdown trong Git, viết trực tiếp qua trang quản trị `/admin`, tự động build và triển khai khi có thay đổi.

- Website: https://nba281.netlify.app
- Kênh YouTube: https://www.youtube.com/@nba2819

<!-- Thêm ảnh chụp màn hình trang chủ và trang /admin ở đây: ![Trang chủ](docs/home.png) -->

## Vì sao làm dự án này

Blog trước đây chạy trên WordPress.com. Mình chuyển sang một website tĩnh để:

- Không phụ thuộc gói trả phí, chi phí vận hành gần như bằng 0.
- Nội dung nằm trong Git: có lịch sử thay đổi, dễ sao lưu và khôi phục.
- Tải trang nhanh hơn và bề mặt tấn công nhỏ hơn so với một hệ thống có cơ sở dữ liệu.

## Công nghệ

| Thành phần | Công cụ | Vai trò |
| --- | --- | --- |
| Website | Astro (JavaScript/TypeScript, CSS) | Sinh website tĩnh từ file Markdown |
| Quản trị bài viết | Decap CMS | Giao diện viết bài tại `/admin`, ghi thẳng vào repo |
| Lưu trữ mã nguồn và nội dung | GitHub | Quản lý phiên bản, nguồn kích hoạt triển khai |
| Triển khai | Netlify và Cloudflare | Chạy song song, xem phần bên dưới |
| Đăng nhập quản trị | GitHub OAuth | Chỉ chủ repo mới đăng nhập và viết bài được |

## Triển khai trên hai nền tảng

Site được triển khai đồng thời lên **Netlify** và **Cloudflare** (cấu hình trong `wrangler.jsonc`). Lý do: Netlify giới hạn tài nguyên build ở gói miễn phí, còn Cloudflare miễn phí và đủ dùng. Chạy song song giúp site vẫn hoạt động nếu một bên hết hạn mức hoặc gặp sự cố.

Luồng hoạt động:

1. Viết hoặc sửa bài tại `/admin` (hoặc sửa trực tiếp file `.md`).
2. Decap CMS commit thay đổi vào nhánh `main` trên GitHub.
3. Netlify và Cloudflare tự động build và triển khai bản mới.

## Bảo mật

- Trang quản trị `/admin` đăng nhập bằng GitHub OAuth, không có tài khoản hay mật khẩu riêng trong website.
- Website tĩnh nên không có cơ sở dữ liệu hay mã chạy phía máy chủ để tấn công.
- Rà soát bảo mật có hỗ trợ của AI: dùng skill `security-audit` của Claude (thư mục `.claude/skills/security-audit`) để kiểm tra cấu hình website. Sau khi bổ sung các header bảo mật còn thiếu, lần rà soát gần nhất không báo lỗi nào.
- Kết quả rà soát bằng AI chỉ là bước kiểm tra ban đầu, không có nghĩa website tuyệt đối an toàn và chưa thay thế được kiểm thử xâm nhập (penetration test) do chuyên gia thực hiện.

## Chuyển 67 bài viết từ WordPress

1. Xuất toàn bộ nội dung từ WordPress.com ra file XML.
2. Dùng `wordpress-export-to-markdown` để đổi XML sang Markdown và tải ảnh về.
3. Chạy script `migrate-posts.cjs` để chuẩn hóa phần front matter (tiêu đề, ngày, chuyên mục, đoạn trích) theo schema của Astro.
4. Chép ảnh vào `public/images/` và kiểm tra lại từng bài.

## Cấu trúc bài viết

Mỗi bài là một file `.md` trong `src/content/posts/`:

```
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

## Chạy thử trên máy

```
npm install
npm run dev
```

Mở `http://localhost:4321`. Để thử trang quản trị ở local, mở thêm một terminal và chạy `npx decap-server`, sau đó vào `http://localhost:4321/admin`.

## Tự triển khai bản của bạn

1. Fork hoặc clone repo, đẩy lên GitHub của bạn.
2. Sửa dòng `repo:` trong `public/admin/config.yml` thành `TEN-TAI-KHOAN/ten-repo` của bạn.
3. Trên Netlify: Add new site, Import an existing project, chọn repo. Build command: `npm run build`, publish directory: `dist`.
4. Bật đăng nhập `/admin`: tạo GitHub OAuth App (callback URL: `https://api.netlify.com/auth/done`), rồi dán Client ID và Client Secret vào Netlify (Site settings, Access control, OAuth).
5. Vào `https://ten-site.netlify.app/admin` và chọn Login with GitHub.

## Giấy phép

Nội dung bài viết thuộc quyền của tác giả. [Điền: giấy phép cho mã nguồn nếu muốn chia sẻ]
