import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { categories } from "@/lib/data";
import { byCategory } from "@/lib/products";
export const dynamic = "force-dynamic";
export default async function Category({ params }: { params: { slug: string } }) {
  const c = categories.find((x) => x.slug === params.slug); if (!c) notFound(); const items = await byCategory(c.slug);
  return (<main className="mx-auto max-w-7xl px-3 py-4"><h1 className="mb-3 text-2xl font-extrabold tracking-tight">{c.name}</h1><ProductGrid items={items} /></main>);
}
