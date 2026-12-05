"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
type A = { id: string; kind: string; message: string; actor_name: string | null; created_at: string };
export default function Activity() {
  const [rows, setRows] = useState<A[]>([]); const [kind, setKind] = useState("all"); const [q, setQ] = useState(""); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { supabase().from("activity_log").select("id,kind,message,actor_name,created_at").order("created_at", { ascending: false }).limit(300).then(({ data, error }) => { error ? setErr(error.message) : setRows(data as A[]); setLoading(false); }); }, []);
  const shown = rows.filter((r) => (kind === "all" || r.kind === kind) && `${r.message} ${r.actor_name}`.toLowerCase().includes(q.toLowerCase())); const dot: Record<string, string> = { order: "bg-blue-500", product: "bg-nomzy", review: "bg-purple-500", staff: "bg-red-500", announcement: "bg-green-500" };
  return (<div><h1 className="text-2xl font-extrabold tracking-tight">Activity log</h1><p className="text-sm text-gray-600">A record of what your team changed: orders, products, reviews and staff roles. Showing the latest 300.</p>
    <div className="mt-4 flex flex-wrap gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search activity…" className="w-full max-w-xs border px-3 py-2" />{["all", "order", "product", "review", "staff"].map((k) => <button key={k} onClick={() => setKind(k)} className={"rounded-full px-4 py-1.5 text-sm font-semibold capitalize " + (kind === k ? "bg-nomzy text-white" : "bg-white")}>{k}</button>)}</div>
    {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}{loading && <p className="mt-6">Loading…</p>}{!loading && !shown.length && <p className="bg-white mt-4 rounded-lg p-6 text-center text-gray-600">Nothing logged yet.</p>}
    <ul className="bg-white mt-4 divide-y divide-white/50 rounded-lg">{shown.map((r) => <li key={r.id} className="flex items-start gap-3 p-3 text-sm"><span className={"mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full " + (dot[r.kind] ?? "bg-gray-400")} /><div className="min-w-0 flex-1"><p>{r.message}</p><p className="text-xs text-gray-500">{r.actor_name ?? "System"} · {new Date(r.created_at).toLocaleString("en-NG")}</p></div></li>)}</ul></div>);
}
