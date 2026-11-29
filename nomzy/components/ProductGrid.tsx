"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { pct } from "@/lib/format";
import type { Product } from "@/lib/data";
export default function ProductGrid({ items }: { items: Product[] }) {
  const [sort, setSort] = useState("new"); const [max, setMax] = useState(""); const [inStock, setIn] = useState(false);
  const list = useMemo(() => { let l = items.filter((p) => (!max || p.price <= Number(max)) && (!inStock || p.stock > 0));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price); if (sort === "high") l = [...l].sort((a, b) => b.price - a.price); if (sort === "disc") l = [...l].sort((a, b) => pct(b.orig, b.price) - pct(a.orig, a.price)); return l; }, [items, sort, max, inStock]);
  return (<div><div className="bg-white flex flex-wrap items-center gap-3 rounded-lg p-3 text-sm"><span className="font-semibold">{list.length} product{list.length === 1 ? "" : "s"}</span>
    <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="border px-2 py-1"><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="disc">Biggest discount</option></select>
    <input aria-label="Maximum price" type="number" min="0" value={max} onChange={(e) => setMax(e.target.value)} placeholder="Max price ₦" className="w-32 border px-2 py-1" />
    <label className="flex items-center gap-1"><input type="checkbox" checked={inStock} onChange={(e) => setIn(e.target.checked)} />In stock</label></div>
    {list.length === 0 ? <div className="bg-white mt-3 rounded-lg p-8 text-center"><p className="text-lg font-semibold">Nothing here yet</p><p className="text-sm text-gray-600">Try different filters, or</p><Link href="/" className="mt-3 inline-block rounded bg-nomzy px-5 py-2 font-semibold text-white">Browse the marketplace</Link></div>
      : <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{list.map((p) => <ProductCard key={p.id} p={p} grid />)}</div>}</div>);
}
