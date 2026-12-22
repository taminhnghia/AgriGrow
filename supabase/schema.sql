-- ============================================================================
-- AGRI GROW V1.0 — Relational PostgreSQL / Supabase Production Schema Blueprint
-- Ready for future Production Mode migration (Multi-company ready via company_id)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Companies & Branding Settings
CREATE TABLE IF NOT EXISTS companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS company_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  brand_name TEXT NOT NULL,
  tagline TEXT,
  primary_color TEXT DEFAULT '#174D35',
  secondary_color TEXT DEFAULT '#4F8A46',
  gold_color TEXT DEFAULT '#D6A84B',
  earth_color TEXT DEFAULT '#795548',
  hotline TEXT,
  zalo_url TEXT,
  email TEXT,
  address TEXT,
  commerce_mode TEXT NOT NULL DEFAULT 'hybrid' CHECK (commerce_mode IN ('catalogue', 'rfq', 'b2b', 'b2c', 'hybrid')),
  show_public_prices BOOLEAN NOT NULL DEFAULT true,
  feature_flags JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Roles, Permissions & Profiles
CREATE TABLE IF NOT EXISTS roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  label TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  module TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY, -- matches auth.users.id in Supabase
  company_id UUID REFERENCES companies(id),
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  region TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)
);

-- 3. Product Catalogue, Variants, Batches & QR
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_desc TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  category_id UUID REFERENCES categories(id),
  sku TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  n_pct NUMERIC(5,2) DEFAULT 0,
  p_pct NUMERIC(5,2) DEFAULT 0,
  k_pct NUMERIC(5,2) DEFAULT 0,
  organic_pct NUMERIC(5,2) DEFAULT 0,
  form TEXT,
  application_method TEXT,
  packaging TEXT,
  short_desc TEXT,
  description TEXT,
  usage_guide TEXT,
  dosage_note TEXT,
  safety_warnings TEXT,
  legal_note TEXT,
  retail_price NUMERIC(14,2) DEFAULT 0,
  dealer_price NUMERIC(14,2) DEFAULT 0,
  stock_status TEXT DEFAULT 'in_stock',
  review_status TEXT DEFAULT 'draft',
  published BOOLEAN DEFAULT false,
  is_demo BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  weight_kg NUMERIC(10,2) NOT NULL,
  retail_price NUMERIC(14,2) NOT NULL,
  dealer_price NUMERIC(14,2) NOT NULL,
  stock_qty INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id),
  batch_code TEXT UNIQUE NOT NULL,
  manufactured_date DATE,
  expiry_date DATE,
  warehouse_name TEXT,
  quantity_bags INT DEFAULT 0,
  qa_status TEXT DEFAULT 'pending_review',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS qr_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID REFERENCES product_batches(id) ON DELETE CASCADE,
  qr_value TEXT UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Crops & Nutrition Solutions
CREATE TABLE IF NOT EXISTS crops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  crop_group TEXT NOT NULL,
  summary TEXT,
  climate_soil TEXT,
  nutrition_demand TEXT,
  review_status TEXT DEFAULT 'pending_review'
);

CREATE TABLE IF NOT EXISTS crop_stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crop_id UUID NOT NULL REFERENCES crops(id) ON DELETE CASCADE,
  stage_order INT NOT NULL,
  title TEXT NOT NULL,
  timing TEXT,
  nutrition_goal TEXT,
  key_nutrients TEXT,
  care_note TEXT
);

CREATE TABLE IF NOT EXISTS crop_product_relations (
  crop_id UUID NOT NULL REFERENCES crops(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  PRIMARY KEY (crop_id, product_id)
);

-- 5. Academy Articles & Media
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  excerpt TEXT,
  content TEXT,
  author TEXT,
  reviewer TEXT,
  status TEXT DEFAULT 'draft',
  published_at TIMESTAMPTZ
);

-- 6. Dealers, Customers, Leads (CRM), Orders & Quotations
CREATE TABLE IF NOT EXISTS dealers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tier TEXT NOT NULL,
  region TEXT NOT NULL,
  province TEXT NOT NULL,
  district TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  credit_limit NUMERIC(16,2) DEFAULT 0,
  debt_balance NUMERIC(16,2) DEFAULT 0,
  monthly_target NUMERIC(16,2) DEFAULT 0,
  discount_rate NUMERIC(5,2) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS dealer_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT NOT NULL,
  representative TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  territory TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  region TEXT,
  source TEXT NOT NULL,
  stage TEXT NOT NULL DEFAULT 'new',
  note TEXT,
  follow_up_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  order_code TEXT UNIQUE NOT NULL,
  dealer_id UUID REFERENCES dealers(id),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  subtotal NUMERIC(16,2) NOT NULL,
  discount NUMERIC(16,2) DEFAULT 0,
  total NUMERIC(16,2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  sku TEXT NOT NULL,
  product_name TEXT NOT NULL,
  qty INT NOT NULL,
  unit_price NUMERIC(14,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  organization TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  province TEXT,
  items_summary TEXT NOT NULL,
  estimated_qty TEXT,
  status TEXT DEFAULT 'new',
  quoted_amount NUMERIC(16,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Farm Tools Persistence, Technical Support, Integrations & Audit
CREATE TABLE IF NOT EXISTS farm_diaries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  farm_name TEXT,
  plot_name TEXT,
  area_ha NUMERIC(10,3),
  activity_date DATE NOT NULL,
  activity_type TEXT NOT NULL,
  description TEXT,
  cost_vnd NUMERIC(14,2) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS soil_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  plot_name TEXT NOT NULL,
  test_date DATE NOT NULL,
  ph NUMERIC(4,2),
  organic_matter_pct NUMERIC(5,2),
  note TEXT
);

CREATE TABLE IF NOT EXISTS integration_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  provider TEXT NOT NULL,
  status TEXT DEFAULT 'not_connected',
  config JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  actor_id UUID REFERENCES profiles(id),
  module TEXT NOT NULL,
  action TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security (configure policies per role before Production go-live)
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE dealers ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE farm_diaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE soil_tests ENABLE ROW LEVEL SECURITY;

-- Public read policies for published catalogue only
CREATE POLICY "Public read published products" ON products
  FOR SELECT USING (published = true);
