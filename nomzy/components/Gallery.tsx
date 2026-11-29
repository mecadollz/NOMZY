"use client";
import { useState } from "react";
import ProductVisual from "./ProductVisual";
import type { Product } from "@/lib/data";
export default function Gallery({ p }: { p: Product }) {
  const imgs = p.images?.length ? p.images : p.image ? [p.image] : []; const [i, setI] = useState(0);
  return (<div className="bg-white rounded-lg p-3"><ProductVisual image={imgs[i]} category={p.category} name={p.name} size={96} className="aspect-square w-full rounded-xl" />
    {imgs.length > 1 && <div className="mt-2 flex gap-2 overflow-x-auto">{imgs.map((u, n) => <button key={u} onClick={() => setI(n)} aria-label={`Image ${n + 1}`} className={"h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 " + (n === i ? "border-[var(--primary)]" : "border-transparent")}><img src={u} alt="" className="h-full w-full object-cover" /></button>)}</div>}</div>);
}
