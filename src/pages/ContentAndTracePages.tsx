import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Camera, Download, QrCode, Search, ShieldAlert, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/common/MediaFrame';

export const AcademyListPage: React.FC<{ newsOnly?: boolean }> = ({ newsOnly = false }) => {
  const { articles } = useStore();
  const [cat, setCat] = useState('all');
  const [search, setSearch] = useState('');

  const categories = Array.from(new Set(articles.map((a) => a.category)));
  const filtered = articles.filter((a) => {
    if (a.status !== 'published') return false;
    if (newsOnly && !['Tin tức doanh nghiệp', 'Thị trường nông nghiệp', 'Mô hình thực nghiệm'].includes(a.category)) {
      return false;
    }
    if (cat !== 'all' && a.category !== cat) return false;
    if (search.trim() && !`${a.title} ${a.excerpt}`.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs font-semibold text-[#4F8A46]">
        {newsOnly ? 'Bản tin doanh nghiệp & thị trường' : 'Agri Academy'} · Dữ liệu DEMO
      </p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">
        {newsOnly ? 'Tin tức & Mô hình thực nghiệm' : 'Kiến thức nhà nông'}
      </h1>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68776D]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm kiếm bài viết..." className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white pl-9 pr-3 text-sm" />
        </div>
        {!newsOnly && (
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
            <option value="all">Tất cả chuyên mục</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        )}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((art) => (
          <Link key={art.id} to={`/news/${art.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-[#DDE2D3] bg-white hover:border-[#174D35]">
            <MediaFrame mediaKey={art.imageKey} aspectClass="aspect-[4/3]" />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-[#68776D]">
                {art.category} · {art.readTimeMinutes} phút đọc{art.videoDuration ? ` · Video ${art.videoDuration}` : ''}
              </p>
              <h2 className="mt-2 text-base font-semibold text-[#17251D] group-hover:text-[#174D35]">{art.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-[#4A5A50]">{art.excerpt}</p>
              <p className="mt-auto pt-4 text-xs text-[#68776D]">{art.publishedAt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = useStore();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Không tìm thấy bài viết</h1>
        <Link to="/academy" className="mt-4 inline-block text-sm font-semibold text-[#174D35] underline">Quay lại Học viện</Link>
      </main>
    );
  }

  const related = articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link to="/academy" className="inline-flex items-center gap-1.5 text-sm text-[#4A5A50] hover:text-[#174D35]">
        <ArrowLeft className="h-4 w-4" /> Học viện nhà nông
      </Link>
      <p className="mt-6 text-xs text-[#68776D]">
        {article.category} · {article.publishedAt} · {article.readTimeMinutes} phút đọc
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">{article.title}</h1>
      <p className="mt-2 text-xs text-[#4A5A50]">
        Tác giả: {article.author} · Kiểm duyệt: {article.reviewer}
      </p>
      <MediaFrame mediaKey={article.imageKey} aspectClass="aspect-[16/9]" className="mt-6 rounded-xl border border-[#DDE2D3]" />
      <div className="mt-8 whitespace-pre-line text-base leading-relaxed text-[#17251D]">
        {article.content}
      </div>
      {related.length > 0 && (
        <section className="mt-12 border-t border-[#DDE2D3] pt-8">
          <h2 className="text-lg font-semibold text-[#17251D]">Bài viết liên quan</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} to={`/news/${r.slug}`} className="rounded-xl border border-[#DDE2D3] bg-white p-4 hover:border-[#174D35]">
                <p className="text-xs text-[#68776D]">{r.publishedAt}</p>
                <p className="mt-1 text-sm font-medium text-[#17251D]">{r.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export const DownloadsPage: React.FC = () => {
  const { downloads, pushToast, branding } = useStore();
  const handleDownload = (title: string, description: string) => {
    const content = `${branding.brandName} — TÀI LIỆU MẪU (DEMO)\n\nTiêu đề: ${title}\nMô tả: ${description}\n\nLưu ý: Đây là tệp minh họa trong phiên bản DEMO V1.0.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agri-grow-tai-lieu-demo.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    pushToast('success', 'Đã tải tài liệu mẫu.');
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs font-semibold text-[#4F8A46]">Thư viện số hóa</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">Tài liệu & Catalogue kỹ thuật</h1>
      <div className="mt-8 space-y-4">
        {downloads.map((doc) => (
          <div key={doc.id} className="flex flex-col justify-between gap-4 rounded-xl border border-[#DDE2D3] bg-white p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs text-[#68776D]">{doc.category} · {doc.format} · {doc.updatedAt}</p>
              <h2 className="mt-1 text-base font-semibold text-[#17251D]">{doc.title}</h2>
              <p className="mt-1 text-sm text-[#4A5A50]">{doc.description}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDownload(doc.title, doc.description)}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#174D35] px-4 text-sm font-medium text-white"
            >
              <Download className="h-4 w-4" />
              Tải xuống
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export const TraceabilityPage: React.FC = () => {
  const { batches, products } = useStore();
  const [searchParams] = useSearchParams();
  const [inputCode, setInputCode] = useState(searchParams.get('code') || 'LO-DEMO-2026-001');
  const [lookedUp, setLookedUp] = useState<string>(searchParams.get('code') || 'LO-DEMO-2026-001');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const matchedBatch = batches.find(
    (b) => b.batchCode.toLowerCase() === lookedUp.trim().toLowerCase() || b.productSku.toLowerCase() === lookedUp.trim().toLowerCase(),
  );
  const matchedProduct = matchedBatch
    ? products.find((p) => p.id === matchedBatch.productId)
    : products.find((p) => p.sku.toLowerCase() === lookedUp.trim().toLowerCase());

  useEffect(() => {
    if (!cameraOpen) return;
    let activeStream: MediaStream | null = null;
    let timerId: number | null = null;

    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: 'environment' } })
      .then((stream) => {
        activeStream = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => undefined);
        }
        // Try native BarcodeDetector when available
        const BD = (window as unknown as { BarcodeDetector?: new (opts: { formats: string[] }) => { detect: (el: HTMLVideoElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector;
        if (BD) {
          const detector = new BD({ formats: ['qr_code'] });
          timerId = window.setInterval(async () => {
            if (!videoRef.current) return;
            try {
              const found = await detector.detect(videoRef.current);
              if (found.length > 0 && found[0].rawValue) {
                const raw = found[0].rawValue;
                const extracted = raw.includes('code=') ? raw.split('code=')[1].split('&')[0] : raw;
                setInputCode(extracted);
                setLookedUp(extracted);
                setCameraOpen(false);
              }
            } catch {
              // ignore frame errors
            }
          }, 700);
        }
      })
      .catch(() => {
        setCameraError('Không thể truy cập camera thiết bị. Vui lòng nhập mã lô thủ công bên dưới.');
      });

    return () => {
      if (timerId) window.clearInterval(timerId);
      activeStream?.getTracks().forEach((t) => t.stop());
    };
  }, [cameraOpen]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs font-semibold text-[#4F8A46]">Truy xuất sản phẩm</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">Tra cứu mã lô & QR Code</h1>
      <p className="mt-2 max-w-2xl text-sm text-[#4A5A50]">
        Nhập mã lô hoặc mã SKU (ví dụ DEMO: <span className="font-mono font-semibold">LO-DEMO-2026-001</span>) hoặc mở camera để quét mã QR.
      </p>

      <div className="mt-6 flex flex-wrap gap-3 rounded-xl border border-[#DDE2D3] bg-white p-4">
        <div className="relative flex-1 min-w-[220px]">
          <QrCode className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68776D]" />
          <input
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Nhập mã lô hoặc SKU..."
            className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] pl-10 pr-3 font-mono text-sm"
          />
        </div>
        <button type="button" onClick={() => setLookedUp(inputCode)} className="min-h-[44px] rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white">
          Tra cứu
        </button>
        <button
          type="button"
          onClick={() => {
            setCameraError(null);
            setCameraOpen((v) => !v);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DDE2D3] px-4 text-sm font-medium text-[#17251D]"
        >
          <Camera className="h-4 w-4" />
          Quét QR
        </button>
      </div>

      {cameraOpen && (
        <div className="mt-4 rounded-xl border border-[#DDE2D3] bg-white p-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-medium">Camera quét mã QR</p>
            <button type="button" onClick={() => setCameraOpen(false)} className="p-1"><X className="h-4 w-4" /></button>
          </div>
          {cameraError ? (
            <p className="text-sm text-red-700">{cameraError}</p>
          ) : (
            <video ref={videoRef} className="max-h-72 w-full rounded-lg bg-black object-cover" muted playsInline />
          )}
        </div>
      )}

      <div className="mt-6 rounded-xl border border-[#DDE2D3] bg-white p-6">
        {matchedBatch || matchedProduct ? (
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#795548]">
                <ShieldAlert className="h-4 w-4" />
                BẢN GHI TRUY XUẤT MẪU (DEMO) — Không phải tem xác thực chính hãng thực tế
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#17251D]">
                {matchedBatch?.productName || matchedProduct?.name}
              </h2>
              <dl className="mt-4 divide-y divide-[#EFF1E8] text-sm">
                <div className="flex justify-between py-2"><dt className="text-[#68776D]">Mã lô</dt><dd className="font-mono font-semibold">{matchedBatch?.batchCode || 'Chưa gắn lô mẫu'}</dd></div>
                <div className="flex justify-between py-2"><dt className="text-[#68776D]">SKU</dt><dd className="font-mono">{matchedBatch?.productSku || matchedProduct?.sku}</dd></div>
                {matchedBatch && (
                  <>
                    <div className="flex justify-between py-2"><dt className="text-[#68776D]">Ngày sản xuất</dt><dd className="font-mono tabular-nums">{matchedBatch.manufacturedDate}</dd></div>
                    <div className="flex justify-between py-2"><dt className="text-[#68776D]">Hạn sử dụng</dt><dd className="font-mono tabular-nums">{matchedBatch.expiryDate}</dd></div>
                    <div className="flex justify-between py-2"><dt className="text-[#68776D]">Kho phân phối</dt><dd>{matchedBatch.warehouse}</dd></div>
                  </>
                )}
              </dl>
              {matchedProduct && (
                <Link to={`/products/${matchedProduct.slug}`} className="mt-4 inline-block text-sm font-semibold text-[#174D35] underline">
                  Xem hướng dẫn sử dụng sản phẩm
                </Link>
              )}
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl bg-[#F7F8F2] p-5 md:col-span-4">
              <QRCodeSVG value={matchedBatch?.qrValue || `https://agrigrow.example.vn/traceability?code=${lookedUp}`} size={136} />
              <p className="mt-3 text-center text-xs text-[#68776D]">Mã QR minh họa để kiểm thử</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#4A5A50]">Không tìm thấy mã lô hoặc SKU "{lookedUp}". Hãy thử nhập LO-DEMO-2026-001 đến LO-DEMO-2026-012.</p>
        )}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-[#17251D]">Các mã lô mẫu để kiểm thử nhanh:</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {batches.slice(0, 6).map((b) => (
            <button key={b.batchCode} type="button" onClick={() => { setInputCode(b.batchCode); setLookedUp(b.batchCode); }} className="rounded-lg border border-[#DDE2D3] bg-white px-3 py-1.5 font-mono text-xs hover:border-[#174D35]">
              {b.batchCode}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};
