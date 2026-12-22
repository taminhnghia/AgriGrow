import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { AgriAssistantWidget } from './components/ai/AgriAssistantWidget';
import { ToastContainer } from './components/common/ToastContainer';
import { OfflineIndicator } from './components/common/PWAWidgets';
import { HomePage } from './pages/HomePage';

// Route-level code splitting so initial Homepage JS stays fast & lean
const AboutPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.AboutPage })));
const SolutionsPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.SolutionsPage })));
const TechnologyPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.TechnologyPage })));
const FactoryPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.FactoryPage })));
const QualityPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.QualityPage })));
const PartnershipPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.PartnershipPage })));
const ContactPage = lazy(() => import('./pages/CorporatePages').then((m) => ({ default: m.ContactPage })));

const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));

const CropsListPage = lazy(() => import('./pages/CropsPages').then((m) => ({ default: m.CropsListPage })));
const CropDetailPage = lazy(() => import('./pages/CropsPages').then((m) => ({ default: m.CropDetailPage })));

const CartPage = lazy(() => import('./pages/CommercePages').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('./pages/CommercePages').then((m) => ({ default: m.CheckoutPage })));
const QuotationPage = lazy(() => import('./pages/CommercePages').then((m) => ({ default: m.QuotationPage })));

const AcademyListPage = lazy(() => import('./pages/ContentAndTracePages').then((m) => ({ default: m.AcademyListPage })));
const ArticleDetailPage = lazy(() => import('./pages/ContentAndTracePages').then((m) => ({ default: m.ArticleDetailPage })));
const DownloadsPage = lazy(() => import('./pages/ContentAndTracePages').then((m) => ({ default: m.DownloadsPage })));
const TraceabilityPage = lazy(() => import('./pages/ContentAndTracePages').then((m) => ({ default: m.TraceabilityPage })));

const ToolsPage = lazy(() => import('./pages/ToolsPage').then((m) => ({ default: m.ToolsPage })));
const DealersLocatorPage = lazy(() => import('./pages/DealerPages').then((m) => ({ default: m.DealersLocatorPage })));
const DealerRegisterPage = lazy(() => import('./pages/DealerPages').then((m) => ({ default: m.DealerRegisterPage })));
const DealerPortalPage = lazy(() => import('./pages/DealerPages').then((m) => ({ default: m.DealerPortalPage })));

const LoginPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.RegisterPage })));
const AccountPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.AccountPage })));

const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

const RouteFallback: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div className="space-y-4">
      <div className="h-4 w-32 animate-pulse rounded bg-[#DDE2D3]" />
      <div className="h-9 w-2/3 animate-pulse rounded bg-[#DDE2D3]" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((k) => (
          <div key={k} className="h-64 animate-pulse rounded-xl bg-white border border-[#DDE2D3]" />
        ))}
      </div>
    </div>
  </div>
);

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
        <Suspense fallback={<RouteFallback />}>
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
        </Suspense>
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
