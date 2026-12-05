"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type Row = { id: string; name: string; price: number; orig_price: number; stock: number; published: boolean; images: string[]; categories: { name: string } | null };
export default function Products() {
  const sb = supabase(); const [rows, setRows] = useState<Row[]>([]); const [q, setQ] = useState(""); const [sel, setSel] = useState<Set<string>>(new Set()); const [state, setState] = useState<"load" | "ok" | "err">("load"); const [msg, setMsg] = useState("");
  const load = async () => { const { data, error } = await sb.from("products").select("id,name,price,orig_price,stock,published,images,categories(name)").order("created_at", { ascending: false }); if (error) { setState("err"); setMsg(error.message); } else { setRows(data as unknown as Row[]); setState("ok"); } };
  useEffect(() => { const p = new URLSearchParams(location.search).get("q"); if (p) setQ(p); load(); }, []);
  const shown = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase())); const ids = Array.from(sel);
  const fail = (e: { message: string } | null) => { if (e) setMsg(e.message); else { setSel(new Set()); load(); } };
  const toggle = async (r: Row) => { const { error } = await sb.from("products").update({ published: !r.published }).eq("id", r.id); fail(error); };
  const del = async (r: Row) => { if (!confirm(`Delete "${r.name}"? This cannot be undone.`)) return; const { error } = await sb.from("products").delete().eq("id", r.id); fail(error); };
  const bulk = async (published: boolean) => { const { error } = await sb.from("products").update({ published }).in("id", ids); fail(error); };
  const bulkDel = async () => { if (!confirm(`Delete ${ids.length} product${ids.length > 1 ? "s" : ""}? This cannot be undone.`)) return; const { error } = await sb.from("products").delete().in("id", ids); fail(error); };
  const dup = async (r: Row) => { const { data, error } = await sb.from("products").select("name,description,category_id,orig_price,price,stock,images,variations").eq("id", r.id).single(); if (error || !data) return setMsg(error?.message ?? "Could not copy"); const { error: e2 } = await sb.from("products").insert({ ...data, name: `${data.name} (copy)`, published: false }); fail(e2); };
  const all = shown.length > 0 && shown.every((r) => sel.has(r.id));
  return (<div><div className="flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-extrabold tracking-tight">Products</h1><Link href="/admin/products/new" className="rounded-full bg-nomzy px-4 py-2 font-semibold text-white">+ Add product</Link></div>
    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="mt-4 w-full max-w-sm border px-3 py-2" />
    {ids.length > 0 && <div className="bg-white mt-3 flex flex-wrap items-center gap-2 rounded-full px-4 py-2 text-sm"><b>{ids.length} selected</b><button onClick={() => bulk(true)} className="rounded-full bg-nomzy px-3 py-1 font-semibold text-white">Publish</button><button onClick={() => bulk(false)} className="rounded-full bg-white px-3 py-1 font-semibold">Unpublish</button><button onClick={bulkDel} className="rounded-full bg-white px-3 py-1 font-semibold text-red-600">Delete</button><button onClick={() => setSel(new Set())} className="ml-auto text-gray-600">Clear</button></div>}
    {msg && <p role="alert" className="mt-2 text-sm text-red-600">{msg}</p>}{state === "load" && <p className="mt-6">Loading…</p>}{state === "err" && <p className="mt-6 text-red-600">Could not load products.</p>}
    {state === "ok" && (shown.length === 0 ? <p className="mt-6 text-gray-500">No products found.</p> :
      <div className="bg-white mt-4 overflow-x-auto rounded-lg"><table className="w-full text-left text-sm"><thead className="border-b border-white/60"><tr><th className="p-3"><input type="checkbox" aria-label="Select all" checked={all} onChange={() => setSel(all ? new Set() : new Set(shown.map((r) => r.id)))} /></th>{["", "Product", "Category", "Price", "Stock", "Status", "Actions"].map((x, i) => <th key={i} className="p-3">{x}</th>)}</tr></thead>
        <tbody>{shown.map((r) => (<tr key={r.id} className="border-b border-white/40 last:border-0"><td className="p-3"><input type="checkbox" aria-label={`Select ${r.name}`} checked={sel.has(r.id)} onChange={() => { const n = new Set(sel); n.has(r.id) ? n.delete(r.id) : n.add(r.id); setSel(n); }} /></td>
          <td className="p-3">{r.images[0] ? <img src={r.images[0]} alt="" loading="lazy" className="h-12 w-12 rounded object-cover" /> : <div className="h-12 w-12 rounded bg-white/70" />}</td><td className="p-3 font-medium">{r.name}</td><td className="p-3">{r.categories?.name ?? "—"}</td>
          <td className="p-3">{naira(r.price)}<div className="text-xs text-gray-500 line-through">{naira(r.orig_price)}</div></td><td className={"p-3 " + (r.stock <= 5 ? "font-semibold text-red-600" : "")}>{r.stock}</td>
          <td className="p-3"><button onClick={() => toggle(r)} className={"rounded-full px-3 py-1 text-xs font-semibold " + (r.published ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600")}>{r.published ? "Published" : "Draft"}</button></td>
          <td className="space-x-3 whitespace-nowrap p-3"><Link href={"/admin/products/" + r.id} className="text-nomzy">Edit</Link><button onClick={() => dup(r)} className="text-gray-700">Duplicate</button><button onClick={() => del(r)} className="text-red-600">Delete</button></td></tr>))}</tbody></table></div>)}</div>);
}
