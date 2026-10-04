create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid not null references public.admin_users(user_id) on delete cascade,
  inquiry_id uuid not null references public.inquiries(id) on delete cascade,
  type text not null check (type = 'new_inquiry'),
  title text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  unique (admin_user_id, inquiry_id, type)
);

create index notifications_admin_created_at_idx
  on public.notifications (admin_user_id, created_at desc);
create index notifications_admin_unread_idx
  on public.notifications (admin_user_id, is_read)
  where is_read = false;

alter table public.notifications enable row level security;

create policy "Admins can read their own notifications"
on public.notifications for select to authenticated
using (admin_user_id = auth.uid() and public.is_admin());

create policy "Admins can update their own notifications"
on public.notifications for update to authenticated
using (admin_user_id = auth.uid() and public.is_admin())
with check (admin_user_id = auth.uid() and public.is_admin());

revoke all on public.notifications from anon, authenticated;
grant select on public.notifications to authenticated;
grant update (is_read) on public.notifications to authenticated;

create or replace function public.create_admin_inquiry_notifications()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  insert into public.notifications (admin_user_id, inquiry_id, type, title, message)
  select
    admin.user_id,
    new.id,
    'new_inquiry',
    'New Inquiry',
    left(new.message, 240)
  from public.admin_users as admin
  on conflict (admin_user_id, inquiry_id, type) do nothing;

  return new;
end;
$$;

revoke all on function public.create_admin_inquiry_notifications() from public, anon, authenticated;

create trigger inquiries_create_admin_notifications
after insert on public.inquiries
for each row execute function public.create_admin_inquiry_notifications();

alter publication supabase_realtime add table public.notifications;
