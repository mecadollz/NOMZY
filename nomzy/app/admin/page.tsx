import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function Overview() {
  const sb = supabaseServer();
  const count = async (f: (q: any) => any) => (await f(sb.from("products").select("id", { count: "exact", head: true }))).count ?? 0;
  const [total, live, low, out] = await Promise.all([count((q) => q), count((q) => q.eq("published", true)), count((q) => q.lte("stock", 5).gt("stock", 0)), count((q) => q.eq("stock", 0))]);
  const cards = [["Total products", total], ["Published", live], ["Low stock (≤5)", low], ["Out of stock", out]] as const;
  return (<div><h1 className="text-2xl font-bold">Overview</h1>
    <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">{cards.map(([l, n]) => <div key={l} className="rounded-lg bg-white p-4 shadow-sm"><p className="text-sm text-gray-500">{l}</p><p className="text-3xl font-bold">{n}</p></div>)}</div>
    <p className="mt-6 text-sm text-gray-500">Orders, revenue and customer stats appear here once checkout is built (Phase 5).</p>
    <a href="/admin/products/new" className="mt-4 inline-block rounded bg-nomzy px-4 py-2 font-semibold text-white">+ Add new product</a></div>);
}
