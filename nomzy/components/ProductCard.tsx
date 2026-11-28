"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Heart } from "lucide-react";
import { naira, pct } from "@/lib/format";
import type { Product } from "@/lib/data";
export default function ProductCard({ p }: { p: Product }) {
  const [liked, setLiked] = useState(false);
  const [r, setR] = useState({ x: 0, y: 0 });
  return (<div className="persp w-44 shrink-0 snap-start sm:w-52">
    <motion.article animate={{ rotateX: r.x, rotateY: r.y }} transition={{ type: "spring", stiffness: 200, damping: 18 }}
      onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setR({ x: -((e.clientY - b.top) / b.height - 0.5) * 10, y: ((e.clientX - b.left) / b.width - 0.5) * 10 }); }}
      onPointerLeave={() => setR({ x: 0, y: 0 })}
      className="relative rounded-lg bg-white p-3 shadow-sm hover:shadow-xl">
      <span className="absolute left-2 top-2 rounded bg-nomzy-soft px-1.5 text-xs font-bold text-nomzy-dark">-{pct(p.orig, p.price)}%</span>
      <button aria-label="Add to wishlist" onClick={() => setLiked(!liked)} className="absolute right-2 top-2"><Heart size={18} className={liked ? "fill-nomzy text-nomzy" : "text-gray-400"} /></button>
      {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-32 w-full rounded object-cover" /> : <div className="flex h-32 items-center justify-center rounded bg-gradient-to-br from-nomzy-soft to-white text-6xl">{p.emoji}</div>}
      <h3 className="mt-2 line-clamp-2 h-10 text-sm">{p.name}</h3>
      <p className="mt-1 font-bold">{naira(p.price)}</p>
      <p className="text-xs text-gray-400 line-through">{naira(p.orig)}</p>
      {p.reviews > 0 && <p className="mt-1 flex items-center gap-1 text-xs text-gray-600"><Star size={12} className="fill-nomzy text-nomzy" />{p.rating} ({p.reviews})</p>}
      {p.rating > 0 && null}{p.stock < 15 && <p className="mt-1 text-xs font-medium text-red-600">{p.stock} units left</p>}
    </motion.article></div>);
}
