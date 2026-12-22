# AGRI GROW V1.0 — Nền tảng Nông nghiệp Thông minh

Nền tảng Web App hoàn chỉnh cho doanh nghiệp sản xuất, nhập khẩu và phân phối phân bón nông nghiệp tại Việt Nam: website thương hiệu, catalogue 15 danh mục / 40 sản phẩm mẫu, giải pháp dinh dưỡng 25 cây trồng, 10 công cụ nông nghiệp thông minh, cổng đại lý B2B, thương mại điện tử linh hoạt, CRM Pipeline và Admin Console.

> **Lưu ý chế độ vận hành:** Phiên bản mặc định chạy ở **DEMO MODE** — khởi động ngay không cần Supabase hay API Key trả phí. Mọi số liệu sản phẩm, giá bán, đại lý, đơn hàng và hồ sơ truy xuất đều gắn nhãn `DEMO`.

## Kiến trúc & Công nghệ

- **Frontend:** React 19, Vite 8, TypeScript, Tailwind CSS v4, React Router v7, Recharts, Lucide Icons, `qrcode.react`, Zod.
- **Backend / AI Proxy:** Express (`server.ts`) tích hợp sẵn Vite middleware (dev), `/api/health`, `/api/ai/assistant`, và `/api/ai/doctor` sử dụng `@google/genai` (`gemini-helium`) hoàn toàn phía máy chủ.
- **PWA:** Web App Manifest (`public/manifest.json`), icon PNG đầy đủ (192x192, 512x512, maskable 512x512, apple-touch-icon 180x180), Service Worker chỉ cache tài nguyên công khai.
- **Database Blueprint (Production):** `supabase/schema.sql` sẵn sàng cho PostgreSQL / Supabase + Row Level Security.

## Triển khai nhanh (Local & Vercel)

```bash
npm install
npm run dev      # Khởi chạy Express + Vite trên cổng 3000
npm run lint     # Kiểm tra TypeScript
npm run build    # Build bản production (dist/)
```

### Triển khai lên Vercel

1. Push mã nguồn lên GitHub.
2. Import repository vào Vercel (cấu hình đã sẵn trong `vercel.json`).
3. Không cần cấu hình biến môi trường trả phí để chạy Demo Mode (`VITE_APP_MODE=demo`).
4. (Tùy chọn) Thêm `GEMINI_API_KEY` trong Vercel Environment Variables hoặc chạy server Node riêng để kích hoạt AI Assistant & Agri AI Doctor.

## Tài khoản DEMO (chỉ bật trong Demo Mode)

| Vai trò | Email DEMO |
| :--- | :--- |
| Super Admin | `admin@agrigrow.demo` |
| Chuyên gia kỹ thuật | `tech@agrigrow.demo` |
| Quản lý kinh doanh / CRM | `sales@agrigrow.demo` |
| Đại lý cấp 1 | `dealer@agrigrow.demo` |
| Nhà nông | `farmer@agrigrow.demo` |

## Checklist trước khi lên Production

1. Đặt `VITE_APP_MODE=production` để vô hiệu hóa toàn bộ đăng nhập DEMO.
2. Chạy `supabase/schema.sql` trên dự án Supabase và cấu hình Supabase Auth + Storage + đầy đủ RLS policies theo vai trò.
3. Thay thế dữ liệu DEMO (sản phẩm, liều lượng nhãn được duyệt, hồ sơ pháp lý, chứng nhận thực tế, địa chỉ đại lý).
4. Cấu hình API chính thức cho các dịch vụ chưa kết nối: `NEXO ERP`, `VinaOffice`, `Socivi`, `VietSource`, `WEATHER_API_KEY`, `ZALO_OA_SECRET`, cổng thanh toán & vận chuyển.
