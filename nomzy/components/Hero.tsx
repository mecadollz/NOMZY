"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProductVisual from "./ProductVisual";
import { naira, pct } from "@/lib/format";
import type { Product } from "@/lib/data";
export default function Hero({ texts, image, deals }: { texts: { t: string; s: string }[]; image?: string; deals: Product[] }) {
  const [i, setI] = useState(0); const ref = useRef<HTMLDivElement>(null); const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, 1], [0, 10]); const bg = useTransform(scrollYProgress, [0, 1], [0, 50]);
  useEffect(() => { if (texts.length < 2) return; const t = setInterval(() => setI((x) => (x + 1) % texts.length), 6000); return () => clearInterval(t); }, [texts.length]);
  const cur = texts[i] ?? texts[0];
  return (<section ref={ref} className="mx-auto max-w-7xl px-3 pt-3" style={{ perspective: 1200 }}>
    <motion.div style={{ rotateX: tilt, transformOrigin: "top" }} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[var(--ink)] via-[#2a1a10] to-[var(--primary-dark)] text-white shadow-2xl">
      {image && <motion.img style={{ y: bg }} src={image} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45" />}
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[var(--primary)] opacity-30 blur-3xl" />
      <div className="relative grid gap-6 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:p-14">
        <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Marketplace</p>
          <div className="mt-3 min-h-[8.5rem] sm:min-h-[11rem]"><AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45 }}>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">{cur.t}</h1><p className="mt-3 max-w-md text-base text-white/80 sm:text-lg">{cur.s}</p></motion.div></AnimatePresence></div>
          <div className="mt-4 flex flex-wrap items-center gap-3"><Link href="/categories" className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[var(--ink)]">Shop now <ArrowRight size={18} /></Link><a href="#deals" className="rounded-full border border-white/40 px-6 py-3 font-semibold backdrop-blur">See today&apos;s deals</a></div>
          {texts.length > 1 && <div className="mt-5 flex gap-2">{texts.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={"h-1.5 rounded-full transition-all " + (n === i ? "w-8 bg-white" : "w-3 bg-white/40")} />)}</div>}</div>
        {deals.length > 0 && <div className="grid grid-cols-2 gap-3">{deals.slice(0, 4).map((p, n) => (
          <Link key={p.id} href={`/product/${p.id}`} className={"rounded-2xl border border-white/25 bg-white/15 p-2.5 backdrop-blur-xl transition hover:bg-white/25 " + (n % 2 ? "translate-y-4" : "")}>
            <ProductVisual image={p.image} category={p.category} name={p.name} className="h-24 w-full rounded-xl sm:h-28" size={32} />
            <p className="mt-2 line-clamp-1 text-sm font-medium">{p.name}</p><p className="flex items-center gap-2 text-sm"><b>{naira(p.price)}</b><span className="rounded-full bg-[var(--primary)] px-1.5 text-[10px] font-bold">-{pct(p.orig, p.price)}%</span></p></Link>))}</div>}
      </div></motion.div></section>);
}
