import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../utils/calculations';

export const LoginPage: React.FC = () => {
  const { demoUsers, loginDemo, isDemoMode } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@agrigrow.demo');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginDemo(email)) {
      if (email.includes('admin') || email.includes('sales') || email.includes('tech')) {
        navigate('/admin');
      } else if (email.includes('dealer')) {
        navigate('/dealer-portal');
      } else {
        navigate('/account');
      }
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 sm:p-8 lg:col-span-6">
          <p className="text-xs font-semibold text-[#4F8A46]">Tài khoản</p>
          <h1 className="mt-1.5 text-2xl font-bold text-[#17251D]">Đăng nhập</h1>
          {isDemoMode ? (
            <p className="mt-2 text-xs leading-relaxed text-[#795548]">
              Đang hoạt động ở <strong>DEMO MODE</strong>. Đăng nhập nhanh chỉ phục vụ kiểm thử phân quyền;
              cơ chế này tự động tắt khi chuyển sang Production Mode với Supabase Auth.
            </p>
          ) : (
            <p className="mt-2 text-xs text-red-700">
              Production Mode yêu cầu kết nối dịch vụ xác thực thực tế (Supabase Auth).
            </p>
          )}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-[44px] w-full rounded-lg border border-[#DDE2D3] px-3.5 text-sm" />
            </div>
            <button type="submit" className="min-h-[44px] w-full rounded-lg bg-[#174D35] text-sm font-semibold text-white">
              Đăng nhập (DEMO)
            </button>
          </form>
          <p className="mt-5 text-center text-xs text-[#68776D]">
            Chưa có tài khoản? <Link to="/register" className="font-semibold text-[#174D35] underline">Đăng ký</Link>
          </p>
        </div>

        {isDemoMode && (
          <div className="rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17251D]">
              <ShieldCheck className="h-4 w-4 text-[#174D35]" /> Chọn nhanh tài khoản DEMO theo vai trò
            </h2>
            <div className="mt-4 space-y-2.5">
              {demoUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    loginDemo(u.email);
                    if (['super_admin', 'sales_manager', 'technical_specialist'].includes(u.role)) {
                      navigate('/admin');
                    } else if (u.role === 'dealer') {
                      navigate('/dealer-portal');
                    } else {
                      navigate('/account');
                    }
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-[#DDE2D3] p-3 text-left transition-colors hover:border-[#174D35] hover:bg-[#F7F8F2]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#17251D]">{u.roleLabel}</p>
                    <p className="font-mono text-xs text-[#68776D]">{u.email}</p>
                  </div>
                  <span className="text-xs font-medium text-[#174D35]">Chọn</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export const RegisterPage: React.FC = () => {
  const { createLead } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', region: '' });
  const [done, setDone] = useState(false);

  return (
    <main className="mx-auto max-w-lg px-4 py-14">
      <div className="rounded-xl border border-[#DDE2D3] bg-white p-8">
        <h1 className="text-2xl font-bold text-[#17251D]">Đăng ký tài khoản (DEMO)</h1>
        <p className="mt-2 text-xs text-[#4A5A50]">
          Trong chế độ DEMO, thông tin đăng ký được ghi nhận vào CRM để trải nghiệm luồng tiếp nhận khách hàng.
        </p>
        {done ? (
          <div className="mt-6 space-y-3">
            <p className="text-sm font-medium text-[#174D35]">Đã ghi nhận đăng ký mẫu thành công.</p>
            <Link to="/login" className="inline-block text-sm font-semibold text-[#174D35] underline">Chuyển đến đăng nhập</Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createLead({ ...form, source: 'Form liên hệ', note: 'Đăng ký tài khoản khách hàng (DEMO)' });
              setDone(true);
            }}
            className="mt-6 space-y-3.5"
          >
            <input required placeholder="Họ và tên *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            <input required placeholder="Số điện thoại *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            <input placeholder="Tỉnh / Thành phố" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            <button type="submit" className="min-h-[44px] w-full rounded-lg bg-[#174D35] text-sm font-semibold text-white">Gửi đăng ký</button>
          </form>
        )}
      </div>
    </main>
  );
};

export const AccountPage: React.FC = () => {
  const { currentUser, logout, orders, farmDiary, soilTests } = useStore();

  if (!currentUser) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-8">
          <User className="mx-auto h-9 w-9 text-[#174D35]" />
          <h1 className="mt-4 text-xl font-bold text-[#17251D]">Bạn chưa đăng nhập</h1>
          <p className="mt-2 text-sm text-[#4A5A50]">Đăng nhập để xem lịch sử đơn hàng, nhật ký vườn và quyền truy cập cổng đại lý/quản trị.</p>
          <Link to="/login" className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">Đăng nhập</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE2D3] pb-6">
        <div>
          <p className="text-xs font-semibold text-[#4F8A46]">{currentUser.roleLabel} · DEMO</p>
          <h1 className="mt-1 text-2xl font-bold text-[#17251D]">{currentUser.name}</h1>
          <p className="text-sm text-[#4A5A50]">{currentUser.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['super_admin', 'sales_manager', 'technical_specialist'].includes(currentUser.role) && (
            <Link to="/admin" className="inline-flex min-h-[40px] items-center rounded-lg bg-[#174D35] px-4 text-xs font-semibold text-white">Mở Admin Console</Link>
          )}
          {['dealer', 'distributor'].includes(currentUser.role) && (
            <Link to="/dealer-portal" className="inline-flex min-h-[40px] items-center rounded-lg bg-[#174D35] px-4 text-xs font-semibold text-white">Mở Cổng Đại lý</Link>
          )}
          <button type="button" onClick={logout} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DDE2D3] bg-white px-4 text-xs font-medium">
            <LogOut className="h-3.5 w-3.5" /> Đăng xuất
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-5"><p className="text-xs text-[#68776D]">Đơn hàng mẫu</p><p className="mt-2 font-mono text-2xl font-bold tabular-nums">{orders.length}</p></div>
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-5"><p className="text-xs text-[#68776D]">Bản ghi nhật ký vườn</p><p className="mt-2 font-mono text-2xl font-bold tabular-nums">{farmDiary.length}</p></div>
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-5"><p className="text-xs text-[#68776D]">Hồ sơ xét nghiệm đất</p><p className="mt-2 font-mono text-2xl font-bold tabular-nums">{soilTests.length}</p></div>
      </div>

      <section className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-6">
        <h2 className="text-base font-semibold">Lịch sử đơn hàng gần đây (DEMO)</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DDE2D3] text-[#68776D]">
                <th className="py-2 pr-3">Mã đơn</th>
                <th className="py-2 pr-3">Ngày</th>
                <th className="py-2 pr-3">Khách hàng</th>
                <th className="py-2 pr-3">Trạng thái</th>
                <th className="py-2 text-right">Tổng tiền</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF1E8]">
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id}>
                  <td className="py-2.5 pr-3 font-mono font-semibold">{o.orderCode}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{o.createdAt}</td>
                  <td className="py-2.5 pr-3">{o.customerName}</td>
                  <td className="py-2.5 pr-3">{o.status}</td>
                  <td className="py-2.5 text-right font-mono font-semibold tabular-nums">{formatVND(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};
