"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, CheckCircle2, Heart, LifeBuoy, LogOut, MapPin, Package, ShoppingBag, User, Wallet, Truck } from "lucide-react";
import IconTile from "@/components/IconTile";
import ProductRail from "@/components/ProductRail";
import { readRecent } from "@/components/RecentlyViewed";
import { supabase } from "@/lib/supabase/client";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/settings";
import { naira } from "@/lib/format";
import type { Product } from "@/lib/data";
type Order = { id: string; order_no: number; total: number; status: string; created_at: string; order_items: { product_id: string | null; name: string; qty: number }[] };
const steps = ["pending", "confirmed", "processing", "shipped", "delivered"]; const label: Record<string, string> = { pending: "Received", confirmed: "Confirmed", processing: "Preparing", shipped: "On the way", delivered: "Delivered", cancelled: "Cancelled" };
const mapP = (p: any): Product => ({ id: p.id, name: p.name, image: p.images?.[0], images: p.images ?? [], variations: p.variations ?? [], orig: p.orig_price, price: p.price, stock: p.stock, category: p.categories?.slug ?? "", categoryName: p.categories?.name });
export default function Account() {
  const { wish, wa } = useCart(); const [me, setMe] = useState<{ email: string; name: string; role: string; since: string } | null>(null); const [orders, setOrders] = useState<Order[]>([]); const [unread, setUnread] = useState(0); const [rec, setRec] = useState<Product[]>([]); const [recent, setRecent] = useState<Product[]>([]);
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const [p, o, n] = await Promise.all([sb.from("profiles").select("full_name,role,created_at").eq("id", user.id).single(), sb.from("orders").select("id,order_no,total,status,created_at,order_items(product_id,name,qty)").order("created_at", { ascending: false }).limit(50), sb.from("notifications").select("id", { count: "exact", head: true }).eq("read", false)]);
    setMe({ email: user.email ?? "", name: p.data?.full_name || user.email || "Customer", role: p.data?.role ?? "customer", since: p.data?.created_at ?? "" }); const os = (o.data ?? []) as unknown as Order[]; setOrders(os); setUnread(n.count ?? 0);
    const seen = readRecent(); setRecent(seen.slice(0, 10)); const bought = new Set(os.flatMap((x) => x.order_items.map((i) => i.product_id).filter(Boolean) as string[]));
    const ids = Array.from(bought).slice(0, 30); const slugs = new Set(seen.map((s) => s.category).filter(Boolean)); if (ids.length) { const { data } = await sb.from("products").select("categories(slug)").in("id", ids); (data ?? []).forEach((x: any) => x.categories?.slug && slugs.add(x.categories.slug)); }
    let q: any = sb.from("products").select("id,name,orig_price,price,stock,images,variations,categories!inner(slug,name)").eq("published", true).limit(30); if (slugs.size) q = q.in("categories.slug", Array.from(slugs)); const { data: r } = await q;
    setRec((r ?? []).map(mapP).filter((x: Product) => !bought.has(x.id) && x.stock > 0).slice(0, 10)); })(); }, []);
  if (!me) return <main className="px-3 py-10 text-center">Loading…</main>;
  const staff = me.role === "admin" || me.role === "staff"; const valid = orders.filter((o) => o.status !== "cancelled"); const spent = valid.reduce((n, o) => n + o.total, 0); const active = orders.filter((o) => !["delivered", "cancelled"].includes(o.status)); const latest = orders[0];
  const h = new Date().getHours(); const hello = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const stats = [[ShoppingBag, "Orders", String(orders.length)], [Truck, "In progress", String(active.length)], [Wallet, "Total spent", naira(spent)], [Heart, "Saved items", String(wish.length)]] as const;
  const actions = [[Package, "My orders", "/account/orders", 0], [Bell, "Notifications", "/account/notifications", unread], [MapPin, "Addresses", "/account/addresses", 0], [User, "Profile", "/account/profile", 0], [Heart, "Saved", "/wishlist", 0]] as const;
  return (<main className="mx-auto max-w-5xl space-y-4 px-3 py-5">
    <div className="bg-white flex flex-wrap items-center gap-4 rounded-lg p-5"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-nomzy text-2xl font-black text-white">{me.name[0]?.toUpperCase()}</div>
      <div className="min-w-0 flex-1"><p className="text-sm text-gray-600">{hello},</p><h1 className="truncate text-2xl font-extrabold tracking-tight">{me.name.split(" ")[0]}</h1><p className="truncate text-xs text-gray-500">{me.email}{me.since ? ` · Member since ${new Date(me.since).toLocaleDateString("en-NG", { month: "long", year: "numeric" })}` : ""}</p></div>
      {staff && <Link href="/admin" className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white">Admin dashboard <ArrowRight size={16} /></Link>}</div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([I, l, v]) => <div key={l} className="bg-white flex items-center gap-3 rounded-lg p-4"><IconTile icon={I} tone="soft" /><div className="min-w-0"><p className="text-xs text-gray-600">{l}</p><p className="truncate text-lg font-black">{v}</p></div></div>)}</div>
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="bg-white rounded-lg p-5"><div className="flex items-center justify-between"><h2 className="font-bold">{latest ? "Latest order" : "Your orders"}</h2><Link href="/account/orders" className="text-sm font-semibold text-nomzy">View all</Link></div>
        {!latest ? <div className="py-6 text-center"><p className="text-sm text-gray-600">You haven&apos;t placed an order yet.</p><Link href="/" className="mt-3 inline-block rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Start shopping</Link></div> : <div className="mt-3"><div className="flex items-center justify-between"><b>Order #{latest.order_no}</b><span className={"rounded-full px-3 py-0.5 text-xs font-semibold " + (latest.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-nomzy-soft text-nomzy-dark")}>{label[latest.status]}</span></div>
          {latest.status !== "cancelled" && <div className="mt-4 flex items-center">{steps.map((s, n) => { const idx = steps.indexOf(latest.status); return <div key={s} className="flex flex-1 items-center last:flex-none"><span className={"flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold " + (n <= idx ? "bg-nomzy text-white" : "bg-white/70 text-gray-500")}>{n < idx ? <CheckCircle2 size={14} /> : n + 1}</span>{n < steps.length - 1 && <span className={"mx-1 h-0.5 flex-1 rounded " + (n < idx ? "bg-nomzy" : "bg-white/70")} />}</div>; })}</div>}
          <p className="mt-3 line-clamp-2 text-sm text-gray-700">{latest.order_items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</p><p className="mt-1 text-sm font-bold">{naira(latest.total)}</p></div>}</div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-3">{actions.map(([I, l, h, n]) => <Link key={l} href={h} className="bg-white relative flex flex-col items-center gap-2 rounded-lg p-3 text-center text-xs font-semibold transition hover:-translate-y-0.5"><IconTile icon={I} />{l}{n > 0 && <span className="absolute right-2 top-2 rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">{n}</span>}</Link>)}
        <a href={waLink(wa, "Hello, I need help with my account.")} target="_blank" rel="noopener noreferrer" className="bg-white flex flex-col items-center gap-2 rounded-lg p-3 text-center text-xs font-semibold transition hover:-translate-y-0.5"><IconTile icon={LifeBuoy} />Support</a></div></div>
    {rec.length > 0 && <div className="-mx-3"><ProductRail title="Recommended for you" items={rec} /></div>}{recent.length > 0 && <div className="-mx-3"><ProductRail title="Recently viewed" items={recent} /></div>}
    <button onClick={async () => { await supabase().auth.signOut(); location.href = "/login"; }} className="bg-white flex w-full items-center justify-center gap-2 rounded-lg p-4 font-semibold text-red-600"><LogOut size={18} />Log out</button></main>);
}
