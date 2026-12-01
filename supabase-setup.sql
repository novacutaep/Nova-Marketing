-- Run in Supabase Dashboard > SQL Editor.
-- User passwords are managed by Supabase Auth, not stored in this table.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles
  for insert to authenticated with check (auth.uid() = id);
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Create profile rows automatically after sign-up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone');
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- Payment requests: manual bank-transfer review until QPay merchant/API is configured.
create table if not exists public.payment_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  course_title text not null,
  amount integer not null check (amount > 0),
  reference text not null,
  proof_url text,
  status text not null default 'pending' check (status in ('pending','paid','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.payment_orders enable row level security;
drop policy if exists "Users can create own payment requests" on public.payment_orders;
create policy "Users can create own payment requests" on public.payment_orders
  for insert to authenticated with check (auth.uid() = user_id and status = 'pending');
drop policy if exists "Users can view own payment requests" on public.payment_orders;
create policy "Users can view own payment requests" on public.payment_orders
  for select to authenticated using (auth.uid() = user_id);
-- Do not add a browser-side update policy for paid/rejected status.
-- Admins must review and update orders from the Supabase Dashboard using a trusted admin account.


-- Course access approvals. Only trusted admins can grant/revoke access.
create or replace function public.is_nova_admin()
returns boolean
language sql stable security invoker set search_path = '' as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create table if not exists public.course_access (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  is_active boolean not null default true,
  granted_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  unique(user_id, course_id)
);
alter table public.course_access enable row level security;
drop policy if exists "Users can view their own active course access" on public.course_access;
create policy "Users can view their own active course access" on public.course_access
  for select to authenticated using (auth.uid() = user_id and is_active = true);
drop policy if exists "Admins can view all course access" on public.course_access;
create policy "Admins can view all course access" on public.course_access
  for select to authenticated using (public.is_nova_admin());
drop policy if exists "Admins can grant course access" on public.course_access;
create policy "Admins can grant course access" on public.course_access
  for insert to authenticated with check (public.is_nova_admin());
drop policy if exists "Admins can update course access" on public.course_access;
create policy "Admins can update course access" on public.course_access
  for update to authenticated using (public.is_nova_admin()) with check (public.is_nova_admin());

-- Admins need to see the registered user list in the Admin Console.
drop policy if exists "Admins can view all profiles" on public.profiles;
create policy "Admins can view all profiles" on public.profiles
  for select to authenticated using (public.is_nova_admin());
