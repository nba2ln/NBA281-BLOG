# NBA281 Blog — giao diện nâng cấp

## Thay đổi chính
- Làm mới trang chủ theo phong cách dark tech: xanh navy, cyan, lưới nền, hero và thống kê lấy từ dữ liệu bài viết thực tế.
- Chuyên mục được tạo từ collection `posts`; số lượng bài hiển thị theo dữ liệu thực tế, không dùng số liệu minh họa.
- Bài viết mới nhất lấy trực tiếp từ Astro Content Collection; thẻ bài có ngày đăng, thời gian đọc ước tính, ảnh bìa hoặc ảnh nền dự phòng.
- Bổ sung tìm kiếm nhanh trên nhóm bài viết đang hiển thị ở trang chủ.
- Làm mới header/footer, menu mobile, nút đổi sáng/tối, focus accessibility và một số metadata SEO cơ bản.
- Giữ nguyên các file bài viết Markdown, trang bài viết, trang chuyên mục và tài sản trong `public/`.

## Chạy thử
Yêu cầu Node.js phù hợp với Astro 4.

```bash
npm ci
npm run dev
```

Mở địa chỉ local được Astro in ra trên terminal.

## Build và triển khai
```bash
npm run build
```

Netlify đang cấu hình build command `npm run build`, thư mục publish `dist` trong `netlify.toml`.

Với Cloudflare Workers, kiểm tra cấu hình triển khai hiện có của dự án trước khi publish; không thay đổi DNS/production từ gói mã nguồn này.

## Lưu ý
Trong môi trường chỉnh sửa này, lệnh build chưa xác minh được vì quá trình cài package bị timeout và lệnh `astro` không sẵn sàng. Hãy chạy `npm ci` rồi `npm run build` trên máy phát triển trước khi deploy production.
