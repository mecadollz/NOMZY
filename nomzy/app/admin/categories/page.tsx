"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export default function Categories() {
  const sb = supabase(); const [rows, setRows] = useState<{ id: string; name: string }[]>([]); const [name, setName] = useState(""); const [err, setErr] = useState("");
  const load = async () => { const { data, error } = await sb.from("categories").select("id,name").order("name"); error ? setErr(error.message) : setRows(data); };
  useEffect(() => { load(); }, []);
  const add = async (e: React.FormEvent) => { e.preventDefault(); setErr(""); if (name.trim().length < 2) return setErr("Enter a category name");
    const { error } = await sb.from("categories").insert({ name: name.trim(), slug: slugify(name) }); error ? setErr(error.message) : (setName(""), load()); };
  const rename = async (r: { id: string; name: string }) => { const n = prompt("New name", r.name)?.trim(); if (!n || n === r.name) return;
    const { error } = await sb.from("categories").update({ name: n, slug: slugify(n) }).eq("id", r.id); error ? setErr(error.message) : load(); };
  const del = async (r: { id: string; name: string }) => { if (!confirm(`Delete "${r.name}"? Its products will become uncategorised.`)) return; const { error } = await sb.from("categories").delete().eq("id", r.id); error ? setErr(error.message) : load(); };
  return (<div className="max-w-xl"><h1 className="text-2xl font-bold">Categories</h1>
    <form onSubmit={add} className="mt-4 flex gap-2"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category name" className="flex-1 rounded border bg-white px-3 py-2" /><button className="rounded bg-nomzy px-4 font-semibold text-white">Add</button></form>
    {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}
    <ul className="mt-4 divide-y rounded-lg bg-white shadow-sm">{rows.map((r) => <li key={r.id} className="flex items-center justify-between p-3"><span>{r.name}</span><span className="space-x-3 text-sm"><button onClick={() => rename(r)} className="text-nomzy">Rename</button><button onClick={() => del(r)} className="text-red-600">Delete</button></span></li>)}</ul></div>);
}
