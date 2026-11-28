-- Run in Supabase SQL editor
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, email text, phone text, dob date, gender text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz default now());
alter table public.profiles enable row level security;

create function public.check_adult() returns trigger language plpgsql as $$
begin if new.dob is not null and new.dob > (current_date - interval '18 years') then raise exception 'You must be 18 or older'; end if; return new; end $$;
create trigger profiles_adult before insert or update on public.profiles for each row execute function public.check_adult();

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into public.profiles (id, email, full_name, phone, dob, gender)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'phone', nullif(new.raw_user_meta_data->>'dob','')::date, new.raw_user_meta_data->>'gender'); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create policy "read own profile" on public.profiles for select using (auth.uid() = id);
-- users can edit their profile but can never change their own role
create policy "update own profile" on public.profiles for update using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));
