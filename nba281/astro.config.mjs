import { defineConfig } from 'astro/config';

export default defineConfig({
  // Đổi "site" thành tên miền thật của bạn sau khi deploy,
  // dùng cho sitemap/RSS link tuyệt đối.
  site: 'https://nba281.netlify.app',

  // Link cũ (bị lỗi mã hóa hoặc có dấu/lỗi chính tả) → link mới.
  redirects: {
    '/bai-viet/bßúo-mßt-cái-æßt-vá-cßñu-hnh-mßíng-ring-ßúo-vpn-trn-windows-server-2012-r2-1/': '/bai-viet/bao-mat-cai-dat-cau-hinh-vpn-windows-server-2012-r2/',
    '/bai-viet/khái-niệm-cơ-bản-về-an-ninh-mạng/': '/bai-viet/khai-niem-co-ban-ve-an-ninh-mang/',
    '/bai-viet/các-phòng-để-tập-hack-trên-tryhackme/': '/bai-viet/cac-phong-de-tap-hack-tren-tryhackme/',
    '/bai-viet/huong-dan-su-dung-tcping-de-ping-port-tren-windowns/': '/bai-viet/huong-dan-su-dung-tcping-de-ping-port-tren-windows/',
  },
});
