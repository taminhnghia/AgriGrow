import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../utils/calculations';
import { Order } from '../types';

export const CartPage: React.FC = () => {
  const { cart, updateCartQty, removeFromCart } = useStore();
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="text-3xl font-bold tracking-tight text-[#17251D]">Giỏ hàng</h1>
      {cart.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-12 text-center">
          <p className="text-base font-medium text-[#17251D]">Giỏ hàng của bạn đang trống</p>
          <Link to="/products" className="mt-4 inline-flex min-h-[42px] items-center rounded-lg bg-[#174D35] px-5 text-sm font-semibold text-white">
            Khám phá sản phẩm
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DDE2D3] bg-white p-4">
                <div>
                  <p className="font-mono text-xs text-[#68776D]">{item.sku} · {item.variantLabel}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#17251D]">{item.name}</p>
                  <p className="mt-1 font-mono text-xs text-[#174D35] tabular-nums">{formatVND(item.unitPrice)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-lg border border-[#DDE2D3]">
                    <button type="button" onClick={() => updateCartQty(item.productId, item.variantId, item.quantity - 1)} className="h-9 w-8">−</button>
                    <span className="w-8 text-center font-mono text-sm tabular-nums">{item.quantity}</span>
                    <button type="button" onClick={() => updateCartQty(item.productId, item.variantId, item.quantity + 1)} className="h-9 w-8">+</button>
                  </div>
                  <button type="button" onClick={() => removeFromCart(item.productId, item.variantId)} className="p-2 text-[#68776D] hover:text-red-600" aria-label="Xóa">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="h-fit rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-4">
            <h2 className="text-base font-semibold text-[#17251D]">Tóm tắt đơn hàng (DEMO)</h2>
            <div className="mt-4 flex justify-between border-t border-[#EFF1E8] pt-4 text-sm">
              <span className="text-[#4A5A50]">Tạm tính</span>
              <span className="font-mono font-bold text-[#174D35] tabular-nums">{formatVND(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs text-[#68776D]">Chế độ DEMO không phát sinh thanh toán tài chính thật.</p>
            <Link to="/checkout" className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#174D35] text-sm font-semibold text-white">
              Tiến hành đặt hàng
            </Link>
            <Link to="/quotation" className="mt-2.5 flex min-h-[40px] w-full items-center justify-center rounded-lg border border-[#DDE2D3] text-xs font-medium text-[#17251D]">
              Yêu cầu báo giá số lượng lớn
            </Link>
          </div>
        </div>
      )}
    </main>
  );
};

export const CheckoutPage: React.FC = () => {
  const { cart, currentUser, createOrder } = useStore();
  const [form, setForm] = useState({
    customerName: currentUser?.name || '',
    customerPhone: currentUser?.phone || '',
    customerGroup: currentUser?.roleLabel || 'Nhà nông',
    shippingAddress: '',
    paymentMethod: 'transfer' as 'transfer' | 'cod',
    note: '',
  });
  const [confirmed, setConfirmed] = useState<Order | null>(null);

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const discount = subtotal >= 10_000_000 ? Math.round(subtotal * 0.05) : 0;

  if (confirmed) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-xl border border-[#DDE2D3] bg-white p-8">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#174D35]" />
          <h1 className="mt-4 text-2xl font-bold text-[#17251D]">Đặt hàng DEMO thành công</h1>
          <p className="mt-2 font-mono text-sm font-semibold text-[#174D35]">Mã đơn: {confirmed.orderCode}</p>
          <p className="mt-2 text-sm text-[#4A5A50]">
            Tổng giá trị: <span className="font-mono tabular-nums font-semibold">{formatVND(confirmed.total)}</span>.
            Đây là đơn hàng mô phỏng trong chế độ DEMO, không thực hiện giao dịch tài chính thật.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/account" className="rounded-lg bg-[#174D35] px-5 py-2.5 text-sm font-semibold text-white">Xem lịch sử đơn</Link>
            <Link to="/products" className="rounded-lg border border-[#DDE2D3] px-5 py-2.5 text-sm font-medium text-[#17251D]">Tiếp tục xem sản phẩm</Link>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !form.customerName.trim() || !form.customerPhone.trim()) return;
    const created = createOrder({
      ...form,
      status: 'pending',
      items: cart.map((c) => ({ productName: c.name, sku: c.sku, qty: c.quantity, unitPrice: c.unitPrice })),
      subtotal,
      discount,
      total: subtotal - discount,
      dealerId: currentUser?.dealerId,
    });
    setConfirmed(created);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="text-3xl font-bold tracking-tight text-[#17251D]">Đặt hàng (DEMO)</h1>
      {cart.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-8 text-center">
          <p className="text-sm text-[#4A5A50]">Chưa có sản phẩm trong giỏ hàng.</p>
          <Link to="/products" className="mt-4 inline-block text-sm font-semibold text-[#174D35] underline">Chọn sản phẩm</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-4 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:grid-cols-2 lg:col-span-7">
            <div>
              <label className="mb-1.5 block text-xs font-medium">Họ tên / Đơn vị *</label>
              <input required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Số điện thoại *</label>
              <input required value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Nhóm khách hàng</label>
              <select value={form.customerGroup} onChange={(e) => setForm({ ...form, customerGroup: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option>Nhà nông</option>
                <option>Trang trại</option>
                <option>Hợp tác xã</option>
                <option>Đại lý cấp 1</option>
                <option>Đại lý cấp 2</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Hình thức thanh toán</label>
              <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as 'transfer' | 'cod' })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option value="transfer">Chuyển khoản (hướng dẫn sau)</option>
                <option value="cod">Thanh toán khi nhận hàng (COD)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium">Địa chỉ nhận hàng *</label>
              <input required value={form.shippingAddress} onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium">Ghi chú</label>
              <textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full rounded-lg border border-[#DDE2D3] p-3 text-sm" />
            </div>
          </div>

          <div className="h-fit rounded-xl border border-[#DDE2D3] bg-white p-6 lg:col-span-5">
            <h2 className="text-base font-semibold">Chi tiết thanh toán (DEMO)</h2>
            <ul className="mt-4 divide-y divide-[#EFF1E8] text-xs">
              {cart.map((c) => (
                <li key={`${c.productId}-${c.variantId}`} className="flex justify-between gap-2 py-2">
                  <span>{c.name} × {c.quantity}</span>
                  <span className="font-mono tabular-nums">{formatVND(c.unitPrice * c.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-[#DDE2D3] pt-3 text-sm">
              <div className="flex justify-between"><span>Tạm tính</span><span className="font-mono tabular-nums">{formatVND(subtotal)}</span></div>
              <div className="flex justify-between text-[#4F8A46]"><span>Chiết khấu mẫu (≥10tr)</span><span className="font-mono tabular-nums">−{formatVND(discount)}</span></div>
              <div className="flex justify-between text-base font-bold text-[#174D35]"><span>Tổng cộng</span><span className="font-mono tabular-nums">{formatVND(subtotal - discount)}</span></div>
            </div>
            <button type="submit" className="mt-5 min-h-[46px] w-full rounded-lg bg-[#174D35] text-sm font-semibold text-white">
              Xác nhận đặt hàng (DEMO)
            </button>
          </div>
        </form>
      )}
    </main>
  );
};

export const QuotationPage: React.FC = () => {
  const { createQuotation } = useStore();
  const [form, setForm] = useState({
    customerName: '',
    organization: '',
    phone: '',
    email: '',
    customerGroup: 'Trang trại',
    province: '',
    itemsSummary: '',
    estimatedQty: '',
  });
  const [code, setCode] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.phone.trim()) return;
    const req = createQuotation(form);
    setCode(req.code);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs font-semibold text-[#4F8A46]">Báo giá B2B & Dự án</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#17251D]">Yêu cầu báo giá theo số lượng</h1>
      <div className="mt-8 rounded-xl border border-[#DDE2D3] bg-white p-6 sm:p-8">
        {code ? (
          <div className="flex flex-col items-start gap-3">
            <CheckCircle2 className="h-7 w-7 text-[#174D35]" />
            <h2 className="text-lg font-semibold">Đã tiếp nhận yêu cầu báo giá {code} (DEMO)</h2>
            <p className="text-sm text-[#4A5A50]">Bạn có thể theo dõi và cập nhật báo giá tại mục Admin Console.</p>
            <button type="button" onClick={() => setCode(null)} className="text-sm font-semibold text-[#174D35] underline">Tạo yêu cầu mới</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <div><label className="mb-1.5 block text-xs font-medium">Người liên hệ *</label><input required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1.5 block text-xs font-medium">Đơn vị / HTX / Đại lý</label><input value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1.5 block text-xs font-medium">Số điện thoại *</label><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1.5 block text-xs font-medium">Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div><label className="mb-1.5 block text-xs font-medium">Nhóm khách hàng</label>
              <select value={form.customerGroup} onChange={(e) => setForm({ ...form, customerGroup: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] bg-white px-3 text-sm">
                <option>Trang trại</option><option>Hợp tác xã</option><option>Đại lý cấp 1</option><option>Đại lý cấp 2</option><option>Doanh nghiệp nông nghiệp</option><option>Đối tác xuất khẩu</option>
              </select>
            </div>
            <div><label className="mb-1.5 block text-xs font-medium">Tỉnh / Khu vực giao hàng</label><input value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-medium">Sản phẩm quan tâm *</label><input required placeholder="Ví dụ: NPK 16-16-16+TE, Hữu cơ nền đất..." value={form.itemsSummary} onChange={(e) => setForm({ ...form, itemsSummary: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-medium">Sản lượng dự kiến</label><input placeholder="Ví dụ: 15 tấn / đợt" value={form.estimatedQty} onChange={(e) => setForm({ ...form, estimatedQty: e.target.value })} className="min-h-[42px] w-full rounded-lg border border-[#DDE2D3] px-3 text-sm" /></div>
            <div className="sm:col-span-2"><button type="submit" className="min-h-[46px] rounded-lg bg-[#174D35] px-6 text-sm font-semibold text-white">Gửi yêu cầu báo giá</button></div>
          </form>
        )}
      </div>
    </main>
  );
};
