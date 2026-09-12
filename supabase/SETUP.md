# Supabase setup

1. Create a Supabase project and run `migrations/202609120001_initial_admin_system.sql` in the SQL editor.
2. Create the admin user in Supabase Authentication, then add that user to `public.admin_users`:

```sql
insert into public.admin_users (user_id)
select id from auth.users where email = 'your-admin-email@example.com';
```

3. Copy `.env.example` to `.env.local` and provide the project URL and publishable anon key. Never put a service-role key in Vite environment variables.
4. Deploy `functions/notify-new-inquiry` and configure these Supabase Edge Function secrets: `SUPABASE_SERVICE_ROLE_KEY`, `EMAIL_FROM`, and `RESEND_API_KEY`. The recipient is read from `contact_information.inquiry_email` at send time.

The email function currently uses the Resend HTTP API. Replace that provider call with the existing mail provider's server-side API if the account is not Resend; the secret must remain an Edge Function secret.