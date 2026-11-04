// Cấu hình chung của blog — sửa ở một chỗ, áp dụng toàn site.

// Dán địa chỉ GitHub của bạn vào đây, ví dụ: 'https://github.com/ten-cua-ban'
// Để trống thì mục "Mã nguồn & dự án" sẽ tự ẩn.
export const GITHUB_URL = '';

export const YOUTUBE_URL = 'https://www.youtube.com/@nba2819';
export const SITE_NAME = 'NBA281 Blog';

export type CategoryKey = 'CEH' | 'LEGAL-HACKING' | 'nghien-cuu' | 'SDN' | 'Ebooks' | 'he-thong';

export interface CategoryInfo {
  key: CategoryKey;
  slug: string;        // dùng trong URL: /chuyen-muc/<slug>/
  label: string;       // tên hiển thị thống nhất toàn site
  navLabel: string;    // tên ngắn trên thanh menu
  sub: string;
  icon: string;
  color: string;
}

// Thứ tự ở đây cũng là thứ tự hiển thị.
export const CATEGORIES: CategoryInfo[] = [
  { key: 'CEH', slug: 'ceh', label: 'Cybersecurity', navLabel: 'Cybersecurity', sub: 'CEH · CHFI · Tài liệu', icon: '⌘', color: '#38bdf8' },
  { key: 'SDN', slug: 'sdn', label: 'Network & SDN', navLabel: 'Network & SDN', sub: 'Mạng máy tính · SDN', icon: '◈', color: '#a78bfa' },
  { key: 'he-thong', slug: 'he-thong', label: 'Quản trị hệ thống', navLabel: 'Hệ thống', sub: 'Windows · Cisco · MCSA', icon: '⚙', color: '#f97316' },
  { key: 'LEGAL-HACKING', slug: 'legal-hacking', label: 'Legal Hacking', navLabel: 'Legal Hacking', sub: 'Lab · Thực hành', icon: '⚑', color: '#fb7185' },
  { key: 'nghien-cuu', slug: 'nghien-cuu', label: 'Nghiên cứu', navLabel: 'Nghiên cứu', sub: 'Bảo mật · Công nghệ', icon: '⌕', color: '#34d399' },
  { key: 'Ebooks', slug: 'ebooks', label: 'Ebooks & tài liệu', navLabel: 'Ebooks', sub: 'Sách · Tài liệu học tập', icon: '▤', color: '#fbbf24' },
];

export const categoryByKey = (key: string): CategoryInfo | undefined =>
  CATEGORIES.find((c) => c.key === key);

export const categoryLabel = (key: string): string => categoryByKey(key)?.label ?? key;
