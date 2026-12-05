"use client";
import { useEffect, useState } from "react";
import { Star, BadgeCheck } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type R = { id: string; author: string; rating: number; title: string | null; body: string; created_at: string; status: string; user_id: string };
const Stars = ({ n, size = 16 }: { n: number; size?: number }) => <span className="inline-flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className={i <= Math.round(n) ? "fill-nomzy text-nomzy" : "text-gray-400"} />)}</span>;
export default function Reviews({ productId }: { productId: string }) {
  const sb = supabase(); const [rows, setRows] = useState<R[]>([]); const [can, setCan] = useState(false); const [mine, setMine] = useState<R | null>(null); const [f, setF] = useState({ rating: 0, title: "", body: "" }); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const load = async () => { const { data: { user } } = await sb.auth.getUser(); const { data } = await sb.from("reviews").select("id,author,rating,title,body,created_at,status,user_id").eq("product_id", productId).order("created_at", { ascending: false });
    const all = (data ?? []) as R[]; setRows(all.filter((r) => r.status === "approved")); setMine(user ? all.find((r) => r.user_id === user.id) ?? null : null); const { data: ok } = await sb.rpc("can_review", { p_product: productId }); setCan(!!ok); };
  useEffect(() => { load(); }, [productId]);
  const avg = rows.length ? rows.reduce((n, r) => n + r.rating, 0) / rows.length : 0;
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setErr(""); if (f.rating < 1) return setErr("Please choose a star rating"); if (f.body.trim().length < 5) return setErr("Please write a few words about the product");
    setBusy(true); const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("reviews").insert({ product_id: productId, user_id: user!.id, rating: f.rating, title: f.title.trim() || null, body: f.body.trim() }); setBusy(false); error ? setErr(error.message) : load(); };
  return (<section id="reviews" className="mx-auto mt-6 max-w-7xl scroll-mt-32 px-3"><div className="bg-white rounded-lg p-5"><div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-extrabold tracking-tight">Customer reviews</h2>{rows.length > 0 && <span className="flex items-center gap-2"><Stars n={avg} /><b>{avg.toFixed(1)}</b><span className="text-sm text-gray-600">({rows.length})</span></span>}</div>
    {rows.length === 0 && <p className="mt-2 text-sm text-gray-600">No reviews yet.</p>}
    <ul className="mt-3 space-y-4">{rows.map((r) => <li key={r.id} className="border-t border-white/60 pt-3"><div className="flex flex-wrap items-center gap-2"><Stars n={r.rating} size={14} /><b className="text-sm">{r.author}</b><span className="flex items-center gap-1 text-xs text-green-700"><BadgeCheck size={14} />Verified buyer</span><span className="text-xs text-gray-500">{new Date(r.created_at).toLocaleDateString("en-NG", { dateStyle: "medium" })}</span></div>
      {r.title && <p className="mt-1 font-semibold">{r.title}</p>}<p className="mt-0.5 text-sm text-gray-800">{r.body}</p></li>)}</ul>
    <div className="mt-5 border-t border-white/60 pt-4">{mine ? <p className="text-sm">{mine.status === "approved" ? "Thanks for your review!" : mine.status === "rejected" ? "Your review wasn't approved." : "Thanks! Your review will appear once our team approves it."}</p>
      : can ? <form onSubmit={submit} noValidate className="space-y-3"><p className="font-semibold">Write a review</p><div className="flex gap-1" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map((i) => <button key={i} type="button" aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setF({ ...f, rating: i })}><Star size={28} className={i <= f.rating ? "fill-nomzy text-nomzy" : "text-gray-400"} /></button>)}</div>
        <input value={f.title} maxLength={80} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Title (optional)" className="w-full border px-3 py-2" /><textarea rows={3} maxLength={1000} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} placeholder="What did you think of it?" className="w-full border px-3 py-2" />
        {err && <p role="alert" className="text-sm text-red-600">{err}</p>}<button disabled={busy} className="rounded-full bg-nomzy px-6 py-2 font-semibold text-white disabled:opacity-60">{busy ? "Sending…" : "Submit review"}</button></form>
      : <p className="text-sm text-gray-600">Only customers who have received this product can review it. This keeps every review genuine.</p>}</div></div></section>);
}
