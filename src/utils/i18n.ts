export type Locale = 'vi' | 'en';

export interface Translations {
  // Header & Nav
  navProducts: string;
  navCrops: string;
  navTools: string;
  navDealers: string;
  navAcademy: string;
  login: string;
  admin: string;
  dealerPortal: string;
  account: string;
  cart: string;
  openMenu: string;
  closeMenu: string;
  // Mobile bottom nav
  mobHome: string;
  mobProducts: string;
  mobCrops: string;
  mobTools: string;
  mobAccount: string;
  // Mega menu headings
  mmFertilizerCats: string;
  mmCompanyQuality: string;
  mmNutritionSolutions: string;
  mmSmartTools: string;
  mmDistribution: string;
  mmKnowledgeDocs: string;
  // Mega menu links
  linkAll40Products: string;
  linkShop: string;
  linkQuotation: string;
  linkTrace: string;
  linkAbout: string;
  linkTech: string;
  linkFactory: string;
  linkQuality: string;
  linkSolutions: string;
  linkAll25Crops: string;
  linkCalcNpk: string;
  linkFarmCost: string;
  linkAiDoctor: string;
  linkSoilDiary: string;
  linkFindDealers: string;
  linkPartnership: string;
  linkDealerRegister: string;
  linkDealerPortal: string;
  linkFarmerKnowledge: string;
  linkNewsMarket: string;
  linkDownloads: string;
  linkContact: string;
  linkAdminConsole: string;
  // Hero
  heroHeadlineEn: string;
  heroSubheadlineEn: string;
  heroTaglineEn: string;
  heroCtaProducts: string;
  heroCtaCrops: string;
  heroCtaDealer: string;
  heroPowered: string;
  // Marquee
  marquee: string[];
  // Quick nav
  quickItems: { title: string; sub: string }[];
  // Section 03 About
  aboutEyebrow: string;
  aboutHeading: string;
  aboutBody: string;
  visionTitle: string;
  visionBody: string;
  missionTitle: string;
  missionBody: string;
  valuesTitle: string;
  valuesBody: string;
  aboutLink: string;
  statsLabels: string[];
  // Section 04 Products
  prodEyebrow: string;
  prodHeading: string;
  prodViewAll: string;
  contactQuote: string;
  // Section 05 Crops
  cropsEyebrow: string;
  cropsHeading: string;
  cropsViewAll: string;
  cropStagesSuffix: string;
  // Section 06 Tech
  techEyebrow: string;
  techHeading: string;
  techSteps: { title: string; desc: string }[];
  techLink: string;
  qualityLink: string;
  // Section 07 Tools
  toolsEyebrow: string;
  toolsHeading: string;
  toolsBody: string;
  toolsCta: string;
  toolCards: { title: string; desc: string }[];
  // Section 08 Trials
  trialsEyebrow: string;
  trialsHeading: string;
  // Section 09 Dealers
  dealersEyebrow: string;
  dealersHeading: string;
  dealersViewAll: string;
  dealersRegisterLink: string;
  regionAll: string;
  // Section 10 Academy
  academyEyebrow: string;
  academyHeading: string;
  academyViewAll: string;
  minRead: string;
  // Section 11 Lead Form
  leadEyebrow: string;
  leadHeading: string;
  leadBody: string;
  leadSuccessTitle: string;
  leadSuccessBody: string;
  leadSendAnother: string;
  leadName: string;
  leadPhone: string;
  leadRegion: string;
  leadInterest: string;
  leadNote: string;
  leadSubmit: string;
  leadInterests: string[];
  // Footer
  footerCompany: string;
  footerProducts: string;
  footerPartners: string;
  footerResources: string;
  footerZalo: string;
  footerLargeText: string;
  footerNormalText: string;
  footerNoteEn: string;
  // Assistant
  assistantLabel: string;
  assistantTitle: string;
  assistantSubtitleOnline: string;
  assistantSubtitleLocal: string;
  assistantGreeting: string;
  assistantPlaceholder: string;
  assistantNeedEngineer: string;
  assistantContactLink: string;
  assistantThinking: string;
  assistantSourceAi: string;
  assistantSourceLocal: string;
}

const VI: Translations = {
  navProducts: 'Sản phẩm',
  navCrops: 'Cây trồng',
  navTools: 'Công cụ',
  navDealers: 'Đại lý',
  navAcademy: 'Học viện',
  login: 'Đăng nhập',
  admin: 'Quản trị',
  dealerPortal: 'Cổng đại lý',
  account: 'Tài khoản',
  cart: 'Giỏ hàng',
  openMenu: 'Mở menu',
  closeMenu: 'Đóng menu',
  mobHome: 'Trang chủ',
  mobProducts: 'Sản phẩm',
  mobCrops: 'Cây trồng',
  mobTools: 'Công cụ',
  mobAccount: 'Tài khoản',
  mmFertilizerCats: 'Danh mục phân bón',
  mmCompanyQuality: 'Doanh nghiệp & Chất lượng',
  mmNutritionSolutions: 'Giải pháp dinh dưỡng',
  mmSmartTools: 'Bộ công cụ nông nghiệp thông minh',
  mmDistribution: 'Hệ thống phân phối',
  mmKnowledgeDocs: 'Tri thức & Tài liệu',
  linkAll40Products: 'Tất cả 40 sản phẩm mẫu',
  linkShop: 'Cửa hàng B2B & B2C',
  linkQuotation: 'Yêu cầu báo giá sỉ',
  linkTrace: 'Tra cứu mã lô QR',
  linkAbout: 'Giới thiệu công ty',
  linkTech: 'Công nghệ sản xuất',
  linkFactory: 'Năng lực nhà máy',
  linkQuality: 'Quản lý chất lượng',
  linkSolutions: 'Trung tâm giải pháp nông nghiệp',
  linkAll25Crops: 'Danh mục 25 cây trồng',
  linkCalcNpk: 'Máy tính phân bón & NPK',
  linkFarmCost: 'Dự toán chi phí mùa vụ',
  linkAiDoctor: 'Agri AI Doctor',
  linkSoilDiary: 'Cố vấn đất & Nhật ký vườn',
  linkFindDealers: 'Tìm đại lý toàn quốc',
  linkPartnership: 'Chính sách hợp tác',
  linkDealerRegister: 'Đăng ký mở đại lý',
  linkDealerPortal: 'Cổng thông tin đại lý',
  linkFarmerKnowledge: 'Kiến thức nhà nông',
  linkNewsMarket: 'Tin tức & Thị trường',
  linkDownloads: 'Thư viện tải tài liệu',
  linkContact: 'Liên hệ tư vấn',
  linkAdminConsole: 'Quản trị hệ thống (Admin)',
  heroHeadlineEn: 'Dinh dưỡng chuẩn xác cho nền nông nghiệp Việt bền vững.',
  heroSubheadlineEn:
    'Kết hợp catalogue phân bón minh bạch, giải pháp dinh dưỡng theo từng giai đoạn cây trồng, công cụ nhà nông thông minh và hệ thống phân phối toàn quốc.',
  heroTaglineEn: 'Dinh dưỡng chuẩn. Mùa vàng bền vững.',
  heroCtaProducts: 'Khám phá sản phẩm',
  heroCtaCrops: 'Tìm giải pháp cây trồng',
  heroCtaDealer: 'Trở thành đại lý',
  heroPowered: 'Powered by NEXO ONE · Nền tảng số hóa doanh nghiệp nông nghiệp',
  marquee: [
    '15 danh mục phân bón chuẩn hóa',
    '40 sản phẩm mẫu DEMO',
    '25 giải pháp theo cây trồng',
    '10 công cụ nông nghiệp thông minh',
    'Cổng thông tin đại lý B2B',
    'CRM Pipeline 8 giai đoạn',
    'Truy xuất mã lô QR Code',
    'Powered by NEXO ONE',
  ],
  quickItems: [
    { title: 'Sản phẩm', sub: '15 danh mục mẫu' },
    { title: 'Giải pháp cây trồng', sub: '25 cây trọng điểm' },
    { title: 'Tư vấn kỹ thuật', sub: 'Kết nối chuyên gia' },
    { title: 'Tìm đại lý', sub: '20 điểm bán mẫu' },
    { title: 'Công cụ nhà nông', sub: 'Tính toán & nhật ký' },
    { title: 'Tra cứu sản phẩm', sub: 'Quét mã lô QR' },
  ],
  aboutEyebrow: 'Về',
  aboutHeading: 'Đồng hành khoa học từ nền đất khỏe đến mùa vụ bền vững',
  aboutBody:
    'Chúng tôi xây dựng nền tảng doanh nghiệp phân bón hiện đại kết nối chặt chẽ giữa catalogue sản phẩm minh bạch, hướng dẫn dinh dưỡng theo giai đoạn cây trồng, công cụ tính toán thực tế và hệ thống phân phối có trách nhiệm.',
  visionTitle: 'Tầm nhìn',
  visionBody: 'Chuẩn hóa tri thức dinh dưỡng nông nghiệp dễ tiếp cận cho nhà nông Việt.',
  missionTitle: 'Sứ mệnh',
  missionBody: 'Tối ưu chi phí đầu vào và bảo vệ sức khỏe nền đất qua từng mùa vụ.',
  valuesTitle: 'Giá trị cốt lõi',
  valuesBody: 'Minh bạch thông số, trung thực kỹ thuật, gắn bó lâu dài cùng đại lý.',
  aboutLink: 'Tìm hiểu thêm về doanh nghiệp',
  statsLabels: [
    'Danh mục phân bón mẫu',
    'Sản phẩm DEMO đã số hóa',
    'Loại cây trồng có quy trình',
    'Đại lý phân phối mẫu',
  ],
  prodEyebrow: 'Catalogue sản phẩm DEMO',
  prodHeading: 'Danh mục phân bón nổi bật',
  prodViewAll: 'Xem tất cả',
  contactQuote: 'Liên hệ báo giá',
  cropsEyebrow: 'Trung tâm giải pháp cây trồng',
  cropsHeading: 'Chọn cây trồng để xem khung dinh dưỡng',
  cropsViewAll: 'Tất cả',
  cropStagesSuffix: 'giai đoạn sinh trưởng tham khảo',
  techEyebrow: 'Công nghệ & Kiểm soát chất lượng',
  techHeading: 'Quy trình chuẩn hóa từ nguyên liệu đến truy xuất từng lô hàng',
  techSteps: [
    {
      title: 'Kiểm soát nguyên liệu đầu vào',
      desc: 'Lấy mẫu kiểm nghiệm chỉ tiêu đa, trung, vi lượng và độ ẩm trước khi đưa vào phối trộn sản xuất.',
    },
    {
      title: 'Định lượng & Đóng gói khép kín',
      desc: 'Tối ưu độ đồng đều hạt phân, độ hòa tan và quy cách bao bì giúp bảo quản ổn định trong khí hậu nhiệt đới.',
    },
    {
      title: 'Gắn mã lô & Truy xuất QR',
      desc: 'Mỗi lô thành phẩm được quản lý theo batch code, ngày sản xuất, kho xuất và tài liệu hướng dẫn đi kèm.',
    },
  ],
  techLink: 'Xem công nghệ sản xuất',
  qualityLink: 'Xem quản lý chất lượng',
  toolsEyebrow: 'Công cụ nông nghiệp thông minh',
  toolsHeading: 'Tính toán chính xác trước khi xuống giống và bón phân',
  toolsBody:
    'Bộ công cụ chạy trực tiếp trên trình duyệt giúp quy đổi diện tích ha, m², công Nam Bộ, sào Bắc/Trung Bộ, dự toán chi phí, lưu nhật ký vườn và hỗ trợ phân tích triệu chứng sơ bộ.',
  toolsCta: 'Mở bộ công cụ ngay',
  toolCards: [
    { title: 'Máy tính phân bón', desc: 'Quy đổi ha, m², công, sào sang số bao và chi phí dự kiến.' },
    { title: 'Máy tính NPK', desc: 'Tính lượng N, P₂O₅, K₂O nguyên chất và so sánh hai sản phẩm.' },
    { title: 'Dự toán chi phí mùa vụ', desc: 'Tổng hợp chi phí phân, nhân công, tưới và biên lợi nhuận.' },
    { title: 'Agri AI Doctor', desc: 'Gửi mô tả/ảnh lá để nhận danh sách kiểm tra bổ sung an toàn.' },
    { title: 'Cố vấn pH & đất', desc: 'Lưu kết quả xét nghiệm đất và giải thích chỉ tiêu dễ hiểu.' },
    { title: 'Nhật ký & Lịch canh tác', desc: 'Quản lý lô vườn, chi phí theo vụ và xuất file CSV.' },
  ],
  trialsEyebrow: 'Mô hình thực nghiệm (Minh họa DEMO)',
  trialsHeading: 'Theo dõi thực địa minh bạch trước khi công bố kết quả',
  dealersEyebrow: 'Hệ thống phân phối toàn quốc (DEMO)',
  dealersHeading: 'Tìm đại lý hoặc đăng ký hợp tác theo khu vực',
  dealersViewAll: 'Xem tất cả',
  dealersRegisterLink: 'Đăng ký mở đại lý',
  regionAll: 'Tất cả',
  academyEyebrow: 'Học viện nhà nông',
  academyHeading: 'Kiến thức nông nghiệp & hướng dẫn kỹ thuật',
  academyViewAll: 'Xem tất cả bài viết',
  minRead: 'phút đọc',
  leadEyebrow: 'Đăng ký tư vấn kỹ thuật',
  leadHeading: 'Kết nối cùng đội ngũ kỹ sư và phát triển thị trường',
  leadBody:
    'Gửi thông tin cây trồng, khu vực canh tác hoặc nhu cầu nhập hàng số lượng lớn. Yêu cầu của bạn sẽ được ghi nhận trực tiếp vào hệ thống CRM (DEMO).',
  leadSuccessTitle: 'Đã ghi nhận yêu cầu tư vấn (DEMO)',
  leadSuccessBody:
    'Thông tin đã được đưa vào CRM Pipeline trong Admin Console. Bạn có thể kiểm tra ngay tại mục /admin.',
  leadSendAnother: 'Gửi yêu cầu khác',
  leadName: 'Họ và tên *',
  leadPhone: 'Số điện thoại *',
  leadRegion: 'Tỉnh / Thành phố',
  leadInterest: 'Nhu cầu hỗ trợ',
  leadNote: 'Ghi chú thêm (cây trồng, diện tích...)',
  leadSubmit: 'Gửi yêu cầu tư vấn',
  leadInterests: [
    'Tư vấn dinh dưỡng cây trồng',
    'Yêu cầu báo giá trang trại / HTX',
    'Đăng ký hợp tác đại lý',
    'Hỗ trợ kỹ thuật sử dụng sản phẩm',
  ],
  footerCompany: 'Doanh nghiệp',
  footerProducts: 'Sản phẩm & Giải pháp',
  footerPartners: 'Đối tác & Hệ thống',
  footerResources: 'Tài nguyên & Trợ năng',
  footerZalo: 'Tư vấn qua Zalo',
  footerLargeText: 'Cỡ chữ lớn',
  footerNormalText: 'Cỡ chữ chuẩn',
  footerNoteEn:
    'Phiên bản DEMO — Toàn bộ số liệu sản phẩm, giá bán, đại lý và giao dịch mẫu đều phục vụ mục đích trình diễn và kiểm thử hệ thống.',
  assistantLabel: 'Hỏi kỹ thuật',
  assistantTitle: 'Trợ lý',
  assistantSubtitleOnline: 'Kết nối AI máy chủ · Ưu tiên dữ liệu nội bộ',
  assistantSubtitleLocal: 'Chế độ FAQ & tra cứu nội bộ (DEMO)',
  assistantGreeting:
    'Xin chào! Tôi là Trợ lý {brand}. Bạn có thể hỏi về sản phẩm phân bón, giải pháp cây trồng, cách tính liều lượng, tìm đại lý hoặc tra cứu mã lô QR.',
  assistantPlaceholder: 'Hỏi về cây trồng, phân bón, đại lý...',
  assistantNeedEngineer: 'Cần kỹ sư khảo sát trực tiếp?',
  assistantContactLink: 'Liên hệ',
  assistantThinking: 'Đang tra cứu thông tin...',
  assistantSourceAi: 'Nguồn: AI máy chủ',
  assistantSourceLocal: 'Nguồn: FAQ nội bộ',
};

const EN: Translations = {
  navProducts: 'Products',
  navCrops: 'Crops',
  navTools: 'Tools',
  navDealers: 'Dealers',
  navAcademy: 'Academy',
  login: 'Sign In',
  admin: 'Admin',
  dealerPortal: 'Dealer Portal',
  account: 'Account',
  cart: 'Cart',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  mobHome: 'Home',
  mobProducts: 'Products',
  mobCrops: 'Crops',
  mobTools: 'Tools',
  mobAccount: 'Account',
  mmFertilizerCats: 'Fertilizer Categories',
  mmCompanyQuality: 'Company & Quality',
  mmNutritionSolutions: 'Nutrition Solutions',
  mmSmartTools: 'Smart Agriculture Tools',
  mmDistribution: 'Distribution Network',
  mmKnowledgeDocs: 'Knowledge & Documents',
  linkAll40Products: 'All 40 sample products',
  linkShop: 'B2B & B2C Shop',
  linkQuotation: 'Request Wholesale Quote',
  linkTrace: 'QR Batch Lookup',
  linkAbout: 'About Company',
  linkTech: 'Production Technology',
  linkFactory: 'Factory Capacity',
  linkQuality: 'Quality Management',
  linkSolutions: 'Agricultural Solutions Hub',
  linkAll25Crops: '25 Crop Directory',
  linkCalcNpk: 'Fertilizer & NPK Calculator',
  linkFarmCost: 'Seasonal Cost Planner',
  linkAiDoctor: 'Agri AI Doctor',
  linkSoilDiary: 'Soil Advisor & Farm Diary',
  linkFindDealers: 'Nationwide Dealer Locator',
  linkPartnership: 'Partnership Program',
  linkDealerRegister: 'Register as Dealer',
  linkDealerPortal: 'Dealer Portal',
  linkFarmerKnowledge: 'Farmer Knowledge',
  linkNewsMarket: 'News & Market',
  linkDownloads: 'Downloads Library',
  linkContact: 'Contact & Advisory',
  linkAdminConsole: 'Admin Console',
  heroHeadlineEn: 'Precision nutrition for sustainable Vietnamese agriculture.',
  heroSubheadlineEn:
    'Combining a transparent fertilizer catalogue, stage-by-stage crop nutrition programs, smart farming tools, and a nationwide distribution network.',
  heroTaglineEn: 'Precision nutrition. Sustainable golden harvests.',
  heroCtaProducts: 'Explore Products',
  heroCtaCrops: 'Find Crop Solutions',
  heroCtaDealer: 'Become a Dealer',
  heroPowered: 'Powered by NEXO ONE · Smart Agricultural Business Platform',
  marquee: [
    '15 standardized fertilizer categories',
    '40 DEMO sample products',
    '25 crop nutrition programs',
    '10 smart agriculture tools',
    'B2B Dealer & Distributor Portal',
    '8-stage CRM Pipeline',
    'QR Batch Traceability',
    'Powered by NEXO ONE',
  ],
  quickItems: [
    { title: 'Products', sub: '15 sample categories' },
    { title: 'Crop Solutions', sub: '25 key crops' },
    { title: 'Tech Advisory', sub: 'Connect with engineers' },
    { title: 'Find Dealers', sub: '20 sample locations' },
    { title: 'Farm Tools', sub: 'Calculators & diary' },
    { title: 'Product Lookup', sub: 'Scan QR batch code' },
  ],
  aboutEyebrow: 'About',
  aboutHeading: 'Scientific partnership from healthy soil to sustainable harvests',
  aboutBody:
    'We build a modern fertilizer business platform uniting transparent product specifications, stage-based crop guidance, practical calculation tools, and a responsible distribution ecosystem.',
  visionTitle: 'Vision',
  visionBody: 'Standardize accessible crop nutrition knowledge for every grower in Vietnam.',
  missionTitle: 'Mission',
  missionBody: 'Optimize input costs while safeguarding long-term soil health each season.',
  valuesTitle: 'Core Values',
  valuesBody: 'Transparent specs, agronomic honesty, and lasting dealer partnerships.',
  aboutLink: 'Learn more about the company',
  statsLabels: [
    'Sample fertilizer categories',
    'Digitized DEMO products',
    'Crops with nutrition guides',
    'Sample distribution dealers',
  ],
  prodEyebrow: 'DEMO Product Catalogue',
  prodHeading: 'Featured Fertilizer Lines',
  prodViewAll: 'View all',
  contactQuote: 'Request quote',
  cropsEyebrow: 'Crop Solution Center',
  cropsHeading: 'Select a crop to view its nutrition program',
  cropsViewAll: 'All',
  cropStagesSuffix: 'reference growth stages',
  techEyebrow: 'Technology & Quality Control',
  techHeading: 'Standardized workflow from raw materials to batch traceability',
  techSteps: [
    {
      title: 'Raw Material Inspection',
      desc: 'Sample testing of macronutrients, micronutrients, and moisture before blending.',
    },
    {
      title: 'Closed-Loop Blending & Packaging',
      desc: 'Consistent granulation, solubility, and moisture-resistant packaging for tropical climates.',
    },
    {
      title: 'Batch Coding & QR Traceability',
      desc: 'Every finished batch is tracked by code, production date, warehouse, and guidance sheet.',
    },
  ],
  techLink: 'View production technology',
  qualityLink: 'View quality management',
  toolsEyebrow: 'Smart Agriculture Tools',
  toolsHeading: 'Calculate accurately before planting and fertilizing',
  toolsBody:
    'Browser-based tools convert hectares, m², Southern công, Northern/Central sào, estimate seasonal ROI, log farm diaries, and assist preliminary symptom checks.',
  toolsCta: 'Open Smart Tools',
  toolCards: [
    { title: 'Fertilizer Calculator', desc: 'Convert ha, m², công, sào into bags needed and estimated cost.' },
    { title: 'NPK Calculator', desc: 'Compute pure N, P₂O₅, K₂O quantities and compare two products.' },
    { title: 'Seasonal Cost Planner', desc: 'Summarize fertilizer, labor, irrigation costs, and net profit.' },
    { title: 'Agri AI Doctor', desc: 'Submit symptoms/leaf photos for a safe follow-up inspection checklist.' },
    { title: 'Soil & pH Advisor', desc: 'Save soil test logs and read clear interpretations of key metrics.' },
    { title: 'Farm Diary & Calendar', desc: 'Track multi-plot activities, costs, and export CSV reports.' },
  ],
  trialsEyebrow: 'Field Trials (DEMO Illustrations)',
  trialsHeading: 'Transparent field monitoring prior to publishing results',
  dealersEyebrow: 'Nationwide Distribution Network (DEMO)',
  dealersHeading: 'Find a dealer or apply for regional partnership',
  dealersViewAll: 'View all',
  dealersRegisterLink: 'Apply as a dealer',
  regionAll: 'All regions',
  academyEyebrow: 'Agri Academy',
  academyHeading: 'Agricultural knowledge & technical guides',
  academyViewAll: 'View all articles',
  minRead: 'min read',
  leadEyebrow: 'Technical Consultation',
  leadHeading: 'Connect with our agronomy and market development team',
  leadBody:
    'Share your crop type, region, or wholesale volume needs. Your request is logged directly into the CRM Pipeline (DEMO).',
  leadSuccessTitle: 'Consultation request recorded (DEMO)',
  leadSuccessBody:
    'Your details are now visible inside the Admin Console CRM Pipeline (/admin).',
  leadSendAnother: 'Submit another request',
  leadName: 'Full name *',
  leadPhone: 'Phone number *',
  leadRegion: 'Province / City',
  leadInterest: 'Inquiry type',
  leadNote: 'Notes (crop, acreage...)',
  leadSubmit: 'Submit consultation request',
  leadInterests: [
    'Crop nutrition advisory',
    'Wholesale quote for farm / cooperative',
    'Dealer partnership registration',
    'Product usage technical support',
  ],
  footerCompany: 'Company',
  footerProducts: 'Products & Solutions',
  footerPartners: 'Partners & Portals',
  footerResources: 'Resources & Accessibility',
  footerZalo: 'Chat on Zalo',
  footerLargeText: 'Large text',
  footerNormalText: 'Default text',
  footerNoteEn:
    'DEMO version — All product specifications, prices, dealers, and sample transactions are labeled DEMO for evaluation purposes.',
  assistantLabel: 'Ask advisor',
  assistantTitle: 'Assistant',
  assistantSubtitleOnline: 'Server AI connected · Internal data first',
  assistantSubtitleLocal: 'Local FAQ & catalog lookup (DEMO)',
  assistantGreeting:
    'Hello! I am the {brand} Assistant. Ask about fertilizer products, crop nutrition guides, dosage calculations, dealer locations, or QR batch lookup.',
  assistantPlaceholder: 'Ask about crops, fertilizers, dealers...',
  assistantNeedEngineer: 'Need an on-site agronomist?',
  assistantContactLink: 'Contact',
  assistantThinking: 'Looking up information...',
  assistantSourceAi: 'Source: Server AI',
  assistantSourceLocal: 'Source: Internal FAQ',
};

export const I18N: Record<Locale, Translations> = { vi: VI, en: EN };
