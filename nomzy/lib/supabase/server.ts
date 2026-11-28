import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
export const supabaseServer = () => { const store = cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { cookies: {
    getAll: () => store.getAll(), setAll: (l) => { try { l.forEach(({ name, value, options }) => store.set(name, value, options)); } catch {} } } }); };
