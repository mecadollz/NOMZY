"use client";
import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/settings";
import { naira } from "@/lib/format";
import type { Product } from "@/lib/data";
export default function AddToCart({ p }: { p: Product }) {
  const { add, toggleWish, isWished, wa } = useCart(); const vars = p.variations ?? []; const [sel, setSel] = useState<Record<string, string>>({}); const [qty, setQty] = useState(1); const [err, setErr] = useState("");
  const snap = { id: p.id, name: p.name, price: p.price, orig: p.orig, image: p.image, category: p.category }; const out = p.stock <= 0;
  const addNow = () => { const miss = vars.find((v) => v.options.length && !sel[v.name]); if (miss) return setErr(`Please choose a ${miss.name.toLowerCase()}`); setErr("");
    const label = vars.filter((v) => sel[v.name]).map((v) => sel[v.name]).join(", "); add({ ...snap, id: label ? `${p.id}|${label}` : p.id, name: label ? `${p.name} (${label})` : p.name }, qty); };
  return (<div className="mt-4 space-y-4">
    {vars.map((v) => <div key={v.name}><p className="text-sm font-semibold">{v.name}</p><div className="mt-1 flex flex-wrap gap-2">{v.options.map((o) =>
      <button key={o} type="button" onClick={() => { setSel({ ...sel, [v.name]: o }); setErr(""); }} className={"rounded-full border px-4 py-1.5 text-sm " + (sel[v.name] === o ? "border-[var(--primary)] bg-nomzy text-white" : "bg-white/60")}>{o}</button>)}</div></div>)}
    <div className="flex items-center gap-3"><span className="text-sm font-semibold">Quantity</span><div className="flex items-center gap-3 rounded-full bg-white/60 px-2 py-1">
      <button aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))} className="p-1"><Minus size={16} /></button><span className="w-6 text-center font-bold">{qty}</span><button aria-label="More" onClick={() => setQty(Math.min(Math.max(p.stock, 1), qty + 1))} className="p-1"><Plus size={16} /></button></div></div>
    {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    <div className="flex gap-2"><button disabled={out} onClick={addNow} className="flex flex-1 items-center justify-center gap-2 rounded bg-nomzy py-3 font-bold text-white disabled:opacity-50"><ShoppingBag size={18} />{out ? "Sold out" : "Add to cart"}</button>
      <button aria-label="Save to wishlist" onClick={() => toggleWish(snap)} className="bg-white rounded px-4"><Heart className={isWished(p.id) ? "fill-nomzy text-nomzy" : ""} /></button></div>
    <a href={waLink(wa, `Hi, I'm interested in ${p.name} (${naira(p.price)}). Is it available?`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded bg-green-500 py-3 font-semibold text-white"><MessageCircle size={18} />Ask on WhatsApp</a></div>);
}
