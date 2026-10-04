alter table public.contact_information
  add column if not exists phone_2 text not null default '',
  add column if not exists inquiry_email text not null default '',
  add column if not exists working_hours_schedule jsonb not null default '{"monday_saturday":{"start":"","end":""},"sunday":{"start":"","end":""}}'::jsonb;
