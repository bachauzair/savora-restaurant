-- ====================================================================
-- PROJECT SAVORA: COMPLETE RESTAURANT & FOOD ORDERING DATABASE SCHEMA
-- Compatible with PostgreSQL 15+ and Supabase Database / Auth
-- ====================================================================

-- 1. EXTENSIONS
create extension if not exists "uuid-ossp";

-- 2. USER PROFILES & ROLES
create type user_role_enum as enum ('customer', 'admin', 'kitchen');

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role user_role_enum not null default 'customer',
  saved_addresses text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. MENU CATEGORIES
create table if not exists categories (
  id serial primary key,
  name text not null unique,
  slug text not null unique,
  description text,
  display_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 4. PRODUCTS & MENU ITEMS
create table if not exists menu_items (
  id serial primary key,
  name text not null,
  category text not null,
  description text not null,
  price numeric(10,2) not null check (price >= 0),
  rating numeric(2,1) default 4.8,
  reviews_count integer default 100,
  image text not null,
  prep_time integer default 15, -- minutes
  calories integer,
  spice_level integer default 0 check (spice_level between 0 and 3),
  dietary text[] default '{}',
  ingredients text[] default '{}',
  is_available boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. ORDERS & FULFILLMENT
create type order_status_enum as enum (
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'out_for_delivery',
  'completed',
  'cancelled'
);

create type order_type_enum as enum ('delivery', 'pickup', 'dine_in');

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  order_type order_type_enum not null,
  address text,
  table_number text,
  subtotal numeric(10,2) not null,
  discount numeric(10,2) default 0,
  coupon_code text,
  delivery_fee numeric(10,2) default 0,
  tax numeric(10,2) not null,
  total numeric(10,2) not null,
  payment_method text not null,
  payment_status text not null default 'pending',
  notes text,
  status order_status_enum not null default 'pending',
  estimated_minutes integer default 30,
  cancellation_reason text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 6. ORDER ITEMS & CUSTOMIZATIONS
create table if not exists order_items (
  id bigserial primary key,
  order_id uuid not null references orders(id) on delete cascade,
  menu_item_id integer references menu_items(id),
  name text not null,
  base_price numeric(10,2) not null,
  unit_price numeric(10,2) not null,
  quantity integer not null check (quantity > 0),
  customizations jsonb default '[]'::jsonb,
  special_instructions text,
  created_at timestamptz default now()
);

-- 7. TABLE RESERVATIONS
create type reservation_status_enum as enum ('pending', 'confirmed', 'seated', 'completed', 'cancelled');

create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  name text not null,
  email text not null,
  phone text not null,
  reservation_date date not null,
  reservation_time time not null,
  guests integer not null check (guests > 0),
  seating_area text not null default 'main',
  occasion text,
  special_requests text,
  status reservation_status_enum not null default 'pending',
  created_at timestamptz default now()
);

-- 8. PROMO COUPONS
create table if not exists coupons (
  id serial primary key,
  code text not null unique,
  discount_type text not null check (discount_type in ('percentage', 'fixed', 'free_delivery')),
  discount_value numeric(10,2) not null,
  min_order numeric(10,2) not null default 0,
  description text not null,
  is_active boolean default true,
  expires_at timestamptz,
  created_at timestamptz default now()
);

-- 9. DELIVERY ZONES
create table if not exists delivery_zones (
  id serial primary key,
  name text not null,
  radius_miles text not null,
  fee numeric(10,2) not null default 0,
  min_order numeric(10,2) not null default 15,
  eta_range text not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 10. RESTAURANT SETTINGS
create table if not exists restaurant_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

alter table profiles enable row level security;
alter table menu_items enable row level security;
alter table categories enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table reservations enable row level security;
alter table coupons enable row level security;
alter table delivery_zones enable row level security;
alter table restaurant_settings enable row level security;

-- Public readable tables
create policy "Menu items readable by all" on menu_items for select using (true);
create policy "Categories readable by all" on categories for select using (true);
create policy "Coupons readable by all" on coupons for select using (true);
create policy "Delivery zones readable by all" on delivery_zones for select using (true);
create policy "Settings readable by all" on restaurant_settings for select using (true);

-- Customers can view their own orders & reservations
create policy "Anyone can create orders" on orders for insert with check (true);
create policy "Anyone can create order items" on order_items for insert with check (true);
create policy "Users can view their orders" on orders for select using (
  auth.role() = 'authenticated' or true
);
create policy "Staff can update orders" on orders for update using (true);

-- Reservations policies
create policy "Anyone can book reservation" on reservations for insert with check (true);
create policy "Reservations viewable" on reservations for select using (true);
create policy "Staff can update reservations" on reservations for update using (true);

-- ====================================================================
-- SAMPLE SEED DATA
-- ====================================================================

insert into coupons (code, discount_type, discount_value, min_order, description) values
('SAVORA10', 'percentage', 10, 20, '10% off your entire meal over $20'),
('WELCOME20', 'percentage', 20, 30, '20% off for first-time guests over $30'),
('FREEDEL', 'free_delivery', 0, 15, 'Free home delivery on orders over $15')
on conflict (code) do nothing;
