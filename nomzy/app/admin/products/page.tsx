"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { naira } from "@/lib/format";
type Row = { id: string; name: string; price: number; orig_price: number; stock: number; published: boolean; images: string[]; categories: { name: string } | null };
export default function Products() {
  const sb = supabase(); const [rows, setRows] = useState<Row[]>([]); const [q, setQ] = useState(""); const [state, setState] = useState<"load" | "ok" | "err">("load"); const [msg, setMsg] = useState("");
  const load = async () => { const { data, error } = await sb.from("products").select("id,name,price,orig_price,stock,published,images,categories(name)").order("created_at", { ascending: false });
    if (error) { setState("err"); setMsg(error.message); } else { setRows(data as unknown as Row[]); setState("ok"); } };
  useEffect(() => { load(); }, []);
  const toggle = async (r: Row) => { const { error } = await sb.from("products").update({ published: !r.published }).eq("id", r.id); error ? setMsg(error.message) : load(); };
  const del = async (r: Row) => { if (!confirm(`Delete "${r.name}"? This cannot be undone.`)) return; const { error } = await sb.from("products").delete().eq("id", r.id); error ? setMsg(error.message) : load(); };
  const shown = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()));
  return (<div><div className="flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-bold">Products</h1><a href="/admin/products/new" className="rounded bg-nomzy px-4 py-2 font-semibold text-white">+ Add product</a></div>
    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="mt-4 w-full max-w-sm rounded border bg-white px-3 py-2" />
    {msg && <p role="alert" className="mt-2 text-sm text-red-600">{msg}</p>}
    {state === "load" && <p className="mt-6">Loading…</p>}{state === "err" && <p className="mt-6 text-red-600">Could not load products. Check your Supabase setup.</p>}
    {state === "ok" && (shown.length === 0 ? <p className="mt-6 text-gray-500">No products yet.</p> :
      <div className="mt-4 overflow-x-auto rounded-lg bg-white shadow-sm"><table className="w-full text-left text-sm"><thead className="border-b bg-gray-50"><tr>{["", "Product", "Category", "Price", "Stock", "Status", "Actions"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
        <tbody>{shown.map((r) => (<tr key={r.id} className="border-b last:border-0">
          <td className="p-3">{r.images[0] ? <img src={r.images[0]} alt="" loading="lazy" className="h-12 w-12 rounded object-cover" /> : <div className="h-12 w-12 rounded bg-gray-200" />}</td>
          <td className="p-3 font-medium">{r.name}</td><td className="p-3">{r.categories?.name ?? "—"}</td>
          <td className="p-3">{naira(r.price)}<div className="text-xs text-gray-400 line-through">{naira(r.orig_price)}</div></td>
          <td className={"p-3 " + (r.stock <= 5 ? "font-semibold text-red-600" : "")}>{r.stock}</td>
          <td className="p-3"><button onClick={() => toggle(r)} className={"rounded-full px-3 py-1 text-xs font-semibold " + (r.published ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600")}>{r.published ? "Published" : "Draft"}</button></td>
          <td className="space-x-3 p-3 whitespace-nowrap"><a href={"/admin/products/" + r.id} className="text-nomzy">Edit</a><button onClick={() => del(r)} className="text-red-600">Delete</button></td></tr>))}</tbody></table></div>)}</div>);
}
