"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
type R = { id: string; kind: string; reason: string; status: string; created_at: string; orders: { order_no: number; customer_name: string; status: string } | null };
export default function Requests() {
  const sb = supabase(); const [rows, setRows] = useState<R[]>([]); const [tab, setTab] = useState("open"); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = async () => { const { data, error } = await sb.from("order_requests").select("id,kind,reason,status,created_at,orders(order_no,customer_name,status)").order("created_at", { ascending: false }); error ? setErr(error.message) : setRows(data as unknown as R[]); setLoading(false); };
  useEffect(() => { load(); }, []);
  const resolve = async (r: R) => { const { error } = await sb.from("order_requests").update({ status: "resolved" }).eq("id", r.id); error ? setErr(error.message) : load(); };
  const shown = rows.filter((r) => tab === "all" || r.status === tab);
  return (<div><h1 className="text-2xl font-extrabold tracking-tight">Return & cancel requests</h1><p className="text-sm text-gray-600">Customers ask from their order page. Handle the order in Orders (for example cancel it), then mark the request resolved. The customer is notified.</p>
    <div className="mt-4 flex gap-2">{["open", "resolved", "all"].map((t) => <button key={t} onClick={() => setTab(t)} className={"rounded-full px-4 py-1.5 text-sm font-semibold capitalize " + (tab === t ? "bg-nomzy text-white" : "bg-white")}>{t}{t !== "all" && ` (${rows.filter((r) => r.status === t).length})`}</button>)}</div>
    {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}{loading && <p className="mt-6">Loading…</p>}{!loading && !shown.length && <p className="bg-white mt-4 rounded-lg p-6 text-center text-gray-600">No requests here.</p>}
    <div className="mt-4 space-y-3">{shown.map((r) => <div key={r.id} className="bg-white rounded-lg p-4"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-nomzy-soft px-3 py-0.5 text-xs font-semibold capitalize text-nomzy-dark">{r.kind} request</span><b>Order #{r.orders?.order_no}</b><span className="text-sm text-gray-600">{r.orders?.customer_name} · now {r.orders?.status}</span><span className="ml-auto text-xs text-gray-500">{new Date(r.created_at).toLocaleString("en-NG")}</span></div>
      <p className="mt-2 text-sm">{r.reason}</p><div className="mt-3 flex gap-2"><Link href={`/admin/orders?q=${r.orders?.order_no ?? ""}`} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold">Open order</Link>{r.status === "open" && <button onClick={() => resolve(r)} className="rounded-full bg-nomzy px-4 py-1.5 text-sm font-semibold text-white">Mark resolved</button>}</div></div>)}</div></div>);
}
