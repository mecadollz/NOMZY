"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { naira, pct } from "@/lib/format";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";
export default function ProductCard({ p, grid = false }: { p: Product; grid?: boolean }) {
  const { add, toggleWish, isWished } = useCart(); const [r, setR] = useState({ x: 0, y: 0 });
  const snap = { id: p.id, name: p.name, price: p.price, orig: p.orig, image: p.image, emoji: p.emoji }; const off = pct(p.orig, p.price); const hasVars = (p.variations?.length ?? 0) > 0;
  return (<div className={"persp " + (grid ? "w-full" : "w-44 shrink-0 snap-start sm:w-52")}>
    <motion.article animate={{ rotateX: r.x, rotateY: r.y }} transition={{ type: "spring", stiffness: 200, damping: 18 }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const b = e.currentTarget.getBoundingClientRect(); setR({ x: -((e.clientY - b.top) / b.height - 0.5) * 10, y: ((e.clientX - b.left) / b.width - 0.5) * 10 }); }} onPointerLeave={() => setR({ x: 0, y: 0 })}
      className="relative flex h-full flex-col rounded-lg bg-white p-3">
      {off > 0 && <span className="absolute left-2 top-2 z-10 rounded bg-nomzy-soft px-1.5 text-xs font-bold text-nomzy-dark">-{off}%</span>}
      <button aria-label="Save to wishlist" onClick={() => toggleWish(snap)} className="absolute right-1 top-1 z-10 p-2"><Heart size={20} className={isWished(p.id) ? "fill-nomzy text-nomzy" : "text-gray-500"} /></button>
      <Link href={`/product/${p.id}`} className="block flex-1">
        {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-32 w-full rounded object-cover sm:h-36" /> : <div className="flex h-32 items-center justify-center rounded bg-gradient-to-br from-nomzy-soft to-white text-6xl sm:h-36">{p.emoji}</div>}
        <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm">{p.name}</h3><p className="mt-1 font-bold">{naira(p.price)}</p>{off > 0 && <p className="text-xs text-gray-500 line-through">{naira(p.orig)}</p>}
        {p.reviews > 0 && <p className="mt-1 flex items-center gap-1 text-xs text-gray-600"><Star size={12} className="fill-nomzy text-nomzy" />{p.rating} ({p.reviews})</p>}
        {p.stock > 0 && p.stock < 15 && <p className="mt-1 text-xs font-medium text-red-600">{p.stock} left</p>}</Link>
      {p.stock <= 0 ? <p className="mt-2 rounded bg-gray-200/70 py-2 text-center text-sm font-semibold text-gray-600">Sold out</p>
        : hasVars ? <Link href={`/product/${p.id}`} className="mt-2 block rounded bg-white py-2 text-center text-sm font-semibold">Choose options</Link>
        : <button onClick={() => add(snap)} className="mt-2 flex w-full items-center justify-center gap-1 rounded bg-nomzy py-2 text-sm font-semibold text-white"><ShoppingCart size={15} />Add to cart</button>}
    </motion.article></div>);
}
