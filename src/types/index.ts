export type UserRole =
  | 'super_admin'
  | 'company_admin'
  | 'marketing_manager'
  | 'content_editor'
  | 'technical_specialist'
  | 'sales_manager'
  | 'sales_staff'
  | 'warehouse_staff'
  | 'customer_service'
  | 'distributor'
  | 'dealer'
  | 'farmer'
  | 'customer'
  | 'guest';

export type CommerceMode = 'catalogue' | 'rfq' | 'b2b' | 'b2c' | 'hybrid';

export type LeadStage =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'consultation'
  | 'quotation'
  | 'negotiation'
  | 'won'
  | 'lost';

export interface BrandingSettings {
  brandName: string;
  tagline: string;
  companyLegalName: string;
  primaryColor: string;
  secondaryColor: string;
  goldColor: string;
  earthColor: string;
  hotline: string;
  zalo: string;
  email: string;
  address: string;
  workingHours: string;
  taxCodeNote: string;
  commerceMode: CommerceMode;
  showPublicPrices: boolean;
  defaultLocale: 'vi' | 'en';
  heroHeadline: string;
  heroSubheadline: string;
  footerNote: string;
  featureFlags: {
    aiAssistant: boolean;
    aiDoctor: boolean;
    dealerPortal: boolean;
    onlineCheckout: boolean;
    qrTraceability: boolean;
    weatherWidget: boolean;
  };
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  roleLabel: string;
  organization?: string;
  region?: string;
  dealerId?: string;
  passwordHint: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  productForm: 'granule' | 'liquid' | 'powder' | 'organic';
  order: number;
  imageKey: 'npk' | 'organic' | 'hero' | 'factory' | 'durian' | 'coffee';
}

export interface ProductVariant {
  id: string;
  label: string;
  weightKg: number;
  retailPrice: number;
  dealerPrice: number;
  stockQty: number;
}

export interface ProductBatch {
  batchCode: string;
  productId: string;
  productSku: string;
  productName: string;
  manufacturedDate: string;
  expiryDate: string;
  warehouse: string;
  qaStatus: 'approved_demo' | 'pending_review';
  quantityBags: number;
  qrValue: string;
  note: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  categoryId: string;
  brand: string;
  manufacturer: string;
  origin: string;
  npk: { n: number; p: number; k: number };
  secondaryNutrients: string;
  micronutrients: string;
  organicContent: number;
  form: 'Hạt' | 'Bột hòa tan' | 'Dung dịch' | 'Viên nén' | 'Hữu cơ vi sinh';
  applicationMethod: 'Bón gốc' | 'Phun lá' | 'Tưới nhỏ giọt' | 'Cải tạo đất';
  packaging: string;
  variants: ProductVariant[];
  imageKey: 'npk' | 'organic' | 'durian' | 'coffee' | 'factory' | 'hero';
  shortDesc: string;
  description: string;
  benefits: string[];
  suitableCrops: string[];
  growthStages: string[];
  usageGuide: string;
  dosageNote: string;
  safetyWarnings: string;
  legalNote: string;
  docTitle: string;
  retailPrice: number;
  dealerPrice: number;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  published: boolean;
  featured: boolean;
  isDemo: boolean;
  updatedAt: string;
  reviewStatus: 'approved_demo' | 'draft';
}

export interface CropStage {
  stage: string;
  timing: string;
  nutritionGoal: string;
  keyNutrients: string;
  careNote: string;
  recommendedCategoryIds: string[];
}

export interface Crop {
  id: string;
  slug: string;
  name: string;
  group: 'Lương thực' | 'Cây công nghiệp' | 'Cây ăn trái' | 'Rau màu & Hoa';
  summary: string;
  climateSoil: string;
  nutritionDemand: string;
  deficiencySymptoms: string[];
  imageKey: 'hero' | 'durian' | 'coffee' | 'npk' | 'organic' | 'factory';
  hasDetailedProgram: boolean;
  stages: CropStage[];
  faqs: { q: string; a: string }[];
  sourceNote: string;
  reviewStatus: 'approved_demo' | 'pending_review';
  isDemo: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Kiến thức phân bón'
    | 'Dinh dưỡng cây trồng'
    | 'Kỹ thuật canh tác'
    | 'Quản lý đất'
    | 'Công nghệ nông nghiệp'
    | 'Nông nghiệp bền vững'
    | 'Mô hình thực nghiệm'
    | 'Tin tức doanh nghiệp'
    | 'Thị trường nông nghiệp'
    | 'Video kỹ thuật';
  excerpt: string;
  content: string;
  author: string;
  reviewer: string;
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
  imageKey: 'hero' | 'durian' | 'coffee' | 'npk' | 'organic' | 'factory';
  status: 'published' | 'draft';
  isDemo: boolean;
  videoDuration?: string;
}

export interface FieldTrial {
  id: string;
  title: string;
  cropName: string;
  region: string;
  season: string;
  objective: string;
  summary: string;
  verificationNote: string;
  imageKey: 'hero' | 'durian' | 'coffee' | 'npk' | 'organic' | 'factory';
  isDemo: boolean;
}

export interface Dealer {
  id: string;
  code: string;
  name: string;
  tier: 'Đại lý cấp 1' | 'Đại lý cấp 2' | 'Nhà phân phối';
  province: string;
  district: string;
  region: 'Đồng bằng sông Cửu Long' | 'Đông Nam Bộ' | 'Tây Nguyên' | 'Miền Trung' | 'Miền Bắc';
  address: string;
  phone: string;
  email: string;
  representative: string;
  productLines: string[];
  verifiedDemo: boolean;
  lat: number;
  lng: number;
  monthlySalesTarget: number;
  monthlySalesActual: number;
  debtBalance: number;
  creditLimit: number;
  discountRate: number;
}

export interface DealerApplication {
  id: string;
  companyName: string;
  representative: string;
  phone: string;
  email: string;
  address: string;
  territory: string;
  experience: string;
  customerGroup: string;
  cooperationNeed: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  group: 'Nhà nông' | 'Trang trại' | 'Hợp tác xã' | 'Đại lý cấp 1' | 'Đại lý cấp 2' | 'Doanh nghiệp';
  phone: string;
  email: string;
  province: string;
  totalOrders: number;
  totalSpent: number;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  name: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  imageKey: Product['imageKey'];
}

export interface Order {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  customerGroup: string;
  shippingAddress: string;
  paymentMethod: 'transfer' | 'cod';
  status: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  items: { productName: string; sku: string; qty: number; unitPrice: number }[];
  subtotal: number;
  discount: number;
  total: number;
  dealerId?: string;
  note?: string;
  createdAt: string;
  isDemo: boolean;
}

export interface QuotationRequest {
  id: string;
  code: string;
  customerName: string;
  organization: string;
  phone: string;
  email: string;
  customerGroup: string;
  province: string;
  itemsSummary: string;
  estimatedQty: string;
  status: 'new' | 'quoted' | 'negotiating' | 'won' | 'closed';
  createdAt: string;
  quotedAmount?: number;
  note?: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  organization?: string;
  region: string;
  source:
    | 'Form liên hệ'
    | 'Yêu cầu báo giá'
    | 'Đăng ký đại lý'
    | 'Đăng ký tư vấn'
    | 'Tải catalogue'
    | 'Công cụ nông nghiệp'
    | 'Đơn hàng';
  stage: LeadStage;
  assignee: string;
  note: string;
  followUpDate: string;
  createdAt: string;
}

export interface Promotion {
  id: string;
  code: string;
  title: string;
  targetGroup: string;
  discountDesc: string;
  minOrderValue: number;
  validFrom: string;
  validTo: string;
  active: boolean;
  isDemo: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
}

export interface IntegrationItem {
  id: string;
  name: string;
  group: 'ERP & Nội bộ' | 'Dịch vụ bên ngoài';
  purpose: string;
  syncScope: string[];
  status: 'not_connected' | 'requires_key' | 'demo_fallback';
  envKeyHint: string;
  docsNote: string;
}

export interface FarmDiaryEntry {
  id: string;
  farmName: string;
  plotName: string;
  areaHa: number;
  date: string;
  activityType: 'Bón phân' | 'Tưới nước' | 'Chăm sóc' | 'Thu hoạch' | 'Ghi nhận sâu bệnh';
  description: string;
  costVnd: number;
  productUsed?: string;
}

export interface SoilTestRecord {
  id: string;
  plotName: string;
  date: string;
  ph: number;
  organicMatterPct: number;
  nitrogenStatus: 'Thấp' | 'Trung bình' | 'Cao';
  phosphorusStatus: 'Thấp' | 'Trung bình' | 'Cao';
  potassiumStatus: 'Thấp' | 'Trung bình' | 'Cao';
  ec?: number;
  note: string;
}

export interface CropCalendarEvent {
  id: string;
  cropName: string;
  stage: string;
  title: string;
  scheduledDate: string;
  done: boolean;
  note: string;
}

export interface TechnicalRequest {
  id: string;
  name: string;
  phone: string;
  crop: string;
  summary: string;
  status: 'open' | 'in_review' | 'resolved';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  module: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export interface DownloadDoc {
  id: string;
  title: string;
  category: 'Catalogue' | 'Hồ sơ kỹ thuật' | 'Quy trình cây trồng' | 'Hướng dẫn đại lý';
  format: string;
  sizeLabel: string;
  updatedAt: string;
  description: string;
}
