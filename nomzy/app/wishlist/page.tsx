"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { naira } from "@/lib/format";
export default function Wishlist() {
  const { wish, toggleWish, add } = useCart();
  if (!wish.length) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><p className="text-5xl">💛</p><h1 className="mt-2 text-xl font-bold">Nothing saved yet</h1><p className="text-sm text-gray-600">Tap the heart on any product to save it here.</p><Link href="/" className="mt-4 inline-block rounded bg-nomzy px-6 py-2 font-semibold text-white">Browse products</Link></div></main>);
  return (<main className="mx-auto max-w-7xl px-3 py-4"><h1 className="mb-3 text-2xl font-bold">Saved for later</h1><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{wish.map((w) => (
    <div key={w.id} className="bg-white rounded-lg p-3"><Link href={`/product/${w.id}`}>{w.image ? <img src={w.image} alt={w.name} className="h-32 w-full rounded object-cover" /> : <div className="flex h-32 items-center justify-center rounded bg-nomzy-soft text-6xl">{w.emoji}</div>}<p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm">{w.name}</p><p className="font-bold">{naira(w.price)}</p></Link>
      <button onClick={() => add(w)} className="mt-2 w-full rounded bg-nomzy py-2 text-sm font-semibold text-white">Add to cart</button><button onClick={() => toggleWish(w)} className="mt-1 w-full py-1 text-sm text-red-600">Remove</button></div>))}</div></main>);
}
