"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type C = { code: string; kind: string; value: number; min_order: number; max_uses: number | null; uses: number; expires_at: string | null; active: boolean };
export default function Coupons() {
  const sb = supabase(); const [rows, setRows] = useState<C[]>([]); const [f, setF] = useState({ code: "", kind: "percent", value: "", min: "", max: "", expires: "" }); const [err, setErr] = useState("");
  const load = async () => { const { data, error } = await sb.from("coupons").select("*").order("created_at", { ascending: false }); error ? setErr(error.message) : setRows(data as C[]); };
  useEffect(() => { load(); }, []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const add = async (e: React.FormEvent) => { e.preventDefault(); setErr(""); const code = f.code.trim().toUpperCase(); const value = Number(f.value);
    if (!/^[A-Z0-9]{3,20}$/.test(code)) return setErr("Code must be 3–20 letters or numbers"); if (!Number.isInteger(value) || value < 1) return setErr("Enter the discount value as a whole number"); if (f.kind === "percent" && value > 100) return setErr("A percentage can't be more than 100");
    const min = f.min ? Number(f.min) : 0; const max = f.max ? Number(f.max) : null; if (!Number.isInteger(min) || min < 0 || (max !== null && (!Number.isInteger(max) || max < 1))) return setErr("Check the minimum order and usage limit");
    const { error } = await sb.from("coupons").insert({ code, kind: f.kind, value, min_order: min, max_uses: max, expires_at: f.expires ? new Date(f.expires + "T23:59:59").toISOString() : null });
    error ? setErr(error.message.includes("duplicate") ? "That code already exists" : error.message) : (setF({ code: "", kind: "percent", value: "", min: "", max: "", expires: "" }), load()); };
  const toggle = async (c: C) => { const { error } = await sb.from("coupons").update({ active: !c.active }).eq("code", c.code); error ? setErr(error.message) : load(); };
  const del = async (c: C) => { if (!confirm(`Delete coupon ${c.code}?`)) return; const { error } = await sb.from("coupons").delete().eq("code", c.code); error ? setErr(error.message) : load(); };
  const state = (c: C) => !c.active ? "Off" : c.expires_at && new Date(c.expires_at) < new Date() ? "Expired" : c.max_uses && c.uses >= c.max_uses ? "Used up" : "Live";
  return (<div className="space-y-4"><div><h1 className="text-2xl font-extrabold tracking-tight">Coupons & discounts</h1><p className="text-sm text-gray-600">Create codes customers can enter at checkout.</p></div>
    <form onSubmit={add} className="bg-white rounded-lg p-4"><h2 className="font-bold">New coupon</h2><div className="mt-2 grid gap-3 sm:grid-cols-3">
      <label className="block text-sm font-medium">Code<input value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.toUpperCase() })} placeholder="WELCOME10" maxLength={20} className="mt-1 w-full border px-3 py-2" /></label>
      <label className="block text-sm font-medium">Type<select value={f.kind} onChange={set("kind")} className="mt-1 w-full border px-3 py-2"><option value="percent">Percentage off</option><option value="fixed">Fixed amount off (₦)</option></select></label>
      <label className="block text-sm font-medium">{f.kind === "percent" ? "Percent (1–100)" : "Amount (₦)"}<input value={f.value} onChange={set("value")} inputMode="numeric" className="mt-1 w-full border px-3 py-2" /></label>
      <label className="block text-sm font-medium">Minimum order (₦, optional)<input value={f.min} onChange={set("min")} inputMode="numeric" className="mt-1 w-full border px-3 py-2" /></label>
      <label className="block text-sm font-medium">Max uses (optional)<input value={f.max} onChange={set("max")} inputMode="numeric" className="mt-1 w-full border px-3 py-2" /></label>
      <label className="block text-sm font-medium">Expires on (optional)<input type="date" value={f.expires} onChange={set("expires")} className="mt-1 w-full border px-3 py-2" /></label></div>
      {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}<button className="mt-3 rounded-full bg-nomzy px-6 py-2 font-semibold text-white">Create coupon</button></form>
    <div className="bg-white overflow-x-auto rounded-lg"><table className="w-full text-left text-sm"><thead><tr className="border-b border-white/60">{["Code", "Discount", "Min order", "Used", "Expires", "Status", ""].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
      <tbody>{rows.map((c) => <tr key={c.code} className="border-b border-white/40 last:border-0"><td className="p-3 font-bold">{c.code}</td><td className="p-3">{c.kind === "percent" ? `${c.value}%` : naira(c.value)}</td><td className="p-3">{c.min_order ? naira(c.min_order) : "—"}</td><td className="p-3">{c.uses}{c.max_uses ? ` / ${c.max_uses}` : ""}</td>
        <td className="p-3 whitespace-nowrap">{c.expires_at ? new Date(c.expires_at).toLocaleDateString("en-NG") : "Never"}</td><td className="p-3"><button onClick={() => toggle(c)} className={"rounded-full px-3 py-1 text-xs font-semibold " + (state(c) === "Live" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600")}>{state(c)}</button></td><td className="p-3"><button onClick={() => del(c)} className="text-red-600">Delete</button></td></tr>)}
        {!rows.length && <tr><td colSpan={7} className="p-6 text-center text-gray-500">No coupons yet.</td></tr>}</tbody></table></div></div>);
}
