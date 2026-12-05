import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
const PUBLIC = ["/login", "/register", "/auth", "/terms", "/privacy", "/returns"];
export async function middleware(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { cookies: {
    getAll: () => req.cookies.getAll(),
    setAll: (l) => { l.forEach(({ name, value }) => req.cookies.set(name, value)); res = NextResponse.next({ request: req }); l.forEach(({ name, value, options }) => res.cookies.set(name, value, options)); } } });
  const { data: { user } } = await sb.auth.getUser(); const path = req.nextUrl.pathname; const isPublic = PUBLIC.some((p) => path === p || path.startsWith(p + "/"));
  if (!user && !isPublic) return NextResponse.redirect(new URL("/login", req.url));
  if (user && (path === "/login" || path === "/register")) return NextResponse.redirect(new URL("/", req.url));
  if (user && path.startsWith("/admin")) { const { data: p } = await sb.from("profiles").select("role").eq("id", user.id).single(); const role = p?.role;
    if (role !== "admin" && role !== "staff") return NextResponse.redirect(new URL("/", req.url));
    if (/^\/admin\/(studio|team|delivery|coupons|analytics|banners|customers|activity|payments|announcements)/.test(path) && role !== "admin") return NextResponse.redirect(new URL("/admin", req.url)); }
  return res;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"] };
