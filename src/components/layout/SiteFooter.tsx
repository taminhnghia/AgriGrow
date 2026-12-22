import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';
import { PWAInstallButton } from '../common/PWAWidgets';
import { I18N } from '../../utils/i18n';

export const SiteFooter: React.FC = () => {
  const { branding, largeText, toggleLargeText, locale, setLocale } = useStore();
  const isEn = locale === 'en';
  const t = I18N[locale];

  return (
    <footer className="border-t border-[#DDE2D3] bg-[#174D35] pb-24 text-[#F7F8F2] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4">
            <BrandLogo inverted />
            <p className="mt-3 text-sm font-medium text-[#D6A84B]">
              {isEn ? t.heroTaglineEn : branding.tagline}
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
                {t.footerZalo}
              </a>
              <PWAInstallButton inverted />
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footerCompany}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/about" className="hover:text-white">{isEn ? 'About' : 'Giới thiệu'}</Link></li>
              <li><Link to="/technology" className="hover:text-white">{t.linkTech}</Link></li>
              <li><Link to="/factory" className="hover:text-white">{t.linkFactory}</Link></li>
              <li><Link to="/quality" className="hover:text-white">{t.linkQuality}</Link></li>
              <li><Link to="/contact" className="hover:text-white">{isEn ? 'Contact' : 'Liên hệ'}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footerProducts}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/products" className="hover:text-white">{isEn ? 'Product catalogue' : 'Danh mục sản phẩm'}</Link></li>
              <li><Link to="/shop" className="hover:text-white">{isEn ? 'Online shop' : 'Cửa hàng trực tuyến'}</Link></li>
              <li><Link to="/solutions" className="hover:text-white">{isEn ? 'Agri solutions' : 'Giải pháp nông nghiệp'}</Link></li>
              <li><Link to="/crops" className="hover:text-white">{isEn ? '25 crop guides' : '25 loại cây trồng'}</Link></li>
              <li><Link to="/traceability" className="hover:text-white">{t.linkTrace}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footerPartners}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/dealers" className="hover:text-white">{isEn ? 'Dealer network' : 'Hệ thống đại lý'}</Link></li>
              <li><Link to="/partnership" className="hover:text-white">{isEn ? 'Business partnership' : 'Hợp tác kinh doanh'}</Link></li>
              <li><Link to="/dealer-register" className="hover:text-white">{isEn ? 'Register as dealer' : 'Đăng ký đại lý'}</Link></li>
              <li><Link to="/dealer-portal" className="hover:text-white">{t.dealerPortal}</Link></li>
              <li><Link to="/admin" className="hover:text-white">{isEn ? 'Admin console' : 'Hệ thống quản trị'}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.footerResources}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8F2]/80">
              <li><Link to="/tools" className="hover:text-white">{isEn ? 'Smart farm tools' : 'Công cụ nhà nông'}</Link></li>
              <li><Link to="/academy" className="hover:text-white">{isEn ? 'Agri academy' : 'Học viện nhà nông'}</Link></li>
              <li><Link to="/news" className="hover:text-white">{isEn ? 'News' : 'Tin tức'}</Link></li>
              <li><Link to="/downloads" className="hover:text-white">{t.linkDownloads}</Link></li>
              <li><Link to="/quotation" className="hover:text-white">{isEn ? 'Request quote' : 'Yêu cầu báo giá'}</Link></li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={toggleLargeText}
                className="rounded-lg border border-white/25 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
              >
                {largeText ? t.footerNormalText : t.footerLargeText}
              </button>
              <div
                role="group"
                aria-label={isEn ? 'Language switcher' : 'Chuyển ngôn ngữ'}
                className="inline-flex items-center rounded-lg border border-white/25 p-0.5 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setLocale('vi')}
                  aria-pressed={locale === 'vi'}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    locale === 'vi' ? 'bg-[#D6A84B] text-[#17251D]' : 'text-white/85 hover:text-white'
                  }`}
                >
                  VI
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    locale === 'en' ? 'bg-[#D6A84B] text-[#17251D]' : 'text-white/85 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs leading-relaxed text-[#F7F8F2]/75">
          <p>{isEn ? t.footerNoteEn : branding.footerNote}</p>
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
