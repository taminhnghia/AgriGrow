import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/common/MediaFrame';

export const AboutPage: React.FC = () => {
  const { branding } = useStore();
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="text-xs font-semibold text-[#4F8A46]">Giới thiệu doanh nghiệp</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-[#17251D] sm:text-4xl">
        {branding.companyLegalName}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A5A50]">
        {branding.brandName} được thiết kế theo mô hình nền tảng nông nghiệp thông minh, kết nối minh bạch
        giữa hoạt động sản xuất, nhập khẩu, phân phối phân bón và hỗ trợ kỹ thuật đồng ruộng tại Việt Nam.
      </p>
      <p className="mt-2 text-sm font-medium text-[#174D35]">
        Dự án số hóa <span className="text-[#795548]">·</span> Powered by NEXO ONE
      </p>
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MediaFrame mediaKey="hero" aspectClass="aspect-[16/10]" className="rounded-xl border border-[#DDE2D3]" />
        </div>
        <div className="flex flex-col justify-center gap-6 lg:col-span-5">
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
            <h2 className="text-base font-semibold text-[#17251D]">Tầm nhìn & Sứ mệnh</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A50]">
              Phụng sự nền nông nghiệp bền vững bằng thông tin kỹ thuật rõ ràng, công cụ tính toán thực tế
              và chuỗi cung ứng phân bón có trách nhiệm.
            </p>
          </div>
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
            <h2 className="text-base font-semibold text-[#17251D]">Lưu ý minh bạch (DEMO)</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A50]">
              Toàn bộ thông số nhà máy, số lượng đại lý và danh mục sản phẩm trên phiên bản V1.0 này là
              dữ liệu mẫu DEMO để doanh nghiệp dễ dàng thay thế bằng hồ sơ pháp lý chính thức trong Admin.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {[
          { to: '/technology', title: 'Công nghệ sản xuất', desc: 'Tìm hiểu quy trình phối trộn và tự động hóa mẫu.' },
          { to: '/factory', title: 'Năng lực nhà máy', desc: 'Tổng quan dây chuyền đóng gói và kho vận.' },
          { to: '/quality', title: 'Quản lý chất lượng', desc: 'Quy trình lấy mẫu, kiểm nghiệm và gắn mã lô QR.' },
        ].map((item) => (
          <Link key={item.to} to={item.to} className="rounded-xl border border-[#DDE2D3] bg-white p-6 hover:border-[#174D35]">
            <h3 className="text-base font-semibold text-[#17251D]">{item.title}</h3>
            <p className="mt-2 text-sm text-[#4A5A50]">{item.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#174D35]">
              Xem chi tiết <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
};

export const SolutionsPage: React.FC = () => {
  const { crops } = useStore();
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="text-xs font-semibold text-[#4F8A46]">Giải pháp nông nghiệp</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">
        Quản lý dinh dưỡng tổng thể theo từng vùng sinh thái
      </h1>
      <p className="mt-3 max-w-3xl text-base text-[#4A5A50]">
        Kết hợp dữ liệu cây trồng, xét nghiệm đất và công cụ tính toán giúp nhà nông xây dựng lịch chăm sóc hợp lý.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { title: 'Cải tạo đất & pH bền vững', desc: 'Theo dõi pH, hàm lượng hữu cơ và độ ẩm trước khi thiết lập lịch bón khoáng.', to: '/tools?tab=soil' },
          { title: 'Quy trình theo 25 cây trồng', desc: 'Tham chiếu 4 giai đoạn sinh trưởng trọng yếu và các triệu chứng thiếu hụt thường gặp.', to: '/crops' },
          { title: 'Tính định mức & chi phí', desc: 'Quy đổi đơn vị diện tích địa phương sang số bao và dự toán biên lợi nhuận.', to: '/tools' },
        ].map((card) => (
          <Link key={card.title} to={card.to} className="rounded-xl border border-[#DDE2D3] bg-white p-6 hover:border-[#174D35]">
            <h2 className="text-lg font-semibold text-[#17251D]">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5A50]">{card.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#174D35]">
              Khám phá <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-12 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-[#17251D]">Truy cập nhanh quy trình cây trồng nổi bật</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {crops.filter((c) => c.hasDetailedProgram).slice(0, 8).map((c) => (
            <Link key={c.id} to={`/crops/${c.slug}`} className="rounded-lg border border-[#DDE2D3] px-4 py-3 text-sm font-medium text-[#17251D] hover:border-[#174D35] hover:bg-[#F7F8F2]">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export const TechnologyPage: React.FC = () => (
  <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-xs font-semibold text-[#4F8A46]">Công nghệ sản xuất</p>
    <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">
      Công nghệ phối trộn và định lượng chính xác
    </h1>
    <div className="mt-8 grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <MediaFrame mediaKey="factory" aspectClass="aspect-[4/3]" className="rounded-xl border border-[#DDE2D3]" />
      </div>
      <div className="space-y-4 lg:col-span-6">
        {[
          { t: '01. Phối trộn đồng đều đa vi lượng', d: 'Quy trình thiết kế nhằm hạn chế phân tầng hạt và đảm bảo mỗi bao thành phẩm đạt tính nhất quán.' },
          { t: '02. Dòng hòa tan sạch cặn', d: 'Hướng đến ứng dụng tưới nhỏ giọt và nhà màng hiện đại.' },
          { t: '03. Số hóa quản lý lô sản xuất', d: 'Gắn mã lô và chuẩn bị liên kết API truy xuất nguồn gốc qua mã QR.' },
        ].map((i) => (
          <div key={i.t} className="rounded-xl border border-[#DDE2D3] bg-white p-5">
            <h2 className="text-base font-semibold text-[#17251D]">{i.t}</h2>
            <p className="mt-1.5 text-sm text-[#4A5A50]">{i.d}</p>
          </div>
        ))}
        <p className="text-xs text-[#795548]">Ghi chú: Nội dung giới thiệu năng lực mẫu (DEMO) — Cập nhật thông số thiết bị thực tế trong Admin.</p>
      </div>
    </div>
  </main>
);

export const FactoryPage: React.FC = () => (
  <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-xs font-semibold text-[#4F8A46]">Năng lực nhà máy</p>
    <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">
      Hạ tầng sản xuất và kho vận sẵn sàng mở rộng
    </h1>
    <div className="mt-8 overflow-hidden rounded-xl border border-[#DDE2D3]">
      <MediaFrame mediaKey="factory" aspectClass="aspect-[16/7]" />
    </div>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { label: 'Dây chuyền minh họa', value: 'NPK · Hữu cơ · Hòa tan' },
        { label: 'Kho bãi phân phối mẫu', value: 'Miền Nam & ĐBSCL' },
        { label: 'Quản lý lô hàng', value: 'Theo dõi Batch & QR' },
        { label: 'Hồ sơ pháp lý', value: 'Cập nhật khi Production' },
      ].map((stat) => (
        <div key={stat.label} className="rounded-xl border border-[#DDE2D3] bg-white p-5">
          <p className="text-xs text-[#68776D]">{stat.label}</p>
          <p className="mt-2 text-base font-semibold text-[#17251D]">{stat.value}</p>
        </div>
      ))}
    </div>
  </main>
);

export const QualityPage: React.FC = () => (
  <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-xs font-semibold text-[#4F8A46]">Quản lý chất lượng</p>
    <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">
      Quy trình kiểm soát chất lượng & truy xuất minh bạch
    </h1>
    <p className="mt-3 max-w-3xl text-base text-[#4A5A50]">
      Phiên bản DEMO không tự gán các chứng nhận ISO/hợp quy giả. Khi triển khai thực tế, doanh nghiệp
      sẽ tải lên bản sao hồ sơ pháp lý và giấy phép lưu hành sản phẩm đã được xác minh.
    </p>
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {[
        { title: 'Kiểm tra nguyên liệu', desc: 'Lấy mẫu đầu vào và lưu đối chứng từng lô nhập nguyên liệu.' },
        { title: 'Kiểm nghiệm thành phẩm', desc: 'Đối chiếu chỉ tiêu hàm lượng trước khi phát hành ra kho phân phối.' },
        { title: 'Tra cứu mã lô QR', desc: 'Cho phép đại lý và nhà nông kiểm tra thông tin lô sản phẩm mẫu.' },
      ].map((item) => (
        <div key={item.title} className="rounded-xl border border-[#DDE2D3] bg-white p-6">
          <ShieldCheck className="h-5 w-5 text-[#174D35]" />
          <h2 className="mt-3 text-base font-semibold text-[#17251D]">{item.title}</h2>
          <p className="mt-2 text-sm text-[#4A5A50]">{item.desc}</p>
        </div>
      ))}
    </div>
    <div className="mt-8">
      <Link to="/traceability" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white">
        Thử công cụ tra cứu mã lô QR <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </main>
);

export const PartnershipPage: React.FC = () => (
  <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-xs font-semibold text-[#4F8A46]">Hợp tác kinh doanh</p>
    <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-[#17251D]">
      Đồng hành phát triển hệ thống nhà phân phối & đại lý bền vững
    </h1>
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {[
        { title: 'Đại lý cấp 1 & Nhà phân phối', desc: 'Quản lý theo vùng phân phối, hạn mức tín dụng, thưởng doanh số và cổng đặt hàng B2B riêng.' },
        { title: 'Đại lý cấp 2 & Cửa hàng VTNN', desc: 'Hỗ trợ tài liệu bán hàng, tra cứu sản phẩm nhanh, đào tạo kiến thức kỹ thuật mùa vụ.' },
        { title: 'Trang trại & Hợp tác xã', desc: 'Chính sách báo giá theo sản lượng, hỗ trợ nhật ký canh tác và kết nối chuyên gia.' },
      ].map((c) => (
        <div key={c.title} className="rounded-xl border border-[#DDE2D3] bg-white p-6">
          <h2 className="text-base font-semibold text-[#17251D]">{c.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5A50]">{c.desc}</p>
        </div>
      ))}
    </div>
    <div className="mt-10 flex flex-wrap gap-3">
      <Link to="/dealer-register" className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">
        Đăng ký trở thành đại lý
      </Link>
      <Link to="/quotation" className="inline-flex min-h-[46px] items-center rounded-lg border border-[#DDE2D3] bg-white px-6 text-sm font-semibold text-[#17251D]">
        Yêu cầu báo giá số lượng lớn
      </Link>
    </div>
  </main>
);

export const ContactPage: React.FC = () => {
  const { branding, createLead } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', region: '', message: '' });
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    createLead({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      region: form.region.trim() || 'Chưa rõ',
      source: 'Form liên hệ',
      note: form.message.trim(),
    });
    setDone(true);
    setForm({ name: '', phone: '', email: '', region: '', message: '' });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="text-xs font-semibold text-[#4F8A46]">Liên hệ</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">
        Kết nối với đội ngũ {branding.brandName}
      </h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 space-y-4 text-sm text-[#4A5A50]">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#174D35]" />
              <span>{branding.address}</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <Phone className="h-4 w-4 shrink-0 text-[#174D35]" />
              <span>Hotline: {branding.hotline}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#174D35]" />
              <span>{branding.email}</span>
            </div>
            <p className="pt-2 text-xs text-[#68776D]">{branding.workingHours}</p>
          </div>
        </div>
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 sm:p-8 lg:col-span-7">
          {done ? (
            <div className="flex flex-col items-start gap-3 py-6">
              <CheckCircle2 className="h-7 w-7 text-[#174D35]" />
              <h2 className="text-lg font-semibold text-[#17251D]">Gửi liên hệ thành công (DEMO)</h2>
              <p className="text-sm text-[#4A5A50]">Yêu cầu của bạn đã được lưu vào CRM Pipeline.</p>
              <button type="button" onClick={() => setDone(false)} className="text-sm font-semibold text-[#174D35] underline">
                Gửi tin nhắn khác
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#17251D]">Họ tên *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#17251D]">Số điện thoại *</label>
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm tabular-nums" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#17251D]">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#17251D]">Tỉnh / Thành phố</label>
                <input value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-[#17251D]">Nội dung cần hỗ trợ</label>
                <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-lg border border-[#DDE2D3] p-3.5 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="min-h-[46px] rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">
                  Gửi liên hệ
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};
