import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Headset, PackageCheck } from "lucide-react";
import Hero from "@/components/Hero";
import ProductRail from "@/components/ProductRail";
import Reveal from "@/components/Reveal";
import { categories } from "@/lib/data";
import { iconFor } from "@/lib/icons";
import { getAll } from "@/lib/products";
import { getSettings } from "@/lib/settings-server";
import { pct } from "@/lib/format";
export const dynamic = "force-dynamic";
export default async function Home() {
  const [all, s] = await Promise.all([getAll(), getSettings()]);
  const deals = all.filter((p) => pct(p.orig, p.price) > 0).sort((a, b) => pct(b.orig, b.price) - pct(a.orig, a.price)).slice(0, 10); const budget = all.filter((p) => p.price <= 25000).slice(0, 10);
  const maxOff = deals[0] ? pct(deals[0].orig, deals[0].price) : 0;
  const trust = [[BadgeCheck, "Verified accounts", "Every customer confirms their email"], [PackageCheck, "Order tracking", "Follow each order in your account"], [Headset, "WhatsApp support", "Talk to a real person"]] as const;
  return (<main>
    <Hero texts={s.hero} image={s.heroImage} deals={deals} />
    {s.sections.categories && <Reveal className="mx-auto mt-8 max-w-7xl px-3"><div className="flex items-end justify-between"><h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">Shop by category</h2><Link href="/categories" className="text-sm font-semibold text-nomzy">View all</Link></div>
      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible">{categories.map((c) => { const I = iconFor(c.slug); return (
        <Link key={c.slug} href={"/category/" + c.slug} className="bg-white group flex w-28 shrink-0 flex-col items-center gap-2 rounded-2xl p-3 text-center text-xs font-semibold transition hover:-translate-y-1 lg:w-auto"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-nomzy text-white transition group-hover:scale-110"><I size={22} /></span>{c.name}</Link>); })}</div></Reveal>}
    <div className="mx-auto mt-6 grid max-w-7xl gap-3 px-3 sm:grid-cols-3">{trust.map(([I, t, d]) => <div key={t} className="bg-white flex items-center gap-3 rounded-2xl p-4"><I className="shrink-0 text-nomzy" size={26} /><div><p className="font-bold">{t}</p><p className="text-xs text-gray-600">{d}</p></div></div>)}</div>
    {all.length === 0 && <div className="mx-auto mt-8 max-w-xl px-3"><div className="bg-white rounded-lg p-8 text-center"><h2 className="text-xl font-bold">Our shelves are being stocked</h2><p className="mt-1 text-sm text-gray-600">New products are on the way. Please check back shortly.</p></div></div>}
    {maxOff > 0 && <div className="mx-auto mt-6 grid max-w-7xl gap-3 px-3 sm:grid-cols-2">
      <a href="#deals" className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] p-6 text-white"><p className="text-xs font-semibold uppercase tracking-widest text-white/80">Today&apos;s deals</p><p className="mt-2 text-3xl font-black sm:text-4xl">Save up to {maxOff}%</p><span className="mt-3 inline-flex items-center gap-1 font-semibold">Shop deals <ArrowUpRight size={18} /></span></a>
      <a href="#new" className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--ink)] to-neutral-700 p-6 text-white"><p className="text-xs font-semibold uppercase tracking-widest text-white/70">Just landed</p><p className="mt-2 text-3xl font-black sm:text-4xl">New arrivals</p><span className="mt-3 inline-flex items-center gap-1 font-semibold">Browse new <ArrowUpRight size={18} /></span></a></div>}
    {s.sections.flash && deals.length > 0 && <div id="deals" className="scroll-mt-32"><ProductRail title="Today's deals" accent items={deals} /></div>}
    {s.sections.recommended && all.length > 0 && <div id="new" className="scroll-mt-32"><ProductRail title="New arrivals" items={all.slice(0, 10)} /></div>}
    {s.sections.top && budget.length > 0 && <ProductRail title="Budget picks under ₦25,000" items={budget} />}
  </main>);
}
