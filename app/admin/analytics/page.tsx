"use client";
import { useEffect, useState } from "react";
import BarChart from "@/components/admin/BarChart";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type O = { created_at: string; total: number; status: string; state: string | null; user_id: string | null; order_items: { qty: number; price: number; products: { categories: { name: string } | null } | null }[] };
export default function Analytics() {
  const [range, setRange] = useState(30); const [rows, setRows] = useState<O[]>([]); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); const since = new Date(Date.now() - range * 864e5).toISOString();
    supabase().from("orders").select("created_at,total,status,state,user_id,order_items(qty,price,products(categories(name)))").gte("created_at", since).order("created_at").limit(5000).then(({ data, error }) => { error ? setErr(error.message) : setRows(data as unknown as O[]); setLoading(false); }); }, [range]);
  const valid = rows.filter((o) => o.status !== "cancelled"); const revenue = valid.reduce((n, o) => n + o.total, 0); const aov = valid.length ? Math.round(revenue / valid.length) : 0;
  const weekly = range > 30; const buckets = weekly ? Math.ceil(range / 7) : range; const size = weekly ? 7 : 1;
  const series = Array.from({ length: buckets }, (_, i) => { const end = new Date(); end.setHours(23, 59, 59, 999); end.setDate(end.getDate() - (buckets - 1 - i) * size); const start = new Date(end); start.setDate(start.getDate() - size + 1); start.setHours(0, 0, 0, 0);
    return { label: `${end.getDate()}/${end.getMonth() + 1}`, value: valid.filter((o) => { const t = new Date(o.created_at); return t >= start && t <= end; }).reduce((n, o) => n + o.total, 0) }; });
  const group = (f: (o: O) => [string, number][]) => { const m: Record<string, number> = {}; valid.forEach((o) => f(o).forEach(([k, v]) => { m[k] = (m[k] ?? 0) + v; })); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 8); };
  const byState = group((o) => [[o.state || "Not specified", o.total]]); const byCat = group((o) => o.order_items.map((i) => [i.products?.categories?.name || "Other", i.price * i.qty] as [string, number]));
  const per: Record<string, number> = {}; valid.forEach((o) => { if (o.user_id) per[o.user_id] = (per[o.user_id] ?? 0) + 1; }); const customers = Object.values(per); const repeat = customers.filter((n) => n > 1).length;
  const list = (title: string, data: [string, number][]) => { const max = Math.max(1, ...data.map((d) => d[1])); return (<div className="bg-white rounded-lg p-4"><h2 className="font-bold">{title}</h2>{!data.length ? <p className="mt-2 text-sm text-gray-600">No sales in this period.</p> : <ul className="mt-3 space-y-2">{data.map(([k, v]) => <li key={k}><div className="flex justify-between text-sm"><span>{k}</span><b>{naira(v)}</b></div><div className="mt-1 h-1.5 rounded-full bg-white/70"><div className="h-1.5 rounded-full bg-nomzy" style={{ width: `${(v / max) * 100}%` }} /></div></li>)}</ul>}</div>); };
  return (<div className="space-y-4"><div className="flex flex-wrap items-center justify-between gap-2"><div><h1 className="text-2xl font-extrabold tracking-tight">Analytics</h1><p className="text-sm text-gray-600">Cancelled orders are not counted.</p></div>
    <div className="flex gap-2">{[7, 30, 90, 365].map((r) => <button key={r} onClick={() => setRange(r)} className={"rounded-full px-4 py-1.5 text-sm font-semibold " + (range === r ? "bg-nomzy text-white" : "bg-white")}>{r === 365 ? "1 year" : `${r} days`}</button>)}</div></div>
    {err && <p role="alert" className="text-red-600">{err}</p>}{loading ? <p>Loading…</p> : <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[["Revenue", naira(revenue)], ["Orders", String(valid.length)], ["Average order", naira(aov)], ["Repeat customers", `${repeat} of ${customers.length}`]].map(([l, v]) => <div key={l} className="bg-white rounded-lg p-4"><p className="text-sm text-gray-600">{l}</p><p className="text-xl font-black sm:text-2xl">{v}</p></div>)}</div>
      <div className="bg-white rounded-lg p-4"><h2 className="font-bold">Revenue {weekly ? "per week" : "per day"}</h2><BarChart data={series} money /></div>
      <div className="grid gap-4 lg:grid-cols-2">{list("Revenue by state", byState)}{list("Best-selling categories", byCat)}</div></>}</div>);
}
