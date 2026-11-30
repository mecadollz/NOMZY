"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, LayoutGrid, Package, Percent, Sparkles, Truck, type LucideIcon } from "lucide-react";
import ProductVisual from "./ProductVisual";
import { categories, type Product } from "@/lib/data";
import { naira, pct } from "@/lib/format";
type Item = { key: string; href: string; title: string; sub: string; off: number; image?: string; category: string };
function Float({ it, mx, my, depth, className, delay }: { it: Item; mx: MotionValue<number>; my: MotionValue<number>; depth: number; className: string; delay: number }) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]); const y = useTransform(my, [-0.5, 0.5], [-depth, depth]); const rY = useTransform(mx, [-0.5, 0.5], [-14, 14]); const rX = useTransform(my, [-0.5, 0.5], [12, -12]);
  return (<motion.div style={{ x, y, rotateX: rX, rotateY: rY }} className={"absolute " + className}>
    <Link href={it.href} className="splash-drift block rounded-3xl border border-white/30 bg-white/15 p-3 shadow-2xl backdrop-blur-xl transition hover:bg-white/25" style={{ animationDelay: `${delay}s` }}>
      <ProductVisual image={it.image} category={it.category} name={it.title} size={44} className="h-28 w-full rounded-2xl" /><p className="mt-2 line-clamp-1 text-sm font-semibold">{it.title}</p>
      <p className="flex items-center gap-2 text-sm text-white/85"><span>{it.sub}</span>{it.off > 0 && <span className="rounded-full bg-[var(--primary)] px-1.5 text-[10px] font-bold text-white">-{it.off}%</span>}</p></Link></motion.div>);
}
function Tile({ href, kicker, title, Icon, tone }: { href: string; kicker: string; title: string; Icon: LucideIcon; tone: "brand" | "glass" }) {
  const cls = "group relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-[28px] p-5 transition hover:-translate-y-0.5 " + (tone === "brand" ? "bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] text-white shadow-xl" : "bg-white");
  const body = (<><Icon size={120} strokeWidth={1.2} className="absolute -bottom-5 -right-5 opacity-15 transition group-hover:scale-110 group-hover:opacity-25" /><p className={"relative text-xs font-semibold uppercase tracking-[0.2em] " + (tone === "brand" ? "text-white/80" : "text-gray-600")}>{kicker}</p>
    <div className="relative flex items-end justify-between gap-2"><p className="text-2xl font-black leading-tight tracking-tight sm:text-3xl">{title}</p><ArrowUpRight className="shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div></>);
  return href.startsWith("#") ? <a href={href} className={cls}>{body}</a> : <Link href={href} className={cls}>{body}</Link>;
}
export default function Hero({ texts, image, deals, products, maxOff }: { texts: { t: string; s: string }[]; image?: string; deals: Product[]; products: number; maxOff: number }) {
  const [i, setI] = useState(0); const rx = useMotionValue(0), ry = useMotionValue(0); const mx = useSpring(rx, { stiffness: 70, damping: 14 }), my = useSpring(ry, { stiffness: 70, damping: 14 });
  useEffect(() => { if (texts.length < 2) return; const t = setInterval(() => setI((x) => (x + 1) % texts.length), 6000); return () => clearInterval(t); }, [texts.length]);
  const cur = texts[i] ?? texts[0]; const words = cur.t.split(" "); const last = words.pop();
  const show: Item[] = deals.length ? deals.slice(0, 4).map((p) => ({ key: p.id, href: `/product/${p.id}`, title: p.name, sub: naira(p.price), off: pct(p.orig, p.price), image: p.image, category: p.category }))
    : ["phones-tablets", "fashion", "electronics", "gaming"].map((slug) => ({ key: slug, href: `/category/${slug}`, title: categories.find((c) => c.slug === slug)!.name, sub: "Shop now", off: 0, category: slug }));
  const stats: [LucideIcon, string][] = [[Package, `${products} product${products === 1 ? "" : "s"} in store`], [LayoutGrid, `${categories.length} categories`], [Truck, "Track every order"]];
  return (<section className="mx-auto max-w-7xl px-3 pt-3 sm:pt-4"><div className="grid gap-3 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px]">
    <div onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const b = e.currentTarget.getBoundingClientRect(); rx.set((e.clientX - b.left) / b.width - 0.5); ry.set((e.clientY - b.top) / b.height - 0.5); }} onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className="relative overflow-hidden rounded-[28px] text-white sm:rounded-[36px] lg:min-h-[500px]" style={{ background: "radial-gradient(900px 420px at 95% -10%, color-mix(in srgb, var(--primary) 75%, transparent), transparent 60%), radial-gradient(700px 380px at -5% 110%, color-mix(in srgb, var(--primary) 40%, transparent), transparent 60%), linear-gradient(135deg, var(--ink), #1c130d)" }}>
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "22px 22px", WebkitMaskImage: "linear-gradient(to bottom right, black, transparent 70%)", maskImage: "linear-gradient(to bottom right, black, transparent 70%)" }} />
      {image && <img src={image} alt="" className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-50 lg:w-3/5" style={{ WebkitMaskImage: "linear-gradient(to left, black 35%, transparent)", maskImage: "linear-gradient(to left, black 35%, transparent)" }} />}
      <div className="relative z-10 flex h-full flex-col justify-center gap-5 p-5 sm:p-10 lg:w-[54%] lg:py-14 lg:pl-12">
        <span className="w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur"><span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400" />Now open for orders</span>
        <div className="min-h-[9.5rem] sm:min-h-[12rem]"><AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
          <h1 className="text-[2.5rem] font-black leading-[1.02] tracking-tight sm:text-6xl">{words.join(" ")} <span className="bg-gradient-to-r from-[var(--primary)] to-amber-300 bg-clip-text text-transparent">{last}</span></h1>
          <p className="mt-3 max-w-md text-base text-white/80 sm:text-lg">{cur.s}</p></motion.div></AnimatePresence></div>
        <div className="flex flex-wrap items-center gap-3"><Link href="/categories" className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[var(--ink)] shadow-lg transition hover:scale-105">Shop now <ArrowRight size={18} /></Link>
          {maxOff > 0 && <a href="#deals" className="rounded-full border border-white/40 bg-white/10 px-6 py-3.5 font-semibold backdrop-blur transition hover:bg-white/20">Today&apos;s deals</a>}</div>
        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 lg:hidden">{show.map((it) => (
          <Link key={it.key} href={it.href} className="w-40 shrink-0 snap-start rounded-2xl border border-white/25 bg-white/15 p-2.5 backdrop-blur-xl"><ProductVisual image={it.image} category={it.category} name={it.title} size={34} className="h-24 w-full rounded-xl" />
            <p className="mt-2 line-clamp-1 text-sm font-semibold">{it.title}</p><p className="flex items-center gap-1.5 text-sm text-white/85">{it.sub}{it.off > 0 && <span className="rounded-full bg-[var(--primary)] px-1.5 text-[10px] font-bold">-{it.off}%</span>}</p></Link>))}</div>
        <div className="hidden flex-wrap gap-x-5 gap-y-2 text-sm text-white/75 sm:flex">{stats.map(([I, t]) => <span key={t} className="flex items-center gap-1.5"><I size={16} />{t}</span>)}</div>
        {texts.length > 1 && <div className="flex gap-2">{texts.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={"h-1.5 rounded-full transition-all " + (n === i ? "w-8 bg-white" : "w-3 bg-white/40")} />)}</div>}</div>
      <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block" style={{ perspective: 1000 }}>
        <div className="absolute right-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/10" /><div className="absolute right-24 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-white/10" />
        {show[0] && <Float it={show[0]} mx={mx} my={my} depth={26} delay={0} className="left-2 top-12 w-52" />}{show[1] && <Float it={show[1]} mx={mx} my={my} depth={42} delay={1.5} className="right-6 top-28 w-56" />}{show[2] && <Float it={show[2]} mx={mx} my={my} depth={18} delay={3} className="bottom-12 left-16 w-48" />}</div></div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:grid-rows-2">
      {maxOff > 0 ? <Tile href="#deals" kicker="Today's deals" title={`Save up to ${maxOff}%`} Icon={Percent} tone="brand" /> : <Tile href="/categories" kicker="Browse" title="All categories" Icon={LayoutGrid} tone="brand" />}
      <Tile href={products > 0 ? "#new" : "/categories"} kicker="Just landed" title="New arrivals" Icon={Sparkles} tone="glass" /></div></div></section>);
}
