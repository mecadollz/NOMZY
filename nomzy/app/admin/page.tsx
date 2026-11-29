import { supabaseServer } from "@/lib/supabase/server";
import { naira } from "@/lib/format";
export const dynamic = "force-dynamic";
export default async function Overview() {
  const sb = supabaseServer();
  const cnt = async (t: string, f?: (q: any) => any) => { let q: any = sb.from(t).select("id", { count: "exact", head: true }); if (f) q = f(q); return (await q).count ?? 0; };
  const [total, live, low, out, users, staff] = await Promise.all([cnt("products"), cnt("products", (q) => q.eq("published", true)), cnt("products", (q) => q.lte("stock", 5).gt("stock", 0)),
    cnt("products", (q) => q.eq("stock", 0)), cnt("profiles", (q) => q.eq("role", "customer")), cnt("profiles", (q) => q.eq("role", "staff"))]);
  const { data: recent } = await sb.from("products").select("id,name,price,published,images").order("created_at", { ascending: false }).limit(5);
  const cards = [["📦", "Total products", total], ["✅", "Published", live], ["⚠️", "Low stock (≤5)", low], ["🚫", "Out of stock", out], ["🛍️", "Customers", users], ["🧑‍💼", "Staff", staff]] as const;
  return (<div><h1 className="text-2xl font-bold">Welcome back 👋</h1><p className="text-sm text-gray-600">Here's what's happening in your store.</p>
    <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">{cards.map(([e, l, n]) => <div key={l} className="rounded-lg bg-white p-4"><p className="text-2xl">{e}</p><p className="mt-1 text-sm text-gray-600">{l}</p><p className="text-3xl font-bold">{n}</p></div>)}</div>
    <div className="mt-5 flex flex-wrap gap-2"><a href="/admin/products/new" className="rounded bg-nomzy px-4 py-2 font-semibold text-white">+ Add product</a><a href="/admin/studio" className="rounded bg-white px-4 py-2 font-semibold">🎨 Open Studio</a><a href="/admin/team" className="rounded bg-white px-4 py-2 font-semibold">👥 Manage team</a></div>
    <div className="mt-6 rounded-lg bg-white p-4"><h2 className="font-bold">Recently added</h2>{!recent?.length ? <p className="mt-2 text-sm text-gray-500">No products yet.</p> :
      <ul className="mt-2 divide-y divide-white/50">{recent.map((p: any) => <li key={p.id} className="flex items-center gap-3 py-2">{p.images?.[0] ? <img src={p.images[0]} alt="" className="h-10 w-10 rounded object-cover" /> : <div className="h-10 w-10 rounded bg-white/60" />}
        <span className="flex-1 text-sm font-medium">{p.name}</span><span className="text-sm">{naira(p.price)}</span><span className={"rounded-full px-2 py-0.5 text-xs " + (p.published ? "bg-green-100 text-green-700" : "bg-gray-200")}>{p.published ? "Live" : "Draft"}</span></li>)}</ul>}</div>
    <p className="mt-4 text-xs text-gray-500">Orders, revenue, reviews and coupons will appear here once checkout is built.</p></div>);
}
