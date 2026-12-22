import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, ShoppingCart, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/common/MediaFrame';
import { formatVND } from '../utils/calculations';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, categories, branding, currentUser, addToCart, pushToast } = useStore();
  const product = products.find((p) => p.slug === slug);
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#17251D]">Không tìm thấy sản phẩm</h1>
        <Link to="/products" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#174D35]">
          <ArrowLeft className="h-4 w-4" /> Quay lại danh mục sản phẩm
        </Link>
      </main>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const variant = product.variants[variantIdx] || product.variants[0];
  const isDealer = currentUser?.role === 'dealer' || currentUser?.role === 'distributor';
  const unitPrice = isDealer ? variant.dealerPrice : variant.retailPrice;
  const related = products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 3);

  const handleDownloadSpec = () => {
    const text = [
      `TÀI LIỆU KỸ THUẬT MẪU (DEMO) — ${branding.brandName}`,
      `Sản phẩm: ${product.name}`,
      `SKU: ${product.sku}`,
      `Danh mục: ${category?.name || ''}`,
      `NPK: ${product.npk.n}-${product.npk.p}-${product.npk.k}`,
      `Hữu cơ: ${product.organicContent}%`,
      `Dạng: ${product.form} | Phương pháp: ${product.applicationMethod}`,
      `Cây trồng phù hợp: ${product.suitableCrops.join(', ')}`,
      `Hướng dẫn: ${product.usageGuide}`,
      `Lưu ý liều lượng: ${product.dosageNote}`,
      `Cảnh báo bảo quản: ${product.safetyWarnings}`,
      `Hồ sơ pháp lý: ${product.legalNote}`,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.sku}-tech-sheet-demo.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    pushToast('success', 'Đã tải tài liệu kỹ thuật mẫu.');
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link to="/products" className="inline-flex items-center gap-1.5 text-sm text-[#4A5A50] hover:text-[#174D35]">
        <ArrowLeft className="h-4 w-4" /> Danh mục sản phẩm
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <MediaFrame mediaKey={product.imageKey} aspectClass="aspect-[4/3]" className="rounded-xl border border-[#DDE2D3]" />
          <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#DDE2D3] bg-white p-4">
            <div className="shrink-0 rounded-lg border border-[#EFF1E8] bg-white p-2">
              <QRCodeSVG value={`https://agrigrow.example.vn/traceability?code=${product.sku}`} size={72} />
            </div>
            <div className="text-xs leading-relaxed text-[#4A5A50]">
              <p className="font-semibold text-[#17251D]">Mã QR tra cứu sản phẩm (DEMO)</p>
              <p className="mt-0.5">Mã SKU: <span className="font-mono">{product.sku}</span></p>
              <Link to={`/traceability?code=${product.sku}`} className="mt-1 inline-block font-medium text-[#174D35] underline">
                Kiểm tra tại trang truy xuất
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs text-[#68776D] tabular-nums">
            {category?.name} · {product.sku} · {product.origin}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5A50]">{product.description}</p>

          <div className="mt-6 rounded-xl border border-[#DDE2D3] bg-white p-5">
            <p className="font-mono text-2xl font-bold text-[#174D35] tabular-nums">
              {branding.showPublicPrices || isDealer
                ? formatVND(unitPrice)
                : 'Liên hệ báo giá'}
            </p>
            <p className="mt-1 text-xs text-[#68776D]">
              {isDealer ? 'Giá đại lý mẫu (DEMO)' : 'Giá bán lẻ tham khảo (DEMO)'} · Còn {variant.stockQty} đơn vị mẫu
            </p>

            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-[#17251D]">Chọn quy cách:</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantIdx(i)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-medium ${
                      i === variantIdx
                        ? 'border-[#174D35] bg-[#174D35] text-white'
                        : 'border-[#DDE2D3] bg-[#F7F8F2] text-[#17251D]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-lg border border-[#DDE2D3]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-11 w-10 text-base font-medium"
                >
                  −
                </button>
                <span className="w-10 text-center font-mono text-sm tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="h-11 w-10 text-base font-medium"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    productId: product.id,
                    variantId: variant.id,
                    variantLabel: variant.label,
                    name: product.name,
                    sku: product.sku,
                    unitPrice,
                    quantity: qty,
                    imageKey: product.imageKey,
                  })
                }
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white hover:bg-[#103A27]"
              >
                <ShoppingCart className="h-4 w-4" />
                Thêm vào giỏ hàng
              </button>
              <Link
                to="/quotation"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#DDE2D3] px-4 text-sm font-medium text-[#17251D] hover:border-[#174D35]"
              >
                Báo giá sỉ
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadSpec}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#174D35] hover:underline"
          >
            <Download className="h-4 w-4" />
            Tải tài liệu kỹ thuật ({product.docTitle})
          </button>
        </div>
      </div>

      {/* Specs & Guide */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#17251D]">Thành phần dinh dưỡng (DEMO)</h2>
          <dl className="mt-4 divide-y divide-[#EFF1E8] text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-[#68776D]">Đạm (N) – Lân (P₂O₅) – Kali (K₂O)</dt>
              <dd className="font-mono font-semibold text-[#17251D] tabular-nums">
                {product.npk.n}% – {product.npk.p}% – {product.npk.k}%
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#68776D]">Hàm lượng hữu cơ</dt>
              <dd className="font-mono font-semibold tabular-nums">{product.organicContent}%</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#68776D]">Trung lượng</dt>
              <dd className="text-right text-[#17251D]">{product.secondaryNutrients}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#68776D]">Vi lượng</dt>
              <dd className="text-right text-[#17251D]">{product.micronutrients}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#68776D]">Dạng / Phương pháp</dt>
              <dd>{product.form} · {product.applicationMethod}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#17251D]">Hướng dẫn & Cảnh báo an toàn</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5A50]">{product.usageGuide}</p>
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-[#F7F8F2] p-3 text-xs leading-relaxed text-[#795548]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{product.dosageNote}</span>
          </p>
          <p className="mt-3 text-xs text-[#68776D]">
            <strong>Bảo quản:</strong> {product.safetyWarnings}
          </p>
          <p className="mt-2 text-xs text-[#68776D]">
            <strong>Hồ sơ:</strong> {product.legalNote}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-[#17251D]">Sản phẩm cùng danh mục</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.id} to={`/products/${p.slug}`} className="rounded-xl border border-[#DDE2D3] bg-white p-4 hover:border-[#174D35]">
                <p className="font-mono text-xs text-[#68776D]">{p.sku}</p>
                <p className="mt-1 text-sm font-semibold text-[#17251D]">{p.name}</p>
                <p className="mt-2 font-mono text-sm font-semibold text-[#174D35] tabular-nums">
                  {branding.showPublicPrices ? formatVND(p.retailPrice) : 'Liên hệ'}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
