import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  Calculator,
  Download,
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  CloudOff,
  QrCode,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  AreaUnitId,
  calculateFarmEconomics,
  calculateFertilizerNeeds,
  calculateNPKNutrients,
  exportToCSV,
  formatNumber,
  formatVND,
  interpretSoilMetrics,
  SQM_UNITS,
} from '../utils/calculations';

type ToolTab =
  | 'fertilizer'
  | 'npk'
  | 'cost'
  | 'calendar'
  | 'finder'
  | 'ai-doctor'
  | 'soil'
  | 'weather'
  | 'diary'
  | 'qr';

const TABS: { id: ToolTab; label: string }[] = [
  { id: 'fertilizer', label: 'Tính phân bón' },
  { id: 'npk', label: 'Tính NPK' },
  { id: 'cost', label: 'Chi phí mùa vụ' },
  { id: 'calendar', label: 'Lịch cây trồng' },
  { id: 'finder', label: 'Tìm sản phẩm' },
  { id: 'ai-doctor', label: 'Agri AI Doctor' },
  { id: 'soil', label: 'Cố vấn đất' },
  { id: 'weather', label: 'Thời tiết' },
  { id: 'diary', label: 'Nhật ký vườn' },
  { id: 'qr', label: 'Tra cứu QR' },
];

export const ToolsPage: React.FC = () => {
  const {
    products,
    crops,
    farmDiary,
    soilTests,
    calendarEvents,
    serverAIEnabled,
    addFarmDiaryEntry,
    deleteFarmDiaryEntry,
    addSoilTest,
    addCalendarEvent,
    toggleCalendarEvent,
    deleteCalendarEvent,
    createTechnicalRequest,
    pushToast,
  } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get('tab') as ToolTab) || 'fertilizer';

  // 1. Fertilizer Calculator
  const [fert, setFert] = useState({
    areaValue: 1,
    unitId: 'ha' as AreaUnitId,
    customUnitSqm: 1000,
    rateKgPerHa: 250,
    bagWeightKg: 25,
    pricePerBagVnd: 680000,
  });
  const fertResult = useMemo(() => calculateFertilizerNeeds(fert), [fert]);

  // 2. NPK Calculator
  const [npkA, setNpkA] = useState({ label: 'Sản phẩm A', weightKg: 100, n: 16, p: 16, k: 16 });
  const [npkB, setNpkB] = useState({ label: 'Sản phẩm B', weightKg: 100, n: 12, p: 12, k: 17 });
  const resA = useMemo(() => calculateNPKNutrients({ weightKg: npkA.weightKg, nPct: npkA.n, pPct: npkA.p, kPct: npkA.k }), [npkA]);
  const resB = useMemo(() => calculateNPKNutrients({ weightKg: npkB.weightKg, nPct: npkB.n, pPct: npkB.p, kPct: npkB.k }), [npkB]);
  const npkChartData = [
    { name: 'Đạm (N)', A: resA.nKg, B: resB.nKg },
    { name: 'Lân (P₂O₅)', A: resA.p2o5Kg, B: resB.p2o5Kg },
    { name: 'Kali (K₂O)', A: resA.k2oKg, B: resB.k2oKg },
  ];

  // 3. Farm Cost Calculator
  const [econ, setEcon] = useState({
    areaHa: 1,
    fertilizerCost: 18_000_000,
    laborCost: 12_000_000,
    irrigationCost: 4_000_000,
    materialCost: 6_000_000,
    otherCost: 2_000_000,
    expectedYieldKgPerHa: 7500,
    expectedPricePerKg: 9000,
  });
  const econResult = useMemo(() => calculateFarmEconomics(econ), [econ]);

  // 4. Crop Calendar
  const [calCrop, setCalCrop] = useState('Sầu riêng');
  const [calStartDate, setCalStartDate] = useState('2026-12-25');
  const generateSchedule = () => {
    const cropObj = crops.find((c) => c.name === calCrop);
    if (!cropObj) return;
    const base = new Date(calStartDate);
    cropObj.stages.forEach((st, idx) => {
      const d = new Date(base.getTime() + idx * 30 * 86400000);
      addCalendarEvent({
        cropName: cropObj.name,
        stage: st.stage,
        title: st.nutritionGoal,
        scheduledDate: d.toISOString().slice(0, 10),
        done: false,
        note: st.careNote,
      });
    });
  };

  // 5. Product Finder
  const [finderCrop, setFinderCrop] = useState('Sầu riêng');
  const [finderMethod, setFinderMethod] = useState('all');
  const [finderForm, setFinderForm] = useState('all');
  const finderMatches = useMemo(
    () =>
      products.filter((p) => {
        if (finderCrop !== 'all' && !p.suitableCrops.includes(finderCrop)) return false;
        if (finderMethod !== 'all' && p.applicationMethod !== finderMethod) return false;
        if (finderForm !== 'all' && p.form !== finderForm) return false;
        return true;
      }),
    [products, finderCrop, finderMethod, finderForm],
  );

  // 6. Agri AI Doctor
  const [docForm, setDocForm] = useState({
    crop: 'Sầu riêng',
    symptoms: '',
    soilType: '',
    weatherContext: '',
    careHistory: '',
    contactName: '',
    contactPhone: '',
  });
  const [docImage, setDocImage] = useState<{ base64: string; mimeType: string; preview: string } | null>(null);
  const [docLoading, setDocLoading] = useState(false);
  const [docAnalysis, setDocAnalysis] = useState<{ text: string; disclaimer: string } | null>(null);
  const [docError, setDocError] = useState<string | null>(null);

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      pushToast('error', 'Chỉ hỗ trợ ảnh JPG, PNG hoặc WEBP.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      pushToast('error', 'Vui lòng chọn ảnh dung lượng dưới 4MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      setDocImage({ base64: result, mimeType: file.type, preview: result });
    };
    reader.readAsDataURL(file);
  };

  const runAIDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setDocError(null);
    setDocAnalysis(null);
    setDocLoading(true);
    try {
      const res = await fetch('/api/ai/doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop: docForm.crop,
          symptoms: docForm.symptoms,
          soilType: docForm.soilType,
          weatherContext: docForm.weatherContext,
          careHistory: docForm.careHistory,
          imageBase64: docImage?.base64,
          imageMimeType: docImage?.mimeType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDocError(data.error || 'Chưa kết nối dịch vụ AI trên máy chủ.');
      } else {
        setDocAnalysis({ text: data.analysis, disclaimer: data.disclaimer });
      }
    } catch {
      setDocError('Không thể kết nối máy chủ phân tích AI.');
    } finally {
      setDocLoading(false);
    }
  };

  // 7. Soil Advisor
  const [soilForm, setSoilForm] = useState({
    plotName: '',
    date: '2026-12-21',
    ph: 5.5,
    organicMatterPct: 2.1,
    nitrogenStatus: 'Trung bình' as const,
    phosphorusStatus: 'Thấp' as const,
    potassiumStatus: 'Trung bình' as const,
    note: '',
  });
  const soilResult = useMemo(
    () => interpretSoilMetrics({ ph: soilForm.ph, organicMatterPct: soilForm.organicMatterPct }),
    [soilForm.ph, soilForm.organicMatterPct],
  );

  // 9. Farm Diary
  const [diaryForm, setDiaryForm] = useState({
    farmName: 'Vườn mẫu Cai Lậy (DEMO)',
    plotName: 'Lô A',
    areaHa: 1.5,
    date: '2026-12-21',
    activityType: 'Bón phân' as 'Bón phân' | 'Tưới nước' | 'Chăm sóc' | 'Thu hoạch' | 'Ghi nhận sâu bệnh',
    description: '',
    costVnd: 0,
    productUsed: '',
  });

  const totalDiaryCost = farmDiary.reduce((s, e) => s + e.costVnd, 0);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#DDE2D3] pb-6">
        <p className="text-xs font-semibold text-[#4F8A46]">10 công cụ hỗ trợ nhà nông</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">
          Bộ công cụ nông nghiệp thông minh
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#4A5A50]">
          Tính toán thực tế trực tiếp trên thiết bị. Dữ liệu nhật ký, hồ sơ đất và lịch mùa vụ được lưu cục bộ trong chế độ DEMO.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-[#DDE2D3] bg-white p-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSearchParams({ tab: t.id })}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === t.id
                ? 'bg-[#174D35] text-white'
                : 'text-[#4A5A50] hover:bg-[#F7F8F2] hover:text-[#17251D]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tool 1: Fertilizer Calculator */}
      {activeTab === 'fertilizer' && (
        <section className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-4 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:grid-cols-2 lg:col-span-7">
            <h2 className="flex items-center gap-2 text-lg font-semibold sm:col-span-2">
              <Calculator className="h-5 w-5 text-[#174D35]" /> Máy tính khối lượng phân bón
            </h2>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Diện tích</label>
              <input type="number" step="0.1" min="0" value={fert.areaValue} onChange={(e) => setFert({ ...fert, areaValue: Number(e.target.value) })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Đơn vị diện tích</label>
              <select value={fert.unitId} onChange={(e) => setFert({ ...fert, unitId: e.target.value as AreaUnitId })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                {SQM_UNITS.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
              </select>
            </div>
            {fert.unitId === 'custom' && (
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium">Diện tích 1 đơn vị địa phương (m²)</label>
                <input type="number" min="1" value={fert.customUnitSqm} onChange={(e) => setFert({ ...fert, customUnitSqm: Number(e.target.value) })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-xs font-medium">Định mức xác nhận (kg/ha)</label>
              <input type="number" min="0" value={fert.rateKgPerHa} onChange={(e) => setFert({ ...fert, rateKgPerHa: Number(e.target.value) })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Quy cách bao (kg/bao)</label>
              <input type="number" min="1" value={fert.bagWeightKg} onChange={(e) => setFert({ ...fert, bagWeightKg: Number(e.target.value) })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium">Đơn giá mỗi bao (₫)</label>
              <input type="number" min="0" step="1000" value={fert.pricePerBagVnd} onChange={(e) => setFert({ ...fert, pricePerBagVnd: Number(e.target.value) })} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
            </div>
          </div>

          <div className="rounded-xl border border-[#DDE2D3] bg-[#174D35] p-6 text-white lg:col-span-5">
            <p className="text-xs font-medium text-[#D6A84B]">Kết quả tính toán</p>
            <dl className="mt-5 space-y-4">
              <div className="flex justify-between border-b border-white/15 pb-3"><dt className="text-sm text-white/80">Diện tích quy đổi</dt><dd className="font-mono text-sm tabular-nums">{formatNumber(fertResult.totalSqm)} m² ({fertResult.totalHa} ha)</dd></div>
              <div className="flex justify-between border-b border-white/15 pb-3"><dt className="text-sm text-white/80">Tổng khối lượng phân</dt><dd className="font-mono text-xl font-bold tabular-nums">{formatNumber(fertResult.totalKg)} kg</dd></div>
              <div className="flex justify-between border-b border-white/15 pb-3"><dt className="text-sm text-white/80">Số bao cần mua (làm tròn lên)</dt><dd className="font-mono text-xl font-bold text-[#D6A84B] tabular-nums">{fertResult.recommendedBags} bao</dd></div>
              <div className="flex justify-between pt-1"><dt className="text-sm text-white/80">Chi phí dự kiến</dt><dd className="font-mono text-2xl font-bold tabular-nums">{formatVND(fertResult.estimatedCostVnd)}</dd></div>
            </dl>
            <p className="mt-6 text-xs text-white/75">Lưu ý: Chỉ nhập định mức đã được chuyên gia kỹ thuật hoặc nhãn sản phẩm chính thức xác nhận.</p>
          </div>
        </section>
      )}

      {/* Tool 2: NPK Calculator */}
      {activeTab === 'npk' && (
        <section className="mt-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { state: npkA, set: setNpkA, res: resA, title: 'Sản phẩm A' },
              { state: npkB, set: setNpkB, res: resB, title: 'Sản phẩm B' },
            ].map((box) => (
              <div key={box.title} className="rounded-xl border border-[#DDE2D3] bg-white p-6">
                <h2 className="text-base font-semibold text-[#17251D]">{box.title}</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="col-span-2 sm:col-span-4">
                    <label className="text-xs text-[#68776D]">Khối lượng (kg)</label>
                    <input type="number" min="0" value={box.state.weightKg} onChange={(e) => box.set({ ...box.state, weightKg: Number(e.target.value) })} className="mt-1 min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
                  </div>
                  <div><label className="text-xs text-[#68776D]">N (%)</label><input type="number" min="0" value={box.state.n} onChange={(e) => box.set({ ...box.state, n: Number(e.target.value) })} className="mt-1 min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-2 font-mono text-sm tabular-nums" /></div>
                  <div><label className="text-xs text-[#68776D]">P₂O₅ (%)</label><input type="number" min="0" value={box.state.p} onChange={(e) => box.set({ ...box.state, p: Number(e.target.value) })} className="mt-1 min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-2 font-mono text-sm tabular-nums" /></div>
                  <div className="col-span-2"><label className="text-xs text-[#68776D]">K₂O (%)</label><input type="number" min="0" value={box.state.k} onChange={(e) => box.set({ ...box.state, k: Number(e.target.value) })} className="mt-1 min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-2 font-mono text-sm tabular-nums" /></div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-[#F7F8F2] p-3 text-center text-xs">
                  <div><p className="text-[#68776D]">N nguyên chất</p><p className="mt-1 font-mono text-sm font-bold tabular-nums">{box.res.nKg} kg</p></div>
                  <div><p className="text-[#68776D]">P₂O₅</p><p className="mt-1 font-mono text-sm font-bold tabular-nums">{box.res.p2o5Kg} kg</p></div>
                  <div><p className="text-[#68776D]">K₂O</p><p className="mt-1 font-mono text-sm font-bold tabular-nums">{box.res.k2oKg} kg</p></div>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
            <h3 className="text-sm font-semibold text-[#17251D]">Biểu đồ so sánh lượng dinh dưỡng nguyên chất (kg)</h3>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={npkChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EFF1E8" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="A" name="Sản phẩm A (kg)" fill="#174D35" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="B" name="Sản phẩm B (kg)" fill="#D6A84B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      )}

      {/* Tool 3: Farm Cost Calculator */}
      {activeTab === 'cost' && (
        <section className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-4 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:grid-cols-2 lg:col-span-7">
            {[
              { key: 'areaHa', label: 'Diện tích (ha)' },
              { key: 'fertilizerCost', label: 'Chi phí phân bón (₫)' },
              { key: 'laborCost', label: 'Chi phí nhân công (₫)' },
              { key: 'irrigationCost', label: 'Chi phí tưới tiêu (₫)' },
              { key: 'materialCost', label: 'Chi phí vật tư khác (₫)' },
              { key: 'otherCost', label: 'Chi phí canh tác khác (₫)' },
              { key: 'expectedYieldKgPerHa', label: 'Năng suất dự kiến (kg/ha)' },
              { key: 'expectedPricePerKg', label: 'Giá bán dự kiến (₫/kg)' },
            ].map((field) => (
              <div key={field.key}>
                <label className="mb-1 block text-xs font-medium text-[#17251D]">{field.label}</label>
                <input
                  type="number"
                  min="0"
                  step={field.key === 'areaHa' ? '0.1' : '100'}
                  value={econ[field.key as keyof typeof econ]}
                  onChange={(e) => setEcon({ ...econ, [field.key]: Number(e.target.value) })}
                  className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums"
                />
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-5">
            <h2 className="text-base font-semibold">Tổng hợp hiệu quả kinh tế</h2>
            <dl className="mt-4 divide-y divide-[#EFF1E8] text-sm">
              <div className="flex justify-between py-3"><dt className="text-[#68776D]">Tổng chi phí</dt><dd className="font-mono font-semibold tabular-nums">{formatVND(econResult.totalCost)}</dd></div>
              <div className="flex justify-between py-3"><dt className="text-[#68776D]">Chi phí trên hecta</dt><dd className="font-mono font-semibold tabular-nums">{formatVND(econResult.costPerHa)}</dd></div>
              <div className="flex justify-between py-3"><dt className="text-[#68776D]">Tổng sản lượng dự kiến</dt><dd className="font-mono tabular-nums">{formatNumber(econResult.totalYieldKg)} kg</dd></div>
              <div className="flex justify-between py-3"><dt className="text-[#68776D]">Doanh thu dự kiến</dt><dd className="font-mono font-semibold text-[#174D35] tabular-nums">{formatVND(econResult.revenue)}</dd></div>
              <div className="flex justify-between py-3"><dt className="font-semibold">Lợi nhuận dự kiến</dt><dd className={`font-mono text-lg font-bold tabular-nums ${econResult.profit >= 0 ? 'text-[#174D35]' : 'text-red-600'}`}>{formatVND(econResult.profit)}</dd></div>
              <div className="flex justify-between py-3"><dt className="text-[#68776D]">Tỷ suất lợi nhuận / chi phí</dt><dd className="font-mono font-semibold tabular-nums">{econResult.roiPct}%</dd></div>
            </dl>
          </div>
        </section>
      )}

      {/* Tool 4: Crop Calendar */}
      {activeTab === 'calendar' && (
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap items-end gap-4 rounded-xl border border-[#DDE2D3] bg-white p-5">
            <div>
              <label className="mb-1 block text-xs font-medium">Chọn cây trồng</label>
              <select value={calCrop} onChange={(e) => setCalCrop(e.target.value)} className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                {crops.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Ngày bắt đầu mùa vụ</label>
              <input type="date" value={calStartDate} onChange={(e) => setCalStartDate(e.target.value)} className="min-h-[42px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            </div>
            <button type="button" onClick={generateSchedule} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#174D35] px-4 text-sm font-semibold text-white">
              <Plus className="h-4 w-4" /> Tạo khung lịch mẫu
            </button>
            <button
              type="button"
              onClick={() =>
                exportToCSV(
                  'agri-grow-lich-cham-soc.csv',
                  ['Ngày', 'Cây trồng', 'Giai đoạn', 'Công việc', 'Ghi chú', 'Hoàn thành'],
                  calendarEvents.map((e) => [e.scheduledDate, e.cropName, e.stage, e.title, e.note, e.done ? 'Có' : 'Chưa']),
                )
              }
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#DDE2D3] px-4 text-sm font-medium"
            >
              <Download className="h-4 w-4" /> Xuất CSV
            </button>
          </div>
          <div className="space-y-3">
            {calendarEvents.map((ev) => (
              <div key={ev.id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#DDE2D3] bg-white p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={ev.done} onChange={() => toggleCalendarEvent(ev.id)} className="mt-1 h-4 w-4 accent-[#174D35]" />
                  <div>
                    <p className="font-mono text-xs text-[#68776D] tabular-nums">{ev.scheduledDate} · {ev.cropName} · {ev.stage}</p>
                    <p className={`mt-0.5 text-sm font-semibold ${ev.done ? 'text-[#68776D] line-through' : 'text-[#17251D]'}`}>{ev.title}</p>
                    <p className="mt-1 text-xs text-[#4A5A50]">{ev.note}</p>
                  </div>
                </label>
                <button type="button" onClick={() => deleteCalendarEvent(ev.id)} className="p-2 text-[#68776D] hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tool 5: Product Finder */}
      {activeTab === 'finder' && (
        <section className="mt-8 space-y-6">
          <div className="grid gap-4 rounded-xl border border-[#DDE2D3] bg-white p-5 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">Cây trồng</label>
              <select value={finderCrop} onChange={(e) => setFinderCrop(e.target.value)} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option value="all">Tất cả cây trồng</option>
                {crops.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Phương pháp bón</label>
              <select value={finderMethod} onChange={(e) => setFinderMethod(e.target.value)} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option value="all">Mọi phương pháp</option>
                <option value="Bón gốc">Bón gốc</option>
                <option value="Phun lá">Phun lá</option>
                <option value="Tưới nhỏ giọt">Tưới nhỏ giọt</option>
                <option value="Cải tạo đất">Cải tạo đất</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Dạng sản phẩm</label>
              <select value={finderForm} onChange={(e) => setFinderForm(e.target.value)} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option value="all">Mọi dạng phân</option>
                <option value="Hạt">Hạt</option>
                <option value="Bột hòa tan">Bột hòa tan</option>
                <option value="Dung dịch">Dung dịch</option>
                <option value="Viên nén">Viên nén</option>
                <option value="Hữu cơ vi sinh">Hữu cơ vi sinh</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {finderMatches.map((p) => (
              <Link key={p.id} to={`/products/${p.slug}`} className="rounded-xl border border-[#DDE2D3] bg-white p-5 hover:border-[#174D35]">
                <p className="font-mono text-xs text-[#68776D]">{p.sku} · {p.applicationMethod}</p>
                <h3 className="mt-1.5 text-sm font-semibold text-[#17251D]">{p.name}</h3>
                <p className="mt-1 text-xs text-[#4A5A50]">NPK {p.npk.n}-{p.npk.p}-{p.npk.k} · Hữu cơ {p.organicContent}%</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Tool 6: Agri AI Doctor */}
      {activeTab === 'ai-doctor' && (
        <section className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={runAIDoctor} className="space-y-4 rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#17251D]">Agri AI Doctor — Phân tích sơ bộ</h2>
                <p className="mt-1 text-xs text-[#68776D]">
                  Không khẳng định chẩn đoán chỉ dựa trên hình ảnh. Luôn kết hợp kiểm tra thực địa.
                </p>
              </div>
              <span className="text-xs font-medium text-[#795548]">
                {serverAIEnabled ? 'AI sẵn sàng' : 'Chưa gắn API key'}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Loại cây trồng</label>
                <select value={docForm.crop} onChange={(e) => setDocForm({ ...docForm, crop: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                  {crops.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Loại đất (tùy chọn)</label>
                <input value={docForm.soilType} onChange={(e) => setDocForm({ ...docForm, soilType: e.target.value })} placeholder="Đất thịt, đất đỏ bazan..." className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Triệu chứng quan sát *</label>
              <textarea required rows={3} value={docForm.symptoms} onChange={(e) => setDocForm({ ...docForm, symptoms: e.target.value })} placeholder="Mô tả vị trí lá vàng, mép lá cháy, tình trạng rễ/thân..." className="w-full rounded-lg border border-[#DDE2D3] p-3 text-sm" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input value={docForm.weatherContext} onChange={(e) => setDocForm({ ...docForm, weatherContext: e.target.value })} placeholder="Thời tiết gần đây (mưa nhiều, nắng gắt...)" className="min-h-[42px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
              <input value={docForm.careHistory} onChange={(e) => setDocForm({ ...docForm, careHistory: e.target.value })} placeholder="Lịch bón phân / tưới gần nhất" className="min-h-[42px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            </div>
            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#174D35]/50 px-4 py-2.5 text-xs font-medium text-[#174D35] hover:bg-[#F7F8F2]">
                <Upload className="h-4 w-4" />
                Tải ảnh lá / cây trồng (JPG, PNG, WEBP)
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImagePick} className="hidden" />
              </label>
              {docImage && (
                <div className="mt-3 flex items-center gap-3">
                  <img src={docImage.preview} alt="Ảnh triệu chứng đã tải" className="h-20 w-20 rounded-lg border border-[#DDE2D3] object-cover" />
                  <button type="button" onClick={() => setDocImage(null)} className="text-xs text-red-600 underline">Xóa ảnh</button>
                </div>
              )}
            </div>
            <button type="submit" disabled={docLoading} className="min-h-[44px] rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white disabled:opacity-50">
              {docLoading ? 'Đang phân tích...' : 'Phân tích sơ bộ'}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
              <h3 className="text-sm font-semibold text-[#17251D]">Kết quả phân tích</h3>
              {docError && (
                <div className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                  <p className="flex items-center gap-1.5 font-semibold"><AlertTriangle className="h-4 w-4" /> {docError}</p>
                  <p className="mt-1">Bạn có thể chuyển thông tin trực tiếp cho chuyên gia kỹ thuật bên dưới.</p>
                </div>
              )}
              {docAnalysis ? (
                <div className="mt-3 space-y-3">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-[#17251D]">{docAnalysis.text}</p>
                  <p className="rounded-lg bg-[#F7F8F2] p-3 text-xs text-[#795548]">{docAnalysis.disclaimer}</p>
                </div>
              ) : (
                !docError && <p className="mt-3 text-sm text-[#68776D]">Nhập triệu chứng và gửi để nhận các hướng kiểm tra bổ sung.</p>
              )}
            </div>

            <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
              <h3 className="text-sm font-semibold text-[#17251D]">Chuyển yêu cầu đến chuyên gia kỹ thuật</h3>
              <div className="mt-3 grid gap-2.5">
                <input placeholder="Họ tên của bạn" value={docForm.contactName} onChange={(e) => setDocForm({ ...docForm, contactName: e.target.value })} className="min-h-[40px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
                <input placeholder="Số điện thoại liên hệ" value={docForm.contactPhone} onChange={(e) => setDocForm({ ...docForm, contactPhone: e.target.value })} className="min-h-[40px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
                <button
                  type="button"
                  onClick={() => {
                    if (!docForm.contactName || !docForm.contactPhone) {
                      pushToast('error', 'Vui lòng nhập họ tên và số điện thoại.');
                      return;
                    }
                    createTechnicalRequest({
                      name: docForm.contactName,
                      phone: docForm.contactPhone,
                      crop: docForm.crop,
                      summary: docForm.symptoms || 'Yêu cầu kiểm tra hiện trường.',
                    });
                  }}
                  className="min-h-[40px] rounded-lg border border-[#174D35] text-xs font-semibold text-[#174D35] hover:bg-[#174D35] hover:text-white"
                >
                  Chuyển hồ sơ cho kỹ sư
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tool 7: Soil Advisor */}
      {activeTab === 'soil' && (
        <section className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-6">
            <h2 className="text-lg font-semibold">Nhập kết quả xét nghiệm đất</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input placeholder="Tên lô vườn (ví dụ: Lô B - Cà phê)" value={soilForm.plotName} onChange={(e) => setSoilForm({ ...soilForm, plotName: e.target.value })} className="min-h-[42px] rounded-lg border border-[#DDE2D3] px-3 text-sm sm:col-span-2" />
              <div><label className="text-xs text-[#68776D]">Độ pH (3.0 – 9.0)</label><input type="number" step="0.1" min="3" max="9" value={soilForm.ph} onChange={(e) => setSoilForm({ ...soilForm, ph: Number(e.target.value) })} className="mt-1 min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" /></div>
              <div><label className="text-xs text-[#68776D]">Hữu cơ (%)</label><input type="number" step="0.1" min="0" max="20" value={soilForm.organicMatterPct} onChange={(e) => setSoilForm({ ...soilForm, organicMatterPct: Number(e.target.value) })} className="mt-1 min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" /></div>
            </div>
            <div className="rounded-xl bg-[#F7F8F2] p-4 text-sm">
              <p className="font-semibold text-[#174D35]">{soilResult.phLevel}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5A50]">{soilResult.phGuidance}</p>
              <p className="mt-3 font-semibold text-[#174D35]">{soilResult.omLevel}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5A50]">{soilResult.omGuidance}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!soilForm.plotName.trim()) {
                  pushToast('error', 'Vui lòng nhập tên lô vườn trước khi lưu.');
                  return;
                }
                addSoilTest(soilForm);
              }}
              className="min-h-[42px] rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white"
            >
              Lưu hồ sơ đất
            </button>
          </div>
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-6">
            <h3 className="text-base font-semibold">Hồ sơ đất đã lưu ({soilTests.length})</h3>
            <div className="mt-4 space-y-3">
              {soilTests.map((s) => (
                <div key={s.id} className="rounded-lg border border-[#EFF1E8] bg-[#F7F8F2]/60 p-4 text-xs">
                  <p className="font-semibold text-[#17251D]">{s.plotName} · {s.date}</p>
                  <p className="mt-1 font-mono tabular-nums text-[#174D35]">pH: {s.ph} · Hữu cơ: {s.organicMatterPct}%</p>
                  <p className="mt-1 text-[#4A5A50]">N: {s.nitrogenStatus} · P: {s.phosphorusStatus} · K: {s.potassiumStatus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tool 8: Agri Weather */}
      {activeTab === 'weather' && (
        <section className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-8">
          <div className="flex max-w-2xl items-start gap-4">
            <CloudOff className="mt-1 h-7 w-7 shrink-0 text-[#795548]" />
            <div>
              <h2 className="text-lg font-semibold text-[#17251D]">Dịch vụ thời tiết trực tiếp chưa được kết nối</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A50]">
                Tuân thủ nguyên tắc minh bạch kỹ thuật của AGRI GROW, hệ thống <strong>không giả lập số liệu thời tiết</strong> như dữ liệu trực tiếp trong chế độ DEMO.
                Khi triển khai Production, quản trị viên cấu hình <span className="font-mono text-xs">WEATHER_API_KEY</span> trên máy chủ để kích hoạt dự báo địa phương và cảnh báo mưa lớn/nắng hạn.
              </p>
              <Link to="/admin" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#174D35] underline">
                Xem trạng thái tích hợp trong Admin Center
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Tool 9: Farm Diary */}
      {activeTab === 'diary' && (
        <section className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!diaryForm.description.trim()) return;
              addFarmDiaryEntry(diaryForm);
              setDiaryForm({ ...diaryForm, description: '', costVnd: 0, productUsed: '' });
            }}
            className="space-y-3 rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-5"
          >
            <h2 className="text-base font-semibold">Ghi nhật ký canh tác</h2>
            <input placeholder="Tên vườn / trang trại" value={diaryForm.farmName} onChange={(e) => setDiaryForm({ ...diaryForm, farmName: e.target.value })} className="min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Lô / thửa" value={diaryForm.plotName} onChange={(e) => setDiaryForm({ ...diaryForm, plotName: e.target.value })} className="min-h-[40px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
              <input type="number" step="0.1" min="0" placeholder="Diện tích (ha)" value={diaryForm.areaHa} onChange={(e) => setDiaryForm({ ...diaryForm, areaHa: Number(e.target.value) })} className="min-h-[40px] rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="date" value={diaryForm.date} onChange={(e) => setDiaryForm({ ...diaryForm, date: e.target.value })} className="min-h-[40px] rounded-lg border border-[#DDE2D3] px-3 text-sm" />
              <select value={diaryForm.activityType} onChange={(e) => setDiaryForm({ ...diaryForm, activityType: e.target.value as typeof diaryForm.activityType })} className="min-h-[40px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option>Bón phân</option><option>Tưới nước</option><option>Chăm sóc</option><option>Thu hoạch</option><option>Ghi nhận sâu bệnh</option>
              </select>
            </div>
            <input placeholder="Sản phẩm sử dụng (nếu có)" value={diaryForm.productUsed} onChange={(e) => setDiaryForm({ ...diaryForm, productUsed: e.target.value })} className="min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            <input type="number" min="0" step="10000" placeholder="Chi phí (₫)" value={diaryForm.costVnd} onChange={(e) => setDiaryForm({ ...diaryForm, costVnd: Number(e.target.value) })} className="min-h-[40px] w-full rounded-lg border border-[#DDE2D3] px-3 font-mono text-sm tabular-nums" />
            <textarea required rows={3} placeholder="Mô tả công việc..." value={diaryForm.description} onChange={(e) => setDiaryForm({ ...diaryForm, description: e.target.value })} className="w-full rounded-lg border border-[#DDE2D3] p-3 text-sm" />
            <button type="submit" className="min-h-[42px] w-full rounded-lg bg-[#174D35] text-sm font-semibold text-white">Lưu nhật ký</button>
          </form>
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDE2D3] bg-white p-4">
              <p className="text-sm">Tổng chi phí đã ghi: <span className="font-mono font-bold text-[#174D35] tabular-nums">{formatVND(totalDiaryCost)}</span></p>
              <button
                type="button"
                onClick={() =>
                  exportToCSV(
                    'agri-grow-nhat-ky-vuon.csv',
                    ['Ngày', 'Vườn', 'Lô', 'Diện tích (ha)', 'Hoạt động', 'Nội dung', 'Sản phẩm', 'Chi phí (₫)'],
                    farmDiary.map((d) => [d.date, d.farmName, d.plotName, d.areaHa, d.activityType, d.description, d.productUsed || '', d.costVnd]),
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE2D3] px-3 py-1.5 text-xs font-medium"
              >
                <Download className="h-3.5 w-3.5" /> Xuất báo cáo CSV
              </button>
            </div>
            {farmDiary.map((entry) => (
              <div key={entry.id} className="flex items-start justify-between gap-4 rounded-xl border border-[#DDE2D3] bg-white p-4">
                <div>
                  <p className="font-mono text-xs text-[#68776D] tabular-nums">{entry.date} · {entry.farmName} · {entry.plotName} ({entry.areaHa} ha) · {entry.activityType}</p>
                  <p className="mt-1 text-sm text-[#17251D]">{entry.description}</p>
                  {entry.productUsed && <p className="mt-1 text-xs text-[#4F8A46]">Sản phẩm: {entry.productUsed}</p>}
                  <p className="mt-1 font-mono text-xs font-semibold text-[#174D35] tabular-nums">{formatVND(entry.costVnd)}</p>
                </div>
                <button type="button" onClick={() => deleteFarmDiaryEntry(entry.id)} className="p-1.5 text-[#68776D] hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tool 10: QR Lookup shortcut */}
      {activeTab === 'qr' && (
        <section className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-8 text-center">
          <QrCode className="mx-auto h-10 w-10 text-[#174D35]" />
          <h2 className="mt-4 text-xl font-bold text-[#17251D]">Tra cứu mã lô & quét mã QR</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#4A5A50]">
            Mở công cụ tra cứu chuyên biệt hỗ trợ quét camera và kiểm tra mã lô sản xuất mẫu.
          </p>
          <Link to="/traceability" className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">
            <CheckCircle2 className="h-4 w-4" /> Mở trang tra cứu QR
          </Link>
        </section>
      )}
    </main>
  );
};
