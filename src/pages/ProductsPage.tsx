import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Download, Search, ShoppingCart, GitCompare, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/common/MediaFrame';
import { exportToCSV, formatVND } from '../utils/calculations';

export const ProductsPage: React.FC<{ shopMode?: boolean }> = ({ shopMode = false }) => {
  const {
    branding,
    categories,
    products,
    crops,
    currentUser,
    compareIds,
    toggleCompare,
    clearCompare,
    addToCart,
    pushToast,
  } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [selectedForm, setSelectedForm] = useState('all');
  const [selectedMethod, setSelectedMethod] = useState('all');
  const [showCompareModal, setShowCompareModal] = useState(false);

  const activeCategory = searchParams.get('category') || 'all';
  const isDealer = currentUser?.role === 'dealer' || currentUser?.role === 'distributor';
  const canBuyOnline =
    branding.commerceMode === 'b2c' ||
    branding.commerceMode === 'b2b' ||
    branding.commerceMode === 'hybrid';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.published) return false;
      if (activeCategory !== 'all' && p.categoryId !== activeCategory) return false;
      if (selectedCrop !== 'all' && !p.suitableCrops.includes(selectedCrop)) return false;
      if (selectedForm !== 'all' && p.form !== selectedForm) return false;
      if (selectedMethod !== 'all' && p.applicationMethod !== selectedMethod) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.shortDesc} ${p.suitableCrops.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, activeCategory, selectedCrop, selectedForm, selectedMethod, query]);

  const compareProducts = products.filter((p) => compareIds.includes(p.id));

  const handleDownloadCatalog = () => {
    exportToCSV(
      'agri-grow-catalogue-demo.csv',
      ['SKU', 'Tên sản phẩm', 'N', 'P2O5', 'K2O', 'Hữu cơ (%)', 'Dạng', 'Phương pháp', 'Quy cách', 'Giá lẻ (DEMO)'],
      filtered.map((p) => [
        p.sku,
        p.name,
        p.npk.n,
        p.npk.p,
        p.npk.k,
        p.organicContent,
        p.form,
        p.applicationMethod,
        p.packaging,
        p.retailPrice,
      ]),
    );
    pushToast('success', 'Đã tải xuống bảng catalogue CSV (DEMO).');
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DDE2D3] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#4F8A46]">
            {shopMode ? 'Cửa hàng trực tuyến B2B & B2C' : 'Catalogue kỹ thuật'} · Dữ liệu DEMO
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">
            {shopMode ? 'Đặt mua phân bón' : 'Danh mục sản phẩm phân bón'}
          </h1>
          <p className="mt-1.5 text-sm text-[#4A5A50]">
            Hiển thị <span className="font-mono tabular-nums font-semibold">{filtered.length}</span> / {products.length} sản phẩm mẫu
            {isDealer ? ' · Đang áp dụng bảng giá đại lý (DEMO)' : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDownloadCatalog}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#DDE2D3] bg-white px-4 text-sm font-medium text-[#17251D] hover:border-[#174D35]"
          >
            <Download className="h-4 w-4" />
            Tải catalogue CSV
          </button>
          <Link
            to="/quotation"
            className="inline-flex min-h-[42px] items-center rounded-lg bg-[#174D35] px-4 text-sm font-semibold text-white hover:bg-[#103A27]"
          >
            Yêu cầu báo giá sỉ
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-xl border border-[#DDE2D3] bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative sm:col-span-2 lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68776D]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên, SKU, cây trồng..."
            className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] pl-9 pr-3 text-sm focus:border-[#174D35] focus:outline-none"
          />
        </div>
        <select
          value={activeCategory}
          onChange={(e) =>
            setSearchParams(e.target.value === 'all' ? {} : { category: e.target.value })
          }
          className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm"
        >
          <option value="all">Tất cả 15 danh mục</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm"
        >
          <option value="all">Tất cả cây trồng</option>
          {crops.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={selectedMethod}
          onChange={(e) => setSelectedMethod(e.target.value)}
          className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm"
        >
          <option value="all">Phương pháp bón</option>
          <option value="Bón gốc">Bón gốc</option>
          <option value="Phun lá">Phun lá</option>
          <option value="Tưới nhỏ giọt">Tưới nhỏ giọt</option>
          <option value="Cải tạo đất">Cải tạo đất</option>
        </select>
      </div>

      {/* Form quick chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {['all', 'Hạt', 'Bột hòa tan', 'Dung dịch', 'Viên nén', 'Hữu cơ vi sinh'].map((form) => (
          <button
            key={form}
            type="button"
            onClick={() => setSelectedForm(form)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedForm === form
                ? 'bg-[#174D35] text-white'
                : 'border border-[#DDE2D3] bg-white text-[#4A5A50] hover:border-[#174D35]'
            }`}
          >
            {form === 'all' ? 'Mọi dạng phân' : form}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#DDE2D3] bg-white p-12 text-center">
          <p className="text-base font-semibold text-[#17251D]">Không tìm thấy sản phẩm phù hợp</p>
          <p className="mt-1 text-sm text-[#68776D]">Hãy thử xóa bớt bộ lọc hoặc tìm bằng từ khóa khác.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCrop('all');
              setSelectedForm('all');
              setSelectedMethod('all');
              setSearchParams({});
            }}
            className="mt-4 rounded-lg bg-[#174D35] px-4 py-2 text-sm font-medium text-white"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const unitPrice = isDealer ? product.dealerPrice : product.retailPrice;
            const compared = compareIds.includes(product.id);
            const firstVariant = product.variants[0];
            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#DDE2D3] bg-white"
              >
                <Link to={`/products/${product.slug}`} className="block">
                  <MediaFrame mediaKey={product.imageKey} aspectClass="aspect-[4/3]" />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#68776D] tabular-nums">
                    {product.sku} · {product.form} · {product.packaging}
                  </p>
                  <Link
                    to={`/products/${product.slug}`}
                    className="mt-1.5 text-base font-semibold text-[#17251D] hover:text-[#174D35]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#4A5A50]">
                    {product.shortDesc}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#4A5A50] tabular-nums">
                    NPK: {product.npk.n}-{product.npk.p}-{product.npk.k}
                    {product.organicContent > 0 ? ` · Hữu cơ: ${product.organicContent}%` : ''}
                  </p>
                  <div className="mt-auto pt-4">
                    <div className="flex items-baseline justify-between border-t border-[#EFF1E8] pt-3">
                      <span className="font-mono text-base font-semibold text-[#174D35] tabular-nums">
                        {branding.showPublicPrices || isDealer
                          ? formatVND(unitPrice)
                          : 'Liên hệ báo giá'}
                      </span>
                      <span className="text-xs text-[#68776D]">
                        {product.stockStatus === 'in_stock' ? 'Còn hàng' : 'Sắp hết hàng'}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      {canBuyOnline && (branding.showPublicPrices || isDealer) ? (
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              productId: product.id,
                              variantId: firstVariant.id,
                              variantLabel: firstVariant.label,
                              name: product.name,
                              sku: product.sku,
                              unitPrice,
                              quantity: 1,
                              imageKey: product.imageKey,
                            })
                          }
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#174D35] px-3 text-xs font-semibold text-white hover:bg-[#103A27]"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Thêm giỏ
                        </button>
                      ) : (
                        <Link
                          to="/quotation"
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-[#174D35] px-3 text-xs font-semibold text-white"
                        >
                          Báo giá
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${
                          compared
                            ? 'border-[#174D35] bg-[#174D35]/10 text-[#174D35]'
                            : 'border-[#DDE2D3] text-[#4A5A50] hover:border-[#174D35]'
                        }`}
                      >
                        <GitCompare className="h-3.5 w-3.5" />
                        {compared ? 'Đã chọn' : 'So sánh'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-16 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-[#174D35] bg-white px-4 py-2.5 shadow-xl md:bottom-6">
          <span className="text-xs font-semibold text-[#17251D]">
            So sánh {compareIds.length}/4 sản phẩm
          </span>
          <button
            type="button"
            onClick={() => setShowCompareModal(true)}
            className="rounded-lg bg-[#174D35] px-3 py-1.5 text-xs font-semibold text-white"
          >
            Xem bảng so sánh
          </button>
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-[#68776D] hover:text-[#17251D]"
          >
            Xóa
          </button>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-4xl overflow-auto rounded-xl bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#DDE2D3] pb-4">
              <h2 className="text-lg font-semibold text-[#17251D]">So sánh sản phẩm (DEMO)</h2>
              <button type="button" onClick={() => setShowCompareModal(false)} className="p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DDE2D3]">
                    <th className="py-3 pr-4 text-xs text-[#68776D]">Tiêu chí</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="min-w-[180px] py-3 pr-4 font-semibold text-[#17251D]">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF1E8] text-xs">
                  <tr>
                    <td className="py-3 pr-4 text-[#68776D]">SKU</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 pr-4 font-mono">{p.sku}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#68776D]">N-P-K (%)</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 pr-4 font-mono tabular-nums">
                        {p.npk.n}-{p.npk.p}-{p.npk.k}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#68776D]">Hữu cơ (%)</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 pr-4 font-mono tabular-nums">{p.organicContent}%</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#68776D]">Dạng / Bón</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 pr-4">{p.form} · {p.applicationMethod}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#68776D]">Quy cách</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 pr-4">{p.packaging}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#68776D]">Giá tham khảo (DEMO)</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-3 pr-4 font-mono font-semibold text-[#174D35] tabular-nums">
                        {branding.showPublicPrices ? formatVND(p.retailPrice) : 'Liên hệ'}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
