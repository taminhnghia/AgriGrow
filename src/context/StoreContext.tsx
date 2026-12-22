import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  Article,
  AuditLog,
  BrandingSettings,
  CartItem,
  Category,
  Crop,
  CropCalendarEvent,
  Customer,
  Dealer,
  DealerApplication,
  DemoUser,
  FarmDiaryEntry,
  FieldTrial,
  IntegrationItem,
  Lead,
  LeadStage,
  Order,
  Product,
  ProductBatch,
  Promotion,
  QuotationRequest,
  SoilTestRecord,
  TechnicalRequest,
  ToastMessage,
} from '../types';
import { SEED_BATCHES, SEED_CATEGORIES, SEED_PRODUCTS } from '../data/seedCatalog';
import { SEED_ARTICLES, SEED_CROPS, SEED_DOWNLOADS, SEED_FAQS, SEED_TRIALS } from '../data/seedContent';
import {
  DEFAULT_BRANDING,
  DEMO_USERS,
  SEED_CUSTOMERS,
  SEED_DEALERS,
  SEED_DEALER_APPLICATIONS,
  SEED_INTEGRATIONS,
  SEED_LEADS,
  SEED_ORDERS,
  SEED_PROMOTIONS,
  SEED_QUOTATIONS,
} from '../data/seedBusiness';

const STORAGE_KEY = 'agrigrow_demo_store_v1';

interface StoreState {
  branding: BrandingSettings;
  categories: Category[];
  products: Product[];
  batches: ProductBatch[];
  crops: Crop[];
  articles: Article[];
  trials: FieldTrial[];
  dealers: Dealer[];
  dealerApplications: DealerApplication[];
  customers: Customer[];
  orders: Order[];
  quotations: QuotationRequest[];
  leads: Lead[];
  promotions: Promotion[];
  integrations: IntegrationItem[];
  farmDiary: FarmDiaryEntry[];
  soilTests: SoilTestRecord[];
  calendarEvents: CropCalendarEvent[];
  technicalRequests: TechnicalRequest[];
  auditLogs: AuditLog[];
  cart: CartItem[];
  compareIds: string[];
  currentUser: DemoUser | null;
  largeText: boolean;
  locale: 'vi' | 'en';
}

const INITIAL_FARM_DIARY: FarmDiaryEntry[] = [
  {
    id: 'fd-01',
    farmName: 'Vườn mẫu Cai Lậy (DEMO)',
    plotName: 'Lô A — Sầu riêng',
    areaHa: 1.5,
    date: '2026-12-10',
    activityType: 'Bón phân',
    description: 'Bón lót hữu cơ nền phục hồi sau thu hoạch, kiểm tra độ ẩm gốc.',
    costVnd: 4_800_000,
    productUsed: 'AGRI GROW Hữu Cơ Nền Đất 70 (DEMO)',
  },
  {
    id: 'fd-02',
    farmName: 'Vườn mẫu Cai Lậy (DEMO)',
    plotName: 'Lô A — Sầu riêng',
    areaHa: 1.5,
    date: '2026-12-14',
    activityType: 'Tưới nước',
    description: 'Tưới giữ ẩm nhẹ buổi sáng sớm sau đợt gió khô.',
    costVnd: 350_000,
  },
];

const INITIAL_SOIL_TESTS: SoilTestRecord[] = [
  {
    id: 'soil-01',
    plotName: 'Lô A — Sầu riêng (DEMO)',
    date: '2026-12-01',
    ph: 5.4,
    organicMatterPct: 2.3,
    nitrogenStatus: 'Trung bình',
    phosphorusStatus: 'Thấp',
    potassiumStatus: 'Trung bình',
    note: 'Mẫu đất tham chiếu để trao đổi chuyên gia nâng pH trước mùa hoa.',
  },
];

const INITIAL_CALENDAR: CropCalendarEvent[] = [
  {
    id: 'cal-01',
    cropName: 'Sầu riêng',
    stage: 'Phục hồi sau thu hoạch',
    title: 'Kiểm tra pH đất và vệ sinh tán vườn',
    scheduledDate: '2026-12-24',
    done: false,
    note: 'Ghi nhận lại pH sau cơn mưa gần nhất.',
  },
  {
    id: 'cal-02',
    cropName: 'Sầu riêng',
    stage: 'Nuôi cơi đọt 1',
    title: 'Theo dõi độ ẩm và rễ tơ phát triển',
    scheduledDate: '2027-01-05',
    done: false,
    note: 'Tham khảo hướng dẫn nhãn trước khi bón thúc.',
  },
];

function buildInitialState(): StoreState {
  return {
    branding: DEFAULT_BRANDING,
    categories: SEED_CATEGORIES,
    products: SEED_PRODUCTS,
    batches: SEED_BATCHES,
    crops: SEED_CROPS,
    articles: SEED_ARTICLES,
    trials: SEED_TRIALS,
    dealers: SEED_DEALERS,
    dealerApplications: SEED_DEALER_APPLICATIONS,
    customers: SEED_CUSTOMERS,
    orders: SEED_ORDERS,
    quotations: SEED_QUOTATIONS,
    leads: SEED_LEADS,
    promotions: SEED_PROMOTIONS,
    integrations: SEED_INTEGRATIONS,
    farmDiary: INITIAL_FARM_DIARY,
    soilTests: INITIAL_SOIL_TESTS,
    calendarEvents: INITIAL_CALENDAR,
    technicalRequests: [],
    auditLogs: [
      {
        id: 'log-01',
        action: 'Khởi tạo dữ liệu DEMO phiên bản V1.0',
        actor: 'Hệ thống',
        module: 'System',
        timestamp: '2026-12-20 08:00',
      },
    ],
    cart: [],
    compareIds: [],
    currentUser: null,
    largeText: false,
    locale: 'vi',
  };
}

function loadState(): StoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    const base = buildInitialState();
    return {
      ...base,
      ...parsed,
      branding: {
        ...base.branding,
        ...(parsed.branding || {}),
        featureFlags: {
          ...base.branding.featureFlags,
          ...(parsed.branding?.featureFlags || {}),
        },
      },
    };
  } catch {
    return buildInitialState();
  }
}

interface StoreContextValue extends StoreState {
  isDemoMode: boolean;
  serverAIEnabled: boolean | null;
  faqs: typeof SEED_FAQS;
  downloads: typeof SEED_DOWNLOADS;
  demoUsers: DemoUser[];
  toasts: ToastMessage[];
  pushToast: (type: ToastMessage['type'], message: string) => void;
  dismissToast: (id: string) => void;
  toggleLargeText: () => void;
  setLocale: (loc: 'vi' | 'en') => void;
  // Auth (Demo only)
  loginDemo: (email: string) => boolean;
  logout: () => void;
  // Branding
  updateBranding: (patch: Partial<BrandingSettings>) => void;
  // Cart & Compare
  addToCart: (item: CartItem) => void;
  updateCartQty: (productId: string, variantId: string, qty: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  // Business actions
  createOrder: (order: Omit<Order, 'id' | 'orderCode' | 'createdAt' | 'isDemo'>) => Order;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  createQuotation: (req: Omit<QuotationRequest, 'id' | 'code' | 'status' | 'createdAt'>) => QuotationRequest;
  updateQuotationStatus: (id: string, status: QuotationRequest['status'], quotedAmount?: number) => void;
  createLead: (lead: Omit<Lead, 'id' | 'stage' | 'assignee' | 'createdAt' | 'followUpDate'>) => Lead;
  updateLeadStage: (id: string, stage: LeadStage) => void;
  submitDealerApplication: (app: Omit<DealerApplication, 'id' | 'status' | 'createdAt'>) => DealerApplication;
  updateDealerApplicationStatus: (id: string, status: DealerApplication['status']) => void;
  createTechnicalRequest: (req: Omit<TechnicalRequest, 'id' | 'status' | 'createdAt'>) => TechnicalRequest;
  // Admin CRUD
  saveProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  saveArticle: (article: Article) => void;
  deleteArticle: (id: string) => void;
  // Tools persistence
  addFarmDiaryEntry: (entry: Omit<FarmDiaryEntry, 'id'>) => void;
  deleteFarmDiaryEntry: (id: string) => void;
  addSoilTest: (rec: Omit<SoilTestRecord, 'id'>) => void;
  addCalendarEvent: (ev: Omit<CropCalendarEvent, 'id'>) => void;
  toggleCalendarEvent: (id: string) => void;
  deleteCalendarEvent: (id: string) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoreState>(() => loadState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [serverAIEnabled, setServerAIEnabled] = useState<boolean | null>(null);
  const isDemoMode = import.meta.env.VITE_APP_MODE !== 'production';

  // Persist to localStorage (Demo Mode)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Apply dynamic branding CSS custom properties, lang attribute & font scale
  useEffect(() => {
    const root = document.documentElement;
    root.lang = state.locale;
    root.style.setProperty('--brand-primary', state.branding.primaryColor);
    root.style.setProperty('--brand-secondary', state.branding.secondaryColor);
    root.style.setProperty('--brand-gold', state.branding.goldColor);
    root.style.setProperty('--brand-earth', state.branding.earthColor);
    document.title = `${state.branding.brandName} — ${state.locale === 'en' ? 'Precision nutrition. Sustainable golden harvests.' : state.branding.tagline}`;
    if (state.largeText) {
      root.classList.add('font-large');
    } else {
      root.classList.remove('font-large');
    }
  }, [state.branding, state.largeText, state.locale]);

  // Check backend health capability
  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.capabilities) {
          setServerAIEnabled(Boolean(data.capabilities.geminiAI));
        } else {
          setServerAIEnabled(false);
        }
      })
      .catch(() => setServerAIEnabled(false));
  }, []);

  const pushToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const appendLog = (prev: AuditLog[], action: string, module: string, actor: string): AuditLog[] => [
    {
      id: `log-${Date.now()}`,
      action,
      actor,
      module,
      timestamp: new Date().toLocaleString('vi-VN'),
    },
    ...prev.slice(0, 99),
  ];

  const loginDemo = useCallback(
    (email: string) => {
      if (!isDemoMode) {
        pushToast('error', 'Đăng nhập DEMO bị vô hiệu hóa trong Production Mode.');
        return false;
      }
      const found = DEMO_USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!found) {
        pushToast('error', 'Không tìm thấy tài khoản DEMO phù hợp.');
        return false;
      }
      setState((prev) => ({
        ...prev,
        currentUser: found,
        auditLogs: appendLog(prev.auditLogs, `Đăng nhập DEMO vai trò ${found.roleLabel}`, 'Auth', found.name),
      }));
      pushToast('success', `Đã đăng nhập vai trò ${found.roleLabel} (DEMO).`);
      return true;
    },
    [isDemoMode, pushToast],
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUser: null }));
    pushToast('info', 'Đã đăng xuất khỏi tài khoản.');
  }, [pushToast]);

  const updateBranding = useCallback(
    (patch: Partial<BrandingSettings>) => {
      setState((prev) => ({
        ...prev,
        branding: { ...prev.branding, ...patch },
        auditLogs: appendLog(
          prev.auditLogs,
          'Cập nhật cấu hình thương hiệu & chế độ vận hành',
          'Branding',
          prev.currentUser?.name || 'Admin DEMO',
        ),
      }));
      pushToast('success', 'Đã lưu thay đổi thương hiệu và áp dụng ngay.');
    },
    [pushToast],
  );

  const addToCart = useCallback(
    (item: CartItem) => {
      setState((prev) => {
        const idx = prev.cart.findIndex(
          (c) => c.productId === item.productId && c.variantId === item.variantId,
        );
        const nextCart =
          idx >= 0
            ? prev.cart.map((c, i) =>
                i === idx ? { ...c, quantity: c.quantity + item.quantity } : c,
              )
            : [...prev.cart, item];
        return { ...prev, cart: nextCart };
      });
      pushToast('success', `Đã thêm "${item.name}" vào giỏ hàng.`);
    },
    [pushToast],
  );

  const updateCartQty = useCallback((productId: string, variantId: string, qty: number) => {
    setState((prev) => ({
      ...prev,
      cart:
        qty <= 0
          ? prev.cart.filter((c) => !(c.productId === productId && c.variantId === variantId))
          : prev.cart.map((c) =>
              c.productId === productId && c.variantId === variantId ? { ...c, quantity: qty } : c,
            ),
    }));
  }, []);

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => !(c.productId === productId && c.variantId === variantId)),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const toggleCompare = useCallback(
    (productId: string) => {
      setState((prev) => {
        if (prev.compareIds.includes(productId)) {
          return { ...prev, compareIds: prev.compareIds.filter((id) => id !== productId) };
        }
        if (prev.compareIds.length >= 4) {
          pushToast('info', 'Chỉ so sánh tối đa 4 sản phẩm cùng lúc.');
          return prev;
        }
        pushToast('success', 'Đã thêm sản phẩm vào danh sách so sánh.');
        return { ...prev, compareIds: [...prev.compareIds, productId] };
      });
    },
    [pushToast],
  );

  const clearCompare = useCallback(() => {
    setState((prev) => ({ ...prev, compareIds: [] }));
  }, []);

  const createOrder = useCallback(
    (payload: Omit<Order, 'id' | 'orderCode' | 'createdAt' | 'isDemo'>): Order => {
      const order: Order = {
        ...payload,
        id: `ord-${Date.now()}`,
        orderCode: `AG-2026-${Math.floor(1100 + Math.random() * 8800)}`,
        createdAt: new Date().toISOString().slice(0, 10),
        isDemo: true,
      };
      setState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        cart: [],
        leads: [
          {
            id: `lead-${Date.now()}`,
            name: payload.customerName,
            phone: payload.customerPhone,
            email: '',
            region: payload.shippingAddress,
            source: 'Đơn hàng',
            stage: 'won',
            assignee: 'Đội ngũ Xử lý Đơn hàng',
            note: `Đơn ${order.orderCode} (DEMO)`,
            followUpDate: order.createdAt,
            createdAt: order.createdAt,
          },
          ...prev.leads,
        ],
        auditLogs: appendLog(prev.auditLogs, `Tạo đơn hàng mẫu ${order.orderCode}`, 'Orders', payload.customerName),
      }));
      pushToast('success', `Đặt hàng DEMO thành công: ${order.orderCode}`);
      return order;
    },
    [pushToast],
  );

  const updateOrderStatus = useCallback(
    (id: string, status: Order['status']) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        auditLogs: appendLog(prev.auditLogs, `Cập nhật trạng thái đơn hàng -> ${status}`, 'Orders', prev.currentUser?.name || 'Admin DEMO'),
      }));
      pushToast('success', 'Đã cập nhật trạng thái đơn hàng.');
    },
    [pushToast],
  );

  const createQuotation = useCallback(
    (payload: Omit<QuotationRequest, 'id' | 'code' | 'status' | 'createdAt'>): QuotationRequest => {
      const req: QuotationRequest = {
        ...payload,
        id: `quo-${Date.now()}`,
        code: `BG-2026-${Math.floor(300 + Math.random() * 699)}`,
        status: 'new',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        quotations: [req, ...prev.quotations],
        leads: [
          {
            id: `lead-${Date.now()}`,
            name: payload.customerName,
            phone: payload.phone,
            email: payload.email,
            organization: payload.organization,
            region: payload.province,
            source: 'Yêu cầu báo giá',
            stage: 'quotation',
            assignee: 'Lê Thu Hà (DEMO)',
            note: `${payload.itemsSummary} — ${payload.estimatedQty}`,
            followUpDate: req.createdAt,
            createdAt: req.createdAt,
          },
          ...prev.leads,
        ],
      }));
      pushToast('success', `Đã tiếp nhận yêu cầu báo giá ${req.code} (DEMO).`);
      return req;
    },
    [pushToast],
  );

  const updateQuotationStatus = useCallback(
    (id: string, status: QuotationRequest['status'], quotedAmount?: number) => {
      setState((prev) => ({
        ...prev,
        quotations: prev.quotations.map((q) =>
          q.id === id ? { ...q, status, ...(quotedAmount !== undefined ? { quotedAmount } : {}) } : q,
        ),
      }));
      pushToast('success', 'Đã cập nhật yêu cầu báo giá.');
    },
    [pushToast],
  );

  const createLead = useCallback(
    (payload: Omit<Lead, 'id' | 'stage' | 'assignee' | 'createdAt' | 'followUpDate'>): Lead => {
      const today = new Date().toISOString().slice(0, 10);
      const lead: Lead = {
        ...payload,
        id: `lead-${Date.now()}`,
        stage: 'new',
        assignee: 'Chưa phân công',
        followUpDate: today,
        createdAt: today,
      };
      setState((prev) => ({ ...prev, leads: [lead, ...prev.leads] }));
      pushToast('success', 'Đã tiếp nhận thông tin. Bộ phận tư vấn sẽ liên hệ sớm.');
      return lead;
    },
    [pushToast],
  );

  const updateLeadStage = useCallback(
    (id: string, stage: LeadStage) => {
      setState((prev) => ({
        ...prev,
        leads: prev.leads.map((l) => (l.id === id ? { ...l, stage } : l)),
      }));
      pushToast('success', 'Đã chuyển giai đoạn khách hàng trong CRM.');
    },
    [pushToast],
  );

  const submitDealerApplication = useCallback(
    (payload: Omit<DealerApplication, 'id' | 'status' | 'createdAt'>): DealerApplication => {
      const today = new Date().toISOString().slice(0, 10);
      const app: DealerApplication = {
        ...payload,
        id: `app-${Date.now()}`,
        status: 'pending',
        createdAt: today,
      };
      setState((prev) => ({
        ...prev,
        dealerApplications: [app, ...prev.dealerApplications],
        leads: [
          {
            id: `lead-${Date.now()}`,
            name: payload.representative,
            phone: payload.phone,
            email: payload.email,
            organization: payload.companyName,
            region: payload.territory,
            source: 'Đăng ký đại lý',
            stage: 'new',
            assignee: 'Khối Phát triển Thị trường',
            note: payload.cooperationNeed,
            followUpDate: today,
            createdAt: today,
          },
          ...prev.leads,
        ],
      }));
      pushToast('success', 'Đã gửi hồ sơ đăng ký đại lý (DEMO).');
      return app;
    },
    [pushToast],
  );

  const updateDealerApplicationStatus = useCallback(
    (id: string, status: DealerApplication['status']) => {
      setState((prev) => ({
        ...prev,
        dealerApplications: prev.dealerApplications.map((a) => (a.id === id ? { ...a, status } : a)),
      }));
      pushToast('success', 'Đã cập nhật trạng thái hồ sơ đại lý.');
    },
    [pushToast],
  );

  const createTechnicalRequest = useCallback(
    (payload: Omit<TechnicalRequest, 'id' | 'status' | 'createdAt'>): TechnicalRequest => {
      const req: TechnicalRequest = {
        ...payload,
        id: `tech-${Date.now()}`,
        status: 'open',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        technicalRequests: [req, ...prev.technicalRequests],
        leads: [
          {
            id: `lead-${Date.now()}`,
            name: payload.name,
            phone: payload.phone,
            email: '',
            region: 'Kỹ thuật',
            source: 'Công cụ nông nghiệp',
            stage: 'consultation',
            assignee: 'KS. Nguyễn Minh Đức (DEMO)',
            note: `[${payload.crop}] ${payload.summary}`,
            followUpDate: req.createdAt,
            createdAt: req.createdAt,
          },
          ...prev.leads,
        ],
      }));
      pushToast('success', 'Đã chuyển phiếu hỗ trợ tới chuyên gia kỹ thuật (DEMO).');
      return req;
    },
    [pushToast],
  );

  const saveProduct = useCallback(
    (product: Product) => {
      setState((prev) => {
        const exists = prev.products.some((p) => p.id === product.id);
        return {
          ...prev,
          products: exists
            ? prev.products.map((p) => (p.id === product.id ? product : p))
            : [product, ...prev.products],
          auditLogs: appendLog(
            prev.auditLogs,
            `${exists ? 'Cập nhật' : 'Thêm mới'} sản phẩm ${product.sku}`,
            'Products',
            prev.currentUser?.name || 'Admin DEMO',
          ),
        };
      });
      pushToast('success', `Đã lưu sản phẩm "${product.name}".`);
    },
    [pushToast],
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
        compareIds: prev.compareIds.filter((cid) => cid !== id),
        auditLogs: appendLog(prev.auditLogs, `Xóa sản phẩm ${id}`, 'Products', prev.currentUser?.name || 'Admin DEMO'),
      }));
      pushToast('info', 'Đã xóa sản phẩm khỏi danh mục DEMO.');
    },
    [pushToast],
  );

  const saveArticle = useCallback(
    (article: Article) => {
      setState((prev) => {
        const exists = prev.articles.some((a) => a.id === article.id);
        return {
          ...prev,
          articles: exists
            ? prev.articles.map((a) => (a.id === article.id ? article : a))
            : [article, ...prev.articles],
          auditLogs: appendLog(
            prev.auditLogs,
            `${exists ? 'Cập nhật' : 'Tạo'} bài viết "${article.title}"`,
            'CMS',
            prev.currentUser?.name || 'Admin DEMO',
          ),
        };
      });
      pushToast('success', 'Đã lưu bài viết.');
    },
    [pushToast],
  );

  const deleteArticle = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        articles: prev.articles.filter((a) => a.id !== id),
      }));
      pushToast('info', 'Đã xóa bài viết.');
    },
    [pushToast],
  );

  const addFarmDiaryEntry = useCallback(
    (entry: Omit<FarmDiaryEntry, 'id'>) => {
      setState((prev) => ({
        ...prev,
        farmDiary: [{ ...entry, id: `fd-${Date.now()}` }, ...prev.farmDiary],
      }));
      pushToast('success', 'Đã lưu nhật ký canh tác.');
    },
    [pushToast],
  );

  const deleteFarmDiaryEntry = useCallback((id: string) => {
    setState((prev) => ({ ...prev, farmDiary: prev.farmDiary.filter((e) => e.id !== id) }));
  }, []);

  const addSoilTest = useCallback(
    (rec: Omit<SoilTestRecord, 'id'>) => {
      setState((prev) => ({
        ...prev,
        soilTests: [{ ...rec, id: `soil-${Date.now()}` }, ...prev.soilTests],
      }));
      pushToast('success', 'Đã lưu hồ sơ xét nghiệm đất.');
    },
    [pushToast],
  );

  const addCalendarEvent = useCallback(
    (ev: Omit<CropCalendarEvent, 'id'>) => {
      setState((prev) => ({
        ...prev,
        calendarEvents: [...prev.calendarEvents, { ...ev, id: `cal-${Date.now()}` }].sort((a, b) =>
          a.scheduledDate.localeCompare(b.scheduledDate),
        ),
      }));
      pushToast('success', 'Đã thêm lịch chăm sóc cây trồng.');
    },
    [pushToast],
  );

  const toggleCalendarEvent = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      calendarEvents: prev.calendarEvents.map((e) => (e.id === id ? { ...e, done: !e.done } : e)),
    }));
  }, []);

  const deleteCalendarEvent = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      calendarEvents: prev.calendarEvents.filter((e) => e.id !== id),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(buildInitialState());
    pushToast('info', 'Đã khôi phục toàn bộ dữ liệu mẫu DEMO mặc định.');
  }, [pushToast]);

  const value = useMemo<StoreContextValue>(
    () => ({
      ...state,
      isDemoMode,
      serverAIEnabled,
      faqs: SEED_FAQS,
      downloads: SEED_DOWNLOADS,
      demoUsers: DEMO_USERS,
      toasts,
      pushToast,
      dismissToast,
      toggleLargeText: () => setState((prev) => ({ ...prev, largeText: !prev.largeText })),
      setLocale: (locale) => setState((prev) => ({ ...prev, locale })),
      loginDemo,
      logout,
      updateBranding,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleCompare,
      clearCompare,
      createOrder,
      updateOrderStatus,
      createQuotation,
      updateQuotationStatus,
      createLead,
      updateLeadStage,
      submitDealerApplication,
      updateDealerApplicationStatus,
      createTechnicalRequest,
      saveProduct,
      deleteProduct,
      saveArticle,
      deleteArticle,
      addFarmDiaryEntry,
      deleteFarmDiaryEntry,
      addSoilTest,
      addCalendarEvent,
      toggleCalendarEvent,
      deleteCalendarEvent,
      resetDemoData,
    }),
    [
      state,
      isDemoMode,
      serverAIEnabled,
      toasts,
      pushToast,
      dismissToast,
      loginDemo,
      logout,
      updateBranding,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleCompare,
      clearCompare,
      createOrder,
      updateOrderStatus,
      createQuotation,
      updateQuotationStatus,
      createLead,
      updateLeadStage,
      submitDealerApplication,
      updateDealerApplicationStatus,
      createTechnicalRequest,
      saveProduct,
      deleteProduct,
      saveArticle,
      deleteArticle,
      addFarmDiaryEntry,
      deleteFarmDiaryEntry,
      addSoilTest,
      addCalendarEvent,
      toggleCalendarEvent,
      deleteCalendarEvent,
      resetDemoData,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
