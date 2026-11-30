"use client";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import ProductVisual from "@/components/ProductVisual";
import { useCart } from "@/lib/cart";
import { naira } from "@/lib/format";
export default function Cart() {
  const { cart, setQty, remove, total } = useCart();
  if (!cart.length) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><ShoppingBag className="mx-auto text-nomzy" size={44} /><h1 className="mt-3 text-xl font-bold">Your cart is empty</h1><p className="text-sm text-gray-600">Add something you love and it will show up here.</p><Link href="/" className="mt-4 inline-block rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Start shopping</Link></div></main>);
  return (<main className="mx-auto grid max-w-5xl gap-4 px-3 py-5 md:grid-cols-[1fr_320px]"><div><h1 className="mb-3 text-2xl font-extrabold tracking-tight">Your cart</h1><ul className="space-y-3">{cart.map((c) => (
    <li key={c.id} className="bg-white flex gap-3 rounded-lg p-3"><Link href={`/product/${c.id.split("|")[0]}`} className="shrink-0"><ProductVisual image={c.image} category={c.category} name={c.name} className="h-20 w-20 rounded-xl" size={28} /></Link>
      <div className="flex-1"><p className="line-clamp-2 text-sm font-medium">{c.name}</p><p className="font-bold">{naira(c.price)}</p>
        <div className="mt-1 flex items-center gap-3"><button aria-label="Less" onClick={() => setQty(c.id, c.qty - 1)} className="rounded-full bg-white/70 p-1.5"><Minus size={14} /></button><span className="w-5 text-center font-bold">{c.qty}</span><button aria-label="More" onClick={() => setQty(c.id, c.qty + 1)} className="rounded-full bg-white/70 p-1.5"><Plus size={14} /></button>
          <button aria-label="Remove" onClick={() => remove(c.id)} className="ml-auto text-red-600"><Trash2 size={18} /></button></div></div></li>))}</ul></div>
    <aside className="bg-white h-fit rounded-lg p-4"><h2 className="font-bold">Order summary</h2><div className="mt-2 flex justify-between"><span>Subtotal</span><b>{naira(total)}</b></div><p className="mt-1 text-xs text-gray-600">Delivery fee is confirmed by our team after you place your order.</p>
      <Link href="/checkout" className="mt-4 block rounded-full bg-nomzy py-3 text-center font-bold text-white">Checkout</Link></aside></main>);
}
