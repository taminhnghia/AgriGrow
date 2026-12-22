import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { CheckCircle2, Lock, MapPin, Phone, Search, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../utils/calculations';

export const DealersLocatorPage: React.FC = () => {
  const { dealers } = useStore();
  const [region, setRegion] = useState('all');
  const [tier, setTier] = useState('all');
  const [query, setQuery] = useState('');

  const regions = ['all', 'Đồng bằng sông Cửu Long', 'Đông Nam Bộ', 'Tây Nguyên', 'Miền Trung', 'Miền Bắc'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dealers.filter((d) => {
      if (region !== 'all' && d.region !== region) return false;
      if (tier !== 'all' && d.tier !== tier) return false;
      if (q && !`${d.name} ${d.province} ${d.district} ${d.address}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [dealers, region, tier, query]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DDE2D3] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#4F8A46]">Hệ thống phân phối toàn quốc (DEMO)</p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">Tìm đại lý & nhà phân phối</h1>
          <p className="mt-1.5 text-sm text-[#4A5A50]">
            Lưu ý: Toàn bộ tên, số điện thoại và địa chỉ bên dưới là dữ liệu mẫu DEMO.
          </p>
        </div>
        <Link to="/dealer-register" className="inline-flex min-h-[42px] items-center rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white">
          Đăng ký mở đại lý
        </Link>
      </div>

      <div className="mt-6 grid gap-3 rounded-xl border border-[#DDE2D3] bg-white p-4 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68776D]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm tỉnh, huyện, tên đại lý..." className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] pl-9 pr-3 text-sm" />
        </div>
        <select value={region} onChange={(e) => setRegion(e.target.value)} className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
          {regions.map((r) => <option key={r} value={r}>{r === 'all' ? 'Tất cả vùng miền' : r}</option>)}
        </select>
        <select value={tier} onChange={(e) => setTier(e.target.value)} className="min-h-[42px] rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
          <option value="all">Mọi cấp đại lý</option>
          <option>Nhà phân phối</option>
          <option>Đại lý cấp 1</option>
          <option>Đại lý cấp 2</option>
        </select>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => (
          <article key={d.id} className="flex flex-col rounded-xl border border-[#DDE2D3] bg-white p-5">
            <p className="flex items-center justify-between text-xs text-[#68776D]">
              <span>{d.tier} · {d.region}</span>
              {d.verifiedDemo && <span className="inline-flex items-center gap-1 text-[#174D35]"><ShieldCheck className="h-3.5 w-3.5" /> DEMO</span>}
            </p>
            <h2 className="mt-2 text-base font-semibold text-[#17251D]">{d.name}</h2>
            <p className="mt-2 flex items-start gap-2 text-xs text-[#4A5A50]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174D35]" />
              <span>{d.address}</span>
            </p>
            <p className="mt-1.5 flex items-center gap-2 font-mono text-xs text-[#174D35] tabular-nums">
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>{d.phone}</span>
            </p>
            <p className="mt-3 border-t border-[#EFF1E8] pt-3 text-xs text-[#68776D]">
              Nhóm sản phẩm: {d.productLines.join(' · ')}
            </p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="font-mono text-[#68776D] tabular-nums">{d.lat.toFixed(3)}, {d.lng.toFixed(3)}</span>
              <a
                href={`https://www.openstreetmap.org/?mlat=${d.lat}&mlon=${d.lng}#map=12/${d.lat}/${d.lng}`}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#174D35] hover:underline"
              >
                Xem bản đồ vùng
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export const DealerRegisterPage: React.FC = () => {
  const { submitDealerApplication } = useStore();
  const [form, setForm] = useState({
    companyName: '',
    representative: '',
    phone: '',
    email: '',
    address: '',
    territory: '',
    experience: '',
    customerGroup: 'Nhà nông & Trang trại',
    cooperationNeed: '',
  });
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName.trim() || !form.phone.trim() || !form.representative.trim()) return;
    submitDealerApplication(form);
    setDone(true);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs font-semibold text-[#4F8A46]">Phát triển mạng lưới</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">Đăng ký trở thành đại lý</h1>
      <p className="mt-2 text-sm text-[#4A5A50]">
        Hồ sơ gửi qua biểu mẫu sẽ được lưu trực tiếp vào danh sách xét duyệt trong Admin Console (DEMO).
      </p>

      <div className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:p-8">
        {done ? (
          <div className="space-y-3 py-4">
            <CheckCircle2 className="h-8 w-8 text-[#174D35]" />
            <h2 className="text-lg font-semibold">Đã gửi hồ sơ đăng ký đại lý (DEMO)</h2>
            <p className="text-sm text-[#4A5A50]">Bộ phận phát triển thị trường sẽ liên hệ và xét duyệt trong Admin Console.</p>
            <button type="button" onClick={() => setDone(false)} className="text-sm font-semibold text-[#174D35] underline">Gửi hồ sơ khác</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <div><label className="mb-1 block text-xs font-medium">Tên doanh nghiệp / Hộ kinh doanh *</label><input required value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Người đại diện *</label><input required value={form.representative} onChange={(e) => setForm({ ...form, representative: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Số điện thoại *</label><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Địa chỉ kinh doanh</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Khu vực đăng ký phân phối</label><input value={form.territory} onChange={(e) => setForm({ ...form, territory: e.target.value })} placeholder="Ví dụ: Hậu Giang, Đắk Lắk" className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Kinh nghiệm phân phối</label><input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium">Nhóm khách hàng hiện có</label><input value={form.customerGroup} onChange={(e) => setForm({ ...form, customerGroup: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium">Nhu cầu hợp tác & sản phẩm quan tâm</label><textarea rows={3} value={form.cooperationNeed} onChange={(e) => setForm({ ...form, cooperationNeed: e.target.value })} className="w-full rounded-lg border border-[#DDE2D3] p-3 text-sm" /></div>
            <div className="sm:col-span-2"><button type="submit" className="min-h-[46px] rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">Gửi hồ sơ đăng ký</button></div>
          </form>
        )}
      </div>
    </main>
  );
};

export const DealerPortalPage: React.FC = () => {
  const { currentUser, dealers, orders, promotions, downloads, loginDemo, isDemoMode } = useStore();
  const allowed =
    currentUser &&
    ['dealer', 'distributor', 'super_admin', 'company_admin', 'sales_manager'].includes(
      currentUser.role,
    );

  if (!allowed) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-8">
          <Lock className="mx-auto h-9 w-9 text-[#174D35]" />
          <h1 className="mt-4 text-2xl font-bold text-[#17251D]">Cổng thông tin đại lý</h1>
          <p className="mt-2 text-sm text-[#4A5A50]">
            Khu vực này giới hạn quyền truy cập cho vai trò Đại lý / Nhà phân phối và Quản lý kinh doanh.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {isDemoMode && (
              <button
                type="button"
                onClick={() => loginDemo('dealer@agrigrow.demo')}
                className="min-h-[42px] rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white"
              >
                Vào nhanh vai trò Đại lý (DEMO)
              </button>
            )}
            <Link to="/login" className="inline-flex min-h-[42px] items-center rounded-lg border border-[#DDE2D3] px-5 text-sm font-medium">
              Trang đăng nhập
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const dealer = dealers.find((d) => d.id === currentUser.dealerId) || dealers[0];
  const dealerOrders = orders.filter((o) => o.dealerId === dealer.id);
  const progressPct = Math.round((dealer.monthlySalesActual / dealer.monthlySalesTarget) * 100);
  const chartData = [
    { name: 'Chỉ tiêu tháng', value: Math.round(dealer.monthlySalesTarget / 1_000_000) },
    { name: 'Thực đạt (DEMO)', value: Math.round(dealer.monthlySalesActual / 1_000_000) },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DDE2D3] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#4F8A46]">Cổng đại lý B2B · Dữ liệu phạm vi riêng (DEMO)</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#17251D] sm:text-3xl">{dealer.name}</h1>
          <p className="mt-1 text-sm text-[#4A5A50]">Mã đại lý: <span className="font-mono">{dealer.code}</span> · {dealer.tier} · Khu vực {dealer.province}</p>
        </div>
        <div className="flex gap-2.5">
          <Link to="/shop" className="inline-flex min-h-[40px] items-center rounded-lg bg-[#174D35] px-4 text-sm font-semibold text-white">Đặt hàng đại lý</Link>
          <Link to="/quotation" className="inline-flex min-h-[40px] items-center rounded-lg border border-[#DDE2D3] bg-white px-4 text-sm font-medium">Yêu cầu báo giá</Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Doanh số tháng (DEMO)', value: formatVND(dealer.monthlySalesActual), sub: `${progressPct}% chỉ tiêu` },
          { label: 'Chỉ tiêu tháng', value: formatVND(dealer.monthlySalesTarget), sub: 'Chính sách Q4/2026' },
          { label: 'Công nợ hiện tại (DEMO)', value: formatVND(dealer.debtBalance), sub: `Hạn mức: ${formatVND(dealer.creditLimit)}` },
          { label: 'Mức chiết khấu thương mại', value: `${dealer.discountRate}%`, sub: 'Theo bậc đại lý mẫu' },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-[#DDE2D3] bg-white p-5">
            <p className="text-xs text-[#68776D]">{kpi.label}</p>
            <p className="mt-2 font-mono text-xl font-bold text-[#17251D] tabular-nums">{kpi.value}</p>
            <p className="mt-1 text-xs text-[#4F8A46]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-semibold">Tiến độ chỉ tiêu doanh số (triệu ₫)</h2>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF1E8" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#174D35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-7">
          <h2 className="text-base font-semibold">Đơn hàng thuộc phạm vi đại lý ({dealerOrders.length})</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DDE2D3] text-[#68776D]">
                  <th className="py-2 pr-3">Mã đơn</th>
                  <th className="py-2 pr-3">Ngày</th>
                  <th className="py-2 pr-3">Trạng thái</th>
                  <th className="py-2 text-right">Tổng tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF1E8]">
                {dealerOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2.5 pr-3 font-mono font-semibold">{o.orderCode}</td>
                    <td className="py-2.5 pr-3 tabular-nums">{o.createdAt}</td>
                    <td className="py-2.5 pr-3">{o.status}</td>
                    <td className="py-2.5 text-right font-mono font-semibold tabular-nums">{formatVND(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
          <h2 className="text-base font-semibold">Chương trình khuyến mãi đang mở (DEMO)</h2>
          <div className="mt-4 space-y-3">
            {promotions.filter((p) => p.active).map((p) => (
              <div key={p.id} className="rounded-lg bg-[#F7F8F2] p-3.5 text-xs">
                <p className="font-mono font-semibold text-[#174D35]">{p.code}</p>
                <p className="mt-1 font-semibold text-[#17251D]">{p.title}</p>
                <p className="mt-0.5 text-[#4A5A50]">{p.discountDesc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6">
          <h2 className="text-base font-semibold">Tài liệu bán hàng & Hỗ trợ</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {downloads.map((d) => (
              <li key={d.id} className="flex items-center justify-between border-b border-[#EFF1E8] pb-2.5 last:border-b-0">
                <span>{d.title}</span>
                <Link to="/downloads" className="text-xs font-semibold text-[#174D35] hover:underline">Mở</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
};
