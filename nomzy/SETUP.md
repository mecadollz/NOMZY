1. Create a Supabase project; run supabase/schema.sql in the SQL editor.
2. Copy .env.example to .env.local and fill in the URL and anon key.
3. Google sign-in: Google Cloud Console > Credentials > OAuth client (Web). Add the redirect URI shown in Supabase > Authentication > Providers > Google, then paste the client ID and secret there.
4. Supabase > Authentication > URL Configuration: add http://localhost:3000/auth/callback and your live URL.
5. npm install && npm run dev
6. To make someone an admin, set role='admin' on their profiles row in the Supabase dashboard (never from the app).
