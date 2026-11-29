"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
type P = { id: string; name: string; stock: number; published: boolean };
export default function Inventory() {
  const sb = supabase(); const [rows, setRows] = useState<P[]>([]); const [edit, setEdit] = useState<Record<string, string>>({}); const [err, setErr] = useState(""); const [saved, setSaved] = useState("");
  const load = async () => { const { data, error } = await sb.from("products").select("id,name,stock,published").order("stock"); error ? setErr(error.message) : setRows(data); };
  useEffect(() => { load(); }, []);
  const save = async (p: P) => { const n = Number(edit[p.id]); if (!Number.isInteger(n) || n < 0) return setErr("Stock must be a whole number, 0 or more"); setErr("");
    const { error } = await sb.from("products").update({ stock: n }).eq("id", p.id); if (error) return setErr(error.message); setSaved(p.id); setEdit((e) => { const c = { ...e }; delete c[p.id]; return c; }); load(); setTimeout(() => setSaved(""), 1500); };
  return (<div><h1 className="text-2xl font-extrabold tracking-tight">Inventory</h1><p className="text-sm text-gray-600">Update stock levels. Lowest stock is listed first.</p>{err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}
    <div className="bg-white mt-4 overflow-x-auto rounded-lg"><table className="w-full text-left text-sm"><thead><tr className="border-b border-white/60"><th className="p-3">Product</th><th className="p-3">Status</th><th className="p-3">Stock</th><th className="p-3" /></tr></thead>
      <tbody>{rows.map((p) => <tr key={p.id} className="border-b border-white/40 last:border-0"><td className="p-3 font-medium">{p.name}</td><td className="p-3">{p.stock === 0 ? <span className="text-red-600">Out of stock</span> : p.stock <= 5 ? <span className="text-amber-700">Low</span> : <span className="text-green-700">OK</span>}</td>
        <td className="p-3"><input type="number" min="0" aria-label={`Stock for ${p.name}`} value={edit[p.id] ?? String(p.stock)} onChange={(e) => setEdit({ ...edit, [p.id]: e.target.value })} className="w-24 border px-2 py-1" /></td>
        <td className="p-3">{edit[p.id] !== undefined && <button onClick={() => save(p)} className="rounded-full bg-nomzy px-4 py-1 font-semibold text-white">Save</button>}{saved === p.id && <span className="text-green-700">Saved ✓</span>}</td></tr>)}</tbody></table></div></div>);
}
