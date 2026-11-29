"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
type P = { id: string; email: string | null; full_name: string | null; role: string; created_at: string };
export default function Team() {
  const sb = supabase(); const [rows, setRows] = useState<P[]>([]); const [q, setQ] = useState(""); const [tab, setTab] = useState("all"); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = async () => { const { data, error } = await sb.from("profiles").select("id,email,full_name,role,created_at").order("created_at", { ascending: false }); error ? setErr(error.message) : setRows(data); setLoading(false); };
  useEffect(() => { load(); }, []);
  const setRole = async (p: P, role: string) => { if (!confirm(role === "staff" ? `Make ${p.email} a staff member? They will be able to manage products and categories.` : `Remove staff access from ${p.email}?`)) return;
    const { error } = await sb.from("profiles").update({ role }).eq("id", p.id); error ? setErr(error.message) : load(); };
  const shown = rows.filter((r) => (tab === "all" || (tab === "staff" ? r.role !== "customer" : r.role === "customer")) && `${r.email} ${r.full_name}`.toLowerCase().includes(q.toLowerCase()));
  const badge: Record<string, string> = { admin: "bg-nomzy text-white", staff: "bg-blue-100 text-blue-700", customer: "bg-gray-200 text-gray-700" };
  return (<div><h1 className="text-2xl font-bold">Team & Customers</h1><p className="text-sm text-gray-600">Make anyone a staff member with one click. Staff can manage products and categories, but not the Studio or team.</p>
    <div className="mt-4 flex flex-wrap gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email…" className="w-full max-w-xs rounded border px-3 py-2" />
      {["all", "staff", "customers"].map((t) => <button key={t} onClick={() => setTab(t)} className={"rounded-full px-4 py-1.5 text-sm font-semibold capitalize " + (tab === t ? "bg-nomzy text-white" : "bg-white")}>{t}</button>)}</div>
    {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}{loading && <p className="mt-6">Loading…</p>}
    {!loading && <div className="mt-4 overflow-x-auto rounded-lg bg-white"><table className="w-full text-left text-sm"><thead><tr className="border-b border-white/60">{["Name", "Email", "Role", "Joined", ""].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
      <tbody>{shown.map((r) => <tr key={r.id} className="border-b border-white/40 last:border-0"><td className="p-3 font-medium">{r.full_name || "—"}</td><td className="p-3">{r.email}</td>
        <td className="p-3"><span className={"rounded-full px-3 py-1 text-xs font-semibold capitalize " + badge[r.role]}>{r.role}</span></td><td className="p-3 whitespace-nowrap">{new Date(r.created_at).toLocaleDateString("en-NG")}</td>
        <td className="p-3">{r.role === "customer" && <button onClick={() => setRole(r, "staff")} className="rounded bg-nomzy px-3 py-1 text-xs font-semibold text-white">Make staff</button>}{r.role === "staff" && <button onClick={() => setRole(r, "customer")} className="rounded bg-white px-3 py-1 text-xs font-semibold text-red-600">Remove staff</button>}</td></tr>)}
        {!shown.length && <tr><td colSpan={5} className="p-6 text-center text-gray-500">No one found.</td></tr>}</tbody></table></div>}</div>);
}
