"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Trash2 } from "lucide-react";
import Field from "@/components/Field";
import { supabase } from "@/lib/supabase/client";
import { NG_STATES } from "@/lib/states";
import { phoneError } from "@/lib/validate";
type A = { id: string; label: string; name: string; phone: string; address: string; city: string; state: string | null; is_default: boolean };
export default function Addresses() {
  const sb = supabase(); const [rows, setRows] = useState<A[]>([]); const [f, setF] = useState({ label: "Home", name: "", phone: "", address: "", city: "", state: "" }); const [errs, setErrs] = useState<Record<string, string>>({}); const [top, setTop] = useState(""); const [show, setShow] = useState(false);
  const load = async () => { const { data, error } = await sb.from("addresses").select("*").order("is_default", { ascending: false }).order("created_at"); error ? setTop(error.message) : setRows(data as A[]); };
  useEffect(() => { load(); }, []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const add = async (e: React.FormEvent) => { e.preventDefault(); setTop(""); const v: Record<string, string> = { name: f.name.trim().length < 2 ? "Enter a name" : "", phone: phoneError(f.phone), address: f.address.trim().length < 5 ? "Enter the full address" : "", city: f.city.trim().length < 2 ? "Enter the city" : "" };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return; const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const { error } = await sb.from("addresses").insert({ user_id: user.id, label: f.label.trim() || "Home", name: f.name.trim(), phone: f.phone.replace(/\s/g, ""), address: f.address.trim(), city: f.city.trim(), state: f.state || null, is_default: rows.length === 0 });
    error ? setTop(error.message) : (setF({ label: "Home", name: "", phone: "", address: "", city: "", state: "" }), setShow(false), load()); };
  const makeDefault = async (a: A) => { await sb.from("addresses").update({ is_default: false }).neq("id", a.id); await sb.from("addresses").update({ is_default: true }).eq("id", a.id); load(); };
  const del = async (a: A) => { if (!confirm("Delete this address?")) return; const { error } = await sb.from("addresses").delete().eq("id", a.id); error ? setTop(error.message) : load(); };
  return (<main className="mx-auto max-w-xl space-y-3 px-3 py-5"><Link href="/account" className="text-sm font-semibold text-nomzy">← My account</Link><div className="flex items-center justify-between"><h1 className="text-2xl font-extrabold tracking-tight">Saved addresses</h1><button onClick={() => setShow(!show)} className="rounded-full bg-nomzy px-4 py-2 text-sm font-semibold text-white">{show ? "Close" : "+ Add address"}</button></div>
    {top && <p role="alert" className="text-sm text-red-600">{top}</p>}
    {show && <form onSubmit={add} noValidate className="bg-white space-y-3 rounded-lg p-5"><div className="grid gap-3 sm:grid-cols-2"><Field label="Label (Home, Work…)" value={f.label} onChange={set("label")} /><Field label="Full name" value={f.name} onChange={set("name")} error={errs.name} /></div><Field label="Phone number" type="tel" value={f.phone} onChange={set("phone")} error={errs.phone} />
      <Field label="Street address" value={f.address} onChange={set("address")} error={errs.address} /><div className="grid gap-3 sm:grid-cols-2"><Field label="City / area" value={f.city} onChange={set("city")} error={errs.city} /><label className="block text-sm"><span className="font-medium">State</span><select value={f.state} onChange={set("state")} className="mt-1 w-full border px-3 py-2"><option value="">Choose…</option>{NG_STATES.map((s) => <option key={s}>{s}</option>)}</select></label></div>
      <button className="rounded-full bg-nomzy px-6 py-2.5 font-bold text-white">Save address</button></form>}
    {!rows.length && !show && <div className="bg-white rounded-lg p-8 text-center"><MapPin className="mx-auto text-nomzy" size={40} /><p className="mt-2 font-semibold">No saved addresses yet</p><p className="text-sm text-gray-600">Add one to speed up checkout.</p></div>}
    {rows.map((a) => <div key={a.id} className="bg-white rounded-lg p-4"><div className="flex items-center gap-2"><b>{a.label}</b>{a.is_default && <span className="rounded-full bg-nomzy-soft px-2 py-0.5 text-xs font-semibold text-nomzy-dark">Default</span>}<button onClick={() => del(a)} aria-label="Delete address" className="ml-auto text-red-600"><Trash2 size={17} /></button></div>
      <p className="mt-1 text-sm">{a.name} · {a.phone}</p><p className="text-sm text-gray-700">{a.address}, {a.city}{a.state ? `, ${a.state}` : ""}</p>{!a.is_default && <button onClick={() => makeDefault(a)} className="mt-2 text-sm font-semibold text-nomzy">Make default</button>}</div>)}</main>);
}
