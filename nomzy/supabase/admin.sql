-- Run AFTER schema.sql
create or replace function public.is_admin() returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

create table public.categories (id uuid primary key default gen_random_uuid(), name text unique not null, slug text unique not null);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 3), description text not null,
  category_id uuid references public.categories(id) on delete set null,
  orig_price integer not null check (orig_price > 0), price integer not null check (price > 0),
  stock integer not null default 0 check (stock >= 0),
  images text[] not null default '{}', variations jsonb not null default '[]',
  published boolean not null default false, created_at timestamptz default now(),
  check (price <= orig_price));
alter table public.categories enable row level security;
alter table public.products enable row level security;
create policy "anyone reads categories" on public.categories for select using (true);
create policy "admin writes categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "public reads published" on public.products for select using (published or public.is_admin());
create policy "admin writes products" on public.products for all using (public.is_admin()) with check (public.is_admin());

insert into public.categories (name, slug) values
('Phones & Tablets','phones-tablets'),('Electronics','electronics'),('Computers','computers'),('Fashion','fashion'),
('Men''s Fashion','mens-fashion'),('Women''s Fashion','womens-fashion'),('Home & Kitchen','home-kitchen'),
('Beauty & Personal Care','beauty'),('Gaming','gaming'),('Supermarket','supermarket'),('Baby Products','baby'),
('Sports & Outdoors','sports'),('Automotive','automotive'),('Accessories','accessories');

insert into storage.buckets (id, name, public) values ('product-images','product-images', true);
create policy "public reads images" on storage.objects for select using (bucket_id = 'product-images');
create policy "admin uploads images" on storage.objects for insert with check (bucket_id = 'product-images' and public.is_admin());
create policy "admin updates images" on storage.objects for update using (bucket_id = 'product-images' and public.is_admin());
create policy "admin deletes images" on storage.objects for delete using (bucket_id = 'product-images' and public.is_admin());
