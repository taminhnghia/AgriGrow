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
import { I18N } from '../utils/i18n';

const REGIONS = [
  { key: 'ALL', vi: 'Tất cả', en: 'All regions' },
  { key: 'Đồng bằng sông Cửu Long', vi: 'Đồng bằng sông Cửu Long', en: 'Mekong Delta' },
  { key: 'Đông Nam Bộ', vi: 'Đông Nam Bộ', en: 'Southeast' },
  { key: 'Tây Nguyên', vi: 'Tây Nguyên', en: 'Central Highlands' },
  { key: 'Miền Trung', vi: 'Miền Trung', en: 'Central' },
  { key: 'Miền Bắc', vi: 'Miền Bắc', en: 'North' },
];

export const HomePage: React.FC = () => {
  const { branding, categories, products, crops, trials, dealers, articles, createLead, locale } = useStore();
  const isEn = locale === 'en';
  const t = I18N[locale];
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', region: '', interestIdx: 0, note: '' });
  const [submitted, setSubmitted] = useState(false);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const featuredCrops = crops.slice(0, 8);
  const featuredArticles = articles.slice(0, 3);
  const filteredDealers =
    selectedRegion === 'ALL' ? dealers.slice(0, 6) : dealers.filter((d) => d.region === selectedRegion).slice(0, 6);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) return;
    const interestLabel = t.leadInterests[leadForm.interestIdx] || t.leadInterests[0];
    createLead({
      name: leadForm.name.trim(),
      phone: leadForm.phone.trim(),
      email: '',
      region: leadForm.region.trim() || (isEn ? 'Vietnam' : 'Việt Nam'),
      source: 'Đăng ký tư vấn',
      note: `${interestLabel}${leadForm.note ? ` — ${leadForm.note}` : ''}`,
    });
    setLeadForm({ name: '', phone: '', region: '', interestIdx: 0, note: '' });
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
            {branding.brandName} · {isEn ? t.heroTaglineEn : branding.tagline}
          </p>
          <h1
            className="animate-hero-enter mt-4 max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            style={{ textWrap: 'balance', animationDelay: '130ms' }}
          >
            {isEn ? t.heroHeadlineEn : branding.heroHeadline}
          </h1>
          <p
            className="animate-hero-enter mt-5 max-w-2xl text-base leading-relaxed text-[#F7F8F2]/88 sm:text-lg"
            style={{ animationDelay: '220ms' }}
          >
            {isEn ? t.heroSubheadlineEn : branding.heroSubheadline}
          </p>
          <div
            className="animate-hero-enter mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '320ms' }}
          >
            <Link
              to="/products"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#D6A84B] px-6 py-3 text-sm font-semibold text-[#17251D] hover:opacity-90 whitespace-nowrap"
            >
              {t.heroCtaProducts}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/crops"
              className="btn-press inline-flex min-h-[48px] items-center rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs hover:bg-white/20 whitespace-nowrap"
            >
              {t.heroCtaCrops}
            </Link>
            <Link
              to="/dealer-register"
              className="inline-flex min-h-[48px] items-center px-4 py-3 text-sm font-medium text-[#F7F8F2] underline underline-offset-4 transition-colors hover:text-[#D6A84B] whitespace-nowrap"
            >
              {t.heroCtaDealer}
            </Link>
          </div>
          <p
            className="animate-hero-enter mt-8 text-xs font-medium text-[#F7F8F2]/75"
            style={{ animationDelay: '420ms' }}
          >
            {t.heroPowered}
          </p>
        </div>
      </section>

      {/* Smooth Continuous Marquee Strip */}
      <div className="overflow-hidden border-b border-[#DDE2D3] bg-[#103A27] py-3 text-[#F7F8F2]">
        <div className="animate-marquee items-center gap-10 pr-10 text-xs font-medium tracking-wide">
          {[...t.marquee, ...t.marquee].map((item, idx) => (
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
              { to: '/products', icon: Package, ...t.quickItems[0] },
              { to: '/crops', icon: Sprout, ...t.quickItems[1] },
              { to: '/contact', icon: MessageSquare, ...t.quickItems[2] },
              { to: '/dealers', icon: MapPin, ...t.quickItems[3] },
              { to: '/tools', icon: Calculator, ...t.quickItems[4] },
              { to: '/traceability', icon: QrCode, ...t.quickItems[5] },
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
            <p className="text-xs font-semibold text-[#4F8A46]">{t.aboutEyebrow} {branding.brandName}</p>
            <h2
              className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {t.aboutHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A50]">
              {t.aboutBody}
            </p>
            <div className="mt-8 grid gap-6 border-t border-[#DDE2D3] pt-6 sm:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold text-[#17251D]">{t.visionTitle}</h3>
                <p className="mt-1 text-sm text-[#4A5A50]">
                  {t.visionBody}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#17251D]">{t.missionTitle}</h3>
                <p className="mt-1 text-sm text-[#4A5A50]">
                  {t.missionBody}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#17251D]">{t.valuesTitle}</h3>
                <p className="mt-1 text-sm text-[#4A5A50]">
                  {t.valuesBody}
                </p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D35] hover:underline"
              >
                {t.aboutLink}{' '}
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
              { target: categories.length, suffix: '+', label: t.statsLabels[0] },
              { target: products.length, suffix: '', label: t.statsLabels[1] },
              { target: crops.length, suffix: '', label: t.statsLabels[2] },
              { target: dealers.length, suffix: '', label: t.statsLabels[3] },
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
                <p className="text-xs font-semibold text-[#4F8A46]">{t.prodEyebrow}</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                  {t.prodHeading}
                </h2>
              </div>
              <Link
                to="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D35] hover:underline whitespace-nowrap"
              >
                {t.prodViewAll} ({products.length}){' '}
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
                          : t.contactQuote}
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
              <p className="text-xs font-semibold text-[#4F8A46]">{t.cropsEyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                {t.cropsHeading}
              </h2>
            </div>
            <Link
              to="/crops"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D35] hover:underline whitespace-nowrap"
            >
              {t.cropsViewAll} ({crops.length}){' '}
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
                    {crop.stages.length} {t.cropStagesSuffix}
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
              <p className="text-xs font-semibold text-[#4F8A46]">{t.techEyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                {t.techHeading}
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { num: '01.', ...t.techSteps[0] },
              { num: '02.', ...t.techSteps[1] },
              { num: '03.', ...t.techSteps[2] },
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
              {t.techLink} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/quality" className="group inline-flex items-center gap-1.5 hover:underline">
              {t.qualityLink} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 07: Smart Agriculture Tools */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#4F8A46]">{t.toolsEyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
              {t.toolsHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A50]">
              {t.toolsBody}
            </p>
            <Link
              to="/tools"
              className="btn-press mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174D35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103A27]"
            >
              {t.toolsCta} <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { tab: 'fertilizer', ...t.toolCards[0] },
              { tab: 'npk', ...t.toolCards[1] },
              { tab: 'cost', ...t.toolCards[2] },
              { tab: 'ai-doctor', ...t.toolCards[3] },
              { tab: 'soil', ...t.toolCards[4] },
              { tab: 'diary', ...t.toolCards[5] },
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
              <p className="text-xs font-semibold text-[#4F8A46]">{t.trialsEyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                {t.trialsHeading}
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
              <p className="text-xs font-semibold text-[#4F8A46]">{t.dealersEyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                {t.dealersHeading}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/dealers" className="text-sm font-semibold text-[#174D35] hover:underline">
                {t.dealersViewAll} ({dealers.length})
              </Link>
              <Link to="/dealer-register" className="text-sm font-semibold text-[#795548] hover:underline">
                {t.dealersRegisterLink}
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex flex-wrap gap-2">
          {REGIONS.map((reg) => (
            <button
              key={reg.key}
              type="button"
              onClick={() => setSelectedRegion(reg.key)}
              className={`btn-press rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
                selectedRegion === reg.key
                  ? 'bg-[#174D35] text-white'
                  : 'border border-[#DDE2D3] bg-white text-[#4A5A50] hover:border-[#174D35]'
              }`}
            >
              {isEn ? reg.en : reg.vi}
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
                <p className="text-xs font-semibold text-[#4F8A46]">{t.academyEyebrow}</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                  {t.academyHeading}
                </h2>
              </div>
              <Link to="/academy" className="group inline-flex items-center gap-1 text-sm font-semibold text-[#174D35] hover:underline">
                {t.academyViewAll} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
                      {art.category} · {art.readTimeMinutes} {t.minRead}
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
              <p className="text-xs font-semibold text-[#4F8A46]">{t.leadEyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">
                {t.leadHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5A50]">
                {t.leadBody}
              </p>
            </div>
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex flex-col items-start gap-3 rounded-xl border border-[#174D35]/20 bg-[#F7F8F2] p-6">
                  <CheckCircle2 className="h-6 w-6 text-[#174D35]" />
                  <h3 className="text-base font-semibold text-[#17251D]">
                    {t.leadSuccessTitle}
                  </h3>
                  <p className="text-sm text-[#4A5A50]">
                    {t.leadSuccessBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-[#174D35] underline"
                  >
                    {t.leadSendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      {t.leadName}
                    </label>
                    <input
                      required
                      type="text"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      placeholder={isEn ? 'Nguyen Van A' : 'Nguyễn Văn A'}
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      {t.leadPhone}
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
                      {t.leadRegion}
                    </label>
                    <input
                      type="text"
                      value={leadForm.region}
                      onChange={(e) => setLeadForm({ ...leadForm, region: e.target.value })}
                      placeholder={isEn ? 'e.g., Tien Giang, Dak Lak' : 'Ví dụ: Tiền Giang, Đắk Lắk'}
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      {t.leadInterest}
                    </label>
                    <select
                      value={leadForm.interestIdx}
                      onChange={(e) => setLeadForm({ ...leadForm, interestIdx: Number(e.target.value) })}
                      className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    >
                      {t.leadInterests.map((label, idx) => (
                        <option key={idx} value={idx}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#17251D]">
                      {t.leadNote}
                    </label>
                    <textarea
                      rows={3}
                      value={leadForm.note}
                      onChange={(e) => setLeadForm({ ...leadForm, note: e.target.value })}
                      placeholder={isEn ? 'e.g., 2 ha durian orchard preparing post-harvest recovery...' : 'Ví dụ: 2 ha sầu riêng đang chuẩn bị phục hồi sau thu hoạch...'}
                      className="w-full rounded-lg border border-[#DDE2D3] p-3.5 text-sm focus:border-[#174D35] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="btn-press inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white hover:bg-[#103A27]"
                    >
                      {t.leadSubmit}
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
