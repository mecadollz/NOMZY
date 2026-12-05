"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type P = { id: string; email: string | null; full_name: string | null; phone: string | null; role: string; created_at: string };
type O = { id: string; order_no: number; total: number; status: string; created_at: string };
export default function Customer() {
  const { id } = useParams<{ id: string }>(); const sb = supabase(); const [p, setP] = useState<P | null>(null); const [orders, setOrders] = useState<O[]>([]); const [note, setNote] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [loaded, setLoaded] = useState(false);
  useEffect(() => { (async () => { const [a, b, c] = await Promise.all([sb.from("profiles").select("id,email,full_name,phone,role,created_at").eq("id", id).single(), sb.from("orders").select("id,order_no,total,status,created_at").eq("user_id", id).order("created_at", { ascending: false }), sb.from("customer_notes").select("note").eq("user_id", id).maybeSingle()]);
    if (a.error) setErr(a.error.message); else setP(a.data); setOrders((b.data ?? []) as O[]); setNote(c.data?.note ?? ""); setLoaded(true); })(); }, [id]);
  const save = async () => { setMsg(""); setErr(""); const { error } = await sb.from("customer_notes").upsert({ user_id: id, note, updated_at: new Date().toISOString() }); error ? setErr(error.message) : setMsg("Note saved."); };
  if (!loaded) return <p>Loading…</p>; if (!p) return <p role="alert" className="text-red-600">{err || "Customer not found."}</p>;
  const valid = orders.filter((o) => o.status !== "cancelled"); const spent = valid.reduce((n, o) => n + o.total, 0);
  return (<div className="space-y-4"><Link href="/admin/team" className="text-sm font-semibold text-nomzy">← Team & customers</Link>
    <div className="bg-white flex flex-wrap items-center gap-4 rounded-lg p-5"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-nomzy text-2xl font-black text-white">{(p.full_name || p.email || "?")[0].toUpperCase()}</div>
      <div className="min-w-0 flex-1"><h1 className="truncate text-2xl font-extrabold">{p.full_name || "Unnamed customer"}</h1><p className="text-sm text-gray-600">{p.email}{p.phone ? ` · ${p.phone}` : ""}</p><p className="text-xs text-gray-500">Joined {new Date(p.created_at).toLocaleDateString("en-NG", { dateStyle: "long" })}</p></div>
      <span className="rounded-full bg-nomzy-soft px-3 py-1 text-xs font-semibold capitalize text-nomzy-dark">{p.role}</span></div>
    <div className="grid grid-cols-3 gap-3">{[["Orders", String(orders.length)], ["Total spent", naira(spent)], ["Last order", orders[0] ? new Date(orders[0].created_at).toLocaleDateString("en-NG") : "—"]].map(([l, v]) => <div key={l} className="bg-white rounded-lg p-4"><p className="text-xs text-gray-600">{l}</p><p className="text-lg font-black sm:text-2xl">{v}</p></div>)}</div>
    <div className="grid gap-4 lg:grid-cols-3"><div className="bg-white overflow-x-auto rounded-lg p-4 lg:col-span-2"><h2 className="font-bold">Orders</h2>{!orders.length ? <p className="mt-2 text-sm text-gray-600">No orders yet.</p> : <table className="mt-2 w-full text-left text-sm"><tbody>{orders.map((o) => <tr key={o.id} className="border-t border-white/60"><td className="py-2"><Link href={`/admin/orders?q=${o.order_no}`} className="font-semibold text-nomzy">#{o.order_no}</Link></td><td className="py-2">{new Date(o.created_at).toLocaleDateString("en-NG")}</td><td className="py-2">{naira(o.total)}</td><td className="py-2 capitalize">{o.status}</td></tr>)}</tbody></table>}</div>
      <div className="bg-white rounded-lg p-4"><h2 className="font-bold">Private notes</h2><p className="text-xs text-gray-600">Only staff can see these.</p><textarea rows={5} maxLength={2000} value={note} onChange={(e) => { setNote(e.target.value); setMsg(""); }} className="mt-2 w-full border px-3 py-2" placeholder="e.g. Prefers evening delivery" />
        <button onClick={save} className="mt-2 rounded-full bg-nomzy px-5 py-2 font-semibold text-white">Save note</button>{msg && <p className="mt-1 text-sm text-green-700">{msg}</p>}{err && <p role="alert" className="mt-1 text-sm text-red-600">{err}</p>}</div></div></div>);
}
