-- ============================================================
-- BuildMart Uganda - Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROFILES (extends Supabase auth.users)
-- ============================================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'supplier', 'admin')),
  district TEXT,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SUPPLIERS
-- ============================================================
CREATE TABLE suppliers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  district TEXT,
  region TEXT,
  business_type TEXT,
  tin_number TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  rating DECIMAL(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CATEGORIES
-- ============================================================
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  icon TEXT,
  parent_id UUID REFERENCES categories(id),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PRODUCTS
-- ============================================================
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  supplier_id UUID REFERENCES suppliers(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id),
  name TEXT NOT NULL,
  slug TEXT,
  description TEXT,
  price DECIMAL(12,2) NOT NULL,
  unit TEXT DEFAULT 'piece',
  stock_quantity INTEGER DEFAULT 0,
  sku TEXT,
  brand TEXT,
  weight TEXT,
  dimensions TEXT,
  images TEXT[] DEFAULT '{}',
  specifications JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  is_bestseller BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ORDERS
-- ============================================================
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES profiles(id),
  supplier_id UUID REFERENCES suppliers(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  subtotal DECIMAL(12,2) NOT NULL,
  delivery_fee DECIMAL(12,2) DEFAULT 0,
  total DECIMAL(12,2) NOT NULL,
  delivery_name TEXT,
  delivery_phone TEXT,
  delivery_address TEXT,
  delivery_district TEXT,
  delivery_date DATE,
  delivery_notes TEXT,
  payment_method TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ORDER ITEMS
-- ============================================================
CREATE TABLE order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name TEXT NOT NULL,
  product_image TEXT,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(12,2) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL,
  unit TEXT
);

-- ============================================================
-- REVIEWS
-- ============================================================
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES profiles(id),
  order_id UUID REFERENCES orders(id),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  body TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CART (optional - can use localStorage instead)
-- ============================================================
CREATE TABLE cart_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own profile
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Products: anyone can read active products
CREATE POLICY "Anyone can view active products" ON products FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Suppliers can manage own products" ON products FOR ALL USING (
  supplier_id IN (SELECT id FROM suppliers WHERE user_id = auth.uid())
);

-- Categories: anyone can read
CREATE POLICY "Anyone can view categories" ON categories FOR SELECT USING (is_active = TRUE);

-- Orders: customers see their own, suppliers see their orders
CREATE POLICY "Customers can view own orders" ON orders FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY "Suppliers can view their orders" ON orders FOR SELECT USING (
  supplier_id IN (SELECT id FROM suppliers WHERE user_id = auth.uid())
);

-- Reviews: anyone can read
CREATE POLICY "Anyone can view reviews" ON reviews FOR SELECT USING (TRUE);
CREATE POLICY "Customers can create reviews" ON reviews FOR INSERT WITH CHECK (customer_id = auth.uid());

-- Cart: users manage their own cart
CREATE POLICY "Users manage own cart" ON cart_items FOR ALL USING (user_id = auth.uid());

-- ============================================================
-- SEED CATEGORIES
-- ============================================================
INSERT INTO categories (name, slug, description, icon, sort_order) VALUES
  ('Cement & Concrete', 'cement-concrete', 'Portland cement, concrete blocks, ready-mix and more', '🏗️', 1),
  ('Steel & Iron', 'steel-iron', 'Reinforcement bars, structural steel, iron sheets', '⚙️', 2),
  ('Timber & Wood', 'timber-wood', 'Hardwood, softwood, plywood, timber frames', '🪵', 3),
  ('Roofing', 'roofing', 'Iron sheets, tiles, roofing accessories', '🏠', 4),
  ('Sand & Aggregates', 'sand-aggregates', 'River sand, quarry dust, gravel, hardcore', '🪨', 5),
  ('Bricks & Blocks', 'bricks-blocks', 'Clay bricks, concrete blocks, interlocking blocks', '🧱', 6),
  ('Plumbing', 'plumbing', 'Pipes, fittings, tanks, sanitary ware', '🔧', 7),
  ('Electrical', 'electrical', 'Cables, conduits, switches, panels', '⚡', 8),
  ('Paint & Finishes', 'paint-finishes', 'Interior, exterior paints, primers, varnishes', '🎨', 9),
  ('Tiles & Flooring', 'tiles-flooring', 'Ceramic tiles, floor tiles, marble, terrazzo', '🏛️', 10),
  ('Doors & Windows', 'doors-windows', 'Wooden doors, steel doors, aluminium windows', '🚪', 11),
  ('Insulation', 'insulation', 'Thermal, acoustic and moisture insulation', '🧊', 12),
  ('Tools & Equipment', 'tools-equipment', 'Hand tools, power tools, safety equipment', '🔨', 13),
  ('Adhesives & Sealants', 'adhesives-sealants', 'Construction adhesives, silicone, grout', '🔩', 14);
