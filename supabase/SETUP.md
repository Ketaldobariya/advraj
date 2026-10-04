# Supabase setup

1. Create a Supabase project and run all files in `migrations/` in timestamp order in the SQL editor.
2. Create the admin user in Supabase Authentication, then add that user to `public.admin_users`:

```sql
insert into public.admin_users (user_id)
select id from auth.users where email = 'your-admin-email@example.com';
```

3. Copy `.env.example` to `.env.local` and provide the project URL and publishable anon key. Never put a service-role key in Vite environment variables.
4. Deploy `functions/notify-new-inquiry` and configure these Supabase Edge Function secrets: `SUPABASE_SERVICE_ROLE_KEY`, `EMAIL_FROM`, and `BREVO_API_KEY`. `SUPABASE_SERVICE_ROLE_KEY` is preferred; `SERVICE_ROLE_KEY` is supported for existing deployments during migration. `EMAIL_FROM` must be a sender verified in Brevo. The recipient is read only from `contact_information.inquiry_email` at send time. If the setting is blank or invalid, the inquiry remains saved and no notification email is sent.
5. Run `migrations/202610030001_admin_notifications.sql` to create admin-only, persistent inquiry notifications, the inquiry-insert trigger, and enable Supabase Realtime for the notifications table.

The inquiry notification uses the Brevo Transactional Email API. Keep `BREVO_API_KEY` configured as a Supabase Edge Function secret; never add it to frontend environment variables.