import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  LayoutDashboard,
  Palette,
  Package,
  FileText,
  Users,
  ShoppingBag,
  Building2,
  Plug,
  Shield,
  Plus,
  Trash2,
  Download,
  RotateCcw,
  Lock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CommerceMode, LeadStage, Product } from '../types';
import { exportToCSV, formatVND } from '../utils/calculations';

type AdminTab =
  | 'overview'
  | 'branding'
  | 'products'
  | 'content'
  | 'crm'
  | 'orders'
  | 'dealers'
  | 'integrations'
  | 'rbac';

const LEAD_STAGE_LABELS: Record<LeadStage, string> = {
  new: 'New Lead',
  contacted: 'Contacted',
  qualified: 'Qualified',
  consultation: 'Consultation',
  quotation: 'Quotation',
  negotiation: 'Negotiation',
  won: 'Won',
  lost: 'Lost',
};

const ALL_14_ROLES = [
  { role: 'Super Admin', scope: 'Toàn quyền cấu hình hệ thống, RBAC, tích hợp & thương hiệu' },
  { role: 'Company Admin', scope: 'Quản trị doanh nghiệp, dữ liệu, nhân sự & báo cáo' },
  { role: 'Marketing Manager', scope: 'Banner, chiến dịch, SEO, bài viết & khuyến mãi' },
  { role: 'Content Editor', scope: 'Soạn thảo & quản lý nháp bài viết Học viện' },
  { role: 'Technical Specialist', scope: 'Kiểm duyệt giải pháp cây trồng, sản phẩm & phiếu kỹ thuật' },
  { role: 'Sales Manager', scope: 'CRM Pipeline, báo giá, chỉ tiêu đại lý & bảng giá' },
  { role: 'Sales Staff', scope: 'Chăm sóc lead được phân công & tạo báo giá' },
  { role: 'Warehouse Staff', scope: 'Tồn kho, lô sản xuất, mã QR & xuất kho' },
  { role: 'Customer Service', scope: 'Tiếp nhận liên hệ, hỗ trợ đơn hàng & khiếu nại' },
  { role: 'Distributor', scope: 'Đặt hàng B2B, xem vùng phân phối & doanh số riêng' },
  { role: 'Dealer', scope: 'Cổng đại lý riêng, giá đại lý, công nợ & tài liệu bán hàng' },
  { role: 'Farmer', scope: 'Công cụ nhà nông, nhật ký vườn, lịch mùa vụ' },
  { role: 'Customer', scope: 'Xem sản phẩm, giỏ hàng, lịch sử đơn hàng cá nhân' },
  { role: 'Guest', scope: 'Xem nội dung công khai, tra cứu đại lý & mã QR' },
];

export const AdminPage: React.FC = () => {
  const {
    branding,
    categories,
    products,
    articles,
    leads,
    orders,
    quotations,
    dealers,
    dealerApplications,
    integrations,
    technicalRequests,
    auditLogs,
    batches,
    currentUser,
    isDemoMode,
    loginDemo,
    updateBranding,
    saveProduct,
    deleteProduct,
    saveArticle,
    deleteArticle,
    updateLeadStage,
    updateOrderStatus,
    updateQuotationStatus,
    updateDealerApplicationStatus,
    resetDemoData,
    pushToast,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [brandDraft, setBrandDraft] = useState(branding);
  const [prodSearch, setProdSearch] = useState('');
  const [newProdName, setNewProdName] = useState('');
  const [newProdSku, setNewProdSku] = useState('');
  const [newArtTitle, setNewArtTitle] = useState('');

  const allowed =
    currentUser &&
    ['super_admin', 'company_admin', 'sales_manager', 'marketing_manager', 'technical_specialist'].includes(
      currentUser.role,
    );

  const revenueTotal = useMemo(() => orders.reduce((s, o) => s + o.total, 0), [orders]);
  const pipelineChartData = useMemo(
    () =>
      (Object.keys(LEAD_STAGE_LABELS) as LeadStage[]).map((stage) => ({
        name: LEAD_STAGE_LABELS[stage],
        count: leads.filter((l) => l.stage === stage).length,
      })),
    [leads],
  );

  if (!allowed) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-8">
          <Lock className="mx-auto h-9 w-9 text-[#174D35]" />
          <h1 className="mt-4 text-2xl font-bold text-[#17251D]">Hệ thống Quản trị (Admin)</h1>
          <p className="mt-2 text-sm text-[#4A5A50]">
            Chỉ tài khoản quản trị (Super Admin, Sales Manager, Technical Specialist...) mới có quyền truy cập trang này.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {isDemoMode && (
              <button
                type="button"
                onClick={() => loginDemo('admin@agrigrow.demo')}
                className="min-h-[42px] rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white"
              >
                Vào nhanh vai trò Super Admin (DEMO)
              </button>
            )}
            <Link to="/login" className="inline-flex min-h-[42px] items-center rounded-lg border border-[#DDE2D3] px-5 text-sm font-medium">
              Đăng nhập tài khoản khác
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'branding', label: 'Thương hiệu & Cài đặt', icon: Palette },
    { id: 'products', label: 'Sản phẩm & QR', icon: Package },
    { id: 'content', label: 'Nội dung & CMS', icon: FileText },
    { id: 'crm', label: 'CRM Pipeline', icon: Users },
    { id: 'orders', label: 'Đơn hàng & Báo giá', icon: ShoppingBag },
    { id: 'dealers', label: 'Đại lý & Xét duyệt', icon: Building2 },
    { id: 'integrations', label: 'Integration Center', icon: Plug },
    { id: 'rbac', label: 'Phân quyền & Logs', icon: Shield },
  ];

  const handleAddQuickProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdSku.trim()) return;
    const slug = newProdName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-');
    const created: Product = {
      id: `prod-${Date.now()}`,
      sku: newProdSku.trim().toUpperCase(),
      name: newProdName.trim(),
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      categoryId: categories[0].id,
      brand: branding.brandName,
      manufacturer: branding.companyLegalName,
      origin: 'Việt Nam (DEMO)',
      npk: { n: 16, p: 16, k: 16 },
      secondaryNutrients: 'Cập nhật theo hồ sơ',
      micronutrients: 'Cập nhật theo hồ sơ',
      organicContent: 0,
      form: 'Hạt',
      applicationMethod: 'Bón gốc',
      packaging: 'Bao 25 kg',
      variants: [{ id: `v-${Date.now()}`, label: 'Bao 25 kg', weightKg: 25, retailPrice: 650000, dealerPrice: 540000, stockQty: 100 }],
      imageKey: 'npk',
      shortDesc: 'Sản phẩm mới được thêm từ Admin Console (DEMO).',
      description: 'Mô tả mẫu — cần bổ sung thông số và duyệt nhãn trước khi xuất bản chính thức.',
      benefits: ['Hồ sơ đang cập nhật'],
      suitableCrops: ['Lúa'],
      growthStages: ['Sinh trưởng'],
      usageGuide: 'Đọc kỹ nhãn sản phẩm đã phê duyệt.',
      dosageNote: 'Chưa xác nhận liều lượng.',
      safetyWarnings: 'Bảo quản nơi khô ráo.',
      legalNote: 'Bản nháp DEMO.',
      docTitle: 'tech-sheet-draft.txt',
      retailPrice: 650000,
      dealerPrice: 540000,
      stockStatus: 'in_stock',
      published: true,
      featured: false,
      isDemo: true,
      updatedAt: new Date().toISOString().slice(0, 10),
      reviewStatus: 'draft',
    };
    saveProduct(created);
    setNewProdName('');
    setNewProdSku('');
  };

  const handleAddQuickArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArtTitle.trim()) return;
    const slug = `${newArtTitle.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
    saveArticle({
      id: `art-${Date.now()}`,
      slug,
      title: newArtTitle.trim(),
      category: 'Kiến thức phân bón',
      excerpt: 'Bài viết mới tạo từ Admin CMS (DEMO).',
      content: 'Nội dung mẫu được khởi tạo từ Admin CMS.',
      author: currentUser.name,
      reviewer: 'Chờ duyệt',
      publishedAt: new Date().toISOString().slice(0, 10),
      readTimeMinutes: 4,
      tags: ['DEMO'],
      imageKey: 'organic',
      status: 'published',
      isDemo: true,
    });
    setNewArtTitle('');
  };

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full border-b border-[#DDE2D3] bg-white p-4 lg:min-h-[calc(100dvh-4rem)] lg:w-64 lg:border-b-0 lg:border-r">
        <p className="px-2 text-xs font-semibold text-[#68776D]">Admin Console · DEMO</p>
        <nav className="mt-3 flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors ${
                  tab === item.id
                    ? 'bg-[#174D35] text-white'
                    : 'text-[#4A5A50] hover:bg-[#F7F8F2] hover:text-[#17251D]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="mt-6 hidden border-t border-[#EFF1E8] pt-4 lg:block">
          <p className="px-2 text-xs text-[#68776D]">Đang đăng nhập:</p>
          <p className="px-2 text-xs font-semibold text-[#17251D]">{currentUser.name}</p>
          <p className="px-2 text-[11px] text-[#4F8A46]">{currentUser.roleLabel}</p>
          <button
            type="button"
            onClick={resetDemoData}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DDE2D3] px-3 py-2 text-xs font-medium text-[#795548] hover:bg-[#F7F8F2]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Khôi phục dữ liệu DEMO
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {tab === 'overview' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#17251D]">Tổng quan hệ thống (DEMO)</h1>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Tổng giá trị đơn hàng mẫu', value: formatVND(revenueTotal), sub: `${orders.length} đơn hàng` },
                { label: 'Khách hàng tiềm năng (CRM)', value: String(leads.length), sub: `${leads.filter((l) => l.stage === 'new').length} lead mới` },
                { label: 'Sản phẩm / Lô QR', value: `${products.length} / ${batches.length}`, sub: `${categories.length} danh mục` },
                { label: 'Đại lý / Hồ sơ chờ duyệt', value: `${dealers.length} / ${dealerApplications.filter((a) => a.status === 'pending').length}`, sub: `${technicalRequests.length} phiếu kỹ thuật` },
              ].map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-[#DDE2D3] bg-white p-5">
                  <p className="text-xs text-[#68776D]">{kpi.label}</p>
                  <p className="mt-2 font-mono text-xl font-bold text-[#17251D] tabular-nums">{kpi.value}</p>
                  <p className="mt-1 text-xs text-[#4F8A46]">{kpi.sub}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
              <h2 className="text-base font-semibold">Phân bổ phễu CRM Pipeline (số lead theo giai đoạn)</h2>
              <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pipelineChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFF1E8" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#174D35" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {tab === 'branding' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#17251D]">Thương hiệu & Cài đặt vận hành</h1>
              <p className="mt-1 text-sm text-[#4A5A50]">Thay đổi áp dụng ngay lập tức trên toàn website mà không cần sửa source code.</p>
            </div>
            <div className="grid gap-4 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:grid-cols-2">
              <div><label className="mb-1 block text-xs font-medium">Tên thương hiệu</label><input value={brandDraft.brandName} onChange={(e) => setBrandDraft({ ...brandDraft, brandName: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
              <div><label className="mb-1 block text-xs font-medium">Tagline / Slogan</label><input value={brandDraft.tagline} onChange={(e) => setBrandDraft({ ...brandDraft, tagline: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium">Tên pháp lý công ty</label><input value={brandDraft.companyLegalName} onChange={(e) => setBrandDraft({ ...brandDraft, companyLegalName: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
              <div><label className="mb-1 block text-xs font-medium">Màu chính (Primary)</label><div className="flex gap-2"><input type="color" value={brandDraft.primaryColor} onChange={(e) => setBrandDraft({ ...brandDraft, primaryColor: e.target.value })} className="h-10 w-12 rounded border border-[#DDE2D3]" /><input value={brandDraft.primaryColor} onChange={(e) => setBrandDraft({ ...brandDraft, primaryColor: e.target.value })} className="min-h-[42px] flex-1 rounded-lg border border-[#DDE2D3] px-3 font-mono text-xs" /></div></div>
              <div><label className="mb-1 block text-xs font-medium">Màu nhấn vàng lúa (Harvest Gold)</label><div className="flex gap-2"><input type="color" value={brandDraft.goldColor} onChange={(e) => setBrandDraft({ ...brandDraft, goldColor: e.target.value })} className="h-10 w-12 rounded border border-[#DDE2D3]" /><input value={brandDraft.goldColor} onChange={(e) => setBrandDraft({ ...brandDraft, goldColor: e.target.value })} className="min-h-[42px] flex-1 rounded-lg border border-[#DDE2D3] px-3 font-mono text-xs" /></div></div>
              <div><label className="mb-1 block text-xs font-medium">Hotline</label><input value={brandDraft.hotline} onChange={(e) => setBrandDraft({ ...brandDraft, hotline: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
              <div><label className="mb-1 block text-xs font-medium">Email</label><input value={brandDraft.email} onChange={(e) => setBrandDraft({ ...brandDraft, email: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
              <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium">Địa chỉ doanh nghiệp</label><input value={brandDraft.address} onChange={(e) => setBrandDraft({ ...brandDraft, address: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
              <div>
                <label className="mb-1 block text-xs font-medium">Chế độ bán hàng (Commerce Mode)</label>
                <select value={brandDraft.commerceMode} onChange={(e) => setBrandDraft({ ...brandDraft, commerceMode: e.target.value as CommerceMode })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                  <option value="catalogue">Catalogue Only</option>
                  <option value="rfq">Request for Quotation</option>
                  <option value="b2b">B2B Commerce</option>
                  <option value="b2c">B2C Commerce</option>
                  <option value="hybrid">Hybrid Commerce</option>
                </select>
              </div>
              <label className="flex items-center gap-2.5 pt-5 text-sm">
                <input type="checkbox" checked={brandDraft.showPublicPrices} onChange={(e) => setBrandDraft({ ...brandDraft, showPublicPrices: e.target.checked })} className="h-4 w-4 accent-[#174D35]" />
                Hiển thị giá công khai
              </label>
              <div className="sm:col-span-2 pt-2">
                <button type="button" onClick={() => updateBranding(brandDraft)} className="min-h-[44px] rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">
                  Lưu cấu hình thương hiệu
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#17251D]">Quản lý Sản phẩm ({products.length})</h1>
            <form onSubmit={handleAddQuickProduct} className="flex flex-wrap gap-3 rounded-xl border border-[#DDE2D3] bg-white p-4">
              <input required placeholder="Mã SKU (vd: AG-NEW-01)" value={newProdSku} onChange={(e) => setNewProdSku(e.target.value)} className="min-h-[40px] w-44 rounded-lg border border-[#DDE2D3] px-3 font-mono text-xs" />
              <input required placeholder="Tên sản phẩm mới..." value={newProdName} onChange={(e) => setNewProdName(e.target.value)} className="min-h-[40px] flex-1 min-w-[200px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
              <button type="submit" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#174D35] px-4 text-xs font-semibold text-white"><Plus className="h-4 w-4" /> Thêm sản phẩm</button>
              <button type="button" onClick={() => exportToCSV('products-demo.csv', ['SKU', 'Tên', 'Giá lẻ', 'Giá đại lý'], products.map((p) => [p.sku, p.name, p.retailPrice, p.dealerPrice]))} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DDE2D3] px-4 text-xs font-medium"><Download className="h-4 w-4" /> CSV</button>
            </form>
            <input placeholder="Lọc nhanh SKU hoặc tên..." value={prodSearch} onChange={(e) => setProdSearch(e.target.value)} className="min-h-[40px] w-full max-w-sm rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm" />
            <div className="overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]">
                    <th className="px-4 py-3">SKU</th>
                    <th className="px-4 py-3">Tên sản phẩm</th>
                    <th className="px-4 py-3">NPK</th>
                    <th className="px-4 py-3 text-right">Giá lẻ (DEMO)</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF1E8]">
                  {products
                    .filter((p) => `${p.sku} ${p.name}`.toLowerCase().includes(prodSearch.toLowerCase()))
                    .map((p) => (
                      <tr key={p.id}>
                        <td className="px-4 py-2.5 font-mono">{p.sku}</td>
                        <td className="px-4 py-2.5 font-medium text-[#17251D]">{p.name}</td>
                        <td className="px-4 py-2.5 font-mono tabular-nums">{p.npk.n}-{p.npk.p}-{p.npk.k}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatVND(p.retailPrice)}</td>
                        <td className="px-4 py-2.5 text-right">
                          <button type="button" onClick={() => deleteProduct(p.id)} className="p-1 text-[#68776D] hover:text-red-600" aria-label="Xóa"><Trash2 className="h-4 w-4" /></button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'content' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#17251D]">Quản lý Nội dung / CMS ({articles.length})</h1>
            <form onSubmit={handleAddQuickArticle} className="flex flex-wrap gap-3 rounded-xl border border-[#DDE2D3] bg-white p-4">
              <input required placeholder="Tiêu đề bài viết mới..." value={newArtTitle} onChange={(e) => setNewArtTitle(e.target.value)} className="min-h-[40px] flex-1 min-w-[220px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
              <button type="submit" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#174D35] px-4 text-xs font-semibold text-white"><Plus className="h-4 w-4" /> Xuất bản bài mới</button>
            </form>
            <div className="overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
              <table className="w-full text-left text-xs">
                <thead><tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]"><th className="px-4 py-3">Tiêu đề</th><th className="px-4 py-3">Chuyên mục</th><th className="px-4 py-3">Ngày đăng</th><th className="px-4 py-3 text-right">Xóa</th></tr></thead>
                <tbody className="divide-y divide-[#EFF1E8]">
                  {articles.map((a) => (
                    <tr key={a.id}>
                      <td className="px-4 py-2.5 font-medium text-[#17251D]">{a.title}</td>
                      <td className="px-4 py-2.5">{a.category}</td>
                      <td className="px-4 py-2.5 tabular-nums">{a.publishedAt}</td>
                      <td className="px-4 py-2.5 text-right"><button type="button" onClick={() => deleteArticle(a.id)} className="p-1 text-[#68776D] hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'crm' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-bold text-[#17251D]">CRM Pipeline ({leads.length} khách hàng tiềm năng)</h1>
              <button type="button" onClick={() => exportToCSV('crm-leads-demo.csv', ['Tên', 'SĐT', 'Khu vực', 'Nguồn', 'Giai đoạn', 'Ghi chú'], leads.map((l) => [l.name, l.phone, l.region, l.source, l.stage, l.note]))} className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE2D3] bg-white px-4 py-2 text-xs font-medium"><Download className="h-4 w-4" /> Xuất CSV</button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
              <table className="w-full text-left text-xs">
                <thead><tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]"><th className="px-4 py-3">Khách hàng</th><th className="px-4 py-3">SĐT</th><th className="px-4 py-3">Nguồn</th><th className="px-4 py-3">Khu vực</th><th className="px-4 py-3">Giai đoạn</th></tr></thead>
                <tbody className="divide-y divide-[#EFF1E8]">
                  {leads.map((l) => (
                    <tr key={l.id}>
                      <td className="px-4 py-2.5"><p className="font-medium text-[#17251D]">{l.name}</p><p className="text-[11px] text-[#68776D]">{l.note}</p></td>
                      <td className="px-4 py-2.5 font-mono tabular-nums">{l.phone}</td>
                      <td className="px-4 py-2.5">{l.source}</td>
                      <td className="px-4 py-2.5">{l.region}</td>
                      <td className="px-4 py-2.5">
                        <select value={l.stage} onChange={(e) => updateLeadStage(l.id, e.target.value as LeadStage)} className="rounded border border-[#DDE2D3] bg-white px-2 py-1 text-xs">
                          {(Object.keys(LEAD_STAGE_LABELS) as LeadStage[]).map((st) => <option key={st} value={st}>{LEAD_STAGE_LABELS[st]}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-bold text-[#17251D]">Quản lý Đơn hàng ({orders.length})</h1>
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
                <table className="w-full text-left text-xs">
                  <thead><tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]"><th className="px-4 py-3">Mã đơn</th><th className="px-4 py-3">Khách hàng</th><th className="px-4 py-3 text-right">Tổng tiền</th><th className="px-4 py-3">Trạng thái</th></tr></thead>
                  <tbody className="divide-y divide-[#EFF1E8]">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="px-4 py-2.5 font-mono font-semibold">{o.orderCode}</td>
                        <td className="px-4 py-2.5">{o.customerName}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatVND(o.total)}</td>
                        <td className="px-4 py-2.5">
                          <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as typeof o.status)} className="rounded border border-[#DDE2D3] bg-white px-2 py-1 text-xs">
                            <option value="pending">pending</option><option value="confirmed">confirmed</option><option value="shipping">shipping</option><option value="completed">completed</option><option value="cancelled">cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#17251D]">Yêu cầu báo giá ({quotations.length})</h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
                <table className="w-full text-left text-xs">
                  <thead><tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]"><th className="px-4 py-3">Mã</th><th className="px-4 py-3">Đơn vị</th><th className="px-4 py-3">Sản phẩm & SL</th><th className="px-4 py-3">Trạng thái</th></tr></thead>
                  <tbody className="divide-y divide-[#EFF1E8]">
                    {quotations.map((q) => (
                      <tr key={q.id}>
                        <td className="px-4 py-2.5 font-mono font-semibold">{q.code}</td>
                        <td className="px-4 py-2.5">{q.organization} ({q.customerName})</td>
                        <td className="px-4 py-2.5">{q.itemsSummary} · {q.estimatedQty}</td>
                        <td className="px-4 py-2.5">
                          <select value={q.status} onChange={(e) => updateQuotationStatus(q.id, e.target.value as typeof q.status)} className="rounded border border-[#DDE2D3] bg-white px-2 py-1 text-xs">
                            <option value="new">new</option><option value="quoted">quoted</option><option value="negotiating">negotiating</option><option value="won">won</option><option value="closed">closed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'dealers' && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-bold text-[#17251D]">Hồ sơ đăng ký đại lý ({dealerApplications.length})</h1>
              <div className="mt-4 space-y-3">
                {dealerApplications.map((a) => (
                  <div key={a.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DDE2D3] bg-white p-5 text-xs">
                    <div>
                      <p className="text-sm font-semibold text-[#17251D]">{a.companyName}</p>
                      <p className="mt-1 text-[#4A5A50]">{a.representative} · {a.phone} · {a.territory}</p>
                      <p className="mt-1 text-[#68776D]">{a.cooperationNeed}</p>
                    </div>
                    <select value={a.status} onChange={(e) => updateDealerApplicationStatus(a.id, e.target.value as typeof a.status)} className="rounded-lg border border-[#DDE2D3] bg-white px-3 py-1.5 text-xs font-medium">
                      <option value="pending">Chờ duyệt</option><option value="reviewing">Đang khảo sát</option><option value="approved">Đã duyệt (DEMO)</option><option value="rejected">Từ chối</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#17251D]">Danh sách đại lý mẫu ({dealers.length})</h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
                <table className="w-full text-left text-xs">
                  <thead><tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]"><th className="px-4 py-3">Mã</th><th className="px-4 py-3">Tên đại lý</th><th className="px-4 py-3">Cấp</th><th className="px-4 py-3 text-right">Doanh số tháng</th><th className="px-4 py-3 text-right">Công nợ</th></tr></thead>
                  <tbody className="divide-y divide-[#EFF1E8]">
                    {dealers.map((d) => (
                      <tr key={d.id}>
                        <td className="px-4 py-2.5 font-mono">{d.code}</td>
                        <td className="px-4 py-2.5 font-medium">{d.name}</td>
                        <td className="px-4 py-2.5">{d.tier}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatVND(d.monthlySalesActual)}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatVND(d.debtBalance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'integrations' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#17251D]">Integration Center</h1>
              <p className="mt-1 text-sm text-[#4A5A50]">
                Kiến trúc REST API / Webhooks / Adapter Pattern. Không hiển thị trạng thái Connected khi chưa kết nối thực tế.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {integrations.map((int) => (
                <div key={int.id} className="rounded-xl border border-[#DDE2D3] bg-white p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#68776D]">{int.group}</p>
                      <h2 className="mt-0.5 text-base font-semibold text-[#17251D]">{int.name}</h2>
                    </div>
                    <span className="text-xs font-medium text-[#795548]">
                      {int.status === 'demo_fallback' ? 'Fallback nội bộ' : 'Chưa kết nối'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A5A50]">{int.purpose}</p>
                  <p className="mt-2 text-xs text-[#68776D]"><strong>Phạm vi:</strong> {int.syncScope.join(', ')}</p>
                  <p className="mt-2 font-mono text-[11px] text-[#68776D]">{int.envKeyHint}</p>
                  <button type="button" onClick={() => pushToast('info', `${int.name}: ${int.docsNote}`)} className="mt-3 text-xs font-semibold text-[#174D35] underline">
                    Kiểm tra hướng dẫn cấu hình
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'rbac' && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-bold text-[#17251D]">Ma trận 14 vai trò RBAC</h1>
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#DDE2D3] bg-white">
                <table className="w-full text-left text-xs">
                  <thead><tr className="border-b border-[#DDE2D3] bg-[#F7F8F2] text-[#68776D]"><th className="px-4 py-3">Vai trò</th><th className="px-4 py-3">Phạm vi quyền hạn</th></tr></thead>
                  <tbody className="divide-y divide-[#EFF1E8]">
                    {ALL_14_ROLES.map((r) => (
                      <tr key={r.role}><td className="px-4 py-2.5 font-semibold text-[#17251D]">{r.role}</td><td className="px-4 py-2.5 text-[#4A5A50]">{r.scope}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#17251D]">Audit Logs gần đây</h2>
              <div className="mt-4 space-y-2 rounded-xl border border-[#DDE2D3] bg-white p-4 text-xs">
                {auditLogs.slice(0, 15).map((log) => (
                  <div key={log.id} className="flex flex-wrap justify-between gap-2 border-b border-[#EFF1E8] pb-2 last:border-b-0">
                    <span><strong>{log.module}</strong> · {log.action} ({log.actor})</span>
                    <span className="font-mono text-[#68776D] tabular-nums">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
