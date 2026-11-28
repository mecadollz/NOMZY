import Reveal from "./Reveal";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/data";
export default function ProductRail({ title, items, accent = false, right }: { title: string; items: Product[]; accent?: boolean; right?: React.ReactNode }) {
  return (<Reveal className="mx-auto mt-6 max-w-7xl px-3"><section className="overflow-hidden rounded-lg bg-white shadow-sm">
    <div className={"flex items-center justify-between px-4 py-3 " + (accent ? "bg-nomzy text-white" : "border-b")}><h2 className="text-lg font-bold">{title}</h2>{right}</div>
    <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto p-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div></section></Reveal>);
}
