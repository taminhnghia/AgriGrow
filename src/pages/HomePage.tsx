import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Package,
  Sprout,
  MessageSquare,
  MapPin,
  Calculator,
  QrCode,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/common/MediaFrame';
import { AnimatedCounter, Reveal } from '../components/common/Motion';
import { formatVND } from '../utils/calculations';

const MARQUEE_ITEMS = [
  '15 danh mục phân bón chuẩn hóa',
  '40 sản phẩm mẫu DEMO',
  '25 giải pháp theo cây trồng',
  '10 công cụ nông nghiệp thông minh',
  'Cổng thông tin đại lý B2B',
  'CRM Pipeline 8 giai đoạn',
  'Truy xuất mã lô QR Code',
  'Powered by NEXO ONE',
];

export const HomePage: React.FC = () => {
  const { branding, categories, products, crops, trials, dealers, articles, createLead } = useStore();
  const [selectedRegion, setSelectedRegion] = useState<string>('Tất cả');
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', region: '', interest: 'Tư vấn dinh dưỡng cây trồng', note: '' });
  const [submitted, setSubmitted] = useState(false);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const featuredCrops = crops.slice(0, 8);
  const featuredArticles = articles.slice(0, 3);
  const regions = ['Tất cả', 'Đồng bằng sông Cửu Long', 'Đông Nam Bộ', 'Tây Nguyên', 'Miền Trung', 'Miền Bắc'];
  const filteredDealers =
    selectedRegion === 'Tất cả' ? dealers.slice(0, 6) : dealers.filter((d) => d.region === selectedRegion).slice(0, 6);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) return;
    createLead({
      name: leadForm.name.trim(),
      phone: leadForm.phone.trim(),
      email: '',
      region: leadForm.region.trim() || 'Việt Nam',
      source: 'Đăng ký tư vấn',
      note: `${leadForm.interest}${leadForm.note ? ` — ${leadForm.note}` : ''}`,
    });
    setLeadForm({ name: '', phone: '', region: '', interest: 'Tư vấn dinh dưỡng cây trồng', note: '' });
    setSubmitted(true);
  };

  return (
    <main className="overflow-x-clip">
      {/* Section 01: Hero Banner with slow Ken Burns drift & staggered entrance */}
      <section className="relative overflow-hidden bg-[#174D35] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <MediaFrame
            mediaKey="hero"
            aspectClass="h-full w-full"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full rounded-none"
            imgClassName="animate-hero-drift"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,42,29,0.92) 0%, rgba(16,42,29,0.74) 48%, rgba(16,42,29,0.28) 100%)',
            }}
          />
        </div>
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:min-h-[600px] lg:px-8">
          <p
            className="animate-hero-enter text-sm font-medium text-[#D6A84B]"
            style={{ animationDelay: '40ms' }}
          >
            {branding.brandName} · {branding.tagline}
          </p>
          <h1
            className="animate-hero-enter mt-4 max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            style={{ textWrap: 'balance', animationDelay: '130ms' }}
          >
            {branding.heroHeadline}
          </h1>
          <p
            className="animate-hero-enter mt-5 max-w-2xl text-base leading-relaxed text-[#F7F8F2]/88 sm:text-lg"
            style={{ animationDelay: '220ms' }}
          >
            {branding.heroSubheadline}
          </p>
          <div
            className="animate-hero-enter mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '320ms' }}
          >
            <Link
              to="/products"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#D6A84B] px-6 py-3 text-sm font-semibold text-[#17251D] hover:opacity-90 whitespace-nowrap"
            >
              Khám phá sản phẩm
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/crops"
              className="btn-press inline-flex min-h-[48px] items-center rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs hover:bg-white/20 whitespace-nowrap"
            >
              Tìm giải pháp cây trồng
            </Link>
            <Link
              to="/dealer-register"
              className="inline-flex min-h-[48px] items-center px-4 py-3 text-sm font-medium text-[#F7F8F2] underline underline-offset-4 transition-colors hover:text-[#D6A84B] whitespace-nowrap"
            >
              Trở thành đại lý
            </Link>
          </div>
          <p
            className="animate-hero-enter mt-8 text-xs font-medium text-[#F7F8F2]/75"
            style={{ animationDelay: '420ms' }}
          >
            Powered by NEXO ONE · Nền tảng số hóa doanh nghiệp nông nghiệp
          </p>
        </div>
      </section>

      {/* Smooth Continuous Marquee Strip */}
      <div className="overflow-hidden border-b border-[#DDE2D3] bg-[#103A27] py-3 text-[#F7F8F2]">
        <div className="animate-marquee items-center gap-10 pr-10 text-xs font-medium tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span className={item.includes('NEXO ONE') ? 'text-[#D6A84B] font-semibold' : ''}>
                {item}
              </span>
              <span aria-hidden="true" className="text-[#D6A84B]/60">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Section 02: Quick Navigation */}
      <section className="border-b border-[#DDE2D3] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { to: '/products', icon: Package, title: 'Sản phẩm', sub: '15 danh mục mẫu' },
              { to: '/crops', icon: Sprout, title: 'Giải pháp cây trồng', sub: '25 cây trọng điểm' },
              { to: '/contact', icon: MessageSquare, title: 'Tư vấn kỹ thuật', sub: 'Kết nối chuyên gia' },
              { to: '/dealers', icon: MapPin, title: 'Tìm đại lý', sub: '20 điểm bán mẫu' },
              { to: '/tools', icon: Calculator, title: 'Công cụ nhà nông', sub: 'Tính toán & nhật ký' },
              { to: '/traceability', icon: QrCode, title: 'Tra cứu sản phẩm', sub: 'Quét mã lô QR' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.to} delayMs={i * 55}>
                  <Link
                    to={item.to}
                    className="card-interactive group flex h-full flex-col items-start rounded-lg border border-[#DDE2D3] bg-[#F7F8F2]/60 p-4 hover:bg-white"
                  >
                    <Icon className="h-5 w-5 text-[#174D35] transition-transform duration-300 group-hover:scale-110" />
                    <span className="mt-3 text-sm font-semibold text-[#17251D] group-hover:text-[#174D35]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 text-xs text-[#68776D]">{item.sub}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 03: Company Intro + Animated System Counters */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <Reveal direction="left" className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold text-[#4F8A46]">Về {branding.brandName}</p>
            <h2
              className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Đồng hành khoa học từ nền đất khỏe đến mùa vụ bền vững
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A50]">
              Chúng tôi xây dựng nền tảng doanh nghiệp phân bón hiện đại kết nối chặt chẽ giữa
              catalogue sản phẩm minh bạch, hướng dẫn dinh dưỡng theo giai đoạn cây trồng,
              công cụ tính toán thực tế và hệ thống phân phối có trách nhiệm.
            </p>
            <div className="mt-8 grid gap-6 border-t border-[#DDE2D3] pt-6 sm:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold text-[#17251D]">Tầm nhìn</h3>
                <p className="mt-1 text-sm text-[#4A5A50]">
                  Chuẩn hóa tri thức dinh dưỡng nông nghiệp dễ tiếp cận cho nhà nông Việt.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#17251D]">Sứ mệnh</h3>
                <p className="mt-1 text-sm text-[#4A5A50]">
                  Tối ưu chi phí đầu vào và bảo vệ sức khỏe nền đất qua từng mùa vụ.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#17251D]">Giá trị cốt lõi</h3>
                <p className="mt-1 text-sm text-[#4A5A50]">
                  Minh bạch thông số, trung thực kỹ thuật, gắn bó lâu dài cùng đại lý.
                </p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D35] hover:underline"
              >
                Tìm hiểu thêm về doanh nghiệp{' '}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <Reveal direction="right" delayMs={120} className="lg:col-span-6">
            <MediaFrame
              mediaKey="factory"
              aspectClass="aspect-[4/3] lg:h-full"
              className="group rounded-xl border border-[#DDE2D3]"
              imgClassName="group-hover:scale-105"
            />
          </Reveal>
        </div>

        {/* Live System Numbers (real counts from DEMO master data) */}
        <Reveal delayMs={100}>
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-xl border border-[#DDE2D3] bg-white p-6 md:grid-cols-4 md:divide-x md:divide-[#EFF1E8]">
            {[
              { target: categories.length, suffix: '+', label: 'Danh mục phân bón mẫu' },
              { target: products.length, suffix: '', label: 'Sản phẩm DEMO đã số hóa' },
              { target: crops.length, suffix: '', label: 'Loại cây trồng có quy trình' },
              { target: dealers.length, suffix: '', label: 'Đại lý phân phối mẫu' },
            ].map((stat, idx) => (
              <div key={stat.label} className={idx > 0 ? 'md:pl-6' : ''}>
                <p className="font-mono text-2xl font-bold text-[#174D35] sm:text-3xl">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs text-[#68776D]">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Section 04: Featured Product Categories & Products */}
      <section className="border-y border-[#DDE2D3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#4F8A46]">Catalogue sản phẩm DEMO</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                  Danh mục phân bón nổi bật
                </h2>
              </div>
              <Link
                to="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D35] hover:underline whitespace-nowrap"
              >
                Xem tất cả {products.length} sản phẩm{' '}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.slice(0, 5).map((cat, i) => (
              <Reveal key={cat.id} delayMs={i * 55}>
                <Link
                  to={`/products?category=${cat.id}`}
                  className="card-interactive block h-full rounded-lg border border-[#DDE2D3] bg-[#F7F8F2] p-4 hover:bg-white"
                >
                  <p className="text-sm font-semibold text-[#17251D]">{cat.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#68776D]">{cat.shortDesc}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, i) => (
              <Reveal key={product.id} delayMs={(i % 3) * 80}>
                <Link
                  to={`/products/${product.slug}`}
                  className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-[#DDE2D3] bg-white"
                >
                  <MediaFrame
                    mediaKey={product.imageKey}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-[#68776D] tabular-nums">
                      {product.sku} · {product.form} · {product.applicationMethod}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-[#17251D] group-hover:text-[#174D35]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[#4A5A50]">
                      {product.shortDesc}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-[#EFF1E8] pt-4">
                      <span className="font-mono text-sm font-semibold text-[#174D35] tabular-nums">
                        {branding.showPublicPrices
                          ? formatVND(product.retailPrice)
                          : 'Liên hệ báo giá'}
                      </span>
                      <span className="text-xs font-medium text-[#4A5A50]">{product.packaging}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Crop Solutions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#4F8A46]">Trung tâm giải pháp cây trồng</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                Chọn cây trồng để xem khung dinh dưỡng
              </h2>
            </div>
            <Link
              to="/crops"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D35] hover:underline whitespace-nowrap"
            >
              Tất cả {crops.length} cây trồng{' '}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCrops.map((crop, i) => (
            <Reveal key={crop.id} delayMs={(i % 4) * 65}>
              <Link
                to={`/crops/${crop.slug}`}
                className="card-interactive group block overflow-hidden rounded-xl border border-[#DDE2D3] bg-white"
              >
                <MediaFrame
                  mediaKey={crop.imageKey}
                  aspectClass="aspect-[4/3]"
                  imgClassName="group-hover:scale-105"
                />
                <div className="p-4">
                  <p className="text-xs text-[#68776D]">{crop.group}</p>
                  <h3 className="mt-1 text-base font-semibold text-[#17251D] group-hover:text-[#174D35]">
                    {crop.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5A50]">
                    {crop.stages.length} giai đoạn sinh trưởng tham khảo
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 06: Technology & Quality */}
      <section className="border-y border-[#DDE2D3] bg-[#EFF1E8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#4F8A46]">Công nghệ & Kiểm soát chất lượng</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                Quy trình chuẩn hóa từ nguyên liệu đến truy xuất từng lô hàng
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                num: '01.',
                title: 'Kiểm soát nguyên liệu đầu vào',
                desc: 'Lấy mẫu kiểm nghiệm chỉ tiêu đa, trung, vi lượng và độ ẩm trước khi đưa vào phối trộn sản xuất.',
              },
              {
                num: '02.',
                title: 'Định lượng & Đóng gói khép kín',
                desc: 'Tối ưu độ đồng đều hạt phân, độ hòa tan và quy cách bao bì giúp bảo quản ổn định trong khí hậu nhiệt đới.',
              },
              {
                num: '03.',
                title: 'Gắn mã lô & Truy xuất QR',
                desc: 'Mỗi lô thành phẩm được quản lý theo batch code, ngày sản xuất, kho xuất và tài liệu hướng dẫn đi kèm.',
              },
            ].map((step, i) => (
              <Reveal key={step.num} delayMs={i * 90}>
                <div className="card-interactive h-full rounded-xl border border-[#DDE2D3] bg-white p-6">
                  <p className="font-mono text-sm font-semibold text-[#D6A84B]">{step.num}</p>
                  <h3 className="mt-3 text-lg font-semibold text-[#17251D]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A50]">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-[#174D35]">
            <Link to="/technology" className="group inline-flex items-center gap-1.5 hover:underline">
              Xem công nghệ sản xuất <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/quality" className="group inline-flex items-center gap-1.5 hover:underline">
              Xem quản lý chất lượng <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 07: Smart Agriculture Tools */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#4F8A46]">Công cụ nông nghiệp thông minh</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
              Tính toán chính xác trước khi xuống giống và bón phân
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A50]">
              Bộ công cụ chạy trực tiếp trên trình duyệt giúp quy đổi diện tích ha, m², công Nam Bộ,
              sào Bắc/Trung Bộ, dự toán chi phí, lưu nhật ký vườn và hỗ trợ phân tích triệu chứng sơ bộ.
            </p>
            <Link
              to="/tools"
              className="btn-press mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174D35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103A27]"
            >
              Mở bộ công cụ ngay <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { tab: 'fertilizer', title: 'Máy tính phân bón', desc: 'Quy đổi ha, m², công, sào sang số bao và chi phí dự kiến.' },
              { tab: 'npk', title: 'Máy tính NPK', desc: 'Tính lượng N, P₂O₅, K₂O nguyên chất và so sánh hai sản phẩm.' },
              { tab: 'cost', title: 'Dự toán chi phí mùa vụ', desc: 'Tổng hợp chi phí phân, nhân công, tưới và biên lợi nhuận.' },
              { tab: 'ai-doctor', title: 'Agri AI Doctor', desc: 'Gửi mô tả/ảnh lá để nhận danh sách kiểm tra bổ sung an toàn.' },
              { tab: 'soil', title: 'Cố vấn pH & đất', desc: 'Lưu kết quả xét nghiệm đất và giải thích chỉ tiêu dễ hiểu.' },
              { tab: 'diary', title: 'Nhật ký & Lịch canh tác', desc: 'Quản lý lô vườn, chi phí theo vụ và xuất file CSV.' },
            ].map((tool, i) => (
              <Reveal key={tool.tab} delayMs={(i % 2) * 70}>
                <Link
                  to={`/tools?tab=${tool.tab}`}
                  className="card-interactive block h-full rounded-xl border border-[#DDE2D3] bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-[#17251D]">{tool.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A50]">{tool.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 08: Field Trials */}
      <section className="border-y border-[#DDE2D3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#4F8A46]">Mô hình thực nghiệm (Minh họa DEMO)</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                Theo dõi thực địa minh bạch trước khi công bố kết quả
              </h2>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {trials.slice(0, 3).map((trial, i) => (
              <Reveal key={trial.id} delayMs={i * 80}>
                <article className="card-interactive group overflow-hidden rounded-xl border border-[#DDE2D3] bg-[#F7F8F2]">
                  <MediaFrame
                    mediaKey={trial.imageKey}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="p-5">
                    <p className="text-xs text-[#68776D]">
                      {trial.cropName} · {trial.region}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-[#17251D]">{trial.title}</h3>
                    <p className="mt-2 text-sm text-[#4A5A50]">{trial.objective}</p>
                    <p className="mt-3 flex items-start gap-1.5 text-xs text-[#795548]">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{trial.verificationNote}</span>
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 09: Distribution Network */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#4F8A46]">Hệ thống phân phối toàn quốc (DEMO)</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                Tìm đại lý hoặc đăng ký hợp tác theo khu vực
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/dealers" className="text-sm font-semibold text-[#174D35] hover:underline">
                Xem tất cả {dealers.length} đại lý
              </Link>
              <Link to="/dealer-register" className="text-sm font-semibold text-[#795548] hover:underline">
                Đăng ký mở đại lý
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex flex-wrap gap-2">
          {regions.map((reg) => (
            <button
              key={reg}
              type="button"
              onClick={() => setSelectedRegion(reg)}
              className={`btn-press rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
                selectedRegion === reg
                  ? 'bg-[#174D35] text-white'
                  : 'border border-[#DDE2D3] bg-white text-[#4A5A50] hover:border-[#174D35]'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDealers.map((dealer) => (
            <div key={dealer.id} className="card-interactive rounded-xl border border-[#DDE2D3] bg-white p-5">
              <p className="text-xs text-[#68776D]">
                {dealer.tier} · {dealer.province}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-[#17251D]">{dealer.name}</h3>
              <p className="mt-1 text-xs text-[#4A5A50]">{dealer.address}</p>
              <p className="mt-2 font-mono text-xs text-[#174D35] tabular-nums">{dealer.phone}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 10: Academy Knowledge */}
      <section className="border-y border-[#DDE2D3] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#4F8A46]">Học viện nhà nông</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                  Kiến thức nông nghiệp & hướng dẫn kỹ thuật
                </h2>
              </div>
              <Link to="/academy" className="group inline-flex items-center gap-1 text-sm font-semibold text-[#174D35] hover:underline">
                Xem tất cả bài viết <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((art, i) => (
              <Reveal key={art.id} delayMs={i * 80}>
                <Link
                  to={`/news/${art.slug}`}
                  className="card-interactive group block overflow-hidden rounded-xl border border-[#DDE2D3] bg-[#F7F8F2]"
                >
                  <MediaFrame
                    mediaKey={art.imageKey}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="p-5">
                    <p className="text-xs text-[#68776D]">
                      {art.category} · {art.readTimeMinutes} phút đọc
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-[#17251D] group-hover:text-[#174D35]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#4A5A50]">{art.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Consultation Lead Form */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal direction="scale">
          <div className="grid gap-10 rounded-2xl border border-[#DDE2D3] bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#4F8A46]">Đăng ký tư vấn kỹ thuật</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                Kết nối cùng đội ngũ kỹ sư và phát triển thị trường
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5A50]">
                Gửi thông tin cây trồng, khu vực canh tác hoặc nhu cầu nhập hàng số lượng lớn.
                Yêu cầu của bạn sẽ được ghi nhận trực tiếp vào hệ thống CRM (DEMO).
              </p>
            </div>
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex flex-col items-start gap-3 rounded-xl border border-[#174D35]/20 bg-[#F7F8F2] p-6">
                  <CheckCircle2 className="h-6 w-6 text-[#174D35]" />
                  <h3 className="text-base font-semibold text-[#17251D]">
                    Đã ghi nhận yêu cầu tư vấn (DEMO)
                  </h3>
                  <p className="text-sm text-[#4A5A50]">
                    Thông tin đã được đưa vào CRM Pipeline trong Admin Console. Bạn có thể kiểm tra ngay tại mục /admin.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-[#174D35] underline"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      Họ và tên *
                    </label>
                    <input
                      required
                      type="text"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      placeholder="Nguyễn Văn A"
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      Số điện thoại *
                    </label>
                    <input
                      required
                      type="tel"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      placeholder="0900 xxx xxx"
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm tabular-nums focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      Tỉnh / Thành phố
                    </label>
                    <input
                      type="text"
                      value={leadForm.region}
                      onChange={(e) => setLeadForm({ ...leadForm, region: e.target.value })}
                      placeholder="Ví dụ: Tiền Giang, Đắk Lắk"
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      Nhu cầu hỗ trợ
                    </label>
                    <select
                      value={leadForm.interest}
                      onChange={(e) => setLeadForm({ ...leadForm, interest: e.target.value })}
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    >
                      <option>Tư vấn dinh dưỡng cây trồng</option>
                      <option>Yêu cầu báo giá trang trại / HTX</option>
                      <option>Đăng ký hợp tác đại lý</option>
                      <option>Hỗ trợ kỹ thuật sử dụng sản phẩm</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      Ghi chú thêm (cây trồng, diện tích...)
                    </label>
                    <textarea
                      rows={3}
                      value={leadForm.note}
                      onChange={(e) => setLeadForm({ ...leadForm, note: e.target.value })}
                      placeholder="Ví dụ: 2 ha sầu riêng đang chuẩn bị phục hồi sau thu hoạch..."
                      className="w-full rounded-lg border border-[#DDE2D3] p-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="btn-press inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white hover:bg-[#103A27]"
                    >
                      Gửi yêu cầu tư vấn
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
};
