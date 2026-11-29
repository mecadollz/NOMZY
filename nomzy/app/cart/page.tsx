"use client";
import Link from "next/link";
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/settings";
import { naira } from "@/lib/format";
export default function Cart() {
  const { cart, setQty, remove, total, wa } = useCart();
  if (!cart.length) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><p className="text-5xl">🛒</p><h1 className="mt-2 text-xl font-bold">Your cart is empty</h1><Link href="/" className="mt-4 inline-block rounded bg-nomzy px-6 py-2 font-semibold text-white">Start shopping</Link></div></main>);
  const msg = `Hello, I'd like to order:\n` + cart.map((c) => `• ${c.qty} × ${c.name} — ${naira(c.price * c.qty)}`).join("\n") + `\n\nTotal: ${naira(total)}`;
  return (<main className="mx-auto grid max-w-5xl gap-4 px-3 py-4 md:grid-cols-[1fr_320px]"><div><h1 className="mb-3 text-2xl font-bold">Your cart</h1><ul className="space-y-3">{cart.map((c) => (
    <li key={c.id} className="bg-white flex gap-3 rounded-lg p-3"><Link href={`/product/${c.id.split("|")[0]}`} className="shrink-0">{c.image ? <img src={c.image} alt="" className="h-20 w-20 rounded object-cover" /> : <div className="flex h-20 w-20 items-center justify-center rounded bg-nomzy-soft text-4xl">{c.emoji}</div>}</Link>
      <div className="flex-1"><p className="line-clamp-2 text-sm font-medium">{c.name}</p><p className="font-bold">{naira(c.price)}</p>
        <div className="mt-1 flex items-center gap-3"><button aria-label="Less" onClick={() => setQty(c.id, c.qty - 1)} className="rounded-full bg-white/70 p-1.5"><Minus size={14} /></button><span className="w-5 text-center font-bold">{c.qty}</span><button aria-label="More" onClick={() => setQty(c.id, c.qty + 1)} className="rounded-full bg-white/70 p-1.5"><Plus size={14} /></button>
          <button aria-label="Remove" onClick={() => remove(c.id)} className="ml-auto text-red-600"><Trash2 size={18} /></button></div></div></li>))}</ul></div>
    <aside className="bg-white h-fit rounded-lg p-4"><h2 className="font-bold">Order summary</h2><div className="mt-2 flex justify-between"><span>Subtotal</span><b>{naira(total)}</b></div><p className="mt-1 text-xs text-gray-600">Delivery fee is confirmed when we receive your order.</p>
      <a href={waLink(wa, msg)} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded bg-green-500 py-3 font-bold text-white"><MessageCircle size={18} />Order on WhatsApp</a>
      <p className="mt-2 text-xs text-gray-600">Online card payment is coming soon. For now, send your order on WhatsApp and we'll confirm it with you.</p></aside></main>);
}
