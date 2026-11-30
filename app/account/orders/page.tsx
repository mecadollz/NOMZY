"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type Order = { id: string; order_no: number; total: number; discount: number; delivery_fee: number; coupon_code: string | null; status: string; payment_status: string; created_at: string; order_items: { name: string; variant: string | null; qty: number; price: number }[] };
const steps = ["pending", "confirmed", "processing", "shipped", "delivered"]; const label: Record<string, string> = { pending: "Received", confirmed: "Confirmed", processing: "Processing", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled" };
export default function Orders() {
  const [rows, setRows] = useState<Order[] | null>(null); const [err, setErr] = useState("");
  useEffect(() => { supabase().from("orders").select("id,order_no,total,discount,delivery_fee,coupon_code,status,payment_status,created_at,order_items(name,variant,qty,price)").order("created_at", { ascending: false }).then(({ data, error }) => { error ? setErr(error.message) : setRows(data as unknown as Order[]); }); }, []);
  return (<main className="mx-auto max-w-2xl px-3 py-5"><h1 className="mb-3 text-2xl font-extrabold tracking-tight">My orders</h1>{err && <p role="alert" className="text-red-600">{err}</p>}{!rows && !err && <p>Loading…</p>}
    {rows && rows.length === 0 && <div className="bg-white rounded-lg p-8 text-center"><p className="font-semibold">You haven&apos;t placed an order yet.</p><Link href="/" className="mt-3 inline-block rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Start shopping</Link></div>}
    <div className="space-y-3">{rows?.map((o) => { const idx = steps.indexOf(o.status); return (<div key={o.id} className="bg-white rounded-lg p-4"><div className="flex items-center justify-between"><p className="font-bold">Order #{o.order_no}</p><span className={"rounded-full px-3 py-0.5 text-xs font-semibold " + (o.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-nomzy-soft text-nomzy-dark")}>{label[o.status]}</span></div>
      <p className="text-xs text-gray-600">{new Date(o.created_at).toLocaleDateString("en-NG", { dateStyle: "medium" })}</p>
      {o.status !== "cancelled" && <div className="mt-3 flex gap-1">{steps.map((s, n) => <div key={s} className={"h-1.5 flex-1 rounded-full " + (n <= idx ? "bg-nomzy" : "bg-white/70")} />)}</div>}
      <ul className="mt-3 space-y-1 text-sm">{o.order_items.map((i, n) => <li key={n} className="flex justify-between gap-2"><span className="line-clamp-1">{i.qty} × {i.name}{i.variant ? ` (${i.variant})` : ""}</span><span>{naira(i.price * i.qty)}</span></li>)}</ul>
      {o.discount > 0 && <div className="mt-2 flex justify-between text-sm text-green-700"><span>Discount{o.coupon_code ? ` (${o.coupon_code})` : ""}</span><span>-{naira(o.discount)}</span></div>}{o.delivery_fee > 0 && <div className="flex justify-between text-sm"><span>Delivery</span><span>{naira(o.delivery_fee)}</span></div>}<div className="mt-2 flex justify-between border-t border-white/60 pt-2 font-bold"><span>Total</span><span>{naira(o.total)}</span></div></div>); })}</div></main>);
}
