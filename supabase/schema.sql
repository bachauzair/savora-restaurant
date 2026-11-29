-- Savora demo schema (PostgreSQL / Supabase)
-- Run in the Supabase SQL editor. Payments/auth are not wired up; add policies before production.

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists menu_items (
  id bigserial primary key,
  name text not null,
  description text not null,
  price numeric(10,2) not null check (price >= 0),
  category text not null,
  is_available boolean default true,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  order_type text not null check (order_type in ('delivery','pickup')),
  status text not null default 'pending' check (status in ('pending','confirmed','preparing','ready','completed','cancelled')),
  subtotal numeric(10,2) not null,
  total numeric(10,2) not null,
  created_at timestamptz default now()
);

create table if not exists order_items (
  id bigserial primary key,
  order_id uuid not null references orders on delete cascade,
  menu_item_id bigint references menu_items,
  name text not null,
  unit_price numeric(10,2) not null,
  quantity integer not null check (quantity > 0)
);

create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  reservation_date date not null,
  reservation_time time not null,
  guests integer not null check (guests > 0),
  status text not null default 'pending' check (status in ('pending','confirmed','seated','cancelled')),
  created_at timestamptz default now()
);

-- Basic read policies (tighten for production)
alter table menu_items enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table reservations enable row level security;

create policy "menu items are readable by everyone" on menu_items for select using (true);
create policy "orders are readable by authenticated staff" on orders for select using (auth.role() = 'authenticated');
create policy "order items are readable by authenticated staff" on order_items for select using (auth.role() = 'authenticated');
create policy "reservations are readable by authenticated staff" on reservations for select using (auth.role() = 'authenticated');

create policy "anyone can create an order" on orders for insert with check (true);
create policy "anyone can create order items" on order_items for insert with check (true);
create policy "anyone can create a reservation" on reservations for insert with check (true);
