import { Article, Crop, CropStage, DownloadDoc, FAQItem, FieldTrial } from '../types';

const DEFAULT_STAGES = (cropName: string): CropStage[] => [
  {
    stage: 'Giai đoạn 1: Phục hồi & Cải tạo đất',
    timing: 'Sau thu hoạch / Trước xuống giống 15–20 ngày',
    nutritionGoal: 'Ổn định pH đất, tái tạo hệ vi sinh và kích thích bộ rễ mới.',
    keyNutrients: 'Hữu cơ nền, Humic/Fulvic, khoáng cải tạo pH',
    careNote: `Kiểm tra độ ẩm và thông thoáng đất trồng ${cropName.toLowerCase()} trước khi bón.`,
    recommendedCategoryIds: ['cat-02', 'cat-11', 'cat-12'],
  },
  {
    stage: 'Giai đoạn 2: Kiến thiết & Phát triển thân lá',
    timing: 'Khi cây bắt đầu ra cơi đọt hoặc đẻ nhánh mạnh',
    nutritionGoal: 'Tạo bộ khung tán cân đối, lá xanh dày và tăng khả năng quang hợp.',
    keyNutrients: 'Đạm cân đối Lân, Amino Acid, Vi lượng',
    careNote: 'Chia nhỏ lần bón theo thời tiết, tránh bón lúc đất khô hạn kéo dài.',
    recommendedCategoryIds: ['cat-01', 'cat-05', 'cat-13'],
  },
  {
    stage: 'Giai đoạn 3: Phân hóa mầm hoa & Ra hoa',
    timing: 'Trước ra hoa dự kiến 3–6 tuần',
    nutritionGoal: 'Chuyển hóa sinh lý ổn định, hỗ trợ đậu hoa và tăng sức sống hạt phấn.',
    keyNutrients: 'Lân cao dễ tiêu, Canxi, Bo, Vi lượng',
    careNote: 'Theo dõi ẩm độ và tham khảo chuyên gia khi điều chỉnh chế độ nước.',
    recommendedCategoryIds: ['cat-06', 'cat-07', 'cat-10'],
  },
  {
    stage: 'Giai đoạn 4: Nuôi trái & Hoàn thiện chất lượng',
    timing: 'Từ sau đậu trái đến trước thu hoạch',
    nutritionGoal: 'Giảm rụng trái sinh lý, phát triển kích thước và chất lượng nông sản.',
    keyNutrients: 'Kali cân đối, Canxi-Magie, Hữu cơ khoáng',
    careNote: 'Tuân thủ thời gian ngưng bón trước thu hoạch theo hướng dẫn nhãn chính thức.',
    recommendedCategoryIds: ['cat-01', 'cat-03', 'cat-09'],
  },
];

const RAW_CROPS: { name: string; group: Crop['group']; img: Crop['imageKey']; detailed?: boolean }[] = [
  { name: 'Lúa', group: 'Lương thực', img: 'hero', detailed: true },
  { name: 'Cà phê', group: 'Cây công nghiệp', img: 'coffee', detailed: true },
  { name: 'Sầu riêng', group: 'Cây ăn trái', img: 'durian', detailed: true },
  { name: 'Hồ tiêu', group: 'Cây công nghiệp', img: 'coffee', detailed: true },
  { name: 'Cao su', group: 'Cây công nghiệp', img: 'hero', detailed: true },
  { name: 'Điều', group: 'Cây công nghiệp', img: 'coffee', detailed: true },
  { name: 'Thanh long', group: 'Cây ăn trái', img: 'durian', detailed: true },
  { name: 'Xoài', group: 'Cây ăn trái', img: 'durian', detailed: true },
  { name: 'Bưởi', group: 'Cây ăn trái', img: 'durian', detailed: true },
  { name: 'Cam', group: 'Cây ăn trái', img: 'durian', detailed: true },
  { name: 'Quýt', group: 'Cây ăn trái', img: 'durian' },
  { name: 'Chanh', group: 'Cây ăn trái', img: 'durian' },
  { name: 'Dừa', group: 'Cây ăn trái', img: 'hero' },
  { name: 'Chuối', group: 'Cây ăn trái', img: 'hero', detailed: true },
  { name: 'Mít', group: 'Cây ăn trái', img: 'durian' },
  { name: 'Bơ', group: 'Cây ăn trái', img: 'coffee', detailed: true },
  { name: 'Nho', group: 'Cây ăn trái', img: 'organic', detailed: true },
  { name: 'Dưa hấu', group: 'Rau màu & Hoa', img: 'hero', detailed: true },
  { name: 'Dưa lưới', group: 'Rau màu & Hoa', img: 'organic', detailed: true },
  { name: 'Ngô', group: 'Lương thực', img: 'hero' },
  { name: 'Khoai lang', group: 'Lương thực', img: 'npk' },
  { name: 'Sắn', group: 'Lương thực', img: 'npk' },
  { name: 'Mía', group: 'Cây công nghiệp', img: 'hero' },
  { name: 'Rau màu', group: 'Rau màu & Hoa', img: 'organic' },
  { name: 'Hoa và cây cảnh', group: 'Rau màu & Hoa', img: 'organic' },
];

export const SEED_CROPS: Crop[] = RAW_CROPS.map((item, idx) => {
  const slug = item.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return {
    id: `crop-${String(idx + 1).padStart(2, '0')}`,
    slug,
    name: item.name,
    group: item.group,
    summary: `Tổng quan nhu cầu dinh dưỡng và khung quản lý mùa vụ mẫu cho cây ${item.name.toLowerCase()} tại Việt Nam (Dữ liệu DEMO).`,
    climateSoil: `Ưa nền đất thoát nước tốt, giàu chất hữu cơ và kiểm soát pH định kỳ. Cần điều chỉnh lịch tưới theo vùng khí hậu thực tế.`,
    nutritionDemand: `Cân đối đa lượng (N-P-K), trung lượng (Ca, Mg, S) và vi lượng (Zn, B, Fe) thay đổi theo từng giai đoạn sinh trưởng.`,
    deficiencySymptoms: [
      'Lá già ngả vàng đều từ chóp lá (cần kiểm tra thiếu đạm hoặc úng rễ).',
      'Mép lá cháy vàng, thân yếu hoặc trái nhỏ (cần kiểm tra Kali và độ ẩm đất).',
      'Đọt non biến dạng, hoa kém đậu (cần kiểm tra Bo, Canxi và thời tiết ra hoa).',
    ],
    imageKey: item.img,
    hasDetailedProgram: Boolean(item.detailed),
    stages: DEFAULT_STAGES(item.name),
    faqs: [
      {
        q: `Có nên áp dụng chung một liều bón phân cho mọi vườn ${item.name.toLowerCase()} không?`,
        a: 'Không. Liều lượng cần dựa trên kết quả phân tích đất, tuổi cây, mật độ trồng, thời tiết và nhãn sản phẩm đã được phê duyệt.',
      },
      {
        q: 'Khi nào nên gửi mẫu đất đi xét nghiệm?',
        a: 'Nên kiểm tra định kỳ trước vụ mới hoặc sau thu hoạch để điều chỉnh pH và lượng hữu cơ kịp thời.',
      },
    ],
    sourceNote: 'Khung nội dung kỹ thuật tham khảo (DEMO) — Chưa bao gồm liều lượng cố định theo vườn.',
    reviewStatus: item.detailed ? 'approved_demo' : 'pending_review',
    isDemo: true,
  };
});

const ARTICLE_TITLES: { title: string; category: Article['category']; img: Article['imageKey']; video?: string }[] = [
  { title: 'Nguyên tắc 4 đúng trong quản lý phân bón hiện đại (DEMO)', category: 'Kiến thức phân bón', img: 'npk' },
  { title: 'Vai trò của pH đất đối với hiệu suất hấp thu NPK (DEMO)', category: 'Quản lý đất', img: 'organic' },
  { title: 'Hiểu đúng về phân bón hữu cơ khoáng và hữu cơ vi sinh (DEMO)', category: 'Kiến thức phân bón', img: 'organic' },
  { title: 'Theo dõi giai đoạn xổ nhụy và nuôi trái sầu riêng bền vững (DEMO)', category: 'Dinh dưỡng cây trồng', img: 'durian' },
  { title: 'Quản lý dinh dưỡng cà phê đầu mùa mưa tại Tây Nguyên (DEMO)', category: 'Dinh dưỡng cây trồng', img: 'coffee' },
  { title: 'Cân đối Canxi – Bo trong giai đoạn ra hoa cây ăn trái (DEMO)', category: 'Dinh dưỡng cây trồng', img: 'durian' },
  { title: 'Ứng dụng tưới nhỏ giọt kết hợp phân bón hòa tan (DEMO)', category: 'Công nghệ nông nghiệp', img: 'factory' },
  { title: 'Cách đọc bảng thành phần trên bao bì phân bón chuẩn (DEMO)', category: 'Kiến thức phân bón', img: 'npk' },
  { title: 'Bổ sung Humic và Fulvic đúng thời điểm để bảo vệ bộ rễ (DEMO)', category: 'Quản lý đất', img: 'organic' },
  { title: 'Quy trình phục hồi vườn cây sau thu hoạch vụ lớn (DEMO)', category: 'Kỹ thuật canh tác', img: 'durian' },
  { title: 'Phân biệt triệu chứng thiếu vi lượng và bệnh lý trên lá (DEMO)', category: 'Dinh dưỡng cây trồng', img: 'coffee' },
  { title: 'Quản lý độ ẩm và bón phân lúa giảm thất thoát đạm (DEMO)', category: 'Kỹ thuật canh tác', img: 'hero' },
  { title: 'Giảm phát thải và hướng tới canh tác nông nghiệp tuần hoàn (DEMO)', category: 'Nông nghiệp bền vững', img: 'hero' },
  { title: 'Xây dựng nhật ký đồng ruộng số hóa cho trang trại và HTX (DEMO)', category: 'Công nghệ nông nghiệp', img: 'factory' },
  { title: 'Lưu ý bảo quản phân bón trong mùa mưa ẩm (DEMO)', category: 'Kiến thức phân bón', img: 'npk' },
  { title: 'Cải tạo đất bạc màu bằng nguồn hữu cơ tại chỗ (DEMO)', category: 'Quản lý đất', img: 'organic' },
  { title: 'Tổng quan mô hình trình diễn dinh dưỡng cân đối trên lúa (DEMO)', category: 'Mô hình thực nghiệm', img: 'hero' },
  { title: 'Mô hình theo dõi chất lượng đất vùng cà phê bazan (DEMO)', category: 'Mô hình thực nghiệm', img: 'coffee' },
  { title: 'Ghi nhận triển khai tưới nhỏ giọt nhà màng dưa lưới (DEMO)', category: 'Mô hình thực nghiệm', img: 'organic' },
  { title: 'AGRI GROW ra mắt nền tảng hỗ trợ kỹ thuật số phiên bản V1.0 (DEMO)', category: 'Tin tức doanh nghiệp', img: 'factory' },
  { title: 'Chương trình đồng hành đào tạo đại lý vật tư nông nghiệp quý IV (DEMO)', category: 'Tin tức doanh nghiệp', img: 'hero' },
  { title: 'Tiêu chuẩn kiểm soát chất lượng nguyên liệu đầu vào tại nhà máy (DEMO)', category: 'Tin tức doanh nghiệp', img: 'factory' },
  { title: 'Cập nhật xu hướng nguyên liệu phân bón khu vực (DEMO)', category: 'Thị trường nông nghiệp', img: 'npk' },
  { title: 'Tối ưu chi phí đầu vào nông nghiệp trong bối cảnh biến động giá (DEMO)', category: 'Thị trường nông nghiệp', img: 'hero' },
  { title: 'Amino Acid và vai trò hỗ trợ cây trồng vượt stress nhiệt (DEMO)', category: 'Dinh dưỡng cây trồng', img: 'organic' },
  { title: 'Quản lý dinh dưỡng cây hồ tiêu theo chu kỳ sinh trưởng (DEMO)', category: 'Kỹ thuật canh tác', img: 'coffee' },
  { title: 'Video hướng dẫn lấy mẫu đất chuẩn trước khi phân tích (DEMO)', category: 'Video kỹ thuật', img: 'organic', video: '06:24' },
  { title: 'Video hướng dẫn sử dụng công cụ tính phân bón AGRI GROW (DEMO)', category: 'Video kỹ thuật', img: 'factory', video: '04:15' },
  { title: 'Video tham quan quy trình đóng bao tự động mẫu (DEMO)', category: 'Video kỹ thuật', img: 'factory', video: '05:40' },
  { title: 'Câu chuyện hợp tác cùng hợp tác xã cây ăn trái (DEMO)', category: 'Nông nghiệp bền vững', img: 'durian' },
];

export const SEED_ARTICLES: Article[] = ARTICLE_TITLES.map((item, i) => {
  const slug = item.title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return {
    id: `art-${String(i + 1).padStart(2, '0')}`,
    slug,
    title: item.title,
    category: item.category,
    excerpt:
      'Tài liệu tham khảo mẫu (DEMO) tổng hợp nguyên tắc kỹ thuật cơ bản, giúp nhà nông và đại lý có góc nhìn khoa học trước khi áp dụng tại vườn.',
    content: `Đây là nội dung bài viết mẫu (DEMO) thuộc chuyên mục ${item.category} trên hệ thống Học viện Nông nghiệp AGRI GROW.\n\n1. Bối cảnh và mục tiêu kỹ thuật\nViệc quản lý dinh dưỡng cây trồng hiệu quả bắt đầu từ hiểu đúng nền đất, giai đoạn sinh trưởng và điều kiện thời tiết địa phương. Không nên áp dụng một công thức cứng nhắc cho mọi vùng sinh thái.\n\n2. Các bước kiểm tra khuyến nghị tại vườn\n• Quan sát đồng đều cả lá non, lá già và vùng rễ.\n• Kiểm tra độ pH đất và độ ẩm trước khi quyết định bón phân.\n• Lưu nhật ký canh tác theo ngày để đối chiếu hiệu quả qua từng mùa vụ.\n\n3. Lưu ý chuyên môn\nTất cả liều lượng cụ thể cần tuân thủ nhãn sản phẩm đã được phê duyệt và tư vấn của kỹ sư nông học địa phương. Nội dung DEMO không thay thế hồ sơ khảo nghiệm chính thức.`,
    author: i % 2 === 0 ? 'Ban Kỹ thuật AGRI GROW (DEMO)' : 'Phòng Nghiên cứu Ứng dụng (DEMO)',
    reviewer: 'KS. Nguyễn Minh Đức (Mẫu DEMO)',
    publishedAt: `2026-${String(12 - (i % 6)).padStart(2, '0')}-${String(20 - (i % 15)).padStart(2, '0')}`,
    readTimeMinutes: 4 + (i % 5),
    tags: [item.category, 'Học viện nhà nông', 'DEMO'],
    imageKey: item.img,
    status: 'published',
    isDemo: true,
    videoDuration: item.video,
  };
});

export const SEED_TRIALS: FieldTrial[] = [
  {
    id: 'trial-01',
    title: 'Mô hình trình diễn quản lý dinh dưỡng lúa cân đối (DEMO)',
    cropName: 'Lúa',
    region: 'Đồng bằng sông Cửu Long',
    season: 'Vụ Đông Xuân (Minh họa)',
    objective: 'Đánh giá quy trình chia đợt bón cân đối và quản lý nước ướt-khô xen kẽ.',
    summary: 'Hồ sơ mô hình minh họa. Chưa công bố số liệu tăng năng suất cho đến khi hoàn tất đối chứng độc lập.',
    verificationNote: 'Dữ liệu minh họa DEMO — Cần xác minh thực địa trước khi truyền thông thương mại.',
    imageKey: 'hero',
    isDemo: true,
  },
  {
    id: 'trial-02',
    title: 'Mô hình cải tạo nền đất vườn sầu riêng sau thu hoạch (DEMO)',
    cropName: 'Sầu riêng',
    region: 'Đông Nam Bộ',
    season: 'Giai đoạn phục hồi (Minh họa)',
    objective: 'Theo dõi diễn biến pH đất và độ khỏe rễ khi kết hợp hữu cơ nền và vi sinh.',
    summary: 'Thiết kế theo dõi ô đối chứng để chuẩn hóa tài liệu hướng dẫn kỹ thuật nội bộ.',
    verificationNote: 'Dữ liệu minh họa DEMO — Không dùng làm cam kết năng suất.',
    imageKey: 'durian',
    isDemo: true,
  },
  {
    id: 'trial-03',
    title: 'Mô hình bón phân cà phê theo nhịp mưa Tây Nguyên (DEMO)',
    cropName: 'Cà phê',
    region: 'Tây Nguyên',
    season: 'Mùa mưa (Minh họa)',
    objective: 'Giảm thất thoát rửa trôi phân bón và duy trì độ ổn định tán lá.',
    summary: 'Ghi chép nhật ký tưới và lượng bón định kỳ trên vườn mẫu đại lý đối tác.',
    verificationNote: 'Dữ liệu minh họa DEMO.',
    imageKey: 'coffee',
    isDemo: true,
  },
  {
    id: 'trial-04',
    title: 'Mô hình tưới nhỏ giọt nhà màng dưa lưới (DEMO)',
    cropName: 'Dưa lưới',
    region: 'Lâm Đồng',
    season: 'Chu kỳ 75 ngày (Minh họa)',
    objective: 'Kiểm soát EC/pH dung dịch tưới bằng phân bón hòa tan sạch cặn.',
    summary: 'Minh họa quy trình ghi nhật ký fertigation và theo dõi chi phí vật tư.',
    verificationNote: 'Dữ liệu minh họa DEMO.',
    imageKey: 'organic',
    isDemo: true,
  },
  {
    id: 'trial-05',
    title: 'Mô hình liên kết đại lý và hợp tác xã cây có múi (DEMO)',
    cropName: 'Bưởi',
    region: 'Bến Tre (Minh họa)',
    objective: 'Đồng bộ hóa nhật ký canh tác và đào tạo kỹ thuật tại điểm bán.',
    season: 'Năm 2026 (Minh họa)',
    summary: 'Chuẩn hóa quy trình tư vấn kỹ thuật và truy xuất lô hàng qua mã QR.',
    verificationNote: 'Dữ liệu minh họa DEMO.',
    imageKey: 'npk',
    isDemo: true,
  },
];

export const SEED_FAQS: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'Sản phẩm',
    question: 'AGRI GROW hiện có những nhóm phân bón nào?',
    answer: 'Danh mục gồm 15 nhóm: NPK, Hữu cơ, Hữu cơ khoáng, Vi sinh, Phân bón lá, Trung lượng, Vi lượng, Tan chậm, Hòa tan, Dinh dưỡng chuyên biệt, Chất cải tạo đất, Humic & Fulvic, Amino Acid, Tưới nhỏ giọt và Chuyên dùng theo cây trồng.',
    keywords: ['nhóm', 'danh mục', 'sản phẩm', 'phân bón', 'loại'],
  },
  {
    id: 'faq-02',
    category: 'Kỹ thuật',
    question: 'Làm thế nào để tính đúng lượng phân bón cần mua cho diện tích ruộng/vườn?',
    answer: 'Bạn hãy mở mục Công cụ → Máy tính phân bón (/tools), chọn đơn vị diện tích (ha, m², công Nam Bộ, sào Bắc/Trung Bộ), nhập định mức đã được chuyên gia xác nhận và quy cách bao để nhận tổng khối lượng, số bao và chi phí dự kiến.',
    keywords: ['tính', 'liều', 'diện tích', 'sào', 'công', 'bao nhiêu bao'],
  },
  {
    id: 'faq-03',
    category: 'Đại lý',
    question: 'Quy trình đăng ký làm đại lý phân phối như thế nào?',
    answer: 'Bạn điền thông tin tại trang Đăng ký đại lý (/dealer-register). Đội ngũ phát triển thị trường sẽ liên hệ trao đổi chính sách vùng, chiết khấu và hồ sơ hợp tác. Sau khi duyệt, đại lý sẽ được cấp quyền truy cập Cổng Đại lý (/dealer-portal).',
    keywords: ['đại lý', 'nhà phân phối', 'hợp tác', 'đăng ký', 'chiết khấu'],
  },
  {
    id: 'faq-04',
    category: 'Đặt hàng',
    question: 'Tôi có thể đặt hàng trực tuyến hay yêu cầu báo giá số lượng lớn?',
    answer: 'Hệ thống hỗ trợ linh hoạt từ chế độ Catalogue, Yêu cầu báo giá (RFQ) đến Đặt hàng B2B/B2C. Với đơn hàng số lượng lớn cho trang trại/hợp tác xã/đại lý, vui lòng gửi yêu cầu tại trang Báo giá (/quotation).',
    keywords: ['mua', 'đặt hàng', 'báo giá', 'giá sỉ', 'thanh toán', 'cod'],
  },
  {
    id: 'faq-05',
    category: 'Truy xuất',
    question: 'Làm sao tra cứu mã QR và mã lô sản phẩm?',
    answer: 'Truy cập trang Tra cứu sản phẩm (/traceability) để quét mã QR bằng camera hoặc nhập mã lô (ví dụ mẫu DEMO: LO-DEMO-2026-001). Lưu ý dữ liệu hiện tại là bản ghi DEMO phục vụ kiểm thử.',
    keywords: ['qr', 'truy xuất', 'mã lô', 'chính hãng', 'kiểm tra'],
  },
  {
    id: 'faq-06',
    category: 'Dinh dưỡng',
    question: 'Agri AI Doctor có chẩn đoán chính xác bệnh cây qua ảnh không?',
    answer: 'Không khẳng định chẩn đoán chỉ dựa trên hình ảnh. Công cụ chỉ gợi ý các nhóm nguyên nhân có thể xảy ra, danh sách dấu hiệu cần kiểm tra thêm và hỗ trợ chuyển thông tin cho kỹ sư nông học.',
    keywords: ['ai', 'bệnh', 'ảnh', 'lá vàng', 'chẩn đoán', 'doctor'],
  },
  {
    id: 'faq-07',
    category: 'Chế độ DEMO',
    question: 'Dữ liệu sản phẩm và giá trên website này có phải số liệu thực tế không?',
    answer: 'Phiên bản này đang chạy ở CHẾ ĐỘ DEMO. Mọi thông tin sản phẩm, giá bán, đại lý, chứng nhận và đơn hàng mẫu đều được gắn nhãn DEMO rõ ràng để phục vụ trình diễn và kiểm thử hệ thống.',
    keywords: ['demo', 'thật', 'giá', 'dữ liệu mẫu'],
  },
  {
    id: 'faq-08',
    category: 'Công cụ',
    question: 'Tôi có thể xuất lịch chăm sóc và nhật ký canh tác không?',
    answer: 'Có. Trong mục Công cụ nông nghiệp (/tools), bạn có thể tạo lịch mùa vụ chỉnh sửa được, lưu hồ sơ xét nghiệm đất, ghi nhật ký vườn và xuất báo cáo định dạng CSV.',
    keywords: ['lịch', 'nhật ký', 'csv', 'xuất', 'hồ sơ đất'],
  },
  {
    id: 'faq-09',
    category: 'Tài khoản',
    question: 'Hệ thống hỗ trợ những vai trò người dùng nào?',
    answer: 'Kiến trúc RBAC hỗ trợ đầy đủ 14 vai trò từ Super Admin, Company Admin, Kỹ thuật viên, Kinh doanh, Kho, CSKH đến Nhà phân phối, Đại lý, Nhà nông và Khách hàng.',
    keywords: ['vai trò', 'admin', 'phân quyền', 'tài khoản', 'đăng nhập'],
  },
  {
    id: 'faq-10',
    category: 'Liên hệ',
    question: 'Làm thế nào để thay đổi logo, màu sắc và hotline công ty?',
    answer: 'Quản trị viên truy cập Admin Console (/admin) → Cài đặt thương hiệu để cập nhật tên công ty, slogan, màu sắc chủ đạo, hotline, Zalo, email và chế độ bán hàng ngay lập tức mà không cần sửa code.',
    keywords: ['logo', 'màu', 'hotline', 'thay đổi', 'cài đặt', 'thương hiệu'],
  },
];

export const SEED_DOWNLOADS: DownloadDoc[] = [
  {
    id: 'doc-01',
    title: 'Catalogue tổng hợp sản phẩm phân bón AGRI GROW (DEMO)',
    category: 'Catalogue',
    format: 'TXT / CSV Demo',
    sizeLabel: '2.4 MB (Mô phỏng)',
    updatedAt: '2026-12-01',
    description: 'Danh mục đầy đủ 15 nhóm và 40 sản phẩm mẫu với thông số NPK, dạng phân và phương pháp sử dụng.',
  },
  {
    id: 'doc-02',
    title: 'Khung hướng dẫn sử dụng công cụ nông nghiệp thông minh (DEMO)',
    category: 'Hướng dẫn đại lý',
    format: 'TXT Demo',
    sizeLabel: '850 KB',
    updatedAt: '2026-11-28',
    description: 'Hướng dẫn vận hành Máy tính phân bón, Máy tính NPK, Nhật ký vườn và Tra cứu mã lô QR.',
  },
  {
    id: 'doc-03',
    title: 'Tổng hợp quy trình dinh dưỡng 15 cây trồng trọng điểm (DEMO)',
    category: 'Quy trình cây trồng',
    format: 'CSV Demo',
    sizeLabel: '1.2 MB',
    updatedAt: '2026-11-15',
    description: 'Bảng tham chiếu giai đoạn sinh trưởng và nhóm dinh dưỡng (chưa bao gồm liều lượng cố định chưa xác nhận).',
  },
  {
    id: 'doc-04',
    title: 'Bộ câu hỏi khảo sát hồ sơ hợp tác đại lý (DEMO)',
    category: 'Hồ sơ kỹ thuật',
    format: 'TXT Demo',
    sizeLabel: '420 KB',
    updatedAt: '2026-11-05',
    description: 'Danh sách thông tin và tài liệu cần chuẩn bị khi đăng ký trở thành đại lý phân phối.',
  },
];
