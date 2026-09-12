create extension if not exists pgcrypto;

create type public.inquiry_status as enum ('new', 'read', 'contacted', 'closed');

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  service text not null,
  message text not null,
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_information (
  id uuid primary key default gen_random_uuid(),
  phone text not null default '',
  email text not null default '',
  address text not null default '',
  working_hours text not null default '',
  map_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index contact_information_singleton_idx on public.contact_information ((true));
create index inquiries_created_at_idx on public.inquiries (created_at desc);
create index inquiries_status_idx on public.inquiries (status);
create index inquiries_email_idx on public.inquiries (email);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger inquiries_set_updated_at
before update on public.inquiries
for each row execute function public.set_updated_at();

create trigger contact_information_set_updated_at
before update on public.contact_information
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

alter table public.admin_users enable row level security;
alter table public.inquiries enable row level security;
alter table public.contact_information enable row level security;

create policy "Admins can read their own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

create policy "Anyone can submit an inquiry"
on public.inquiries for insert to anon, authenticated
with check (status = 'new');

create policy "Admins can read inquiries"
on public.inquiries for select to authenticated
using (public.is_admin());

create policy "Admins can update inquiries"
on public.inquiries for update to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can read contact information"
on public.contact_information for select to authenticated
using (public.is_admin());

create policy "Public can read website contact information"
on public.contact_information for select to anon
using (true);

create policy "Admins can insert contact information"
on public.contact_information for insert to authenticated
with check (public.is_admin());

create policy "Admins can update contact information"
on public.contact_information for update to authenticated
using (public.is_admin())
with check (public.is_admin());

grant usage on schema public to anon, authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, update on public.inquiries to authenticated;
grant select, insert, update on public.contact_information to authenticated;
grant select on public.contact_information to anon;
grant select on public.admin_users to authenticated;

alter publication supabase_realtime add table public.inquiries;