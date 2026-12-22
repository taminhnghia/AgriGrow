import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { AgriAssistantWidget } from './components/ai/AgriAssistantWidget';
import { ToastContainer } from './components/common/ToastContainer';
import { OfflineIndicator } from './components/common/PWAWidgets';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  FactoryPage,
  PartnershipPage,
  QualityPage,
  SolutionsPage,
  TechnologyPage,
} from './pages/CorporatePages';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CropDetailPage, CropsListPage } from './pages/CropsPages';
import { CartPage, CheckoutPage, QuotationPage } from './pages/CommercePages';
import {
  AcademyListPage,
  ArticleDetailPage,
  DownloadsPage,
  TraceabilityPage,
} from './pages/ContentAndTracePages';
import { ToolsPage } from './pages/ToolsPage';
import {
  DealerPortalPage,
  DealerRegisterPage,
  DealersLocatorPage,
} from './pages/DealerPages';
import { AccountPage, LoginPage, RegisterPage } from './pages/AuthPages';
import { AdminPage } from './pages/AdminPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <main className="mx-auto max-w-xl px-4 py-24 text-center">
    <p className="font-mono text-sm font-semibold text-[#D6A84B]">404</p>
    <h1 className="mt-2 text-2xl font-bold text-[#17251D]">Không tìm thấy trang yêu cầu</h1>
    <p className="mt-2 text-sm text-[#4A5A50]">Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.</p>
    <Link to="/" className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white">
      Quay về trang chủ
    </Link>
  </main>
);

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="flex min-h-dvh flex-col bg-[#F7F8F2] text-[#17251D]">
      <ScrollToTop />
      <SiteHeader />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/crops" element={<CropsListPage />} />
          <Route path="/crops/:slug" element={<CropDetailPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/factory" element={<FactoryPage />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/dealers" element={<DealersLocatorPage />} />
          <Route path="/partnership" element={<PartnershipPage />} />
          <Route path="/dealer-register" element={<DealerRegisterPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/academy" element={<AcademyListPage />} />
          <Route path="/news" element={<AcademyListPage newsOnly />} />
          <Route path="/news/:slug" element={<ArticleDetailPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/shop" element={<ProductsPage shopMode />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/quotation" element={<QuotationPage />} />
          <Route path="/traceability" element={<TraceabilityPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/dealer-portal" element={<DealerPortalPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      {!isAdmin && <SiteFooter />}
      <MobileBottomNav />
      {!isAdmin && <AgriAssistantWidget />}
      <OfflineIndicator />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  );
}
