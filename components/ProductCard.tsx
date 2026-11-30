"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import ProductVisual from "./ProductVisual";
import { naira, pct } from "@/lib/format";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";
export default function ProductCard({ p, grid = false }: { p: Product; grid?: boolean }) {
  const { add, toggleWish, isWished } = useCart(); const [r, setR] = useState({ x: 0, y: 0 });
  const snap = { id: p.id, name: p.name, price: p.price, orig: p.orig, image: p.image, category: p.category }; const off = pct(p.orig, p.price); const hasVars = (p.variations?.length ?? 0) > 0;
  return (<div className={"persp " + (grid ? "w-full" : "w-44 shrink-0 snap-start sm:w-52")}>
    <motion.article animate={{ rotateX: r.x, rotateY: r.y }} transition={{ type: "spring", stiffness: 200, damping: 18 }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const b = e.currentTarget.getBoundingClientRect(); setR({ x: -((e.clientY - b.top) / b.height - 0.5) * 8, y: ((e.clientX - b.left) / b.width - 0.5) * 8 }); }} onPointerLeave={() => setR({ x: 0, y: 0 })}
      className="relative flex h-full flex-col rounded-lg bg-white p-2.5">
      {off > 0 && <span className="absolute left-3 top-3 z-10 rounded-full bg-nomzy px-2 py-0.5 text-[11px] font-bold text-white">-{off}%</span>}
      <button aria-label="Save to wishlist" onClick={() => toggleWish(snap)} className="absolute right-2 top-2 z-10 rounded-full bg-white/80 p-1.5"><Heart size={16} className={isWished(p.id) ? "fill-nomzy text-nomzy" : "text-gray-600"} /></button>
      <Link href={`/product/${p.id}`} className="block flex-1">
        <ProductVisual image={p.image} category={p.category} name={p.name} className="h-32 w-full rounded-xl sm:h-40" />
        <h3 className="mt-2.5 line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug">{p.name}</h3>
        <div className="mt-1 flex items-baseline gap-2"><span className="text-base font-extrabold">{naira(p.price)}</span>{off > 0 && <span className="text-xs text-gray-500 line-through">{naira(p.orig)}</span>}</div>
        {(p.reviews ?? 0) > 0 && <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-600"><Star size={12} className="fill-nomzy text-nomzy" />{p.rating} ({p.reviews})</p>}{p.stock > 0 && p.stock < 10 && <p className="mt-0.5 text-xs font-semibold text-red-600">Only {p.stock} left</p>}</Link>
      {p.stock <= 0 ? <p className="mt-2 rounded-full bg-gray-200/70 py-2 text-center text-sm font-semibold text-gray-600">Sold out</p>
        : hasVars ? <Link href={`/product/${p.id}`} className="mt-2 block rounded-full bg-white py-2 text-center text-sm font-semibold">Choose options</Link>
        : <button onClick={() => add(snap)} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full bg-nomzy py-2 text-sm font-semibold text-white"><ShoppingBag size={15} />Add to cart</button>}
    </motion.article></div>);
}
