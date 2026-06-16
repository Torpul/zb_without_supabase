-- Supabase schema for product catalog
-- Run this in Supabase SQL editor with service role (or owner) privileges.

create extension if not exists "pgcrypto";

-- Categories to group products and control their order on the page.
create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  label text not null,
  sort_index integer not null default 0
);

-- Products that can be selected in the booking flow.
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(12,2) not null check (price >= 0),
  type text not null check (type in ('service', 'rental')),
  category_id uuid not null references public.product_categories(id),
  description text,
  options text[],
  image_url text,
  active boolean not null default true
);

-- Row level security
alter table public.product_categories enable row level security;
alter table public.products enable row level security;

-- Read-only access for anon key
create policy "Anon can read categories"
  on public.product_categories
  for select
  to anon
  using (true);

create policy "Anon can read products"
  on public.products
  for select
  to anon
  using (true);
