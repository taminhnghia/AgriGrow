import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';
import { ScrollProgressBar } from '../common/Motion';

interface MegaMenuGroup {
  id: string;
  label: string;
  href: string;
  columns: {
    heading: string;
    links: { label: string; to: string; desc?: string }[];
  }[];
}

const MEGA_MENUS: MegaMenuGroup[] = [
  {
    id: 'products',
    label: 'Sản phẩm',
    href: '/products',
    columns: [
      {
        heading: 'Danh mục phân bón',
        links: [
          { label: 'Tất cả 40 sản phẩm mẫu', to: '/products', desc: 'Lọc theo NPK, cây trồng, dạng phân' },
          { label: 'Cửa hàng B2B & B2C', to: '/shop', desc: 'Đặt hàng trực tuyến theo chế độ' },
          { label: 'Yêu cầu báo giá sỉ', to: '/quotation', desc: 'Dành cho trang trại, HTX, đại lý' },
          { label: 'Tra cứu mã lô QR', to: '/traceability', desc: 'Quét mã hoặc nhập lô sản xuất' },
        ],
      },
      {
        heading: 'Doanh nghiệp & Chất lượng',
        links: [
          { label: 'Giới thiệu công ty', to: '/about', desc: 'Tầm nhìn, sứ mệnh, giá trị cốt lõi' },
          { label: 'Công nghệ sản xuất', to: '/technology', desc: 'Quy trình phối trộn và kiểm nghiệm' },
          { label: 'Năng lực nhà máy', to: '/factory', desc: 'Cơ sở sản xuất và kho vận' },
          { label: 'Quản lý chất lượng', to: '/quality', desc: 'Kiểm soát lô hàng và hồ sơ' },
        ],
      },
    ],
  },
  {
    id: 'crops',
    label: 'Cây trồng',
    href: '/crops',
    columns: [
      {
        heading: 'Giải pháp dinh dưỡng',
        links: [
          { label: 'Trung tâm giải pháp nông nghiệp', to: '/solutions', desc: 'Khung kỹ thuật tổng thể' },
          { label: 'Danh mục 25 cây trồng', to: '/crops', desc: 'Timeline sinh trưởng chi tiết' },
          { label: 'Lúa', to: '/crops/lua', desc: 'Quản lý đạm, đẻ nhánh, đón đòng' },
          { label: 'Sầu riêng', to: '/crops/sau-rieng', desc: 'Phục hồi rễ, tạo mầm, nuôi trái' },
          { label: 'Cà phê', to: '/crops/ca-phe', desc: 'Dinh dưỡng theo mùa mưa Tây Nguyên' },
        ],
      },
    ],
  },
  {
    id: 'tools',
    label: 'Công cụ',
    href: '/tools',
    columns: [
      {
        heading: 'Bộ công cụ nông nghiệp thông minh',
        links: [
          { label: 'Máy tính phân bón & NPK', to: '/tools', desc: 'Đổi đơn vị ha, công, sào chính xác' },
          { label: 'Dự toán chi phí mùa vụ', to: '/tools?tab=cost', desc: 'Chi phí, doanh thu, lợi nhuận' },
          { label: 'Agri AI Doctor', to: '/tools?tab=ai-doctor', desc: 'Phân tích triệu chứng sơ bộ' },
          { label: 'Cố vấn đất & Nhật ký vườn', to: '/tools?tab=soil', desc: 'Lưu hồ sơ pH và lịch canh tác' },
        ],
      },
    ],
  },
  {
    id: 'dealers',
    label: 'Đại lý',
    href: '/dealers',
    columns: [
      {
        heading: 'Hệ thống phân phối',
        links: [
          { label: 'Tìm đại lý toàn quốc', to: '/dealers', desc: '20 điểm bán mẫu theo vùng' },
          { label: 'Chính sách hợp tác', to: '/partnership', desc: 'Quyền lợi đại lý & nhà phân phối' },
          { label: 'Đăng ký mở đại lý', to: '/dealer-register', desc: 'Gửi hồ sơ xét duyệt trực tuyến' },
          { label: 'Cổng thông tin đại lý', to: '/dealer-portal', desc: 'Doanh số, công nợ, tài liệu' },
        ],
      },
    ],
  },
  {
    id: 'academy',
    label: 'Học viện',
    href: '/academy',
    columns: [
      {
        heading: 'Tri thức & Tài liệu',
        links: [
          { label: 'Kiến thức nhà nông', to: '/academy', desc: '30 bài viết kỹ thuật mẫu DEMO' },
          { label: 'Tin tức & Thị trường', to: '/news', desc: 'Bản tin doanh nghiệp và mùa vụ' },
          { label: 'Thư viện tải tài liệu', to: '/downloads', desc: 'Catalogue và hướng dẫn sử dụng' },
          { label: 'Liên hệ tư vấn', to: '/contact', desc: 'Hotline, Zalo và gửi yêu cầu' },
          { label: 'Quản trị hệ thống (Admin)', to: '/admin', desc: 'CRM, sản phẩm, thương hiệu, RBAC' },
        ],
      },
    ],
  },
];

export const SiteHeader: React.FC = () => {
  const { cart, currentUser } = useStore();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 h-16 border-b border-[#DDE2D3] bg-[#F7F8F2]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark only */}
        <Link to="/" aria-label="Trang chủ">
          <BrandLogo />
        </Link>

        {/* Zone 2: 5 concise single-line links with Mega Menu */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Điều hướng chính">
          {MEGA_MENUS.map((menu) => {
            const isActive =
              location.pathname === menu.href ||
              (menu.href !== '/' && location.pathname.startsWith(menu.href));
            const isOpen = openMenu === menu.id;
            return (
              <div
                key={menu.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(menu.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#174D35]'
                      : 'text-[#4A5A50] hover:text-[#17251D]'
                  }`}
                >
                  {menu.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="animate-menu-in absolute left-0 top-full pt-1">
                    <div
                      className={`grid gap-6 rounded-xl border border-[#DDE2D3] bg-white p-5 shadow-lg ${
                        menu.columns.length > 1 ? 'w-[540px] grid-cols-2' : 'w-[300px] grid-cols-1'
                      }`}
                    >
                      {menu.columns.map((col) => (
                        <div key={col.heading}>
                          <p className="mb-2.5 text-xs font-semibold text-[#68776D]">
                            {col.heading}
                          </p>
                          <ul className="space-y-1">
                            {col.links.map((item) => (
                              <li key={item.to}>
                                <Link
                                  to={item.to}
                                  className="block rounded-lg px-2.5 py-2 transition-colors hover:bg-[#F7F8F2]"
                                >
                                  <span className="block text-sm font-medium text-[#17251D]">
                                    {item.label}
                                  </span>
                                  {item.desc && (
                                    <span className="mt-0.5 block text-xs text-[#68776D]">
                                      {item.desc}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={cartCount > 0 ? '/cart' : currentUser ? (currentUser.role === 'super_admin' || currentUser.role === 'sales_manager' ? '/admin' : currentUser.role === 'dealer' ? '/dealer-portal' : '/account') : '/login'}
            className="btn-press hidden items-center justify-center rounded-lg bg-[#174D35] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#103A27] lg:inline-flex"
          >
            {cartCount > 0
              ? `Giỏ hàng (${cartCount})`
              : currentUser
              ? currentUser.role === 'super_admin' || currentUser.role === 'sales_manager'
                ? 'Quản trị'
                : currentUser.role === 'dealer'
                ? 'Cổng đại lý'
                : 'Tài khoản'
              : 'Đăng nhập'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE2D3] bg-white text-[#17251D] lg:hidden"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <ScrollProgressBar />

      {/* Mobile Full Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#DDE2D3] bg-white px-4 pb-8 pt-4 lg:hidden">
          <div className="space-y-5">
            {MEGA_MENUS.map((menu) => (
              <div key={menu.id} className="border-b border-[#EFF1E8] pb-4 last:border-b-0">
                <p className="mb-2 text-xs font-semibold text-[#68776D]">{menu.label}</p>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {menu.columns.flatMap((c) => c.links).map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-lg px-2 py-2.5 text-sm font-medium text-[#17251D] hover:bg-[#F7F8F2]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                to="/cart"
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#DDE2D3] px-4 text-sm font-medium text-[#17251D]"
              >
                Giỏ hàng ({cartCount})
              </Link>
              <Link
                to="/login"
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#174D35] px-4 text-sm font-medium text-white"
              >
                {currentUser ? 'Tài khoản' : 'Đăng nhập'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
