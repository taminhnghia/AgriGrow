import { Category, Product, ProductBatch } from '../types';

export const SEED_CATEGORIES: Category[] = [
  { id: 'cat-01', slug: 'phan-bon-npk', name: 'Phân bón NPK', shortDesc: 'Công thức đa lượng cân đối cho từng giai đoạn sinh trưởng.', productForm: 'granule', order: 1, imageKey: 'npk' },
  { id: 'cat-02', slug: 'phan-bon-huu-co', name: 'Phân bón hữu cơ', shortDesc: 'Cung cấp chất mùn tự nhiên, nuôi dưỡng nền đất bền vững.', productForm: 'organic', order: 2, imageKey: 'organic' },
  { id: 'cat-03', slug: 'phan-bon-huu-co-khoang', name: 'Phân bón hữu cơ khoáng', shortDesc: 'Kết hợp nền hữu cơ giàu dinh dưỡng và khoáng thiết yếu.', productForm: 'organic', order: 3, imageKey: 'npk' },
  { id: 'cat-04', slug: 'phan-bon-vi-sinh', name: 'Phân bón vi sinh', shortDesc: 'Bổ sung hệ vi sinh có lợi vùng rễ và hỗ trợ phân giải hữu cơ.', productForm: 'organic', order: 4, imageKey: 'organic' },
  { id: 'cat-05', slug: 'phan-bon-la', name: 'Phân bón lá', shortDesc: 'Hấp thu nhanh qua lá, hỗ trợ giai đoạn ra hoa và nuôi trái.', productForm: 'liquid', order: 5, imageKey: 'durian' },
  { id: 'cat-06', slug: 'phan-bon-trung-luong', name: 'Phân bón trung lượng', shortDesc: 'Canxi, Magie, Lưu huỳnh giúp cứng cây và tăng chất lượng nông sản.', productForm: 'powder', order: 6, imageKey: 'npk' },
  { id: 'cat-07', slug: 'phan-bon-vi-luong', name: 'Phân bón vi lượng', shortDesc: 'Kẽm, Bo, Sắt, Đồng, Mangan dạng dễ tiêu chống thiếu hụt.', productForm: 'powder', order: 7, imageKey: 'coffee' },
  { id: 'cat-08', slug: 'phan-bon-tan-cham', name: 'Phân bón tan chậm', shortDesc: 'Giải phóng dinh dưỡng kiểm soát, giảm thất thoát rửa trôi.', productForm: 'granule', order: 8, imageKey: 'factory' },
  { id: 'cat-09', slug: 'phan-bon-hoa-tan', name: 'Phân bón hòa tan', shortDesc: 'Độ hòa tan cao, thích hợp hệ thống tưới nhỏ giọt và thủy canh.', productForm: 'powder', order: 9, imageKey: 'organic' },
  { id: 'cat-10', slug: 'dinh-duong-chuyen-biet', name: 'Dinh dưỡng chuyên biệt', shortDesc: 'Sản phẩm hỗ trợ chuyên sâu cho giai đoạn phục hồi và tạo mầm.', productForm: 'liquid', order: 10, imageKey: 'durian' },
  { id: 'cat-11', slug: 'chat-cai-tao-dat', name: 'Chất cải tạo đất', shortDesc: 'Hỗ trợ ổn định pH, tăng độ tơi xốp và khả năng giữ ẩm.', productForm: 'organic', order: 11, imageKey: 'hero' },
  { id: 'cat-12', slug: 'humic-fulvic', name: 'Humic & Fulvic', shortDesc: 'Hoạt chất hữu cơ kích thích bộ rễ khỏe và tăng hiệu suất phân bón.', productForm: 'powder', order: 12, imageKey: 'organic' },
  { id: 'cat-13', slug: 'amino-acid', name: 'Amino Acid', shortDesc: 'Axit amin thủy phân giúp cây giảm stress thời tiết.', productForm: 'liquid', order: 13, imageKey: 'organic' },
  { id: 'cat-14', slug: 'dinh-duong-tuoi-nho-giot', name: 'Dinh dưỡng tưới nhỏ giọt', shortDesc: 'Công thức sạch cặn cho nhà màng và vườn cây áp dụng fertigation.', productForm: 'powder', order: 14, imageKey: 'factory' },
  { id: 'cat-15', slug: 'phan-bon-chuyen-dung-theo-cay-trong', name: 'Chuyên dùng theo cây trồng', shortDesc: 'Phối trộn riêng theo nhu cầu lúa, sầu riêng, cà phê, rau màu.', productForm: 'granule', order: 15, imageKey: 'coffee' },
];

type RawProductSpec = [
  sku: string,
  name: string,
  catId: string,
  n: number,
  p: number,
  k: number,
  om: number,
  form: Product['form'],
  method: Product['applicationMethod'],
  crops: string[],
  stages: string[],
  retail: number,
  packKg: number,
  featured?: boolean,
];

const RAW_PRODUCTS: RawProductSpec[] = [
  ['AG-NPK-161616', 'AGRI GROW NPK 16-16-16+TE (DEMO)', 'cat-01', 16, 16, 16, 0, 'Hạt', 'Bón gốc', ['Lúa', 'Cà phê', 'Sầu riêng', 'Rau màu'], ['Kiến thiết', 'Sinh trưởng'], 680000, 25, true],
  ['AG-NPK-201010', 'AGRI GROW NPK 20-10-10 Đạm Cao (DEMO)', 'cat-01', 20, 10, 10, 0, 'Hạt', 'Bón gốc', ['Lúa', 'Ngô', 'Cà phê', 'Chuối'], ['Phục hồi', 'Phát triển thân lá'], 695000, 25, true],
  ['AG-NPK-121217', 'AGRI GROW NPK 12-12-17+TE Nuôi Trái (DEMO)', 'cat-01', 12, 12, 17, 0, 'Hạt', 'Bón gốc', ['Sầu riêng', 'Cà phê', 'Xoài', 'Bưởi'], ['Nuôi trái', 'Chắc nhân'], 740000, 25, true],
  ['AG-NPK-150520', 'AGRI GROW NPK 15-5-20+TE Kali Sulphate (DEMO)', 'cat-01', 15, 5, 20, 0, 'Hạt', 'Bón gốc', ['Sầu riêng', 'Hồ tiêu', 'Thanh long', 'Nho'], ['Nuôi trái', 'Tạo ngọt'], 790000, 25, false],
  ['AG-ORG-01', 'AGRI GROW Hữu Cơ Nền Đất 70 (DEMO)', 'cat-02', 2, 1, 1, 70, 'Hữu cơ vi sinh', 'Cải tạo đất', ['Sầu riêng', 'Cà phê', 'Rau màu', 'Bưởi'], ['Cải tạo đất', 'Sau thu hoạch'], 320000, 25, true],
  ['AG-ORG-02', 'AGRI GROW Phân Nở Hữu Cơ Viên Nén (DEMO)', 'cat-02', 3, 2, 2, 65, 'Viên nén', 'Bón gốc', ['Cà phê', 'Hồ tiêu', 'Thanh long', 'Điều'], ['Đầu mùa mưa', 'Phục hồi'], 355000, 25, false],
  ['AG-ORG-03', 'AGRI GROW Hữu Cơ Nhật Bản Mẫu (DEMO)', 'cat-02', 3, 3, 2, 60, 'Viên nén', 'Bón gốc', ['Rau màu', 'Dưa lưới', 'Hoa và cây cảnh'], ['Bón lót', 'Trồng mới'], 390000, 20, false],
  ['AG-OM-01', 'AGRI GROW Hữu Cơ Khoáng 5-3-5 (DEMO)', 'cat-03', 5, 3, 5, 35, 'Hạt', 'Bón gốc', ['Cà phê', 'Hồ tiêu', 'Sầu riêng'], ['Phục hồi', 'Nuôi cơi đọt'], 460000, 25, true],
  ['AG-OM-02', 'AGRI GROW Hữu Cơ Khoáng 4-4-8 (DEMO)', 'cat-03', 4, 4, 8, 30, 'Hạt', 'Bón gốc', ['Thanh long', 'Cam', 'Quýt', 'Bưởi'], ['Nuôi trái'], 495000, 25, false],
  ['AG-OM-03', 'AGRI GROW Hữu Cơ Khoáng Lúa Bền (DEMO)', 'cat-03', 6, 3, 4, 25, 'Hạt', 'Bón gốc', ['Lúa', 'Ngô', 'Khoai lang'], ['Đẻ nhánh', 'Đón đòng'], 440000, 25, false],
  ['AG-BIO-01', 'AGRI GROW Vi Sinh Bảo Vệ Rễ (DEMO)', 'cat-04', 0, 0, 0, 25, 'Hữu cơ vi sinh', 'Cải tạo đất', ['Sầu riêng', 'Hồ tiêu', 'Cà phê'], ['Phục hồi', 'Đầu mùa'], 245000, 1, false],
  ['AG-BIO-02', 'AGRI GROW Vi Sinh Phân Giải Lân (DEMO)', 'cat-04', 0, 0, 0, 20, 'Bột hòa tan', 'Cải tạo đất', ['Lúa', 'Sắn', 'Điều'], ['Bón lót'], 215000, 1, false],
  ['AG-BIO-03', 'AGRI GROW Vi Sinh Ủ Xác Bã (DEMO)', 'cat-04', 0, 0, 0, 30, 'Bột hòa tan', 'Cải tạo đất', ['Cà phê', 'Rau màu', 'Chuối'], ['Cải tạo đất'], 190000, 1, false],
  ['AG-FOL-01', 'AGRI GROW Lá Xanh Dưỡng Đọt 30-10-10 (DEMO)', 'cat-05', 30, 10, 10, 0, 'Bột hòa tan', 'Phun lá', ['Sầu riêng', 'Xoài', 'Rau màu', 'Bưởi'], ['Ra đọt non', 'Phục hồi'], 165000, 1, true],
  ['AG-FOL-02', 'AGRI GROW Lá Tạo Mầm 10-60-10 (DEMO)', 'cat-05', 10, 60, 10, 0, 'Bột hòa tan', 'Phun lá', ['Sầu riêng', 'Xoài', 'Cam', 'Thanh long'], ['Phân hóa mầm hoa'], 195000, 1, false],
  ['AG-FOL-03', 'AGRI GROW Lá Vô Gạo 7-5-44 (DEMO)', 'cat-05', 7, 5, 44, 0, 'Bột hòa tan', 'Phun lá', ['Lúa', 'Dưa hấu', 'Cà phê'], ['Nuôi trái', 'Trổ đều'], 185000, 1, false],
  ['AG-SEC-01', 'AGRI GROW Canxi-Bo Dạng Lỏng (DEMO)', 'cat-06', 8, 0, 0, 0, 'Dung dịch', 'Phun lá', ['Sầu riêng', 'Bưởi', 'Nho', 'Dưa lưới'], ['Xổ nhụy', 'Nuôi trái non'], 235000, 1, false],
  ['AG-SEC-02', 'AGRI GROW Magie-Lưu Huỳnh Tinh Thể (DEMO)', 'cat-06', 0, 0, 0, 0, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Cà phê', 'Hồ tiêu', 'Cao su', 'Bơ'], ['Xanh lá', 'Nuôi trái'], 310000, 10, false],
  ['AG-SEC-03', 'AGRI GROW Canxi Nitrat Hòa Tan (DEMO)', 'cat-06', 15.5, 0, 0, 0, 'Hạt', 'Tưới nhỏ giọt', ['Dưa lưới', 'Rau màu', 'Thanh long'], ['Phát triển quả'], 420000, 25, false],
  ['AG-MIC-01', 'AGRI GROW Vi Lượng Tổng Hợp Chelate (DEMO)', 'cat-07', 0, 0, 0, 0, 'Bột hòa tan', 'Phun lá', ['Sầu riêng', 'Cam', 'Quýt', 'Cà phê'], ['Sinh trưởng', 'Ra hoa'], 280000, 1, false],
  ['AG-MIC-02', 'AGRI GROW Kẽm Chelate Zn-EDTA (DEMO)', 'cat-07', 0, 0, 0, 0, 'Bột hòa tan', 'Phun lá', ['Lúa', 'Bưởi', 'Xoài'], ['Phục hồi lá'], 260000, 1, false],
  ['AG-MIC-03', 'AGRI GROW Bo Hữu Cơ Lỏng (DEMO)', 'cat-07', 0, 0, 0, 5, 'Dung dịch', 'Phun lá', ['Sầu riêng', 'Điều', 'Cà phê'], ['Trước xổ nhụy'], 225000, 1, false],
  ['AG-SR-01', 'AGRI GROW Tan Chậm 18-6-12 (DEMO)', 'cat-08', 18, 6, 12, 0, 'Hạt', 'Bón gốc', ['Hoa và cây cảnh', 'Bơ', 'Cà phê'], ['Kiến thiết'], 980000, 25, false],
  ['AG-SR-02', 'AGRI GROW Tan Chậm 14-14-14 (DEMO)', 'cat-08', 14, 14, 14, 0, 'Hạt', 'Bón gốc', ['Hoa và cây cảnh', 'Cao su', 'Mít'], ['Duy trì sinh trưởng'], 920000, 25, false],
  ['AG-WS-01', 'AGRI GROW Hòa Tan 20-20-20+TE (DEMO)', 'cat-09', 20, 20, 20, 0, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Dưa lưới', 'Rau màu', 'Nho', 'Hoa và cây cảnh'], ['Đa giai đoạn'], 540000, 10, true],
  ['AG-WS-02', 'AGRI GROW Hòa Tan 15-30-15+TE (DEMO)', 'cat-09', 15, 30, 15, 0, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Rau màu', 'Thanh long', 'Dưa hấu'], ['Ra hoa'], 575000, 10, false],
  ['AG-WS-03', 'AGRI GROW Hòa Tan 12-12-36+TE (DEMO)', 'cat-09', 12, 12, 36, 0, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Dưa lưới', 'Nho', 'Sầu riêng'], ['Nuôi trái'], 610000, 10, false],
  ['AG-SP-01', 'AGRI GROW Phục Hồi Rễ Sau Thu Hoạch (DEMO)', 'cat-10', 8, 12, 4, 18, 'Dung dịch', 'Bón gốc', ['Sầu riêng', 'Bưởi', 'Cam', 'Xoài'], ['Sau thu hoạch'], 340000, 5, false],
  ['AG-SP-02', 'AGRI GROW Dưỡng Hoa Đồng Loạt (DEMO)', 'cat-10', 5, 15, 15, 10, 'Dung dịch', 'Phun lá', ['Sầu riêng', 'Xoài', 'Cà phê'], ['Ra hoa'], 290000, 1, false],
  ['AG-SC-01', 'AGRI GROW Cải Tạo Đất pH Balance (DEMO)', 'cat-11', 0, 0, 0, 15, 'Hạt', 'Cải tạo đất', ['Lúa', 'Sầu riêng', 'Rau màu', 'Sắn'], ['Cải tạo đất', 'Đầu vụ'], 285000, 25, false],
  ['AG-SC-02', 'AGRI GROW Khoáng Silic Hạ Phèn (DEMO)', 'cat-11', 0, 0, 0, 5, 'Hạt', 'Cải tạo đất', ['Lúa', 'Mía', 'Chuối'], ['Bón lót'], 265000, 25, false],
  ['AG-HF-01', 'AGRI GROW Humic Acid 70% Vảy (DEMO)', 'cat-12', 0, 0, 8, 70, 'Bột hòa tan', 'Cải tạo đất', ['Sầu riêng', 'Cà phê', 'Hồ tiêu', 'Rau màu'], ['Kích rễ', 'Phục hồi'], 310000, 5, true],
  ['AG-HF-02', 'AGRI GROW Fulvic Acid Hòa Tan (DEMO)', 'cat-12', 0, 0, 4, 50, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Dưa lưới', 'Nho', 'Thanh long'], ['Nuôi trái', 'Tăng hấp thu'], 365000, 1, false],
  ['AG-AA-01', 'AGRI GROW Amino Acid Thủy Phân 40% (DEMO)', 'cat-13', 6, 0, 0, 40, 'Dung dịch', 'Phun lá', ['Sầu riêng', 'Cà phê', 'Rau màu', 'Dưa hấu'], ['Giảm stress thời tiết'], 275000, 1, false],
  ['AG-AA-02', 'AGRI GROW Amino Tảo Biển Hữu Cơ (DEMO)', 'cat-13', 3, 1, 5, 32, 'Dung dịch', 'Phun lá', ['Bưởi', 'Xoài', 'Thanh long', 'Hoa và cây cảnh'], ['Phục hồi', 'Dưỡng trái'], 320000, 1, false],
  ['AG-DR-01', 'AGRI GROW Drip Master 19-19-19 (DEMO)', 'cat-14', 19, 19, 19, 0, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Dưa lưới', 'Rau màu', 'Nho'], ['Sinh trưởng'], 690000, 25, false],
  ['AG-DR-02', 'AGRI GROW Drip Kalium 10-5-40 (DEMO)', 'cat-14', 10, 5, 40, 0, 'Bột hòa tan', 'Tưới nhỏ giọt', ['Thanh long', 'Dưa hấu', 'Dưa lưới'], ['Hoàn thiện quả'], 760000, 25, false],
  ['AG-CR-01', 'AGRI GROW Chuyên Lúa Giai Đoạn Đòng (DEMO)', 'cat-15', 16, 8, 16, 0, 'Hạt', 'Bón gốc', ['Lúa'], ['Đón đòng'], 640000, 25, false],
  ['AG-CR-02', 'AGRI GROW Chuyên Cà Phê Mùa Mưa (DEMO)', 'cat-15', 16, 8, 18, 0, 'Hạt', 'Bón gốc', ['Cà phê'], ['Nuôi nhân mùa mưa'], 720000, 25, false],
  ['AG-CR-03', 'AGRI GROW Chuyên Sầu Riêng Nuôi Trái (DEMO)', 'cat-15', 12, 11, 18, 5, 'Hạt', 'Bón gốc', ['Sầu riêng'], ['Nuôi trái'], 840000, 25, true],
];

export const SEED_PRODUCTS: Product[] = RAW_PRODUCTS.map((item, idx) => {
  const [
    sku,
    name,
    categoryId,
    n,
    p,
    k,
    om,
    form,
    applicationMethod,
    suitableCrops,
    growthStages,
    retailPrice,
    packKg,
    featured,
  ] = item;
  const id = `prod-${String(idx + 1).padStart(2, '0')}`;
  const slug = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const dealerPrice = Math.round(retailPrice * 0.82);
  const imageKey: Product['imageKey'] =
    form === 'Dung dịch' || om >= 25
      ? 'organic'
      : suitableCrops[0] === 'Sầu riêng'
      ? 'durian'
      : suitableCrops[0] === 'Cà phê'
      ? 'coffee'
      : 'npk';

  return {
    id,
    sku,
    name,
    slug,
    categoryId,
    brand: 'AGRI GROW',
    manufacturer: 'Nhà máy Phân bón Mẫu AGRI GROW (Dữ liệu DEMO)',
    origin: 'Việt Nam (DEMO)',
    npk: { n, p, k },
    secondaryNutrients: n > 0 || p > 0 ? 'CaO, MgO, S cân đối theo công thức mẫu' : 'Khoáng trung lượng nền tự nhiên',
    micronutrients: 'Zn, B, Fe, Mn, Cu dạng dễ tiêu (mức tham chiếu DEMO)',
    organicContent: om,
    form,
    applicationMethod,
    packaging: packKg >= 10 ? `Bao ${packKg} kg` : `Can/Gói ${packKg} ${form === 'Dung dịch' ? 'lít' : 'kg'}`,
    variants: [
      {
        id: `${id}-v1`,
        label: packKg >= 10 ? `Bao ${packKg} kg` : `Đóng gói ${packKg} ${form === 'Dung dịch' ? 'L' : 'kg'}`,
        weightKg: packKg,
        retailPrice,
        dealerPrice,
        stockQty: 120 + (idx * 7) % 180,
      },
      {
        id: `${id}-v2`,
        label: packKg >= 10 ? `Bao ${packKg * 2} kg (B2B)` : `Thùng ${packKg * 10} ${form === 'Dung dịch' ? 'L' : 'kg'}`,
        weightKg: packKg * (packKg >= 10 ? 2 : 10),
        retailPrice: Math.round(retailPrice * (packKg >= 10 ? 1.92 : 9.4)),
        dealerPrice: Math.round(dealerPrice * (packKg >= 10 ? 1.9 : 9.2)),
        stockQty: 45 + (idx * 5) % 90,
      },
    ],
    imageKey,
    shortDesc: `Sản phẩm mẫu ${form.toLowerCase()} dành cho ${suitableCrops.slice(0, 2).join(', ')} ở giai đoạn ${growthStages.join(', ').toLowerCase()}.`,
    description: `${name} là dữ liệu mẫu (DEMO) dùng để minh họa cấu trúc catalogue sản phẩm kỹ thuật trên nền tảng AGRI GROW. Thông số dinh dưỡng, quy cách đóng gói và hướng dẫn sử dụng thực tế sẽ được cập nhật sau khi hồ sơ sản phẩm và nhãn được cơ quan chuyên môn phê duyệt.`,
    benefits: [
      `Hỗ trợ cung cấp dinh dưỡng giai đoạn ${growthStages[0].toLowerCase()}.`,
      `Phù hợp phương pháp ${applicationMethod.toLowerCase()}.`,
      'Dễ tra cứu thông số kỹ thuật và tính toán định lượng trên công cụ nhà nông.',
    ],
    suitableCrops,
    growthStages,
    usageGuide: `Áp dụng theo phương pháp ${applicationMethod.toLowerCase()}. Đảm bảo độ ẩm đất hợp lý và đọc kỹ hướng dẫn trên bao bì sản phẩm chính thức trước khi sử dụng.`,
    dosageNote: 'Liều lượng cụ thể chưa được xác nhận cố định trên dữ liệu DEMO. Vui lòng tham khảo nhãn sản phẩm đã phê duyệt hoặc liên hệ chuyên gia kỹ thuật.',
    safetyWarnings: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Để xa tầm tay trẻ em và nguồn thực phẩm.',
    legalNote: 'Hồ sơ DEMO — Không thay thế giấy phép lưu hành thực tế.',
    docTitle: `Tài liệu kỹ thuật mẫu - ${sku}.txt`,
    retailPrice,
    dealerPrice,
    stockStatus: idx % 13 === 0 ? 'low_stock' : 'in_stock',
    published: true,
    featured: Boolean(featured),
    isDemo: true,
    updatedAt: '2026-12-01',
    reviewStatus: 'approved_demo',
  };
});

export const SEED_BATCHES: ProductBatch[] = SEED_PRODUCTS.slice(0, 12).map((p, i) => ({
  batchCode: `LO-DEMO-2026-${String(i + 1).padStart(3, '0')}`,
  productId: p.id,
  productSku: p.sku,
  productName: p.name,
  manufacturedDate: `2026-${String((i % 9) + 1).padStart(2, '0')}-15`,
  expiryDate: `2028-${String((i % 9) + 1).padStart(2, '0')}-15`,
  warehouse: i % 2 === 0 ? 'Kho Trung tâm Bình Dương (DEMO)' : 'Kho ĐBSCL Cần Thơ (DEMO)',
  qaStatus: 'approved_demo',
  quantityBags: 500 + i * 75,
  qrValue: `https://agrigrow.example.vn/traceability?code=LO-DEMO-2026-${String(i + 1).padStart(3, '0')}`,
  note: 'Bản ghi truy xuất mẫu (DEMO) để kiểm thử chức năng quét mã QR và tra cứu lô hàng. Không phải tem xác thực chính hãng thực tế.',
}));
