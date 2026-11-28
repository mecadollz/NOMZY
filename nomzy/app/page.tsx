import Hero from "@/components/Hero";
import FlashSales from "@/components/FlashSales";
import ProductRail from "@/components/ProductRail";
import Reveal from "@/components/Reveal";
import { categories, products } from "@/lib/data";
import { getPublished } from "@/lib/products";
export const dynamic = "force-dynamic";
export default async function Home() {
  const live = await getPublished();
  return (<main>
    <Hero />
    <div id="flash"><FlashSales /></div>
    <Reveal className="mx-auto mt-6 max-w-7xl px-3"><section className="rounded-lg bg-white p-4 shadow-sm"><h2 className="mb-3 text-lg font-bold">Featured Categories</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">{categories.map((c) => (
        <a key={c.slug} id={c.slug} href={"#" + c.slug} className="flex flex-col items-center gap-1 rounded-lg p-3 text-center text-xs transition hover:-translate-y-1 hover:bg-nomzy-soft hover:shadow-lg sm:text-sm"><span className="text-4xl">{c.emoji}</span>{c.name}</a>))}</div></section></Reveal>
    {live.length > 0 && <ProductRail title="New on NOMZY" items={live} />}
    <ProductRail title="Recommended for You" items={products.slice().reverse()} />
    <ProductRail title="Top Selling" items={[...products].sort((a, b) => b.reviews - a.reviews).slice(0, 8)} />
  </main>);
}
