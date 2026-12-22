import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';
import { PWAInstallButton } from '../common/PWAWidgets';

export const SiteFooter: React.FC = () => {
  const { branding, largeText, toggleLargeText, locale, setLocale } = useStore();

  return (
    <footer className="border-t border-[#DDE2D3] bg-[#174D35] pb-24 text-[#F7F8F2] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4">
            <BrandLogo inverted />
            <p className="mt-3 text-sm font-medium text-[#D6A84B]">
              {branding.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F7F8F2]/80">
              {branding.companyLegalName}
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-[#F7F8F2]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A84B]" />
                <span>{branding.address}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#D6A84B]" />
                <span>Hotline: {branding.hotline}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D6A84B]" />
                <span>{branding.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D6A84B]" />
                <span>{branding.workingHours}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={branding.zalo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D6A84B] px-3.5 py-2 text-xs font-semibold text-[#17251D] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Tư vấn qua Zalo
              </a>
              <PWAInstallButton inverted />
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Doanh nghiệp</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/about" className="hover:text-white">Giới thiệu</Link></li>
              <li><Link to="/technology" className="hover:text-white">Công nghệ sản xuất</Link></li>
              <li><Link to="/factory" className="hover:text-white">Năng lực nhà máy</Link></li>
              <li><Link to="/quality" className="hover:text-white">Quản lý chất lượng</Link></li>
              <li><Link to="/contact" className="hover:text-white">Liên hệ</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Sản phẩm & Giải pháp</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/products" className="hover:text-white">Danh mục sản phẩm</Link></li>
              <li><Link to="/shop" className="hover:text-white">Cửa hàng trực tuyến</Link></li>
              <li><Link to="/solutions" className="hover:text-white">Giải pháp nông nghiệp</Link></li>
              <li><Link to="/crops" className="hover:text-white">25 loại cây trồng</Link></li>
              <li><Link to="/traceability" className="hover:text-white">Tra cứu mã lô QR</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Đối tác & Hệ thống</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/dealers" className="hover:text-white">Hệ thống đại lý</Link></li>
              <li><Link to="/partnership" className="hover:text-white">Hợp tác kinh doanh</Link></li>
              <li><Link to="/dealer-register" className="hover:text-white">Đăng ký đại lý</Link></li>
              <li><Link to="/dealer-portal" className="hover:text-white">Cổng đại lý</Link></li>
              <li><Link to="/admin" className="hover:text-white">Hệ thống quản trị</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Tài nguyên & Trợ năng</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/tools" className="hover:text-white">Công cụ nhà nông</Link></li>
              <li><Link to="/academy" className="hover:text-white">Học viện nhà nông</Link></li>
              <li><Link to="/news" className="hover:text-white">Tin tức</Link></li>
              <li><Link to="/downloads" className="hover:text-white">Thư viện tài liệu</Link></li>
              <li><Link to="/quotation" className="hover:text-white">Yêu cầu báo giá</Link></li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={toggleLargeText}
                className="rounded-lg border border-white/25 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
              >
                {largeText ? 'Cỡ chữ chuẩn' : 'Cỡ chữ lớn'}
              </button>
              <button
                type="button"
                onClick={() => setLocale(locale === 'vi' ? 'en' : 'vi')}
                className="rounded-lg border border-white/25 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
              >
                {locale === 'vi' ? 'VI / EN' : 'EN / VI'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs leading-relaxed text-[#F7F8F2]/75">
          <p>{branding.footerNote}</p>
          <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p>© 2026 {branding.brandName} · {branding.taxCodeNote}</p>
            <p className="font-medium text-[#F7F8F2] tabular-nums">
              v1.0.0 · DEMO MODE ·{' '}
              <span className="text-[#D6A84B]">Powered by NEXO ONE</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
