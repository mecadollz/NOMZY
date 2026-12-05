import { notFound } from "next/navigation";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import TrackView from "@/components/TrackView";
import Reviews from "@/components/Reviews";
import ShareButton from "@/components/ShareButton";
import RecentlyViewed from "@/components/RecentlyViewed";
import AddToCart from "@/components/AddToCart";
import ProductRail from "@/components/ProductRail";
import { byCategory, getProduct } from "@/lib/products";
import { naira, pct } from "@/lib/format";
export const dynamic = "force-dynamic";
export default async function ProductPage({ params }: { params: { id: string } }) {
  const p = await getProduct(params.id); if (!p) notFound(); const off = pct(p.orig, p.price); const related = (await byCategory(p.category)).filter((x) => x.id !== p.id).slice(0, 8);
  return (<main className="mx-auto max-w-7xl px-3 py-4"><p className="mb-3 text-sm"><Link href="/" className="text-nomzy">Home</Link> › {p.category && <Link href={`/category/${p.category}`} className="text-nomzy">{p.categoryName ?? p.category}</Link>}</p>
    <div className="grid gap-4 md:grid-cols-2"><Gallery p={p} /><div className="bg-white rounded-lg p-4"><div className="flex items-start justify-between gap-3"><h1 className="text-xl font-bold sm:text-2xl">{p.name}</h1><ShareButton title={p.name} /></div>
      <div className="mt-2 flex items-end gap-3"><span className="text-3xl font-black">{naira(p.price)}</span>{off > 0 && <><span className="text-gray-500 line-through">{naira(p.orig)}</span><span className="rounded bg-nomzy-soft px-2 py-0.5 text-sm font-bold text-nomzy-dark">-{off}%</span></>}</div>
      <p className={"mt-1 text-sm font-medium " + (p.stock > 0 ? "text-green-700" : "text-red-600")}>{p.stock > 0 ? (p.stock < 15 ? `Only ${p.stock} left in stock` : "In stock") : "Out of stock"}</p>
      <AddToCart p={p} /><div className="mt-5 border-t border-white/60 pt-3 text-sm"><p><b>Sold by:</b> NOMZY</p>{p.description && <><h2 className="mt-3 font-bold">Description</h2><p className="mt-1 whitespace-pre-line text-gray-700">{p.description}</p></>}</div></div></div>
    <Reviews productId={p.id} />{related.length > 0 && <div className="-mx-3"><ProductRail title="You may also like" items={related} /></div>}<TrackView p={p} /><div className="-mx-3"><RecentlyViewed exclude={p.id} /></div></main>);
}
