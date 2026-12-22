import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  ChevronDown,
  Cpu,
  Download,
  Factory,
  FileSpreadsheet,
  FlaskConical,
  Handshake,
  LayoutDashboard,
  Leaf,
  MapPin,
  Menu,
  Newspaper,
  Package,
  PhoneCall,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Store,
  Stethoscope,
  TrendingUp,
  UserPlus,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';
import { MediaFrame } from '../common/MediaFrame';
import { ScrollProgressBar } from '../common/Motion';
import { I18N, type Translations } from '../../utils/i18n';
import type { MediaKey } from '../../data/assets';

interface MenuLinkItem {
  label: string;
  to: string;
  desc?: string;
  icon: LucideIcon;
}

interface MenuSpotlight {
  eyebrow: string;
  title: string;
  desc: string;
  ctaLabel: string;
  ctaTo: string;
  mediaKey: MediaKey;
}

interface MegaMenuGroup {
  id: string;
  label: string;
  href: string;
  columns: {
    heading: string;
    links: MenuLinkItem[];
  }[];
  spotlight: MenuSpotlight;
}

function buildMegaMenus(t: Translations, isEn: boolean): MegaMenuGroup[] {
  return [
    {
      id: 'products',
      label: t.navProducts,
      href: '/products',
      columns: [
        {
          heading: t.mmFertilizerCats,
          links: [
            { label: t.linkAll40Products, to: '/products', desc: isEn ? 'Filter by NPK, crop, form' : 'Lọc theo NPK, cây trồng, dạng phân', icon: Package },
            { label: t.linkShop, to: '/shop', desc: isEn ? 'Online ordering by mode' : 'Đặt hàng trực tuyến theo chế độ', icon: ShoppingBag },
            { label: t.linkQuotation, to: '/quotation', desc: isEn ? 'For farms, co-ops, dealers' : 'Dành cho trang trại, HTX, đại lý', icon: FileSpreadsheet },
            { label: t.linkTrace, to: '/traceability', desc: isEn ? 'Scan or enter batch code' : 'Quét mã hoặc nhập lô sản xuất', icon: QrCode },
          ],
        },
        {
          heading: t.mmCompanyQuality,
          links: [
            { label: t.linkAbout, to: '/about', desc: isEn ? 'Vision, mission, core values' : 'Tầm nhìn, sứ mệnh, giá trị cốt lõi', icon: Building2 },
            { label: t.linkTech, to: '/technology', desc: isEn ? 'Blending & testing process' : 'Quy trình phối trộn và kiểm nghiệm', icon: Cpu },
            { label: t.linkFactory, to: '/factory', desc: isEn ? 'Production & logistics capacity' : 'Cơ sở sản xuất và kho vận', icon: Factory },
            { label: t.linkQuality, to: '/quality', desc: isEn ? 'Batch control & records' : 'Kiểm soát lô hàng và hồ sơ', icon: ShieldCheck },
          ],
        },
      ],
      spotlight: {
        eyebrow: isEn ? 'Featured Line' : 'Dòng sản phẩm nổi bật',
        title: isEn ? 'NPK & Organic Formulations' : 'Danh mục NPK & Hữu cơ chuẩn hóa',
        desc: isEn ? '40 digitized DEMO products with specs & QR lookup.' : '40 sản phẩm mẫu đầy đủ thông số, quy cách & mã QR.',
        ctaLabel: isEn ? 'Explore catalogue' : 'Xem catalogue',
        ctaTo: '/products',
        mediaKey: 'npk',
      },
    },
    {
      id: 'crops',
      label: t.navCrops,
      href: '/crops',
      columns: [
        {
          heading: t.mmNutritionSolutions,
          links: [
            { label: t.linkSolutions, to: '/solutions', desc: isEn ? 'Overall technical framework' : 'Khung kỹ thuật tổng thể', icon: Leaf },
            { label: t.linkAll25Crops, to: '/crops', desc: isEn ? 'Detailed growth timelines' : 'Timeline sinh trưởng chi tiết', icon: Sprout },
            { label: isEn ? 'Rice' : 'Lúa', to: '/crops/lua', desc: isEn ? 'Nitrogen, tillering, panicle stage' : 'Quản lý đạm, đẻ nhánh, đón đòng', icon: Sprout },
            { label: isEn ? 'Durian' : 'Sầu riêng', to: '/crops/sau-rieng', desc: isEn ? 'Root recovery, flowering, fruiting' : 'Phục hồi rễ, tạo mầm, nuôi trái', icon: Leaf },
            { label: isEn ? 'Coffee' : 'Cà phê', to: '/crops/ca-phe', desc: isEn ? 'Highland rainy-season nutrition' : 'Dinh dưỡng theo mùa mưa Tây Nguyên', icon: Sprout },
          ],
        },
      ],
      spotlight: {
        eyebrow: isEn ? '25 Key Crops' : '25 cây trồng trọng điểm',
        title: isEn ? 'Stage-by-Stage Nutrition' : 'Quy trình dinh dưỡng theo giai đoạn',
        desc: isEn ? 'Structured timelines for orchards, coffee, and paddy.' : 'Khung bón phân tham khảo cho cây ăn trái, cà phê và lúa.',
        ctaLabel: isEn ? 'Browse crops' : 'Xem tất cả cây trồng',
        ctaTo: '/crops',
        mediaKey: 'durian',
      },
    },
    {
      id: 'tools',
      label: t.navTools,
      href: '/tools',
      columns: [
        {
          heading: t.mmSmartTools,
          links: [
            { label: t.linkCalcNpk, to: '/tools', desc: isEn ? 'Convert ha, công, sào accurately' : 'Đổi đơn vị ha, công, sào chính xác', icon: Calculator },
            { label: t.linkFarmCost, to: '/tools?tab=cost', desc: isEn ? 'Costs, revenue, and profit' : 'Chi phí, doanh thu, lợi nhuận', icon: TrendingUp },
            { label: t.linkAiDoctor, to: '/tools?tab=ai-doctor', desc: isEn ? 'Preliminary symptom check' : 'Phân tích triệu chứng sơ bộ', icon: Stethoscope },
            { label: t.linkSoilDiary, to: '/tools?tab=soil', desc: isEn ? 'Save pH logs & farm schedule' : 'Lưu hồ sơ pH và lịch canh tác', icon: FlaskConical },
          ],
        },
      ],
      spotlight: {
        eyebrow: isEn ? 'Smart Farming' : 'Nông nghiệp thông minh',
        title: isEn ? '10 Browser-Based Utilities' : '10 công cụ tính toán trực tiếp',
        desc: isEn ? 'Instant dosage math, ROI planning, soil pH & diary.' : 'Tính liều lượng, dự toán chi phí, cố vấn đất & nhật ký.',
        ctaLabel: isEn ? 'Launch tools' : 'Mở bộ công cụ',
        ctaTo: '/tools',
        mediaKey: 'organic',
      },
    },
    {
      id: 'dealers',
      label: t.navDealers,
      href: '/dealers',
      columns: [
        {
          heading: t.mmDistribution,
          links: [
            { label: t.linkFindDealers, to: '/dealers', desc: isEn ? '20 sample regional locations' : '20 điểm bán mẫu theo vùng', icon: MapPin },
            { label: t.linkPartnership, to: '/partnership', desc: isEn ? 'Dealer & distributor benefits' : 'Quyền lợi đại lý & nhà phân phối', icon: Handshake },
            { label: t.linkDealerRegister, to: '/dealer-register', desc: isEn ? 'Apply online for review' : 'Gửi hồ sơ xét duyệt trực tuyến', icon: UserPlus },
            { label: t.linkDealerPortal, to: '/dealer-portal', desc: isEn ? 'Revenue, credit, documents' : 'Doanh số, công nợ, tài liệu', icon: Store },
          ],
        },
      ],
      spotlight: {
        eyebrow: isEn ? 'Partner Network' : 'Mạng lưới đối tác',
        title: isEn ? 'Grow With Our Distribution' : 'Hợp tác phát triển hệ thống đại lý',
        desc: isEn ? 'Wholesale tiers, credit view, and B2B order portal.' : 'Chính sách chiết khấu rõ ràng, đặt sỉ & theo dõi công nợ.',
        ctaLabel: isEn ? 'Register now' : 'Đăng ký mở đại lý',
        ctaTo: '/dealer-register',
        mediaKey: 'factory',
      },
    },
    {
      id: 'academy',
      label: t.navAcademy,
      href: '/academy',
      columns: [
        {
          heading: t.mmKnowledgeDocs,
          links: [
            { label: t.linkFarmerKnowledge, to: '/academy', desc: isEn ? '30 DEMO technical articles' : '30 bài viết kỹ thuật mẫu DEMO', icon: BookOpen },
            { label: t.linkNewsMarket, to: '/news', desc: isEn ? 'Company & seasonal updates' : 'Bản tin doanh nghiệp và mùa vụ', icon: Newspaper },
            { label: t.linkDownloads, to: '/downloads', desc: isEn ? 'Catalogues & usage guides' : 'Catalogue và hướng dẫn sử dụng', icon: Download },
            { label: t.linkContact, to: '/contact', desc: isEn ? 'Hotline, Zalo & inquiry form' : 'Hotline, Zalo và gửi yêu cầu', icon: PhoneCall },
            { label: t.linkAdminConsole, to: '/admin', desc: isEn ? 'CRM, products, branding, RBAC' : 'CRM, sản phẩm, thương hiệu, RBAC', icon: LayoutDashboard },
          ],
        },
      ],
      spotlight: {
        eyebrow: isEn ? 'Knowledge Hub' : 'Trung tâm tri thức',
        title: isEn ? 'Technical Library & News' : 'Học viện nhà nông & Tài liệu',
        desc: isEn ? 'Field guides, nutrition briefs, and seasonal advisories.' : 'Cẩm nang bón phân, tin mùa vụ và thư viện tải về.',
        ctaLabel: isEn ? 'Visit Academy' : 'Vào Học viện',
        ctaTo: '/academy',
        mediaKey: 'coffee',
      },
    },
  ];
}

export const SiteHeader: React.FC = () => {
  const { cart, currentUser, locale, setLocale } = useStore();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isEn = locale === 'en';
  const t = I18N[locale];
  const megaMenus = buildMegaMenus(t, isEn);
  const activeMenuData = megaMenus.find((m) => m.id === openMenu) ?? null;
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenMenu = (id: string) => {
    clearCloseTimer();
    setOpenMenu(id);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 130);
  };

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header
      ref={navRef}
      onMouseLeave={handleScheduleClose}
      className="sticky top-0 z-40 h-16 border-b border-[#DDE2D3] bg-[#F7F8F2]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark only */}
        <Link to="/" aria-label={t.mobHome}>
          <BrandLogo />
        </Link>

        {/* Zone 2: 5 concise single-line links triggering rich Mega Menu blocks */}
        <nav className="hidden h-full items-center gap-7 lg:flex" aria-label={isEn ? 'Primary navigation' : 'Điều hướng chính'}>
          {megaMenus.map((menu) => {
            const isActive =
              location.pathname === menu.href ||
              (menu.href !== '/' && location.pathname.startsWith(menu.href));
            const isOpen = openMenu === menu.id;
            return (
              <div
                key={menu.id}
                className="flex h-full items-center"
                onMouseEnter={() => handleOpenMenu(menu.id)}
              >
                <button
                  type="button"
                  onClick={() => (isOpen ? setOpenMenu(null) : handleOpenMenu(menu.id))}
                  aria-expanded={isOpen}
                  data-open={isOpen}
                  data-active={isActive}
                  className={`nav-link-bar inline-flex h-10 items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isOpen || isActive
                      ? 'text-[#174D35]'
                      : 'text-[#4A5A50] hover:text-[#174D35]'
                  }`}
                >
                  {menu.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#174D35]' : ''
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Compact VI | EN toggle + primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={isEn ? 'Language switcher' : 'Chuyển ngôn ngữ'}
            className="hidden items-center rounded-lg border border-[#DDE2D3] bg-white p-0.5 text-xs font-semibold lg:inline-flex"
          >
            <button
              type="button"
              onClick={() => setLocale('vi')}
              aria-pressed={locale === 'vi'}
              className={`rounded-md px-2 py-1 whitespace-nowrap transition-colors ${
                locale === 'vi'
                  ? 'bg-[#174D35] text-white'
                  : 'text-[#4A5A50] hover:text-[#17251D]'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-md px-2 py-1 whitespace-nowrap transition-colors ${
                locale === 'en'
                  ? 'bg-[#174D35] text-white'
                  : 'text-[#4A5A50] hover:text-[#17251D]'
              }`}
            >
              EN
            </button>
          </div>

          <Link
            to={cartCount > 0 ? '/cart' : currentUser ? (currentUser.role === 'super_admin' || currentUser.role === 'sales_manager' ? '/admin' : currentUser.role === 'dealer' ? '/dealer-portal' : '/account') : '/login'}
            className="btn-press hidden items-center justify-center rounded-lg bg-[#174D35] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#103A27] lg:inline-flex"
          >
            {cartCount > 0
              ? `${t.cart} (${cartCount})`
              : currentUser
              ? currentUser.role === 'super_admin' || currentUser.role === 'sales_manager'
                ? t.admin
                : currentUser.role === 'dealer'
                ? t.dealerPortal
                : t.account
              : t.login}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE2D3] bg-white text-[#17251D] lg:hidden"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <ScrollProgressBar />

      {/* Desktop Full-Width Mega Menu Block Panel */}
      {activeMenuData && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenMenu(null)}
            className="animate-backdrop-in fixed inset-x-0 bottom-0 top-16 z-30 hidden bg-[#17251D]/20 backdrop-blur-[2px] lg:block"
          />
          <div
            key={activeMenuData.id}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={handleScheduleClose}
            className="absolute inset-x-0 top-full z-40 hidden pt-2 lg:block"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="animate-menu-in overflow-hidden rounded-2xl border border-[#DDE2D3] bg-white shadow-[0_24px_60px_-20px_rgba(23,77,53,0.28)]">
                <div className="grid grid-cols-12">
                  {/* Left & middle structured link tiles */}
                  <div
                    className={`col-span-8 grid gap-6 p-6 ${
                      activeMenuData.columns.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {activeMenuData.columns.map((col, colIdx) => (
                      <div key={col.heading}>
                        <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4F8A46]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D6A84B]" />
                          {col.heading}
                        </p>
                        <ul
                          className={`grid gap-2 ${
                            activeMenuData.columns.length === 1 ? 'grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {col.links.map((item, idx) => {
                            const Icon = item.icon;
                            const delay = (colIdx * 4 + idx) * 28;
                            return (
                              <li
                                key={item.to}
                                className="animate-menu-item"
                                style={{ animationDelay: `${delay}ms` }}
                              >
                                <Link
                                  to={item.to}
                                  className="mega-tile group flex items-start gap-3 rounded-xl border border-transparent p-3"
                                >
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DDE2D3] bg-[#F7F8F2] text-[#174D35] transition-all duration-200 group-hover:scale-105 group-hover:border-[#174D35] group-hover:bg-[#174D35] group-hover:text-white">
                                    <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#17251D] transition-colors group-hover:text-[#174D35]">
                                      <span className="truncate">{item.label}</span>
                                      <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#174D35] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                                    </span>
                                    {item.desc && (
                                      <span className="mt-0.5 block text-xs leading-snug text-[#68776D]">
                                        {item.desc}
                                      </span>
                                    )}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Right feature spotlight card */}
                  <div className="col-span-4 border-l border-[#EFF1E8] bg-[#174D35] p-6 text-white">
                    <Link
                      to={activeMenuData.spotlight.ctaTo}
                      className="group flex h-full flex-col justify-between gap-4"
                    >
                      <div className="overflow-hidden rounded-xl border border-white/15">
                        <MediaFrame
                          mediaKey={activeMenuData.spotlight.mediaKey}
                          aspectClass="aspect-[16/9]"
                          className="rounded-none"
                          imgClassName="transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#D6A84B]">
                          {activeMenuData.spotlight.eyebrow}
                        </p>
                        <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                          {activeMenuData.spotlight.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#F7F8F2]/80">
                          {activeMenuData.spotlight.desc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6A84B]">
                        {activeMenuData.spotlight.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Mobile Full Drawer */}
      {mobileOpen && (
        <div className="animate-menu-in max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#DDE2D3] bg-white px-4 pb-8 pt-4 lg:hidden">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-[#EFF1E8] pb-3">
              <span className="text-xs font-semibold text-[#68776D]">
                {isEn ? 'Language' : 'Ngôn ngữ'}
              </span>
              <div
                role="group"
                aria-label={isEn ? 'Language switcher' : 'Chuyển ngôn ngữ'}
                className="inline-flex items-center rounded-lg border border-[#DDE2D3] bg-[#F7F8F2] p-0.5 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setLocale('vi')}
                  aria-pressed={locale === 'vi'}
                  className={`rounded-md px-3 py-1.5 transition-colors ${
                    locale === 'vi' ? 'bg-[#174D35] text-white' : 'text-[#4A5A50]'
                  }`}
                >
                  VI
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={`rounded-md px-3 py-1.5 transition-colors ${
                    locale === 'en' ? 'bg-[#174D35] text-white' : 'text-[#4A5A50]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
            {megaMenus.map((menu) => (
              <div key={menu.id} className="border-b border-[#EFF1E8] pb-4 last:border-b-0">
                <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#4F8A46]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D6A84B]" />
                  {menu.label}
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {menu.columns.flatMap((c) => c.links).map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="group flex items-center gap-3 rounded-xl border border-[#EFF1E8] bg-[#F7F8F2]/60 px-3 py-2.5 text-sm font-medium text-[#17251D] transition-all active:scale-[0.99] hover:border-[#DDE2D3] hover:bg-white"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#174D35] border border-[#DDE2D3]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                to="/cart"
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#DDE2D3] px-4 text-sm font-medium text-[#17251D]"
              >
                {t.cart} ({cartCount})
              </Link>
              <Link
                to="/login"
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#174D35] px-4 text-sm font-medium text-white"
              >
                {currentUser ? t.account : t.login}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
