import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MediaFrame } from '../components/common/MediaFrame';

export const CropsListPage: React.FC = () => {
  const { crops } = useStore();
  const [group, setGroup] = useState('all');
  const groups = ['all', 'Lương thực', 'Cây công nghiệp', 'Cây ăn trái', 'Rau màu & Hoa'];
  const filtered = group === 'all' ? crops : crops.filter((c) => c.group === group);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs font-semibold text-[#4F8A46]">Trung tâm giải pháp cây trồng</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">
        25 loại cây trồng trọng điểm tại Việt Nam
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-[#4A5A50]">
        Chọn cây trồng để xem khung sinh trưởng 4 giai đoạn, triệu chứng thiếu hụt thường gặp và sản phẩm phù hợp (Dữ liệu tham khảo DEMO).
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              group === g ? 'bg-[#174D35] text-white' : 'border border-[#DDE2D3] bg-white text-[#4A5A50]'
            }`}
          >
            {g === 'all' ? 'Tất cả 25 cây trồng' : g}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((crop) => (
          <Link
            key={crop.id}
            to={`/crops/${crop.slug}`}
            className="group overflow-hidden rounded-xl border border-[#DDE2D3] bg-white hover:border-[#174D35]"
          >
            <MediaFrame mediaKey={crop.imageKey} aspectClass="aspect-[4/3]" />
            <div className="p-4">
              <p className="text-xs text-[#68776D]">{crop.group}</p>
              <h2 className="mt-1 text-base font-semibold text-[#17251D] group-hover:text-[#174D35]">
                {crop.name}
              </h2>
              <p className="mt-1 text-xs text-[#4A5A50]">
                {crop.hasDetailedProgram ? 'Có khung 4 giai đoạn mẫu' : 'Đang chờ kiểm duyệt chuyên gia'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export const CropDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { crops, products, createTechnicalRequest } = useStore();
  const crop = crops.find((c) => c.slug === slug);
  const [form, setForm] = useState({ name: '', phone: '', summary: '' });
  const [sent, setSent] = useState(false);

  if (!crop) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#17251D]">Không tìm thấy cây trồng</h1>
        <Link to="/crops" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#174D35]">
          <ArrowLeft className="h-4 w-4" /> Danh mục cây trồng
        </Link>
      </main>
    );
  }

  const matchedProducts = products.filter((p) => p.suitableCrops.includes(crop.name)).slice(0, 6);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    createTechnicalRequest({
      name: form.name.trim(),
      phone: form.phone.trim(),
      crop: crop.name,
      summary: form.summary.trim() || `Yêu cầu tư vấn quy trình dinh dưỡng cho cây ${crop.name}.`,
    });
    setSent(true);
    setForm({ name: '', phone: '', summary: '' });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link to="/crops" className="inline-flex items-center gap-1.5 text-sm text-[#4A5A50] hover:text-[#174D35]">
        <ArrowLeft className="h-4 w-4" /> Danh mục cây trồng
      </Link>

      <div className="mt-6 grid items-stretch gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MediaFrame mediaKey={crop.imageKey} aspectClass="aspect-[4/3] lg:h-full" className="rounded-xl border border-[#DDE2D3]" />
        </div>
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-semibold text-[#4F8A46]">
            {crop.group} · Trạng thái: {crop.reviewStatus === 'approved_demo' ? 'Tham khảo DEMO' : 'Chờ duyệt'}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#17251D]">
            Giải pháp dinh dưỡng cho cây {crop.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5A50]">{crop.summary}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#DDE2D3] bg-white p-4">
              <h2 className="text-xs font-semibold text-[#17251D]">Điều kiện đất & khí hậu</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A50]">{crop.climateSoil}</p>
            </div>
            <div className="rounded-xl border border-[#DDE2D3] bg-white p-4">
              <h2 className="text-xs font-semibold text-[#17251D]">Nhu cầu dinh dưỡng</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A5A50]">{crop.nutritionDemand}</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#795548]">{crop.sourceNote}</p>
        </div>
      </div>

      {/* Visual Crop Timeline */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-[#17251D]">Crop Timeline — 4 giai đoạn sinh trưởng</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {crop.stages.map((s, idx) => (
            <div key={s.stage} className="rounded-xl border border-[#DDE2D3] bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#D6A84B]">0{idx + 1}.</p>
              <h3 className="mt-2 text-sm font-semibold text-[#17251D]">{s.stage}</h3>
              <p className="mt-1 text-xs text-[#68776D]">{s.timing}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#4A5A50]">{s.nutritionGoal}</p>
              <p className="mt-3 border-t border-[#EFF1E8] pt-3 text-xs">
                <strong className="text-[#17251D]">Trọng tâm:</strong> {s.keyNutrients}
              </p>
              <p className="mt-1.5 text-xs text-[#68776D]">{s.careNote}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Symptoms & Products */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-semibold text-[#17251D]">Triệu chứng thiếu dinh dưỡng thường gặp</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#4A5A50]">
            {crop.deficiencySymptoms.map((sym) => (
              <li key={sym} className="border-b border-[#EFF1E8] pb-3 last:border-b-0 last:pb-0">
                {sym}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-sm font-semibold text-[#17251D]">Câu hỏi thường gặp</h3>
          <div className="mt-3 space-y-3 text-xs">
            {crop.faqs.map((f) => (
              <div key={f.q} className="rounded-lg bg-[#F7F8F2] p-3">
                <p className="font-semibold text-[#17251D]">{f.q}</p>
                <p className="mt-1 text-[#4A5A50]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
            <h2 className="text-base font-semibold text-[#17251D]">Sản phẩm tham khảo phù hợp (DEMO)</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {matchedProducts.map((p) => (
                <Link key={p.id} to={`/products/${p.slug}`} className="rounded-lg border border-[#DDE2D3] p-3.5 hover:border-[#174D35]">
                  <p className="font-mono text-xs text-[#68776D]">{p.sku}</p>
                  <p className="mt-1 text-sm font-medium text-[#17251D]">{p.name}</p>
                </Link>
              ))}
              {matchedProducts.length === 0 && (
                <p className="text-sm text-[#68776D]">
                  Vui lòng xem toàn bộ danh mục sản phẩm hoặc gửi yêu cầu tư vấn để chuyên gia đề xuất.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
            <h2 className="text-base font-semibold text-[#17251D]">Đăng ký tư vấn kỹ thuật cho vườn {crop.name}</h2>
            {sent ? (
              <div className="mt-4 flex items-center gap-2 text-sm text-[#174D35]">
                <CheckCircle2 className="h-5 w-5" /> Đã tiếp nhận phiếu hỗ trợ kỹ thuật (DEMO).
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
                <input required placeholder="Họ và tên *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="min-h-[42px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
                <input required placeholder="Số điện thoại *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="min-h-[42px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
                <textarea rows={2} placeholder="Mô tả tình trạng vườn, diện tích, giai đoạn cây..." value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="rounded-lg border border-[#DDE2D3] p-3 text-sm sm:col-span-2" />
                <button type="submit" className="min-h-[42px] rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white sm:col-span-2">
                  Gửi yêu cầu cho chuyên gia
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
