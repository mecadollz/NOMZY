1. Create a Supabase project; run supabase/schema.sql in the SQL editor.
2. Copy .env.example to .env.local and fill in the URL and anon key.
3. Google sign-in: Google Cloud Console > Credentials > OAuth client (Web). Add the redirect URI shown in Supabase > Authentication > Providers > Google, then paste the client ID and secret there.
4. Supabase > Authentication > URL Configuration: add http://localhost:3000/auth/callback and your live URL.
5. npm install && npm run dev
6. To make someone an admin, set role='admin' on their profiles row in the Supabase dashboard (never from the app).

ADMIN SETUP
7. Run supabase/admin.sql in the SQL editor (after schema.sql). It creates products, categories, security rules and the product-images storage bucket.
8. Create your account on /register, then in Supabase Table Editor > profiles set your row's role to admin.
9. Log in, then open /admin.

EMAIL CODES
Supabase > Authentication > Email Templates > "Confirm sign up": replace the body with
<h2>Your NOMZY verification code</h2><p>Enter this code to finish creating your account:</p><h1>{{ .Token }}</h1><p>It expires in one hour.</p>
Also set up custom SMTP (Resend, Brevo...) under Authentication > Emails > SMTP Settings, because Supabase's built-in sender only allows a few emails per hour.
