"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import IconTile from "@/components/IconTile";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type O = { id: string; order_no: number; customer_name: string; total: number; status: string; payment_status: string; created_at: string };
export default function Payments() {
  const sb = supabase(); const [rows, setRows] = useState<O[]>([]); const [tab, setTab] = useState("unpaid"); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = async () => { const { data, error } = await sb.from("orders").select("id,order_no,customer_name,total,status,payment_status,created_at").order("created_at", { ascending: false }).limit(2000); error ? setErr(error.message) : setRows(data as O[]); setLoading(false); };
  useEffect(() => { load(); }, []);
  const set = async (o: O, payment_status: string) => { const { error } = await sb.from("orders").update({ payment_status }).eq("id", o.id); error ? setErr(error.message) : load(); };
  const live = rows.filter((o) => o.status !== "cancelled"); const paid = live.filter((o) => o.payment_status === "paid"); const unpaid = live.filter((o) => o.payment_status === "unpaid"); const owed = unpaid.filter((o) => o.status === "delivered");
  const sum = (l: O[]) => l.reduce((n, o) => n + o.total, 0); const shown = (tab === "all" ? rows : tab === "paid" ? paid : unpaid);
  const kpis = [[CheckCircle2, "Collected", naira(sum(paid)), `${paid.length} paid orders`], [Clock, "Outstanding", naira(sum(unpaid)), `${unpaid.length} unpaid orders`], [AlertTriangle, "Delivered but unpaid", naira(sum(owed)), `${owed.length} to collect`]] as const;
  return (<div className="space-y-4"><div><h1 className="text-2xl font-extrabold tracking-tight">Payments</h1><p className="text-sm text-gray-600">Track what has been paid. Online card payment can be added later. For now, mark orders paid when you receive the money.</p></div>
    <div className="grid gap-3 sm:grid-cols-3">{kpis.map(([I, l, v, s]) => <div key={l} className="bg-white flex items-center gap-3 rounded-lg p-4"><IconTile icon={I} tone="soft" /><div><p className="text-xs text-gray-600">{l}</p><p className="text-xl font-black">{v}</p><p className="text-xs text-gray-500">{s}</p></div></div>)}</div>
    {err && <p role="alert" className="text-sm text-red-600">{err}</p>}<div className="flex gap-2">{["unpaid", "paid", "all"].map((t) => <button key={t} onClick={() => setTab(t)} className={"rounded-full px-4 py-1.5 text-sm font-semibold capitalize " + (tab === t ? "bg-nomzy text-white" : "bg-white")}>{t}</button>)}</div>
    {loading ? <p>Loading…</p> : <div className="bg-white overflow-x-auto rounded-lg"><table className="w-full text-left text-sm"><thead><tr className="border-b border-white/60">{["Order", "Customer", "Date", "Amount", "Order status", "Payment", ""].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
      <tbody>{shown.map((o) => <tr key={o.id} className="border-b border-white/40 last:border-0"><td className="p-3"><Link href={`/admin/orders?q=${o.order_no}`} className="font-semibold text-nomzy">#{o.order_no}</Link></td><td className="p-3">{o.customer_name}</td><td className="p-3 whitespace-nowrap">{new Date(o.created_at).toLocaleDateString("en-NG")}</td><td className="p-3 font-semibold">{naira(o.total)}</td><td className="p-3 capitalize">{o.status}</td>
        <td className="p-3"><span className={"rounded-full px-3 py-1 text-xs font-semibold " + (o.payment_status === "paid" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700")}>{o.payment_status}</span></td>
        <td className="p-3">{o.payment_status === "unpaid" ? <button onClick={() => set(o, "paid")} className="rounded-full bg-nomzy px-3 py-1 text-xs font-semibold text-white">Mark paid</button> : <button onClick={() => set(o, "unpaid")} className="rounded-full bg-white px-3 py-1 text-xs font-semibold">Mark unpaid</button>}</td></tr>)}
        {!shown.length && <tr><td colSpan={7} className="p-6 text-center text-gray-500">Nothing here.</td></tr>}</tbody></table></div>}</div>);
}
