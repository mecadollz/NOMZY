"use client";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type R = { id: string; author: string; rating: number; title: string | null; body: string; status: string; created_at: string; products: { name: string } | null };
export default function Reviews() {
  const sb = supabase(); const [rows, setRows] = useState<R[]>([]); const [tab, setTab] = useState("pending"); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = async () => { const { data, error } = await sb.from("reviews").select("id,author,rating,title,body,status,created_at,products(name)").order("created_at", { ascending: false }); error ? setErr(error.message) : setRows(data as unknown as R[]); setLoading(false); };
  useEffect(() => { load(); }, []);
  const set = async (r: R, status: string) => { const { error } = await sb.from("reviews").update({ status }).eq("id", r.id); error ? setErr(error.message) : load(); };
  const del = async (r: R) => { if (!confirm("Delete this review permanently?")) return; const { error } = await sb.from("reviews").delete().eq("id", r.id); error ? setErr(error.message) : load(); };
  const shown = rows.filter((r) => tab === "all" || r.status === tab); const badge: Record<string, string> = { pending: "bg-amber-100 text-amber-800", approved: "bg-green-100 text-green-800", rejected: "bg-red-100 text-red-700" };
  return (<div><h1 className="text-2xl font-extrabold tracking-tight">Reviews</h1><p className="text-sm text-gray-600">Only customers who received a product can review it. You can approve, reject or remove reviews, but never write or edit them.</p>
    <div className="mt-4 flex flex-wrap gap-2">{["pending", "approved", "rejected", "all"].map((t) => <button key={t} onClick={() => setTab(t)} className={"rounded-full px-4 py-1.5 text-sm font-semibold capitalize " + (tab === t ? "bg-nomzy text-white" : "bg-white")}>{t}{t !== "all" && ` (${rows.filter((r) => r.status === t).length})`}</button>)}</div>
    {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}{loading && <p className="mt-6">Loading…</p>}{!loading && !shown.length && <p className="bg-white mt-4 rounded-lg p-6 text-center text-gray-600">No reviews here.</p>}
    <div className="mt-4 space-y-3">{shown.map((r) => <div key={r.id} className="bg-white rounded-lg p-4"><div className="flex flex-wrap items-center gap-2"><span className="inline-flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={15} className={i <= r.rating ? "fill-nomzy text-nomzy" : "text-gray-400"} />)}</span><b>{r.author}</b><span className="text-sm text-gray-600">on {r.products?.name ?? "a product"}</span><span className={"ml-auto rounded-full px-3 py-0.5 text-xs font-semibold capitalize " + badge[r.status]}>{r.status}</span></div>
      {r.title && <p className="mt-1 font-semibold">{r.title}</p>}<p className="mt-1 text-sm">{r.body}</p><p className="mt-1 text-xs text-gray-500">{new Date(r.created_at).toLocaleString("en-NG")}</p>
      <div className="mt-3 flex flex-wrap gap-2">{r.status !== "approved" && <button onClick={() => set(r, "approved")} className="rounded-full bg-nomzy px-4 py-1.5 text-sm font-semibold text-white">Approve</button>}{r.status !== "rejected" && <button onClick={() => set(r, "rejected")} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold">Reject</button>}<button onClick={() => del(r)} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-red-600">Delete</button></div></div>)}</div></div>);
}
