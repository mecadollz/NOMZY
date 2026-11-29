"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type Item = { name: string; variant: string | null; qty: number; price: number };
type Order = { id: string; order_no: number; customer_name: string; phone: string; address: string; city: string; note: string | null; total: number; status: string; payment_status: string; created_at: string; order_items: Item[] };
const badge: Record<string, string> = { pending: "bg-amber-100 text-amber-800", confirmed: "bg-blue-100 text-blue-800", processing: "bg-indigo-100 text-indigo-800", shipped: "bg-purple-100 text-purple-800", delivered: "bg-green-100 text-green-800", cancelled: "bg-red-100 text-red-700" };
const next: Record<string, [string, string] | undefined> = { pending: ["confirmed", "Confirm order"], confirmed: ["processing", "Mark processing"], processing: ["shipped", "Mark shipped"], shipped: ["delivered", "Mark delivered"] };
export default function Orders() {
  const sb = supabase(); const [rows, setRows] = useState<Order[]>([]); const [tab, setTab] = useState("all"); const [q, setQ] = useState(""); const [open, setOpen] = useState<string | null>(null); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = async () => { const { data, error } = await sb.from("orders").select("*, order_items(name,variant,qty,price)").order("created_at", { ascending: false }); error ? setErr(error.message) : setRows(data as unknown as Order[]); setLoading(false); };
  useEffect(() => { load(); }, []);
  const upd = async (o: Order, patch: Record<string, string>, ask?: string) => { if (ask && !confirm(ask)) return; const { error } = await sb.from("orders").update(patch).eq("id", o.id); error ? setErr(error.message) : load(); };
  const shown = rows.filter((o) => (tab === "all" || o.status === tab) && `${o.order_no} ${o.customer_name} ${o.phone}`.toLowerCase().includes(q.toLowerCase()));
  return (<div><h1 className="text-2xl font-extrabold tracking-tight">Orders</h1><p className="text-sm text-gray-600">Review, confirm and update every customer order.</p>
    <div className="mt-4 flex flex-wrap gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order #, name or phone…" className="w-full max-w-xs border px-3 py-2" />
      {["all", "pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map((t) => <button key={t} onClick={() => setTab(t)} className={"rounded-full px-3 py-1.5 text-sm font-semibold capitalize " + (tab === t ? "bg-nomzy text-white" : "bg-white")}>{t}</button>)}</div>
    {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}{loading && <p className="mt-6">Loading…</p>}{!loading && shown.length === 0 && <p className="bg-white mt-4 rounded-lg p-6 text-center text-gray-600">No orders here yet.</p>}
    <div className="mt-4 space-y-3">{shown.map((o) => (<div key={o.id} className="bg-white rounded-lg p-4"><button onClick={() => setOpen(open === o.id ? null : o.id)} className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-left"><b>#{o.order_no}</b><span className="flex-1">{o.customer_name}</span><span className="font-bold">{naira(o.total)}</span>
      <span className={"rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize " + badge[o.status]}>{o.status}</span><span className={"rounded-full px-2.5 py-0.5 text-xs font-semibold " + (o.payment_status === "paid" ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700")}>{o.payment_status}</span></button>
      {open === o.id && <div className="mt-3 space-y-3 border-t border-white/60 pt-3 text-sm"><div className="grid gap-1 sm:grid-cols-2"><p><b>Phone:</b> <a href={`tel:${o.phone}`} className="text-nomzy">{o.phone}</a></p><p><b>Placed:</b> {new Date(o.created_at).toLocaleString("en-NG")}</p><p className="sm:col-span-2"><b>Deliver to:</b> {o.address}, {o.city}</p>{o.note && <p className="sm:col-span-2"><b>Note:</b> {o.note}</p>}</div>
        <ul className="space-y-1">{o.order_items.map((i, n) => <li key={n} className="flex justify-between gap-2"><span>{i.qty} × {i.name}{i.variant ? ` (${i.variant})` : ""}</span><span>{naira(i.price * i.qty)}</span></li>)}</ul>
        <div className="flex flex-wrap gap-2">{next[o.status] && <button onClick={() => upd(o, { status: next[o.status]![0] })} className="rounded-full bg-nomzy px-4 py-2 font-semibold text-white">{next[o.status]![1]}</button>}
          {o.payment_status === "unpaid" ? <button onClick={() => upd(o, { payment_status: "paid" })} className="rounded-full bg-white px-4 py-2 font-semibold">Mark as paid</button> : <button onClick={() => upd(o, { payment_status: "unpaid" })} className="rounded-full bg-white px-4 py-2 font-semibold">Mark unpaid</button>}
          {o.status !== "cancelled" && o.status !== "delivered" && <button onClick={() => upd(o, { status: "cancelled" }, `Cancel order #${o.order_no}? Items will be returned to stock.`)} className="rounded-full bg-white px-4 py-2 font-semibold text-red-600">Cancel order</button>}</div></div>}</div>))}</div></div>);
}
