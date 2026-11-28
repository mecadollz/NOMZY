import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
export async function GET(req: NextRequest) {
  const { origin, searchParams } = new URL(req.url); const code = searchParams.get("code"); const store = cookies();
  if (!code) return NextResponse.redirect(origin + "/login");
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { cookies: {
    getAll: () => store.getAll(), setAll: (l) => l.forEach(({ name, value, options }) => store.set(name, value, options)) } });
  const { error } = await sb.auth.exchangeCodeForSession(code); if (error) return NextResponse.redirect(origin + "/login");
  const { data: { user } } = await sb.auth.getUser();
  const { data: prof } = await sb.from("profiles").select("dob").eq("id", user!.id).single();
  return NextResponse.redirect(origin + (prof?.dob ? "/" : "/complete-profile"));
}
